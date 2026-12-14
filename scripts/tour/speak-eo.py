"""Record Esperanto in short passages with Kokoro's Sara voice, locally."""
import hashlib
import json
import sys
import wave
from pathlib import Path

import numpy as np
from piper_tts.phonemize_espeak import EspeakPhonemizer

assets = Path(sys.argv[1])
work = Path(sys.argv[2])
cache = Path(sys.argv[3]) if len(sys.argv) > 3 else work / "takes"
cache.mkdir(exist_ok=True)
rate = 24000
speed = 0.86
phonemizer = EspeakPhonemizer()
model = None


def load_model():
    import onnx
    import onnxruntime as ort

    for name, digest in [
        ("onnx/model.onnx", "8fbea51ea711f2af382e88c833d9e288c6dc82ce5e98421ea61c058ce21a34cb"),
        ("tokenizer.json", "77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34"),
        ("voices/if_sara.bin", "409b69248798fcdc2542330c76953d230710f19b057e59cb82fdc3c4cf71265c"),
    ]:
        path = assets / name
        with path.open("rb") as f:
            if hashlib.file_digest(f, "sha256").hexdigest() != digest:
                raise ValueError(f"Wrong Kokoro file at {path}. See docs/handbook.md.")

    # Read the encoder's cumulative phoneme lengths alongside the sound.
    # No changes to the weights or to the downloaded file.
    network = onnx.load(assets / "onnx/model.onnx")
    network.graph.output.append(onnx.helper.make_tensor_value_info(
        "/encoder/CumSum_output_0", onnx.TensorProto.INT64, [None]))
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 4
    session = ort.InferenceSession(network.SerializeToString(), sess_options=opts,
                                   providers=["CPUExecutionProvider"])
    vocab = json.loads((assets / "tokenizer.json").read_text(encoding="utf8"))["model"]["vocab"]
    styles = np.fromfile(assets / "voices/if_sara.bin", np.float32).reshape(-1, 1, 256)
    return session, vocab, styles


def phonemes(text):
    # Use eSpeak's Esperanto rules, then the symbols Sara knows. Keep primary stress.
    raw = " ".join("".join(s) for s in phonemizer.phonemize("eo", text))
    return (raw.replace("tʃ", "ʧ").replace("dʒ", "ʤ").replace("ʲ", "")
            .replace("ɪ", "j").replace("ʊ", "w").replace("ˌ", "").replace("r", "ɾ")
            .replace("en mˈil", "en mil"))


def passages(lines):
    # Keep neighbouring sentences together for intonation. Split only at a full sentence.
    group = []
    for line in lines:
        if group and len(" ".join(group + [line])) > 185:
            yield group
            group = []
        group.append(line)
    yield group


def speak(group):
    global model
    sounds = list(map(phonemes, group))
    ipa = " ".join(sounds)
    key = hashlib.sha256(f"if_sara-v1 {speed} {ipa}".encode()).hexdigest()
    clip, timing = cache / (key + ".wav"), cache / (key + ".json")
    if not (clip.exists() and timing.exists()):
        if model is None:
            model = load_model()
        session, vocab, styles = model
        tokens = [vocab[c] for c in ipa]
        if not 0 < len(tokens) <= 510:
            raise ValueError(f"Check the length of this passage: {group}")
        audio, ends = session.run(None, {
            "input_ids": [[0, *tokens, 0]],
            "style": styles[len(tokens)],
            "speed": np.array([speed], np.float32),
        })
        if not np.isfinite(audio).all():
            raise ValueError(f"Invalid speech for {group}")
        with wave.open(str(clip), "wb") as wav:
            wav.setparams((1, 2, rate, 0, "NONE", "NONE"))
            wav.writeframes((np.clip(audio, -1, 1) * 31000).astype("<i2").tobytes())
        timing.write_text(json.dumps(ends.tolist()))

    with wave.open(str(clip), "rb") as wav:
        samples = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2")
    ends = json.loads(timing.read_text())
    # Each encoder step spans 600 samples. The first and last tokens are padding.
    if len(ends) != len(ipa) + 2 or ends[-1] * 600 != len(samples):
        raise ValueError(f"Recording and timings disagree for {group}")
    audible = np.flatnonzero(np.abs(samples) > 120)
    if not audible.size:
        raise ValueError(f"Silent recording for {group}")
    pad = round(0.05 * rate)
    start = max(0, int(audible[0]) - pad)
    samples = samples[start:audible[-1] + pad]
    boundaries = [0]
    at = 0
    for sentence in sounds[:-1]:
        at += len(sentence) + 1  # include the space after the sentence
        boundaries.append(ends[at] * 600 - start)
    boundaries.append(len(samples))
    return samples, list(zip(boundaries, boundaries[1:]))


# Return sentence spans in samples, before the shared mastering step.
paragraphs = []
for i, lines in enumerate(json.loads((work / "lines.json").read_text(encoding="utf8"))):
    spans = []
    with wave.open(str(work / f"paragraph-{i}.wav"), "wb") as out:
        out.setparams((1, 2, rate, 0, "NONE", "NONE"))
        for group in passages(lines):
            if spans:
                out.writeframes(bytes(2 * round(0.28 * rate)))
            audio, times = speak(group)
            offset = out.tell()
            spans.extend((offset + a, offset + b) for a, b in times)
            out.writeframes(audio.tobytes())
    paragraphs.append(spans)
print(json.dumps(paragraphs))
