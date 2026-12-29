'use client';

import React, { useCallback } from 'react';
import PixelCanvas from './PixelCanvas';
import { ROOM_HEIGHT, drawRoom, type Ctx, type RoomName } from './scene';

const bannerScale = (width: number) => (width >= 768 ? 3 : 2);

/** One room of the system: its banner, its name on the wall, then the sections it holds. */
export default function Room({ name, label, children }: { name: RoomName; label: string; children: React.ReactNode }) {
  const draw = useCallback((ctx: Ctx, width: number, _height: number, t: number) => drawRoom(ctx, width, name, t), [name]);
  return (
    <div className={`room room-${name}`}>
      <div className="room-banner">
        <PixelCanvas draw={draw} rows={ROOM_HEIGHT} scale={bannerScale} />
        <div className="container-px room-sign"><span>{label}</span></div>
      </div>
      {children}
    </div>
  );
}
