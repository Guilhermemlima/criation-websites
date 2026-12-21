"""Exporta um 3MF pronto para Bambu Studio / OrcaSlicer (abre também no PrusaSlicer/Cura).
Placa 256 x 256 mm, peças já orientadas, cores por parte e configurações por objeto.
Filamentos: 1 = branco (base) · 2 = preto (nome + violão) · 3 = laranja (cordas)
"""
import os, zipfile, uuid
import numpy as np

CFG_COMUM = {
    "layer_height": "0.2",
    "wall_loops": "3",
    "top_shell_layers": "5",
    "bottom_shell_layers": "4",
    "sparse_infill_pattern": "gyroid",
    "enable_support": "0",
    "brim_type": "no_brim",
    "seam_position": "back",
}
CFG_BASE = dict(CFG_COMUM, sparse_infill_density="15%")
CFG_VIOLAO = dict(CFG_COMUM, sparse_infill_density="20%", wall_loops="4")


def _mesh_xml(oid, name, m):
    v = "\n".join(f'     <vertex x="{x:.4f}" y="{y:.4f}" z="{z:.4f}"/>' for x, y, z in m.vertices)
    t = "\n".join(f'     <triangle v1="{a}" v2="{b}" v3="{c}"/>' for a, b, c in m.faces)
    return (f'  <object id="{oid}" name="{name}" type="model" p:UUID="{uuid.uuid4()}">\n   <mesh>\n    <vertices>\n{v}\n    </vertices>\n'
            f'    <triangles>\n{t}\n    </triangles>\n   </mesh>\n  </object>\n')


def exportar(caminho, base, nome, violao, cordas, miniatura=None):
    if miniatura and not os.path.exists(miniatura):
        miniatura = None
    # cada peça: (nome_objeto, [(nome_parte, malha, filamento)], cfg, posição XY do centro na placa)
    pecas = [
        ("Base Miguel", [("base", base, 1), ("nome Miguel", nome, 2)], CFG_BASE, (72.0, 128.0)),
        ("Violao", [("corpo do violao", violao, 2), ("cordas", cordas, 3)], CFG_VIOLAO, (185.0, 128.0)),
    ]
    objs_xml, build_xml, cfg_xml, plate_xml = [], [], [], []
    oid = 1
    for nome_obj, partes, cfg, (cx, cy) in pecas:
        todas = np.vstack([p[1].vertices for p in partes])
        lo, hi = todas.min(0), todas.max(0)
        desloc = np.array([-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2]])  # centra e apoia em z=0
        ids = []
        for nome_parte, m, _ in partes:
            mm = m.copy(); mm.apply_translation(desloc)
            objs_xml.append(_mesh_xml(oid, nome_parte, mm)); ids.append(oid); oid += 1
        pai = oid; oid += 1
        comps = "\n".join(f'    <component objectid="{i}" p:UUID="{uuid.uuid4()}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>' for i in ids)
        objs_xml.append(f'  <object id="{pai}" name="{nome_obj}" type="model" p:UUID="{uuid.uuid4()}">\n   <components>\n{comps}\n   </components>\n  </object>\n')
        build_xml.append(f'  <item objectid="{pai}" p:UUID="{uuid.uuid4()}" transform="1 0 0 0 1 0 0 0 1 {cx:.3f} {cy:.3f} 0"/>')
        meta = "\n".join(f'    <metadata key="{k}" value="{v}"/>' for k, v in cfg.items())
        parts = "\n".join(
            f'    <part id="{i}" subtype="normal_part">\n      <metadata key="name" value="{p[0]}"/>\n'
            f'      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>\n      <metadata key="extruder" value="{p[2]}"/>\n    </part>'
            for i, p in zip(ids, partes))
        cfg_xml.append(f'  <object id="{pai}">\n    <metadata key="name" value="{nome_obj}"/>\n    <metadata key="extruder" value="{partes[0][2]}"/>\n{meta}\n{parts}\n  </object>')
        plate_xml.append(f'    <model_instance>\n      <metadata key="object_id" value="{pai}"/>\n      <metadata key="instance_id" value="0"/>\n      <metadata key="identify_id" value="{100 + pai}"/>\n    </model_instance>')

    model = ('<?xml version="1.0" encoding="UTF-8"?>\n'
             '<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '
             'xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" '
             'xmlns:p="http://schemas.microsoft.com/3dmanufacturing/production/2015/06" requiredextensions="p">\n'
             ' <metadata name="Application">BambuStudio-02.00.00.00</metadata>\n'
             ' <metadata name="BambuStudio:3mfVersion">1</metadata>\n'
             ' <metadata name="Title">Porta-celular Violao - Miguel</metadata>\n'
             ' <metadata name="Designer">@moldarte.3d</metadata>\n'
             ' <metadata name="Description">Porta-celular e palhetas com violao. Filamento 1 branco (base), 2 preto (nome e violao), 3 laranja (cordas).</metadata>\n'
             ' <resources>\n' + "".join(objs_xml) + ' </resources>\n'
             f' <build p:UUID="{uuid.uuid4()}">\n' + "\n".join(build_xml) + '\n </build>\n</model>\n')
    model_cfg = ('<?xml version="1.0" encoding="UTF-8"?>\n<config>\n' + "\n".join(cfg_xml) +
                 '\n  <plate>\n    <metadata key="plater_id" value="1"/>\n    <metadata key="plater_name" value="Violao Miguel"/>\n'
                 '    <metadata key="locked" value="false"/>\n' +
                 ('    <metadata key="thumbnail_file" value="Metadata/plate_1.png"/>\n' if miniatura else '') +
                 "\n".join(plate_xml) + '\n  </plate>\n</config>\n')
    ct = ('<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\n'
          ' <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\n'
          ' <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>\n'
          ' <Default Extension="png" ContentType="image/png"/>\n'
          ' <Default Extension="config" ContentType="text/xml"/>\n</Types>\n')
    rels = ('<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n'
            ' <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>\n' +
            (' <Relationship Target="/Metadata/plate_1.png" Id="rel-2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail"/>\n' if miniatura else '') +
            '</Relationships>\n')
    with zipfile.ZipFile(caminho, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", ct)
        z.writestr("_rels/.rels", rels)
        z.writestr("3D/3dmodel.model", model)
        z.writestr("Metadata/model_settings.config", model_cfg)
        if miniatura and os.path.exists(miniatura):
            z.write(miniatura, "Metadata/plate_1.png")
    print("3MF salvo:", caminho, round(os.path.getsize(caminho) / 1e6, 2), "MB")
