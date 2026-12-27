# Run once before deploying: downloads the photos into images/ so the site no longer depends on Wix.
import re, hashlib, pathlib, urllib.request
p = pathlib.Path("index.html"); html = p.read_text(encoding="utf-8")
pathlib.Path("images").mkdir(exist_ok=True)
for url in set(re.findall(r'https://static\.wixstatic\.com/[^"]+', html)):
    name = "images/" + hashlib.md5(url.encode()).hexdigest()[:10] + ".jpg"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "image/jpeg,image/png"})
    pathlib.Path(name).write_bytes(urllib.request.urlopen(req).read())
    html = html.replace(url, name)
p.write_text(html, encoding="utf-8")
