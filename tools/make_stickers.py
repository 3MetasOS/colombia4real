#!/usr/bin/env python3
"""Build Colombia4real stickers into public/stickers/ from data/*.json.

WhatsApp: 512x512 WebP, transparent, <=100 KB (pack of 3-30 + 96x96 tray icon).
iMessage: 618x618 PNG, transparent, <=500 KB.
Run after editing data/phrases.json or data/corrections.json.
"""
import json, textwrap, zipfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PHRASES = json.loads((ROOT / "data/phrases.json").read_text())
CORRECTIONS = json.loads((ROOT / "data/corrections.json").read_text())
REPLIES = json.loads((ROOT / "data/replies.json").read_text())
PEOPLE = json.loads((ROOT / "data/people.json").read_text())
FACTS = json.loads((ROOT / "data/facts.json").read_text())
GALLERY = json.loads((ROOT / "data/gallery.json").read_text())
BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Black.ttf"
EMOJI = "/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
S = 618  # master canvas = iMessage large size; WhatsApp scales down


def hexrgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def emoji_img(char, size):
    im = Image.new("RGBA", (160, 160), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(EMOJI, 109)
    d.text((18, 18), char, font=f, embedded_color=True)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    scale = size / max(im.width, im.height)
    return im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)


def wrap(draw, text, font, max_w):
    lines, cur = [], ""
    for word in text.split():
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=font) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur); cur = word
    if cur:
        lines.append(cur)
    return lines


def sticker(p):
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    color = hexrgb(p["color"])
    # white die-cut outline, then colour blob
    d.rounded_rectangle([26, 26, S - 26, S - 26], radius=110, fill=(255, 255, 255, 255))
    d.rounded_rectangle([44, 44, S - 44, S - 44], radius=96, fill=color + (255,))
    # emoji
    em = emoji_img(p["emoji"], 215)
    im.alpha_composite(em, ((S - em.width) // 2, 64 + (215 - em.height) // 2))
    d = ImageDraw.Draw(im)
    # phrase text, shrink to fit
    text = p["phrase"].replace("¿", "¿").upper()
    for size in (86, 76, 66, 56, 48):
        font = ImageFont.truetype(BOLD, size)
        lines = wrap(d, text, font, S - 150)
        if len(lines) * (size + 8) <= 190:
            break
    block_h = len(lines) * (size + 8)
    y = 300 + max(0, (185 - block_h) // 2)
    for line in lines:
        w = d.textlength(line, font=font)
        # dark text on light colours, white on dark ones
        lum = 0.299 * color[0] + 0.587 * color[1] + 0.114 * color[2]
        fill = (28, 26, 23, 255) if lum > 140 else (255, 255, 255, 255)
        d.text(((S - w) / 2, y), line, font=font, fill=fill)
        y += size + 8
    small = ImageFont.truetype(BOLD, 30)
    tag = "colombia4real"
    w = d.textlength(tag, font=small)
    d.text(((S - w) / 2, S - 92), tag, font=small, fill=(255, 255, 255, 220))
    return im


def main():
    wa, im_dir = ROOT / "public/stickers/whatsapp", ROOT / "public/stickers/imessage"
    wa.mkdir(parents=True, exist_ok=True); im_dir.mkdir(parents=True, exist_ok=True)
    problems = []
    for p in PHRASES:
        master = sticker(p)
        png = im_dir / f"{p['slug']}.png"
        master.save(png, optimize=True)
        small = master.resize((512, 512), Image.LANCZOS)
        webp = wa / f"{p['slug']}.webp"
        for q in (90, 80, 65, 50):
            small.save(webp, "WEBP", quality=q, method=6)
            if webp.stat().st_size <= 100_000:
                break
        for f, cap in ((png, 500_000), (webp, 100_000)):
            kb = f.stat().st_size // 1024
            print(f"{f.relative_to(ROOT)}  {kb} KB")
            if f.stat().st_size > cap:
                problems.append(str(f))
    # tray icon from the hero phrase
    tray = sticker(PHRASES[0]).resize((96, 96), Image.LANCZOS)
    tray.save(ROOT / "public/stickers/tray.png", optimize=True)
    # zip pack
    zpath = ROOT / "public/stickers/colombia4real-stickers.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(wa.glob("*.webp")):
            z.write(f, f"whatsapp/{f.name}")
        for f in sorted(im_dir.glob("*.png")):
            z.write(f, f"imessage/{f.name}")
        z.write(ROOT / "public/stickers/tray.png", "tray.png")
    print(f"{zpath.relative_to(ROOT)}  {zpath.stat().st_size // 1024} KB")
    # Astro imports data/*.json directly; no generated JS data file.
    print(f"{len(PHRASES)} phrases, {len(CORRECTIONS)} corrections, {len(REPLIES)} replies, {len(PEOPLE)} people, {len(FACTS)} facts, {len(GALLERY)} gallery items")
    if problems:
        raise SystemExit(f"OVER SIZE LIMIT: {problems}")


if __name__ == "__main__":
    main()
