import React from 'react';
import { SECTION_ICONS, STACK_ICONS, UI_ICONS, type PixelIconName } from './icons';

const ICONS: Record<PixelIconName, string> = { ...STACK_ICONS, ...SECTION_ICONS, ...UI_ICONS };

const LAYER_CLASS: Record<string, string> = {
  X: 'px-ink',
  '-': 'px-dim',
  o: 'px-accent',
  '1': 'px-accent px-seq px-seq-1',
  '2': 'px-accent px-seq px-seq-2',
  '3': 'px-accent px-seq px-seq-3',
  u: 'px-accent px-up',
};

/** One SVG path per character: neighbouring pixels of a row become a single rectangle. */
function toLayers(bitmap: string) {
  const rows = bitmap.trim().split('\n');
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const char = row[x];
      let end = x + 1;
      while (row[end] === char) end++;
      if (char !== '.') paths[char] = `${paths[char] ?? ''}M${x} ${y}h${end - x}v1h${x - end}z`;
      x = end;
    }
  });
  return { width: rows[0].length, height: rows.length, paths };
}

/** Decorative: the text next to it carries the meaning. `size` should be a multiple of the grid (10 or 16). */
export default function PixelIcon({ name, size }: { name: PixelIconName; size: number }) {
  const { width, height, paths } = toLayers(ICONS[name]);
  return (
    <svg
      className="pixel-icon"
      width={size}
      height={size}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {Object.entries(paths).map(([char, d]) => (
        <path key={char} className={LAYER_CLASS[char]} d={d} />
      ))}
    </svg>
  );
}
