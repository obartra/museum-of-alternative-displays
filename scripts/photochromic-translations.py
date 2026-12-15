import json
from pathlib import Path

data = json.loads(Path("scripts/photochromic-translations.json").read_text())
assert len(data["translations"]) == 14
for lang, row in data["translations"].items():
    assert len(row) == len(data["keys"])
    for weekly in (False, True):
        path = Path("po") / ("weekly" if weekly else "") / (lang + ".po")
        with path.open("a", encoding="utf-8") as f:
            for key, english, translated in zip(data["keys"], data["en"], row):
                if (key == "weekly") != weekly:
                    continue
                assert translated.strip() and "—" not in translated and "--" not in translated
                context = "piece." + data["id"] + "." + key
                f.write("\n#: hall-5/" + data["id"] + "\nmsgctxt " + json.dumps(context, ensure_ascii=False) + "\nmsgid " + json.dumps(english, ensure_ascii=False) + "\nmsgstr " + json.dumps(translated, ensure_ascii=False) + "\n")
