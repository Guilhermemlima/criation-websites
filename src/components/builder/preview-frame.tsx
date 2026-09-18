'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Monitor,
  RotateCw,
  Smartphone,
  Tablet,
} from 'lucide-react';
import type { SiteData } from '@/site/types';
import { cn } from '@/lib/utils';
import { PREVIEW_MESSAGE, PREVIEW_READY } from './live-preview';

export type Device = 'desktop' | 'tablet' | 'mobile';

const DEVICES: { id: Device; label: string; width: number; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', width: 0, icon: Monitor },
  { id: 'tablet', label: 'Tablet', width: 834, icon: Tablet },
  { id: 'mobile', label: 'Mobile', width: 390, icon: Smartphone },
];

export function PreviewFrame({
  projectId,
  site,
  device,
  onDeviceChange,
}: {
  /** O id nunca muda; o slug pode ser editado e ainda não estar salvo. */
  projectId: string;
  site: SiteData;
  device: Device;
  onDeviceChange: (device: Device) => void;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [available, setAvailable] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  const config = DEVICES.find((d) => d.id === device) ?? DEVICES[0];

  /* O iframe avisa quando está pronto para receber dados. */
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      if ((event.data as { type?: string })?.type === PREVIEW_READY) setReady(true);
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  /* Cada alteracao vira uma mensagem — sem reload, sem perder a rolagem. */
  useEffect(() => {
    if (!ready) return;
    frameRef.current?.contentWindow?.postMessage(
      { type: PREVIEW_MESSAGE, site },
      window.location.origin,
    );
  }, [site, ready]);

  /* Escala o dispositivo quando não cabe na área disponível. */
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setAvailable(entry.contentRect.width);
    });
    observer.observe(element);
    setAvailable(element.clientWidth);
    return () => observer.disconnect();
  }, []);

  const reload = useCallback(() => {
    setReady(false);
    setReloadKey((key) => key + 1);
  }, []);

  const fullscreen = useCallback(() => {
    const element = stageRef.current;
    if (!element) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void element.requestFullscreen?.();
  }, []);

  const width = config.width;
  const scale = width && available ? Math.min(1, (available - 32) / width) : 1;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-panel px-3">
        <div
          className="flex items-center gap-0.5 rounded-[10px] bg-line-soft p-0.5"
          role="group"
          aria-label="Tamanho da tela"
        >
          {DEVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onDeviceChange(item.id)}
              aria-pressed={device === item.id}
              title={item.label}
              className={cn(
                'flex h-7.5 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors',
                device === item.id
                  ? 'bg-panel text-ink shadow-card'
                  : 'text-ink-faint hover:text-ink',
              )}
            >
              <item.icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-[0.6875rem] text-ink-faint tabular-nums md:inline">
            {width ? `${width}px` : 'fluido'}
            {scale < 1 ? ` · ${Math.round(scale * 100)}%` : ''}
          </span>
          <button
            type="button"
            onClick={reload}
            title="Recarregar preview"
            aria-label="Recarregar preview"
            className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-line-soft hover:text-ink"
          >
            <RotateCw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={fullscreen}
            title="Tela cheia"
            aria-label="Tela cheia"
            className="grid h-8 w-8 place-items-center rounded-lg text-ink-soft hover:bg-line-soft hover:text-ink"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="preview-canvas flex min-h-0 flex-1 justify-center overflow-auto p-4"
      >
        <div
          className="h-full bg-white shadow-float transition-[width] duration-300"
          style={
            width
              ? {
                  width,
                  minWidth: width,
                  transform: scale < 1 ? `scale(${scale})` : undefined,
                  transformOrigin: 'top center',
                  height: scale < 1 ? `${100 / scale}%` : '100%',
                  borderRadius: 14,
                  overflow: 'hidden',
                }
              : { width: '100%', borderRadius: 10, overflow: 'hidden' }
          }
        >
          <iframe
            key={reloadKey}
            ref={frameRef}
            src={`/preview/${projectId}`}
            title="Preview do site"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
