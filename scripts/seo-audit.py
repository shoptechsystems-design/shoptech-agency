"""SEO check of the built site. Run after `npm run build:site`:  python3 scripts/seo-audit.py"""
import re, glob, json, os

meta = json.load(open("client/src/data/generated/posts-meta.json"))
print(len(meta), "posts")
print("missing images:", [m["slug"] for m in meta if not all(os.path.exists(f'client/public/blog/{m["slug"]}-{s}') for s in ("400.webp", "800.webp", "1280.webp", "og.jpg"))])
titles, descs, flag, thin, noidx = {}, {}, [], 0, []
for f in sorted(glob.glob("dist/public/**/index.html", recursive=True)):
    h = open(f).read()
    r = f.replace("dist/public", "").replace("/index.html", "") or "/"
    t = re.search(r"<title>(.*?)</title>", h, re.S).group(1)
    d = re.search(r'<meta name="description" content="(.*?)"', h).group(1)
    imgs = re.findall(r"<img[^>]*>", h)
    n = []
    for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        try:
            json.loads(x.replace("\\u003c", "<"))
        except Exception:
            n.append("bad-jsonld")
    titles.setdefault(t, []).append(r)
    descs.setdefault(d, []).append(r)
    if len(t) > 62: n.append(f"title {len(t)}")
    if not 70 <= len(d) <= 165 and r != "/apps/penvita/terms": n.append(f"desc {len(d)}")
    if len(re.findall(r"<h1[ >]", h)) != 1: n.append("h1")
    noindex = 'content="noindex' in h
    if noindex: noidx.append(r)
    if not noindex and 'rel="canonical"' not in h: n.append("canonical")
    if any(" alt=" not in i for i in imgs): n.append("alt")
    if any(" width=" not in i or " height=" not in i for i in imgs): n.append("dims")
    if r.startswith("/blog/") and not noindex and len(re.sub(r"<[^>]+>", " ", re.search(r"<main.*?</main>", h, re.S).group(0)).split()) < 1200: thin += 1
    if n: flag.append((r, n))
print("flagged:", flag)
print("dup titles:", [v for v in titles.values() if len(v) > 1], "dup desc:", [v for v in descs.values() if len(v) > 1])
print("indexable posts under 1200 words:", thin)
print("pages marked noindex:", len([x for x in noidx if x != "/404"]), "(excluded from sitemap)")
print("sitemap urls:", open("dist/public/sitemap.xml").read().count("<loc>"))
