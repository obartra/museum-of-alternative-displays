import json
from pathlib import Path
data = json.loads(Path("scripts/crt-film-translations.json").read_text())
for lang, row in data["translations"].items():
    assert len(row) == len(data["keys"])
    path = Path("po") / (lang + ".po")
    with path.open("a", encoding="utf-8") as f:
        for key, english, translated in zip(data["keys"], data["en"], row):
            assert translated.strip() and "—" not in translated and "--" not in translated
            context = "piece." + data["id"] + "." + key
            f.write("\n#: hall-2/" + data["id"] + "\nmsgctxt " + json.dumps(context, ensure_ascii=False) + "\nmsgid " + json.dumps(english, ensure_ascii=False) + "\nmsgstr " + json.dumps(translated, ensure_ascii=False) + "\n")
