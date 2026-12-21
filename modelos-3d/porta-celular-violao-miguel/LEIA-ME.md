# Porta-celular e palhetas — Violão "Miguel" (@moldarte.3d)

Modelo original inspirado no conceito "guitar phone and pick holder", trocando a guitarra por um **violão**.

## Arquivo principal: `porta-celular-violao-miguel.3mf`
Abra no **Bambu Studio** ou **OrcaSlicer** (também abre no PrusaSlicer/Cura, só a geometria). Já vem:
- as 2 peças na placa (256 × 256 mm), orientadas para imprimir **sem suporte**;
- as cores definidas por parte:

| Slot de filamento | Cor | Partes |
|---|---|---|
| 1 | Branco | Base |
| 2 | Preto | Nome "Miguel" + corpo do violão |
| 3 | Laranja | Cordas do violão |

- configurações por objeto: camada 0,2 mm, giroide, 5 camadas de topo e 4 de fundo, sem suporte e sem brim. A base usa 3 paredes e 15% de preenchimento; o violão, 4 paredes e 20%.

Ao abrir, coloque nos slots 1/2/3 do AMS os filamentos branco, preto e laranja (as cores do slot vêm do seu perfil, não do arquivo).

**Sem AMS (uma cor só):** no violão, adicione uma troca de filamento (M600 / "pausa") na camada de **9,0 mm**, trocando de preto para laranja. As cordas, a pestana e o topo do cavalete saem laranja. Na base, imprima tudo branco e pinte o nome, ou troque a cor em 1 só peça.

## Otimizações de impressão
- Chanfro de 0,5 mm (base) e 0,4 mm (violão) na 1ª camada, contra "pé de elefante" (o encaixe não fica apertado).
- Cordas de 0,8 mm de largura × 0,6 mm (3 camadas), para bico de 0,4 mm.
- Nome "Miguel" como peça separada, encostado na frente da base (sem sobreposição), 1,2 mm de relevo.
- @moldarte.3d gravado 0,6 mm na face de baixo, espelhado para ler ao virar a peça.
- Encaixe do violão com folga de 0,3 mm e inclinação de 15°.

## Outros arquivos
`base.stl`, `base_nome.stl`, `violao.stl`, `violao_cordas.stl` (peças separadas), `montagem_preview.stl` (só para ver montado), `gerar_modelo.py` + `exportar_3mf.py` (regeram tudo: `python3 gerar_modelo.py`).
