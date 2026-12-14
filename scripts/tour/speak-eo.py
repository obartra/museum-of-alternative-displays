"""Run Piper locally. One clip per sentence so captions and pauses follow the actual voice."""
import hashlib
import json
import sys
import wave
from pathlib import Path

import numpy as np
import onnxruntime as ort
from piper_tts import PiperConfig, PiperVoice

model = Path(sys.argv[1])
work = Path(sys.argv[2])
cache = Path(sys.argv[3]) if len(sys.argv) > 3 else work / "sentences"
cache.mkdir(exist_ok=True)
config = Path(str(model) + ".json")
for path, sha in [(model, "d322ded1f1daffeab41bbacd43d6f62ac83a4a5d4d63a297aa39f345f506b358"),
                  (config, "24443d43d9ee72e355e9cc1132ef3c74a3ffcfd23448284ae6468fa7cc1ffc17")]:
    if hashlib.sha256(path.read_bytes()).hexdigest() != sha:
        raise ValueError(f"Expected eo-gosia-medium v0.2.1 at {path}")

opts = ort.SessionOptions()
opts.intra_op_num_threads = 2
voice = PiperVoice(config=PiperConfig.from_dict(json.loads(config.read_text())),
                   session=ort.InferenceSession(str(model), sess_options=opts))
rate = voice.config.sample_rate


def sentence(line):
    key = hashlib.sha256(line.encode()).hexdigest()
    clip = cache / (key + ".wav")
    if not clip.exists():
        chunks = [chunk.audio_float_array for chunk in voice.synthesize(line)]
        x = np.concatenate(chunks)
        # Keep quiet consonants. Replace excess silence between sentences with a measured pause.
        audible = np.flatnonzero(np.abs(x) > 0.004)
        if not audible.size:
            raise ValueError(f"Silent sentence: {line}")
        pad = round(0.045 * rate)
        x = x[max(0, audible[0] - pad):audible[-1] + pad]
        if not np.isfinite(x).all() or len(x) < rate / 4:
            raise ValueError(f"Empty or invalid speech for {line}")
        with wave.open(str(clip), "wb") as wav:
            wav.setparams((1, 2, rate, 0, "NONE", "NONE"))
            wav.writeframes((np.clip(x, -1, 1) * 30000).astype("<i2").tobytes())
    return clip


# Return the sentence boundaries in frames, before the common mastering step.
paragraphs = []
for i, lines in enumerate(json.loads((work / "lines.json").read_text(encoding="utf8"))):
    spans = []
    with wave.open(str(work / f"paragraph-{i}.wav"), "wb") as out:
        out.setparams((1, 2, rate, 0, "NONE", "NONE"))
        for line in lines:
            if spans:
                out.writeframes(bytes(2 * round(0.28 * rate)))
            start = out.tell()
            with wave.open(str(sentence(line)), "rb") as clip:
                out.writeframes(clip.readframes(clip.getnframes()))
            spans.append([start, out.tell()])
    paragraphs.append(spans)
print(json.dumps(paragraphs))
