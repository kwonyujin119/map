"""index.template.html 의 {{ICON:이름}} 과 {{ICONS_JSON}} 을 Tabler Icons(MIT) SVG 로 바꿔 index.html 을 만든다.
사용: python3 src/build.py <tabler-icons outline 폴더>"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
icons_dir = pathlib.Path(sys.argv[1])
tpl = (root / "src/index.template.html").read_text(encoding="utf-8")
def svg(name):
    s = (icons_dir / f"{name}.svg").read_text(encoding="utf-8")
    s = re.sub(r"\s+", " ", s).replace("> <", "><").strip()
    return re.sub(r'class="[^"]*"', 'aria-hidden="true"', s)
names = set(re.findall(r"\{\{ICON:([a-z0-9-]+)\}\}", tpl))
extra = ["circle-check", "loader-2", "alert-triangle", "rocket", "sun", "chess-knight", "chart-candle", "book", "notebook", "robot", "send", "player-stop", "gauge", "clock", "git-commit", "key", "firetruck", "helmet", "shield-star", "cube", "atom", "link", "layout-dashboard", "edit", "player-play", "help-hexagon", "movie", "photo", "brand-github", "sparkles", "presentation", "message-chatbot", "books", "flame", "lock", "lock-open", "target-arrow", "school", "building-fortress", "building-community"]
out = re.sub(r"\{\{ICON:([a-z0-9-]+)\}\}", lambda m: svg(m.group(1)), tpl)
out = out.replace("{{ICONS_JSON}}", json.dumps({n: svg(n) for n in extra}, ensure_ascii=False))
(root / "index.html").write_text(out, encoding="utf-8")
print("ok", len(out), sorted(names | set(extra)))
