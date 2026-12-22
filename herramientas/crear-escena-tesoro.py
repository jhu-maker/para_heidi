import math, random, sys
from PIL import Image, ImageFilter, ImageDraw, ImageStat, ImageChops, ImageEnhance

D = sys.argv[1]  # carpeta imagenes
random.seed(4)
bg = Image.open(D + "/fondo-playa-palmera.jpg").convert("RGB")
W, H = bg.size


def mascara_color(im, fn, poligono=None, cierre=0, apertura=0, blur=1.5):
    px = im.get_flattened_data()
    m = Image.new("L", im.size)
    m.putdata([255 if fn(p) else 0 for p in px])
    if apertura:
        m = m.filter(ImageFilter.MinFilter(apertura)).filter(ImageFilter.MaxFilter(apertura))
    if cierre:
        m = m.filter(ImageFilter.MaxFilter(cierre)).filter(ImageFilter.MinFilter(cierre))
    if poligono:
        p = Image.new("L", im.size, 0)
        ImageDraw.Draw(p).polygon(poligono, fill=255)
        m = ImageChops.multiply(m, p)
    if blur:
        m = m.filter(ImageFilter.GaussianBlur(blur))
    return m


def transferir(src, ref_box, src_mask=None, fuerza=1.0):
    """Ajusta media y contraste de src para que combine con la zona ref_box del fondo."""
    ref = bg.crop(ref_box)
    sm, ss = ImageStat.Stat(src, src_mask).mean, ImageStat.Stat(src, src_mask).stddev
    rm, rs = ImageStat.Stat(ref).mean, ImageStat.Stat(ref).stddev
    bandas = []
    for i, b in enumerate(src.split()):
        k = (rs[i] / max(ss[i], 1)) * fuerza + (1 - fuerza)
        mt = rm[i] * fuerza + sm[i] * (1 - fuerza)
        bandas.append(b.point(lambda v, k=k, s=sm[i], m=mt: max(0, min(255, int((v - s) * k + m)))))
    return Image.merge("RGB", bandas)


def tono(src, ref_box, mezcla):
    """Mezcla suave del color medio del fondo (ilumina igual que la escena)."""
    rm = ImageStat.Stat(bg.crop(ref_box)).mean
    capa = Image.new("RGB", src.size, tuple(int(v) for v in rm))
    return Image.blend(src, capa, mezcla)


def sombra(cx, cy, rx, ry, fuerza=110, blur=14):
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=fuerza)
    m = m.filter(ImageFilter.GaussianBlur(blur))
    oscuro = ImageEnhance.Brightness(bg).enhance(0.55)
    bg.paste(oscuro, (0, 0), m)


def pegar(im, mask, x, y):
    bg.paste(im, (int(x), int(y)), mask)


# ---------- Sol (en el cielo, arriba a la izquierda) ----------
def sol(cx, cy):
    global bg
    base = Image.radial_gradient("L")  # 0 centro, 255 borde
    for radio, alfa, color, gamma in [(620, 0.38, (255, 226, 236), 2.4), (240, 0.75, (255, 240, 236), 2.0), (95, 1.0, (255, 252, 246), 3.2), (40, 1.0, (255, 255, 255), 1.0)]:
        g = base.resize((radio * 2, radio * 2), Image.BICUBIC)
        g = g.point(lambda v, a=alfa, gm=gamma: int(255 * a * max(0, 1 - v / 255) ** gm))
        capa = Image.new("RGB", (W, H), (0, 0, 0))
        capa.paste(Image.new("RGB", g.size, color), (cx - radio, cy - radio), g)
        bg = ImageChops.screen(bg, capa)
    # rayos muy suaves
    rayos = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(rayos)
    for i in range(18):
        a = i / 18 * math.tau + 0.13
        l = 230 + (i % 3) * 70
        d.polygon([(cx, cy), (cx + math.cos(a - 0.025) * l, cy + math.sin(a - 0.025) * l), (cx + math.cos(a + 0.025) * l, cy + math.sin(a + 0.025) * l)], fill=60)
    rayos = rayos.filter(ImageFilter.GaussianBlur(9))
    capa = Image.new("RGB", (W, H), (0, 0, 0))
    capa.paste(Image.new("RGB", (W, H), (255, 236, 240)), (0, 0), rayos)
    bg = ImageChops.screen(bg, capa)


sol(300, 215)

