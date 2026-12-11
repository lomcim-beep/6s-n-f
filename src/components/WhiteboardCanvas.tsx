import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Highlighter, PenTool, RotateCcw, Trash2, X } from 'lucide-react';

interface StrokePoint {
  x: number;
  y: number;
}

interface Stroke {
  points: StrokePoint[];
  color: string;
  width: number;
  isHighlighter: boolean;
  isEraser: boolean;
}

interface WhiteboardCanvasProps {
  active: boolean;
  onClose: () => void;
  isDark: boolean;
}

const PEN_COLORS = [
  { id: 'crimson', label: 'Kırmızı', hex: '#DC2626' },
  { id: 'cobalt', label: 'Mavi', hex: '#2563EB' },
  { id: 'emerald', label: 'Yeşil', hex: '#059669' },
  { id: 'amber', label: 'Sarı', hex: '#F59E0B' },
  { id: 'ink', label: 'Siyah/Beyaz', hex: 'INK' },
];

export const WhiteboardCanvas: React.FC<WhiteboardCanvasProps> = ({
  active,
  onClose,
  isDark,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const currentStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);

  const [tool, setTool] = useState<'pen' | 'highlighter' | 'eraser'>('pen');
  const [colorChoice, setColorChoice] = useState<string>('#DC2626');
  const [strokeWidth, setStrokeWidth] = useState<number>(4);

  const resolveColor = (hex: string) => {
    if (hex === 'INK') {
      return isDark ? '#F8FAFC' : '#0F172A';
    }
    return hex;
  };

  const redraw = (allStrokes: Stroke[], activeStroke: Stroke | null = null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const drawOne = (s: Stroke) => {
      if (s.points.length < 1) return;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (s.isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = s.width * 5;
      } else if (s.isHighlighter) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.32;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width * 4.5;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
      }

      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        const prev = s.points[i - 1];
        const curr = s.points[i];
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
      }
      const last = s.points[s.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    };

    allStrokes.forEach(drawOne);
    if (activeStroke) drawOne(activeStroke);
  };

  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      redraw(strokes, currentStrokeRef.current);
    };
    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, [strokes]);

  useEffect(() => {
    redraw(strokes);
  }, [strokes, isDark]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    currentStrokeRef.current = {
      points: [pt],
      color: resolveColor(colorChoice),
      width: strokeWidth,
      isHighlighter: tool === 'highlighter',
      isEraser: tool === 'eraser',
    };
    redraw(strokes, currentStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active || !isDrawingRef.current || !currentStrokeRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pt = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    currentStrokeRef.current.points.push(pt);
    redraw(strokes, currentStrokeRef.current);
  };

  const finishStroke = () => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = currentStrokeRef.current;
    currentStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setStrokes([]);
  };

  if (!active && strokes.length === 0) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className={`fixed inset-0 z-40 touch-none ${
          active ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'
        }`}
        aria-label="Akıllı tahta çizim katmanı"
      />

      {active && (
        <div
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 shadow-xl backdrop-blur-md"
          role="toolbar"
          aria-label="Tahta kalem araçları"
        >
          <div className="flex items-center gap-1 pr-2 border-r border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setTool('pen')}
              className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                tool === 'pen'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <PenTool className="w-4 h-4" />
              <span>Kalem</span>
            </button>
            <button
              type="button"
              onClick={() => setTool('highlighter')}
              className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                tool === 'highlighter'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Highlighter className="w-4 h-4" />
              <span>Fosforlu</span>
            </button>
            <button
              type="button"
              onClick={() => setTool('eraser')}
              className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                tool === 'eraser'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Eraser className="w-4 h-4" />
              <span>Silgi</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 px-1">
            {PEN_COLORS.map((c) => {
              const displayHex = c.hex === 'INK' ? (isDark ? '#F8FAFC' : '#0F172A') : c.hex;
              const selected = colorChoice === c.hex && tool !== 'eraser';
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setColorChoice(c.hex);
                    if (tool === 'eraser') setTool('pen');
                  }}
                  title={c.label}
                  aria-label={`Kalem rengi: ${c.label}`}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-transform ${
                    selected
                      ? 'border-blue-600 dark:border-sky-400 scale-110 ring-2 ring-blue-600/30'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-sm block"
                    style={{ backgroundColor: displayHex }}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-700">
            {[3, 6, 10].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setStrokeWidth(w)}
                aria-label={`Kalınlık ${w}`}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  strokeWidth === w
                    ? 'bg-slate-200 dark:bg-slate-700'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span
                  className="rounded-full bg-slate-800 dark:bg-slate-100 block"
                  style={{ width: w + 4, height: w + 4 }}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 pl-2 border-l border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              className="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Geri Al</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={strokes.length === 0}
              className="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-4 h-4" />
              <span>Temizle</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-3 py-2 rounded-lg flex items-center gap-1.5 text-sm font-semibold bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 hover:opacity-90 whitespace-nowrap shrink-0"
            >
              <X className="w-4 h-4" />
              <span>Kapat</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
