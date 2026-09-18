'use client';

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

/**
 * Reordenação de listas por arraste — só pela alça.
 *
 * Substitui o drag and drop nativo do HTML5, que tinha três problemas:
 * - `draggable` no item impedia selecionar texto nos campos dentro dele;
 * - não funciona em tela de toque;
 * - não tem alternativa por teclado.
 *
 * Aqui o arraste usa pointer events (mouse, toque e caneta) e as setas
 * ↑/↓ movem o item quando a alça está focada.
 */
export function useSortable(count: number, onMove: (from: number, to: number) => void) {
  const items = useRef<(HTMLElement | null)[]>([]);
  const [drag, setDrag] = useState<{ from: number; to: number } | null>(null);

  function targetIndex(from: number, clientY: number): number {
    for (let i = 0; i < count; i += 1) {
      const el = items.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (clientY < rect.top + rect.height / 2) {
        return i > from ? i - 1 : i;
      }
    }
    return count - 1;
  }

  function itemRef(index: number) {
    return (el: HTMLElement | null) => {
      items.current[index] = el;
    };
  }

  function handleProps(index: number) {
    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': 'Arrastar para reordenar (setas para cima e para baixo também movem)',
      style: { touchAction: 'none' as const },
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        setDrag({ from: index, to: index });
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (!drag || drag.from !== index) return;
        const to = targetIndex(drag.from, event.clientY);
        if (to !== drag.to) setDrag({ from: drag.from, to });
      },
      onPointerUp: () => {
        if (drag && drag.from !== drag.to) onMove(drag.from, drag.to);
        setDrag(null);
      },
      onPointerCancel: () => setDrag(null),
      onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === 'ArrowUp' && index > 0) {
          event.preventDefault();
          onMove(index, index - 1);
        } else if (event.key === 'ArrowDown' && index < count - 1) {
          event.preventDefault();
          onMove(index, index + 1);
        }
      },
    };
  }

  /** Estado visual de cada item durante o arraste. */
  function itemState(index: number): 'dragging' | 'target' | 'idle' {
    if (!drag) return 'idle';
    if (drag.from === index) return 'dragging';
    if (drag.to === index) return 'target';
    return 'idle';
  }

  return { itemRef, handleProps, itemState, dragging: drag !== null };
}
