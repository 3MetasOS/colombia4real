#!/usr/bin/env python3
"""Fetch the curated free-content gallery from Wikimedia Commons.
Every image is CC BY, CC BY-SA or public domain; licence, author and source
are recorded in data/gallery.json and shown on the site. Images are stored
at 1280px in public/gallery/ so the site works offline and downloads are fast.
Re-run to refresh: python3 tools/fetch_gallery.py"""
import json, pathlib, re, urllib.request, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent.parent
# (Commons file title, slug, title EN, title ES, place, category)
CURATED = [
 ("File:Cartagena skyline, Colombia.jpg","cartagena","Cartagena skyline","Cartagena y su bahía","Cartagena, Bolívar","Cities"),
 ("File:Front of Cartagena Colombia Old Town Cathedral.jpg","cartagena-cathedral","Cartagena old town cathedral","Catedral del centro histórico de Cartagena","Cartagena, Bolívar","Cities"),
 ("File:Metrocable and Comuna 1 in Medellín 02.jpg","metrocable","Metrocable over Comuna 1","Metrocable sobre la Comuna 1","Medellín, Antioquia","Cities"),
 ("File:Aerial view at Guatape, Antioquia, Colombia.jpg","guatape","Guatapé from above","Guatapé desde el aire","Guatapé, Antioquia","Places"),
 ("File:2017 Bogotá Basílica del Señor Caído de Monserrate.jpg","monserrate","Monserrate above Bogotá","Monserrate sobre Bogotá","Bogotá","Cities"),
 ("File:Bailarines del Carnaval de Barranquilla.jpg","carnaval","Barranquilla Carnival dancers","Bailarines del Carnaval de Barranquilla","Barranquilla, Atlántico","Culture"),
 ("File:Santuario de Las Lajas, Ipiales, Colombia, 2015-07-21, DD 21-23 HDR.jpg","las-lajas","Las Lajas Sanctuary","Santuario de Las Lajas","Ipiales, Nariño","Places"),
 ("File:Plaza Mayor, Villa de Leyva 02.jpg","villa-de-leyva","Villa de Leyva main square","Plaza Mayor de Villa de Leyva","Villa de Leyva, Boyacá","Places"),
 ("File:Street in Barichara 02.jpg","barichara","A street in Barichara","Una calle de Barichara","Barichara, Santander","Places"),
 ("File:Cascada los Cuarzos - Caño Cristales - La Macarena.jpg","cano-cristales","Caño Cristales, the river of five colours","Caño Cristales, el río de los cinco colores","La Macarena, Meta","Nature"),
 ("File:Sierra Nevada de Santa Marta.jpg","sierra-nevada","Sierra Nevada de Santa Marta","Sierra Nevada de Santa Marta","Magdalena","Nature"),
 ("File:Cóndor andino (Vultur gryphus).jpg","condor","Andean condor, national bird","Cóndor andino, ave nacional","Andes","Nature"),
 ("File:Coffee cherries of varying ripeness, on a tree in Colombia (by Brian Smith).jpg","coffee","Coffee cherries ripening","Cerezas de café madurando","Eje Cafetero","Culture"),
 ("File:Rocky Cay Beach.jpg","san-andres","Rocky Cay, San Andrés","Rocky Cay, San Andrés","San Andrés","Nature"),
 ("File:Atardecer llano.jpg","llanos","Sunset over the Llanos","Atardecer en los Llanos","Llanos Orientales","Nature"),
 ("File:\"LOS COLORES DEL DESIERTO\".jpg","tatacoa","Colours of the Tatacoa desert","Los colores del desierto de la Tatacoa","Villavieja, Huila","Nature"),
]
def api(params):
    req = urllib.request.Request("https://commons.wikimedia.org/w/api.php?" +
        urllib.parse.urlencode(params), headers={"User-Agent":"Colombia4real/1.0 (3MetasOS)"})
    return json.load(urllib.request.urlopen(req, timeout=60))
titles = "|".join(c[0] for c in CURATED)
d = api({"action":"query","format":"json","titles":titles,"prop":"imageinfo",
         "iiprop":"url|extmetadata|size","iiurlwidth":1280})
pages = {p["title"]: p for p in d["query"]["pages"].values()}
out = []
(ROOT/"public/gallery").mkdir(parents=True, exist_ok=True)
for title, slug, en, es, place, cat in CURATED:
    p = pages.get(title)
    if not p or "imageinfo" not in p:
        print("MISSING", title); continue
    ii = p["imageinfo"][0]; em = ii.get("extmetadata", {})
    lic = em.get("LicenseShortName", {}).get("value", "")
    if not (lic.startswith("CC BY") or lic == "Public domain"):
        print("SKIP licence", title, lic); continue
    artist = re.sub("<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip() or "Unknown"
    req = urllib.request.Request(ii["thumburl"], headers={"User-Agent":"Colombia4real/1.0 (3MetasOS)"})
    data = urllib.request.urlopen(req, timeout=60).read()
    (ROOT/"public/gallery"/f"{slug}.jpg").write_bytes(data)
    out.append({"slug":slug,"title":en,"title_es":es,"place":place,"category":cat,
      "file":f"gallery/{slug}.jpg","author":artist,"license":lic,
      "licenseUrl":em.get("LicenseUrl",{}).get("value",""),
      "source":ii["descriptionurl"],"width":ii["width"],"height":ii["height"]})
    print(slug, lic, len(data)//1024, "KB", artist[:40])
(ROOT/"data/gallery.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
VIDEOS = [
 ("File:Tarde bogota.webm","tarde-bogota","An afternoon in Bogotá (video)","Una tarde en Bogotá (video)","Bogotá","Cities"),
 ("File:Fruit vendor in Colombia - 20110527.ogv","fruit-vendor","Fruit vendor in Colombia (video)","Vendedor de frutas en Colombia (video)","Colombia","Culture"),
]
d = api({"action":"query","format":"json","titles":"|".join(v[0] for v in VIDEOS),
         "prop":"imageinfo","iiprop":"url|extmetadata|size","iiurlwidth":1280})
pages = {p["title"]: p for p in d["query"]["pages"].values()}
for title, slug, en, es, place, cat in VIDEOS:
    p = pages.get(title)
    if not p or "imageinfo" not in p:
        print("MISSING VIDEO", title); continue
    ii = p["imageinfo"][0]; em = ii.get("extmetadata", {})
    lic = em.get("LicenseShortName", {}).get("value", "")
    artist = re.sub("<[^>]+>", "", em.get("Artist", {}).get("value", "")).strip() or "Unknown"
    req = urllib.request.Request(ii["thumburl"], headers={"User-Agent":"Colombia4real/1.0 (3MetasOS)"})
    (ROOT/"public/gallery"/f"{slug}.jpg").write_bytes(urllib.request.urlopen(req, timeout=60).read())
    out.append({"slug":slug,"title":en,"title_es":es,"place":place,"category":cat,
      "file":f"gallery/{slug}.jpg","author":artist,"license":lic,
      "licenseUrl":em.get("LicenseUrl",{}).get("value",""),
      "source":ii["descriptionurl"],"video":ii["url"],"width":ii["width"],"height":ii["height"]})
    print(slug, "video", lic)
(ROOT/"data/gallery.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
print(len(out), "items")
