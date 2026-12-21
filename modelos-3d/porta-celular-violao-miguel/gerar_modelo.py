"""Porta-celular e palhetas com violão — personalizado "Miguel" / @moldarte.3d.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
Gera: base.stl, violao.stl e montagem_preview.stl (todas as medidas em mm).
Requer: pip install trimesh manifold3d shapely mapbox_earcut matplotlib
"""
import math, os
import numpy as np
import trimesh
from trimesh import transformations as tf
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union
from shapely import affinity
from matplotlib.textpath import TextPath
from matplotlib.font_manager import FontProperties

OUT = os.path.dirname(os.path.abspath(__file__))
FONT = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
if not os.path.exists(FONT):
    FONT = None

# ---------------- parâmetros ----------------
NOME = "Miguel"
ASSINATURA = "@moldarte.3d"
W, D = 104.0, 78.0          # base: largura x profundidade
R_CANTO = 6.0
H1 = 14.0                   # altura do degrau frontal (apoio do celular)
H2 = 24.0                   # altura do degrau traseiro
Y_DEGRAU = 22.0             # onde começa o degrau traseiro
LABIO_D, LABIO_H = 4.0, 6.0 # lábio frontal que segura o celular
TILT = 15.0                 # inclinação do violão para trás (graus)
SLOT_Y = 34.0               # centro do encaixe do violão
ESP = 9.0                   # espessura do violão
TAB_W, TAB_L = 24.0, 10.0   # pino de encaixe do violão
FOLGA = 0.3
PALHETA_XS = [36.0, 41.0, 46.0]
PALHETA_W, PALHETA_Y0, PALHETA_Y1, PALHETA_PROF = 1.8, 30.0, 62.0, 9.0


def ext(poly, h, z0=0.0):
    if poly.geom_type == "MultiPolygon":
        m = trimesh.util.concatenate([trimesh.creation.extrude_polygon(p, h) for p in poly.geoms])
    else:
        m = trimesh.creation.extrude_polygon(poly, h)
    m.apply_translation([0, 0, z0])
    return m


def U(*ms):
    return trimesh.boolean.union(list(ms), engine="manifold")


def S(a, *bs):
    return trimesh.boolean.difference([a, *bs], engine="manifold")


def texto(s, altura):
    tp = TextPath((0, 0), s, size=altura,
                  prop=FontProperties(fname=FONT) if FONT else FontProperties(weight="bold"))
    geo = Polygon()
    for ring in tp.to_polygons(closed_only=True):
        if len(ring) >= 3:
            geo = geo.symmetric_difference(Polygon(ring).buffer(0))
    minx, miny, maxx, maxy = geo.bounds
    return affinity.translate(geo, -(minx + maxx) / 2, -(miny + maxy) / 2)


def rbox(x0, y0, x1, y1, r):
    return box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r, resolution=24)


# ---------------- violão (coordenadas locais: x largura, y comprimento, z espessura) ----------------
def catmull_rom(pts, n=12):
    pts = np.asarray(pts, float); out = []
    N = len(pts)
    for i in range(N):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % N], pts[(i + 2) % N]
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    return out


def contorno_violao():
    # meia silhueta de violão (lado direito), de baixo para cima
    meia = [(10, 1.2), (19, 4.5), (25, 10), (27.8, 18), (27.5, 26), (25, 33), (20.8, 39.5),
            (18.8, 45), (19.6, 50.5), (21.6, 56.5), (22, 62), (20.5, 68), (16, 73.5), (9, 76.8)]
    loop = [(0, 0)] + meia + [(0, 78)] + [(-x, y) for x, y in reversed(meia)]
    corpo = Polygon(catmull_rom(loop)).buffer(0)
    braco = box(-6.0, 74, 6.0, 133)
    cabeca = Polygon([(-7.5, 131), (7.5, 131), (9, 156), (6, 159), (0, 157.5), (-6, 159), (-9, 156)]).buffer(0.8, resolution=12)
    tarraxas = [Point(sx * 11.2, y).buffer(2.3, resolution=24) for sx in (-1, 1) for y in (137, 144, 151)]
    hastes = [box(-11.2, y - 0.9, 11.2, y + 0.9) for y in (137, 144, 151)]
    tab = box(-TAB_W / 2, -TAB_L, TAB_W / 2, 1.0)
    return corpo, unary_union([corpo, braco, cabeca, *tarraxas, *hastes, tab])


