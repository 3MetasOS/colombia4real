#!/usr/bin/env python3
"""Regenerate the invite/share kit assets in public/share/.
Design: yellow butterfly, "I invite you to know COLOMBIA 4REAL —
Not the series. The country." ES lead: "Parserito, parserita:
te invito a conocer Colombia de verdad". Domain: colombia4real.com
(assumed; change DOMAIN if the final domain differs)."""
from PIL import Image, ImageDraw, ImageFont
import math, os

DOMAIN = "colombia4real.com"
BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Black.ttf"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "share")
INK = (28, 26, 23); PAPER = (255, 248, 236); YELLOW = (245, 179, 1); RED = (169, 50, 38)

def butterfly(d, cx, cy, s):
    for sign in (-1, 1):
        for (dx, dy, rx, ry) in [(0.55, -0.35, 0.62, 0.42), (0.48, 0.34, 0.5, 0.36)]:
            x, y = cx + sign * dx * s, cy + dy * s
            d.ellipse([x - rx * s, y - ry * s, x + rx * s, y + ry * s],
                      fill=YELLOW, outline=(138, 90, 0), width=max(2, int(s * 0.04)))
    d.ellipse([cx - 0.09 * s, cy - 0.55 * s, cx + 0.09 * s, cy + 0.55 * s], fill=INK)
    for sign in (-1, 1):
        d.line([cx, cy - 0.5 * s, cx + sign * 0.4 * s, cy - 0.95 * s], fill=INK, width=max(2, int(s * 0.05)))

def wrap(d, text, font, max_w):
    lines, cur = [], ""
    for w in text.split():
        trial = f"{cur} {w}".strip()
        if d.textlength(trial, font=font) <= max_w or not cur: cur = trial
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def card(w, h, lead, big, sub, path, transparent=False):
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0) if transparent else PAPER + (255,))
    d = ImageDraw.Draw(img)
    if not transparent:
        d.rectangle([0, h - int(h * 0.045), w, h], fill=YELLOW)
    butterfly(d, w // 2, int(h * 0.24), int(min(w, h) * 0.17))
    y = int(h * 0.42)
    for text, size, color in [(lead, 0.052, RED), (big, 0.085, INK), (sub, 0.045, INK), (DOMAIN, 0.04, RED)]:
        font = ImageFont.truetype(BOLD, max(14, int(min(w, h) * size)))
        for line in wrap(d, text, font, int(w * 0.86)):
            tw = d.textlength(line, font=font)
            d.text(((w - tw) / 2, y), line, font=font, fill=color)
            y += int(font.size * 1.18)
        y += int(h * 0.02)
    img.save(path)
    print(path, img.size)

os.makedirs(OUT, exist_ok=True)
EN = ("I invite you to know", "COLOMBIA 4REAL", "Not the series. The country. Its good people.")
ES = ("Parserito, parserita:", "COLOMBIA DE VERDAD", "Te invito a conocerla. No la serie. El país y su gente buena.")
card(512, 512, *EN, f"{OUT}/invite-sticker-whatsapp.webp", transparent=True)
card(618, 618, *EN, f"{OUT}/invite-sticker-imessage.png", transparent=True)
card(512, 512, *ES, f"{OUT}/invite-sticker-es-whatsapp.webp", transparent=True)
card(618, 618, *ES, f"{OUT}/invite-sticker-es-imessage.png", transparent=True)
card(1200, 630, *EN, f"{OUT}/invite-social-1200x630.png")
card(1080, 1080, *EN, f"{OUT}/invite-social-square.png")
card(1080, 1080, *ES, f"{OUT}/invite-social-es-square.png")
for who in ("parserito", "parserita"):
    lead = (f"{who.capitalize()},", "COLOMBIA DE VERDAD", "Te invito a conocerla. No la serie. El país y su gente buena.")
    card(512, 512, *lead, f"{OUT}/invite-sticker-{who}-whatsapp.webp", transparent=True)
    card(618, 618, *lead, f"{OUT}/invite-sticker-{who}-imessage.png", transparent=True)
    card(1080, 1080, *lead, f"{OUT}/invite-social-{who}-square.png")
    lead_en = (f"{who.capitalize()}, I invite you to know", "COLOMBIA 4REAL", "Not the series. The country. Its good people.")
    card(512, 512, *lead_en, f"{OUT}/invite-sticker-en-{who}-whatsapp.webp", transparent=True)
    card(618, 618, *lead_en, f"{OUT}/invite-sticker-en-{who}-imessage.png", transparent=True)
    card(1080, 1080, *lead_en, f"{OUT}/invite-social-en-{who}-square.png")
