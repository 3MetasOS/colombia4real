#!/usr/bin/env python3
"""Colombia4real print kit generator.

Print-ready PDFs: vector, CMYK, 0.125in (3.2mm) bleed on die-cut/flyer/magnet
files, safe margins inside trim. Sticker sheets are exact Letter/A4 for
home/office printing with cut guides. QR -> https://colombia4real.com
(domain assumed; change SITE and re-run if it differs).
Run: ~/workspace/.venv-print/bin/python tools/make_print_kit.py
"""
import io, os, subprocess, zipfile, textwrap
from reportlab.lib.colors import CMYKColor, white, black
from reportlab.lib.pagesizes import LETTER, A4, A5, A6
from reportlab.lib.units import inch, mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
import qrcode

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public/share/print")
PREV = os.path.join(OUT, "previews")
SITE = "https://colombia4real.com"
BLEED = 0.125 * inch

pdfmetrics.registerFont(TTFont("Sans", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Bold", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("Sans-Oblique", "/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf"))

def cmyk(r, g, b):
    r, g, b = r/255, g/255, b/255
    k = 1 - max(r, g, b)
    if k == 1: return CMYKColor(0, 0, 0, 1)
    return CMYKColor((1-r-k)/(1-k), (1-g-k)/(1-k), (1-b-k)/(1-k), k)

INK = cmyk(26, 26, 26); PAPER = cmyk(246, 243, 236); YEL = cmyk(252, 209, 22)
BLUE = cmyk(0, 56, 147); RED = cmyk(206, 17, 38); SOFT = cmyk(255, 230, 120)
CREAM = cmyk(255, 253, 247); MUTED = cmyk(90, 84, 72)

_qr = None
def qr_image():
    global _qr
    if _qr is None:
        from reportlab.lib.utils import ImageReader
        img = qrcode.make(SITE, border=1, box_size=20).convert("L")
        buf = io.BytesIO(); img.save(buf, "PNG"); buf.seek(0)
        _qr = ImageReader(buf)
    return _qr

def flag_bar(c, x, y, w, h):
    c.setFillColor(YEL); c.rect(x, y+h/2, w, h/2, stroke=0, fill=1)
    c.setFillColor(BLUE); c.rect(x, y+h/4, w, h/4, stroke=0, fill=1)
    c.setFillColor(RED); c.rect(x, y, w, h/4, stroke=0, fill=1)

def butterfly(c, cx, cy, s):
    """Yellow butterfly, s = half wingspan-ish scale in points."""
    for side in (-1, 1):
        for dy, rx, ry, rot in [(0.30, 0.62, 0.40, 18), (-0.34, 0.48, 0.34, -14)]:
            c.saveState(); c.translate(cx + side*s*0.58, cy + dy*s); c.rotate(side*rot)
            c.setFillColor(YEL); c.setStrokeColor(INK); c.setLineWidth(max(1.2, s*0.045))
            c.ellipse(-rx*s, -ry*s, rx*s, ry*s, stroke=1, fill=1)
            c.setFillColor(SOFT); c.ellipse(-rx*s*0.45, -ry*s*0.45, rx*s*0.45, ry*s*0.45, stroke=0, fill=1)
            c.restoreState()
    c.setFillColor(INK)
    c.ellipse(cx-s*0.10, cy-s*0.62, cx+s*0.10, cy+s*0.55, stroke=0, fill=1)
    c.circle(cx, cy+s*0.66, s*0.14, stroke=0, fill=1)
    c.setStrokeColor(INK); c.setLineWidth(max(1.2, s*0.04))
    for side in (-1, 1):
        c.line(cx, cy+s*0.74, cx+side*s*0.46, cy+s*1.08)
        c.circle(cx+side*s*0.46, cy+s*1.08, s*0.06, stroke=0, fill=1)

def text(c, s, cx, y, size, font="Sans-Bold", color=INK):
    c.setFont(font, size); c.setFillColor(color)
    c.drawCentredString(cx, y, s)
    return size

def wrap(c, s, cx, y, size, max_w, font="Sans", color=INK, leading=None):
    leading = leading or size*1.32
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if pdfmetrics.stringWidth(t, font, size) <= max_w: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    for ln in lines:
        text(c, ln, cx, y, size, font, color); y -= leading
    return y

def bg(c, w, h, color=PAPER):
    c.setFillColor(color); c.rect(0, 0, w, h, stroke=0, fill=1)

def qr_block(c, cx, y, size, label=None, label_size=8):
    c.setFillColor(white); pad = size*0.07
    c.roundRect(cx-size/2-pad, y-pad, size+2*pad, size+2*pad, 6, stroke=0, fill=1)
    c.drawImage(qr_image(), cx-size/2, y, size, size, mask=None)
    if label: text(c, label, cx, y-pad-label_size-3, label_size, "Sans-Bold", INK)

def invite_block(c, cx, top, scale, who, lang):
    """Parserito invite lockup. scale ~ width in points. Returns bottom y."""
    u = scale/300.0
    butterfly(c, cx, top-52*u, 44*u)
    y = top - 128*u
    text(c, who + ",", cx, y, 34*u); y -= 34*u
    text(c, "I invite you to know" if lang == "en" else "te invito a conocer", cx, y, 21*u, "Sans"); y -= 46*u
    text(c, "COLOMBIA", cx, y, 46*u); y -= 44*u
    text(c, "4REAL" if lang == "en" else "DE VERDAD", cx, y, 40*u, "Sans-Bold", RED); y -= 30*u
    text(c, "Not the series. The country. Its good people." if lang == "en"
         else "No la serie. El país y su gente buena.", cx, y, 13.5*u)
    return y

def new_pdf(name, w, h, title):
    path = os.path.join(OUT, name)
    c = canvas.Canvas(path, pagesize=(w, h))
    c.setTitle(title); c.setAuthor("Colombia4real — sponsored by 3Metas")
    c.setSubject("Print-ready. CMYK vector, 0.125in bleed where applicable. " + SITE)
    return c, path

# ---------------------------------------------------------------- stickers
def round_sticker(who, lang="en"):
    trim = 3*inch; w = h = trim + 2*BLEED
    c, p = new_pdf(f"sticker-round-3in-{lang}-{who.lower()}.pdf", w, h, f"Colombia4real 3in round sticker {who}")
    bg(c, w, h, white)
    c.setFillColor(PAPER); c.circle(w/2, h/2, trim/2+BLEED, stroke=0, fill=1)
    invite_block(c, w/2, h-BLEED-14, trim*0.76, who, lang)
    flag_bar(c, w/2-trim*0.22, BLEED+30, trim*0.44, 8)
    text(c, "colombia4real.com", w/2, BLEED+14, 9)
    c.showPage(); c.save(); return p

def rect_sticker(lang):
    tw, th = 4*inch, 3*inch; w, h = tw+2*BLEED, th+2*BLEED
    who = "Parserito" if lang == "en" else "Parserita"
    c, p = new_pdf(f"sticker-rect-4x3in-{lang}.pdf", w, h, f"Colombia4real 4x3in sticker {lang}")
    bg(c, w, h); flag_bar(c, 0, h-14, w, 14)
    butterfly(c, BLEED+42, h/2+18, 30)
    cx = BLEED + 92 + (tw-92)/2
    text(c, who + ",", cx, h-BLEED-42, 27)
    text(c, "I invite you to know" if lang == "en" else "te invito a conocer", cx, h-BLEED-68, 15, "Sans")
    text(c, "COLOMBIA " + ("4REAL" if lang == "en" else "DE VERDAD"), cx, h-BLEED-100, 20)
    wrap(c, "Not the series. The country. Its good people." if lang == "en"
         else "No la serie. El país y su gente buena.", cx, h-BLEED-126, 12, tw-140)
    text(c, "colombia4real.com", cx, BLEED+20, 12)
    c.showPage(); c.save(); return p

def sticker_sheet(pagesize, label):
    w, h = pagesize
    c, p = new_pdf(f"sticker-sheet-{label}.pdf", w, h, f"Colombia4real sticker sheet {label}")
    bg(c, w, h, white)
    text(c, "Colombia4real — sticker sheet", w/2, h-36, 16)
    text(c, "Print on sticker paper, cut on the dashed guides. Free to share. colombia4real.com",
         w/2, h-52, 9.5, "Sans", MUTED)
    # two round invites
    for i, who in enumerate(["Parserito", "Parserita"]):
        cx = w*(0.27 + 0.46*i); cy = h-190; r = 92
        c.setFillColor(PAPER); c.circle(cx, cy, r, stroke=0, fill=1)
        c.setStrokeColor(MUTED); c.setDash(4, 4); c.setLineWidth(0.7); c.circle(cx, cy, r, stroke=1, fill=0); c.setDash()
        invite_block(c, cx, cy+r-14, r*1.42, who, "en")
    # phrase minis
    phrases = [("¿Salió a caballo?", "Were you born in a barn?"), ("No dar papaya", "Don't make it easy for trouble"),
               ("¡De una!", "Let's do it, right now"), ("A la orden", "At your service — happy to help"),
               ("¿Qué más?", "Hey, what's up?"), ("¡Ave María, pues!", "Oh my goodness, well!")]
    cols, bw, bh = 3, (w-72)/3, 92
    y0 = h-330
    for i, (ph, en) in enumerate(phrases):
        x = 36 + (i % cols)*bw; y = y0 - (i//cols)*(bh+14)
        c.setFillColor(PAPER); c.roundRect(x+4, y-bh, bw-8, bh, 14, stroke=0, fill=1)
        c.setStrokeColor(MUTED); c.setDash(4, 4); c.roundRect(x+4, y-bh, bw-8, bh, 14, stroke=1, fill=0); c.setDash()
        butterfly(c, x+bw/2, y-26, 15)
        text(c, ph, x+bw/2, y-58, 13.5)
        wrap(c, en, x+bw/2, y-74, 9, bw-24, "Sans", MUTED)
    # butterfly + flag strip stickers
    y = y0 - 2*(bh+14) - 8
    for i in range(4):
        cx = 36 + (w-72)*(i+0.5)/4
        c.setFillColor(PAPER); c.circle(cx, y-44, 42, stroke=0, fill=1)
        c.setStrokeColor(MUTED); c.setDash(4, 4); c.circle(cx, y-44, 42, stroke=1, fill=0); c.setDash()
        butterfly(c, cx, y-44, 30)
    flag_bar(c, 36, 34, w-72, 16)
    text(c, "Not the series. The country. Its good people. · Sponsored by 3Metas", w/2, 52, 9.5, "Sans", MUTED)
    c.showPage(); c.save(); return p

# ---------------------------------------------------------------- flyers
BACK = {
 "en": ("Meet the country", [
   ("Phrases by region", "How Colombians actually talk, with English and French twins and stickers."),
   ("Iconic people", "Scientists, musicians, athletes and courage — 28 and growing."),
   ("Recipes & animals", "Arepas to ajiaco; condors, morpho butterflies and glass frogs."),
   ("Kids & games", "Tejo, rana, the departamento map and riding Alto de Letras."),
   ("¡No jodas!", "The movie and series scenes that never happened here, corrected with receipts."),
   ("Say it back", "Gentle turnarounds for stereotype comments. No debate, an invitation."),
 ], "Scan to know Colombia 4real", "Open source — contribute phrases, facts, photos and code on GitHub (3MetasOS/colombia4real). Content rules: we decide, rights verified or not published.",
    "A project sponsored by 3Metas"),
 "es": ("Conoce el país", [
   ("Frases por región", "Cómo hablamos de verdad, con equivalentes en inglés y francés, y stickers."),
   ("Gente icónica", "Ciencia, música, deporte y coraje: 28 personas y creciendo."),
   ("Recetas y animales", "De la arepa al ajiaco; cóndores, mariposas morpho y ranas de cristal."),
   ("Niños y juegos", "Tejo, rana, el mapa de departamentos y subir el Alto de Letras."),
   ("¡No jodas!", "Las escenas de películas y series que nunca pasaron aquí, corregidas con pruebas."),
   ("Respóndeles", "Respuestas amables a los estereotipos. Sin debatir, una invitación."),
 ], "Escanea y conoce Colombia de verdad", "Código abierto: aporta frases, datos, fotos y código en GitHub (3MetasOS/colombia4real). Reglas: nosotros decidimos, derechos verificados o no se publica.",
    "Un proyecto patrocinado por 3Metas"),
}

def flyer(pagesize, label, lang, who):
    tw, th = pagesize; w, h = tw+2*BLEED, th+2*BLEED
    c, p = new_pdf(f"flyer-{label}-{lang}.pdf", w, h, f"Colombia4real flyer {label} {lang}")
    s = min(tw/612, th/792)  # scale vs Letter
    # front
    bg(c, w, h); flag_bar(c, 0, h-16*s-6, w, 16*s+6)
    butterfly(c, w-70*s, h-110*s, 34*s); butterfly(c, 62*s, 120*s, 24*s)
    y = invite_block(c, w/2, h-56*s, tw*0.86, who, lang)
    y -= 40*s
    wrap(c, "The world met Colombia through a cartel. Meet the country." if lang == "en"
         else "El mundo conoció a Colombia por un cartel. Conoce el país.",
         w/2, y, 17*s, tw*0.8, "Sans-Oblique")
    qr_block(c, w/2, BLEED+46*s, 86*s, "colombia4real.com", 12*s)
    c.showPage()
    # back
    title, items, scan, contrib, sponsor = BACK[lang]
    bg(c, w, h, CREAM); flag_bar(c, 0, 0, w, 12*s+4)
    text(c, title, w/2, h-BLEED-48*s, 32*s)
    butterfly(c, w-64*s, h-BLEED-52*s, 26*s)
    y = h-BLEED-96*s
    for head, body in items:
        c.setFillColor(YEL); c.circle(BLEED+44*s, y+4*s, 7*s, stroke=0, fill=1)
        c.setStrokeColor(INK); c.setLineWidth(0.8); c.circle(BLEED+44*s, y+4*s, 7*s, stroke=1, fill=0)
        c.setFont("Sans-Bold", 17*s); c.setFillColor(INK); c.drawString(BLEED+62*s, y, head); y -= 22*s
        # left-aligned wrapped body
        words, lines, cur = body.split(), [], ""
        for wd in words:
            t = (cur+" "+wd).strip()
            if pdfmetrics.stringWidth(t, "Sans", 13.5*s) <= tw-130*s: cur = t
            else: lines.append(cur); cur = wd
        if cur: lines.append(cur)
        c.setFont("Sans", 13.5*s); c.setFillColor(MUTED)
        for ln in lines: c.drawString(BLEED+62*s, y, ln); y -= 18*s
        y -= 16*s
    qr_block(c, w/2, max(BLEED+128*s, y-150*s), 88*s, scan, 11*s)
    wrap(c, contrib, w/2, BLEED+88*s, 10.5*s, tw*0.84, "Sans", MUTED)
    text(c, sponsor, w/2, BLEED+30*s, 11*s)
    c.showPage(); c.save(); return p

def handout(pagesize, label):
    tw, th = pagesize; w, h = tw+2*BLEED, th+2*BLEED
    c, p = new_pdf(f"handout-{label}-en.pdf", w, h, f"Colombia4real handout {label}")
    s = min(tw/612, th/396) if label == "half-letter" else min(tw/297, th/420)
    bg(c, w, h); flag_bar(c, 0, h-12, w, 12)
    if tw > th:  # half-letter landscape: invite left, QR right
        invite_block(c, w*0.38, h-30, tw*0.52, "Parserito", "en")
        qr_block(c, w*0.82, h/2-52, 92, "colombia4real.com", 11)
    else:
        y = invite_block(c, w/2, h-26, tw*0.9, "Parserito", "en")
        qr_block(c, w/2, BLEED+34, 62, "colombia4real.com", 10)
    c.showPage()
    bg(c, w, h, CREAM); flag_bar(c, 0, 0, w, 10)
    text(c, "Meet the country", w/2, h-BLEED-36, 20)
    wrap(c, "Phrases by region · iconic people · recipes · animals · kids games · "
            "¡No jodas! movie corrections · Say it back. Open source, sponsored by 3Metas.",
         w/2, h-BLEED-64, 11.5, tw*0.82, "Sans", MUTED)
    if tw > th:
        butterfly(c, w*0.24, h/2-44, 34)
        qr_block(c, w*0.62, BLEED+36, 76, "Scan — colombia4real.com", 10)
    else:
        qr_block(c, w/2, BLEED+44, 72, "Scan — colombia4real.com", 10)
    c.showPage(); c.save(); return p

# ---------------------------------------------------------------- magnets
def magnet(tw_in, th_in, lang):
    tw, th = tw_in*inch, th_in*inch; w, h = tw+2*BLEED, th+2*BLEED
    c, p = new_pdf(f"magnet-{tw_in}x{th_in}in-{lang}.pdf", w, h, f"Colombia4real magnet {tw_in}x{th_in} {lang}")
    bg(c, w, h); flag_bar(c, 0, h-10, w, 10)
    big = th_in >= 3
    butterfly(c, BLEED+ (40 if big else 32), h/2+4, 27 if big else 21)
    cx = BLEED + (80 if big else 62) + (tw-(80 if big else 62)- (86 if big else 66))/2
    who = "Parserito" if lang == "en" else "Parserita"
    text(c, who + ",", cx, h-BLEED-(34 if big else 26), 19 if big else 14)
    text(c, "I invite you to know" if lang == "en" else "te invito a conocer",
         cx, h-BLEED-(54 if big else 42), 11 if big else 8.5, "Sans")
    text(c, "COLOMBIA " + ("4REAL" if lang == "en" else "DE VERDAD"),
         cx, h-BLEED-(82 if big else 62), 14.5 if big else 11)
    wrap(c, "Not the series. The country. Its good people." if lang == "en"
         else "No la serie. El país y su gente buena.",
         cx, h-BLEED-(104 if big else 80), 9 if big else 7.5, tw-180 if big else tw-132)
    text(c, "colombia4real.com", cx, BLEED+14, 9.5 if big else 8)
    qr_block(c, w-BLEED-(40 if big else 30), BLEED+16, 62 if big else 44)
    c.showPage(); c.save(); return p

# ---------------------------------------------------------------- table tent
def table_tent(lang):
    tw, th = LETTER; w, h = tw+2*BLEED, th+2*BLEED
    c, p = new_pdf(f"table-tent-letter-{lang}.pdf", w, h, f"Colombia4real table tent {lang}")
    bg(c, w, h)
    # fold line
    c.setStrokeColor(MUTED); c.setDash(6, 5); c.line(0, h/2, w, h/2); c.setDash()
    text(c, "fold here / doblar aquí", w/2, h/2+8, 8, "Sans", MUTED)
    # front (bottom half)
    flag_bar(c, 0, BLEED, w, 12)
    y = invite_block(c, w/2, h/2-18, tw*0.46, "Parserito", lang)
    qr_block(c, w/2, BLEED+30, 54, "colombia4real.com", 11)
    # back (top half, rotated 180 so it reads from the other side)
    c.saveState(); c.translate(w/2, 3*h/4); c.rotate(180); c.translate(-w/2, -h/4)
    flag_bar(c, 0, BLEED, w, 12)
    y = invite_block(c, w/2, h/2-18, tw*0.46, "Parserita", lang)
    qr_block(c, w/2, BLEED+30, 54, "colombia4real.com", 11)
    c.restoreState()
    c.showPage(); c.save(); return p

README = """# Colombia4real — print kit

Stickers, flyers, magnets and a desk tent to order from any print shop
(Sticker Mule, Vistaprint, a local printer) for events and workspaces.
Free to print and share. Not the series. The country. Its good people.

**Domain note:** everything points to colombia4real.com. Confirm the domain
is live before a big print run — the QR codes go there.

## Files (trim size; PDFs include 0.125 in / 3.2 mm bleed on every side)

| File | Product | Trim |
|---|---|---|
| sticker-round-3in-en-parserito.pdf | round die-cut sticker | 3 x 3 in |
| sticker-round-3in-en-parserita.pdf | round die-cut sticker | 3 x 3 in |
| sticker-rect-4x3in-en.pdf | rounded-rectangle sticker | 4 x 3 in |
| sticker-rect-4x3in-es.pdf | rounded-rectangle sticker | 4 x 3 in |
| sticker-sheet-letter.pdf | sticker sheet, cut guides | US Letter |
| sticker-sheet-a4.pdf | sticker sheet, cut guides | A4 |
| flyer-letter-en.pdf | flyer front/back | US Letter |
| flyer-letter-es.pdf | flyer front/back | US Letter |
| flyer-a5-en.pdf | flyer front/back | A5 |
| handout-half-letter-en.pdf | event handout front/back | 8.5 x 5.5 in |
| handout-a6-en.pdf | event handout front/back | A6 |
| magnet-3.5x2in-en.pdf | fridge/workspace magnet | 3.5 x 2 in |
| magnet-4x3in-en.pdf | magnet | 4 x 3 in |
| magnet-4x3in-es.pdf | magnet | 4 x 3 in |
| table-tent-letter-en.pdf | fold-in-half desk tent | US Letter |
| table-tent-letter-es.pdf | fold-in-half desk tent | US Letter |

## How to order

1. Pick the product and the size that matches the file's trim size above.
2. Upload the PDF as-is. Do not let the shop "fit to page" or add margins —
   bleed is already included; text sits inside the safe margin.
3. Stickers: matte + weatherproof if they will live outdoors or on laptops.
   Round file = circle die-cut; rectangle file = rounded corners.
4. Flyers/handouts: double-sided, flip on long edge (Letter/A5) — front is
   page 1, back is page 2.
5. Magnets: choose the matching magnet size; QR is sized to scan at arm's
   length.
6. Sticker sheets and table tent print fine at home/office: sheet on sticker
   paper, cut on dashed guides; tent on card stock, fold on the dashed line.
7. Proof once: check the yellow, scan the QR, then order the batch.

## Colour and files

Vector PDFs, CMYK colour, fonts embedded. Colours are CMYK-friendly flag
colours; exact yellow/blue/red will shift slightly by printer and stock —
that is normal. QR codes link to https://colombia4real.com.

## Licence

Print these for events, classrooms, offices and community spaces, free.
Content is CC BY-SA 4.0 (code MIT). Selling them as merchandise needs the
maintainers' word first — open an issue at github.com/3MetasOS/colombia4real.
A project sponsored by 3Metas.
"""

def main():
    os.makedirs(PREV, exist_ok=True)
    files = []
    files += [round_sticker("Parserito"), round_sticker("Parserita")]
    files += [rect_sticker("en"), rect_sticker("es")]
    files += [sticker_sheet(LETTER, "letter"), sticker_sheet(A4, "a4")]
    files += [flyer(LETTER, "letter", "en", "Parserito"), flyer(LETTER, "letter", "es", "Parserita"),
              flyer(A5, "a5", "en", "Parserita")]
    files += [handout((8.5*inch, 5.5*inch), "half-letter"), handout(A6, "a6")]
    files += [magnet(3.5, 2, "en"), magnet(4, 3, "en"), magnet(4, 3, "es")]
    files += [table_tent("en"), table_tent("es")]
    with open(os.path.join(OUT, "PRINT-README.md"), "w") as f: f.write(README)
    # previews via pdftoppm (first page; flyer back too)
    for p in files:
        name = os.path.splitext(os.path.basename(p))[0]
        subprocess.run(["pdftoppm", "-png", "-r", "60", "-f", "1", "-l", "1", p,
                        os.path.join(PREV, name)], check=False, capture_output=True)
        if "flyer-letter-en" in name:
            subprocess.run(["pdftoppm", "-png", "-r", "60", "-f", "2", "-l", "2", p,
                            os.path.join(PREV, name + "-back")], check=False, capture_output=True)
    zpath = os.path.join(OUT, "colombia4real-print-kit.zip")
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for p in files: z.write(p, os.path.basename(p))
        z.write(os.path.join(OUT, "PRINT-README.md"), "PRINT-README.md")
    for p in files + [zpath]:
        print(os.path.basename(p), os.path.getsize(p)//1024, "KB")
    print("previews:", sorted(os.listdir(PREV)))

if __name__ == "__main__":
    main()