def violao():
    corpo, contorno = contorno_violao()
    g = U(ext(contorno.buffer(-0.4, resolution=8).buffer(0), 0.41), ext(contorno, ESP - 0.4, 0.4))  # chanfro 0,4 mm na 1ª camada
    topo = ESP
    cortes, add = [], []
    # boca + roseta
    cortes.append(ext(Point(0, 54).buffer(8.5, resolution=64), 3.0, topo - 2.5))
    cortes.append(ext(Point(0, 54).buffer(11.2, resolution=64).difference(Point(0, 54).buffer(10.0, resolution=64)), 1.0, topo - 0.6))
    # filete de borda (binding)
    cortes.append(ext(corpo.difference(corpo.buffer(-1.6)).difference(box(-30, -1, 30, 3)), 1.0, topo - 0.5))
    # escala (frets)
    y_nut, escala = 131.0, 120.0
    for n in range(1, 13):
        y = y_nut - escala * (1 - 2 ** (-n / 12))
        if y > 77.5:
            cortes.append(ext(box(-6.0, y - 0.3, 6.0, y + 0.3), 1.0, topo - 0.6))
    # fendas da cabeça (estilo violão clássico)
    for sx in (-1, 1):
        cortes.append(ext(rbox(sx * 1.4 if sx > 0 else -5.6, 134, 5.6 if sx > 0 else -1.4, 154, 1.5), 4.0, topo - 3.0))
    g = S(g, *cortes)
    # cavalete + rastilho
    add.append(ext(rbox(-12, 16, 12, 22, 2.0), 1.4, topo - 0.1))
    add.append(ext(box(-7.5, 20.2, 7.5, 21.0), 2.0, topo - 0.1))
    # pestana
    add.append(ext(box(-6.0, 130.6, 6.0, 131.8), 1.2, topo - 0.1))
    corpo_final = U(g, *add)
    # cordas: peça separada (laranja), apoiadas em cima do tampo, sem sobrepor o corpo
    cordas = []
    for i in range(6):
        xb = -6.25 + i * 2.5
        xn = -4.75 + i * 1.9
        cordas.append(ext(Polygon([(xb - 0.4, 20.6), (xb + 0.4, 20.6), (xn + 0.4, 131.2), (xn - 0.4, 131.2)]), 0.6, topo))
    cordas = S(U(*cordas), corpo_final)
    return corpo_final, cordas


def pose_violao():
    """Matriz que leva o violão local para a posição montada na base."""
    T0 = tf.translation_matrix([0, 0, -ESP / 2])
    R1 = tf.rotation_matrix(math.radians(90), [1, 0, 0])   # comprimento -> Z, frente -> -Y
    R2 = tf.rotation_matrix(math.radians(-TILT), [1, 0, 0])  # inclina para trás
    T1 = tf.translation_matrix([0, SLOT_Y, H2 + 1.4])  # +1.4: aresta traseira não afunda na base
    return T1 @ R2 @ R1 @ T0


# ---------------- base ----------------
def base():
    pegada = rbox(-W / 2, 0, W / 2, D, R_CANTO)
    b = U(ext(pegada.buffer(-0.5, resolution=16), 0.51), ext(pegada, H1 - 0.5, 0.5))  # chanfro 0,5 mm
    sup = pegada.intersection(box(-W, Y_DEGRAU, W, D * 2))
    b = U(b, ext(sup, H2 - H1, H1 - 0.01))
    labio = pegada.intersection(box(-W, -1, W, LABIO_D))
    b = U(b, ext(labio, LABIO_H, H1 - 0.01))
    # chanfro suave nas arestas superiores: arredondamento do degrau traseiro
    # nome em relevo na face frontal
    nome = texto(NOME, 13.0)
    nm = ext(nome, 1.2)
    nm.apply_transform(tf.rotation_matrix(math.radians(90), [1, 0, 0]))  # extrusão -> -Y
    nm.apply_translation([0, 0.0, (H1 + LABIO_H) / 2])
    cortes = []
    # encaixe do violão (folga)
    slot = trimesh.creation.box(extents=[TAB_W + 2 * FOLGA, TAB_L + 3, ESP + 2 * FOLGA])
    slot.apply_translation([0, -(TAB_L + 3) / 2 + 1.0, ESP / 2])  # local: y de -TAB_L-2 a +1, z de -folga..ESP+folga
    slot.apply_transform(pose_violao())
    cortes.append(slot)
    # fendas para palhetas
    for sx in (-1, 1):
        for x in PALHETA_XS:
            cortes.append(ext(rbox(sx * x - PALHETA_W / 2, PALHETA_Y0, sx * x + PALHETA_W / 2, PALHETA_Y1, 0.85), PALHETA_PROF + 1, H2 - PALHETA_PROF))
    # assinatura gravada na face inferior (espelhada para ler olhando por baixo)
    ass = affinity.scale(texto(ASSINATURA, 8.0), xfact=-1, origin=(0, 0))
    ass = affinity.translate(ass, 0, D * 0.55)
    cortes.append(ext(ass, 1.6, -1.0))  # 0,6 mm de profundidade
    return S(b, *cortes), nm


if __name__ == "__main__":
    import exportar_3mf
    v, cordas = violao()
    bs, nome = base()
    pv = pose_violao()
    v.export(os.path.join(OUT, "violao.stl"))
    cordas.export(os.path.join(OUT, "violao_cordas.stl"))
    bs.export(os.path.join(OUT, "base.stl"))
    nome.export(os.path.join(OUT, "base_nome.stl"))
    vm, cm = v.copy(), cordas.copy()
    vm.apply_transform(pv); cm.apply_transform(pv)
    trimesh.util.concatenate([bs, nome, vm, cm]).export(os.path.join(OUT, "montagem_preview.stl"))
    for n, m in (("base", bs), ("nome", nome), ("violao", v), ("cordas", cordas)):
        print(n, "watertight", m.is_watertight, "dims", np.round(m.extents, 1), "vol cm3", round(m.volume / 1000, 2))
    print("colisão violão x base (mm3):", round(trimesh.boolean.intersection([bs, vm], engine="manifold").volume, 2))
    print("sobreposição nome x base (mm3):", round(trimesh.boolean.intersection([bs, nome], engine="manifold").volume, 3))
    print("sobreposição cordas x violão (mm3):", round(trimesh.boolean.intersection([v, cordas], engine="manifold").volume, 3))
    exportar_3mf.exportar(os.path.join(OUT, "porta-celular-violao-miguel.3mf"), bs, nome, v, cordas, os.path.join(OUT, "miniatura_placa.png"))
