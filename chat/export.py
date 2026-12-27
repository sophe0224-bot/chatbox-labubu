"""Bundle the deployed chat into a single file for opening from disk."""
import base64, re, sys
from pathlib import Path
root = Path(__file__).resolve().parents[1]
def asset(path):
    return (root / path).read_text(encoding="utf-8")
html = asset("index.html")
icon = "data:image/png;base64," + base64.b64encode((root/"w8-logo.png").read_bytes()).decode()
html = html.replace("./w8-logo.png",icon)
photo = "data:image/webp;base64," + base64.b64encode((root/"labubu/product-1.webp").read_bytes()).decode()
html = html.replace("./labubu/product-1.webp",photo)
html = html.replace('<link rel="stylesheet" href="./chat/style.css">', '<style>'+asset("chat/style.css")+'</style>')
html = re.sub(r'<script src="\./(chat/\w+\.js)"></script>',lambda m:'<script>\n'+asset(m[1]).replace('</script','<\\/script')+'\n</script>',html)
assert 'src="./' not in html and 'href="./' not in html
Path(sys.argv[1]).write_text(html,encoding="utf-8")