# ---------- Perrito caminando en el agua (orilla izquierda) ----------
perro = Image.open(D + "/perro-olas.jpg").convert("RGB")
# silueta completa del perro trazada a mano (cabeza, orejas, cuerpo y patas delanteras)
SILUETA = [(388, 46), (430, 52), (470, 72), (492, 38), (540, 20), (600, 16), (622, 6), (668, 2), (702, 14), (716, 40),
           (708, 70), (714, 120), (718, 180), (708, 230), (716, 270), (712, 330), (704, 400), (692, 460), (688, 500),
           (690, 545), (682, 575), (650, 586), (618, 578), (602, 550), (596, 520), (565, 528), (540, 548), (515, 590),
           (506, 650), (508, 715), (504, 750), (474, 752), (458, 712), (448, 640), (438, 575), (420, 505), (392, 440),
           (362, 380), (346, 320), (346, 262), (358, 210), (382, 170), (418, 144), (452, 132), (444, 108), (420, 80)]
mp = Image.new("L", perro.size, 0)
ImageDraw.Draw(mp).polygon(SILUETA, fill=255)
mp = mp.filter(ImageFilter.GaussianBlur(2.2))
perro = transferir(perro, (300, 620, 700, 760), mp, fuerza=0.1)
perro = tono(perro, (300, 620, 700, 760), 0.04)
pw = 236
ph = int(perro.height * pw / perro.width)
perro_s = perro.resize((pw, ph), Image.LANCZOS)
mp_s = mp.resize((pw, ph), Image.LANCZOS)
# recorte: solo la parte del perro
bbox = mp_s.getbbox()
perro_s, mp_s = perro_s.crop(bbox), mp_s.crop(bbox)
# las patas se pierden en el agua: desvanecer abajo
fade = Image.linear_gradient("L").resize(mp_s.size)
fade = fade.point(lambda v: 255 if v < 200 else int(255 * max(0, (255 - v) / 55)))
mp_s = ImageChops.multiply(mp_s, fade)
dx, dy = 450, 768 - mp_s.height
sombra(dx + mp_s.width // 2, 762, 70, 12, 70, 10)
pegar(perro_s, mp_s, dx, dy)
# ondas del agua alrededor de las patas
ondas = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(ondas)
for r in (34, 58, 84):
    d.ellipse((dx + mp_s.width // 2 - r, 752 - r * 0.22, dx + mp_s.width // 2 + r, 752 + r * 0.22), outline=150 - r, width=3)
ondas = ondas.filter(ImageFilter.GaussianBlur(1.6))
bg.paste(Image.new("RGB", (W, H), (236, 240, 238)), (0, 0), ondas)
ZONA_PERRO = (dx, dy, mp_s.width, mp_s.height)

# ---------- Peonía caída sobre la arena ----------
pe = Image.open(D + "/peonia-coral.jpg").convert("RGB")
polp = [(40, 260), (90, 200), (250, 70), (480, 50), (650, 80), (800, 210), (805, 330), (700, 600), (560, 720), (300, 725), (100, 640), (45, 430)]
mpe = mascara_color(pe, lambda p: (p[0] > 150 and p[0] - p[1] > 28 and p[0] > p[2]) or (p[0] > 200 and p[1] > 170 and p[2] < 200 and p[1] - p[2] > 10), polp, cierre=25, apertura=5, blur=1.4)
_c = Image.new('L', pe.size, 0); ImageDraw.Draw(_c).ellipse((230, 170, 660, 580), fill=255)
mpe = ImageChops.lighter(mpe, _c.filter(ImageFilter.GaussianBlur(6)))
pe = ImageEnhance.Color(tono(pe, (1500, 900, 1800, 1050), 0.12)).enhance(0.88)
pw = 150
ph = int(pe.height * pw / pe.width * 0.78)  # un poco aplastada: está tendida en el suelo
pe_s = pe.resize((pw, ph), Image.LANCZOS).rotate(-14, Image.BICUBIC, expand=True)
mpe_s = mpe.resize((pw, ph), Image.LANCZOS).rotate(-14, Image.BICUBIC, expand=True)
bb = mpe_s.getbbox(); pe_s, mpe_s = pe_s.crop(bb), mpe_s.crop(bb)
px0, py0 = 1590, 905
sombra(px0 + mpe_s.width // 2 + 12, py0 + mpe_s.height - 10, mpe_s.width // 2 + 4, 18, 165, 8)
pegar(pe_s, mpe_s, px0, py0)
# tallo
ZONA_PEONIA = (px0, py0, mpe_s.width, mpe_s.height)

# ---------- Castillo de arena ----------
ca = Image.open(D + "/castillo-arena.jpg").convert("RGB").crop((20, 120, 1110, 660))
ref_castillo = (200, 1000, 700, 1200)
ca = transferir(ca, ref_castillo, None, fuerza=0.92)
cw = 430
chh = int(ca.height * cw / ca.width)
ca = ca.resize((cw, chh), Image.LANCZOS)
mca = Image.new("L", ca.size, 0)
ImageDraw.Draw(mca).ellipse((22, 18, cw - 22, chh - 10), fill=255)
mca = mca.filter(ImageFilter.GaussianBlur(26))
cx0, cy0 = 205, 985
pegar(ca, mca, cx0, cy0)
ZONA_CASTILLO = (cx0 + 40, cy0 + 30, cw - 80, chh - 60)

# ---------- Conchitas sueltas en la arena ----------
co = Image.open(D + "/conchas.jpg").convert("RGB")
conchas = [  # centro, semiejes, ángulo, tamaño final, posición final
    ((205, 765), (150, 150), 0, 62, (1548, 1188)),
    ((1005, 228), (128, 58), -23, 70, (1640, 1225)),
    ((412, 348), (84, 60), 15, 40, (1596, 1262)),
    ((845, 785), (92, 56), 35, 46, (1700, 1180)),
    ((1022, 388), (112, 48), 45, 50, (1515, 1255)),
]
zx = []
for (cx, cy), (ax, ay), ang, tam, (fx, fy) in conchas:
    r = max(ax, ay) + 6
    c = co.crop((cx - r, cy - r, cx + r, cy + r))
    m = Image.new("L", c.size, 0)
    md = ImageDraw.Draw(m)
    # elipse rotada
    pts = []
    for i in range(48):
        t = i / 48 * math.tau
        x, y = ax * 0.84 * math.cos(t), ay * 0.82 * math.sin(t)
        a = math.radians(ang)
        pts.append((r + x * math.cos(a) - y * math.sin(a), r + x * math.sin(a) + y * math.cos(a)))
    md.polygon(pts, fill=255)
    c = ImageEnhance.Color(tono(c, (1450, 1150, 1800, 1300), 0.2)).enhance(0.8)
    s = tam / (2 * r) * 2
    nw = max(8, int(c.width * s))
    nh = max(6, int(c.height * s * 0.8))
    rot = random.randint(-40, 40)
    c2 = c.resize((nw, nh), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True)
    m2 = m.resize((nw, nh), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    sombra(fx + c2.width // 2 + 4, fy + c2.height // 2 + 5, int(c2.width * 0.42), int(c2.height * 0.3), 120, 3)
    pegar(c2, m2, fx, fy)
    zx.append((fx, fy, fx + c2.width, fy + c2.height))
ZONA_CONCHAS = (min(z[0] for z in zx), min(z[1] for z in zx), max(z[2] for z in zx) - min(z[0] for z in zx), max(z[3] for z in zx) - min(z[1] for z in zx))

# ---------- X marcada en la arena, junto al castillo ----------
xc, yc = 745, 1205
surco = Image.new("L", (W, H), 0)
luz = Image.new("L", (W, H), 0)
ds, dl = ImageDraw.Draw(surco), ImageDraw.Draw(luz)
for (x1, y1, x2, y2) in [(-62, -26, 60, 28), (58, -27, -60, 27)]:
    pts = []
    for i in range(14):
        t = i / 13
        pts.append((xc + x1 + (x2 - x1) * t + random.uniform(-2.5, 2.5), yc + y1 + (y2 - y1) * t + random.uniform(-2, 2)))
    ds.line(pts, fill=190, width=13, joint="curve")
    dl.line([(x, y - 7) for x, y in pts], fill=120, width=4, joint="curve")
surco = surco.filter(ImageFilter.GaussianBlur(2.2))
luz = luz.filter(ImageFilter.GaussianBlur(2))
bg.paste(ImageEnhance.Brightness(bg).enhance(0.6), (0, 0), surco)
bg.paste(ImageEnhance.Brightness(bg).enhance(1.18), (0, 0), luz)
ZONA_X = (xc - 75, yc - 40, 150, 80)

# grano fotográfico uniforme para que todo parezca una sola toma
ruido = Image.effect_noise((W, H), 10).convert("L")
ruido = ruido.point(lambda v: 128 + (v - 128) // 3)
bg = ImageChops.add(bg, Image.merge("RGB", [ruido] * 3), 1, -128)

bg.save(D + "/escena-tesoro.jpg", quality=88, optimize=True, progressive=True)


def pct(z):
    x, y, w, h = z
    return {"x": round(x / W * 100, 2), "y": round(y / H * 100, 2), "w": round(w / W * 100, 2), "h": round(h / H * 100, 2)}


print({"perro": pct(ZONA_PERRO), "peonia": pct(ZONA_PEONIA), "castillo": pct(ZONA_CASTILLO), "concha": pct(ZONA_CONCHAS), "x": pct(ZONA_X), "sol": pct((300 - 110, 215 - 110, 220, 220))})
