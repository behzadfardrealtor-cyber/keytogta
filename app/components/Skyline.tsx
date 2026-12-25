import type { CSSProperties } from "react";
import Image from "next/image";

// Each rectangle sits inside a dark window in hero-skyline-dusk.webp.
// Delays are offset so nearby apartments never light up in unison.
const windows = [
  { x: 1098, y: 538, width: 5, height: 3, period: 31, offset: -19 },
  { x: 1118, y: 567, width: 4, height: 2.8, period: 41, offset: -15 },
  { x: 1095, y: 679, width: 6, height: 3, period: 47, offset: -27 },
  { x: 1193, y: 646, width: 4, height: 3, period: 37, offset: -12 },
  { x: 1266, y: 599, width: 5, height: 3, period: 32, offset: -17 },
  { x: 1271, y: 650, width: 4, height: 3, period: 43, offset: -8 },
  { x: 1329, y: 515, width: 5, height: 2.5, period: 37, offset: -22 },
  { x: 1340, y: 581, width: 6, height: 3.2, period: 31, offset: -12 },
  { x: 1328, y: 647, width: 5, height: 3, period: 42, offset: -27 },
  { x: 1430, y: 594, width: 4, height: 3.6, period: 35, offset: -17 },
  { x: 1471, y: 621, width: 4, height: 3.8, period: 42, offset: -7 },
  { x: 1484, y: 635, width: 4, height: 3, period: 37, offset: -22 },
  { x: 1551, y: 530, width: 4, height: 3.5, period: 40, offset: -22 },
  { x: 1560, y: 602, width: 4.5, height: 3.5, period: 36, offset: -15 },
  { x: 1555, y: 673, width: 5, height: 3, period: 49, offset: -15 },
  { x: 1646, y: 586, width: 4, height: 3, period: 44, offset: -18 },
] as const;

export default function Skyline() {
  return (
    <>
      <div className="skyline-art" aria-hidden="true">
        <div className="skyline-frame">
          <Image
            src="/hero-skyline-dusk.webp"
            fill
            unoptimized
            preload
            alt=""
          />
          <svg className="skyline-windows" viewBox="0 0 1671 941" focusable="false">
            <defs>
              <linearGradient id="apartment-light" x2="0" y2="1">
                <stop stopColor="#ffffe7" />
                <stop offset="1" stopColor="#f5aa50" />
              </linearGradient>
            </defs>
            {windows.map(({ x, y, width, height, period, offset }) => (
              <rect
                key={x + "-" + y}
                className="skyline-window"
                x={x}
                y={y}
                width={width}
                height={height}
                fill="url(#apartment-light)"
                style={{
                  "--period": period + "s",
                  "--offset": offset + "s",
                } as CSSProperties}
              />
            ))}
          </svg>
        </div>
      </div>
      <label className="skyline-control">
        <input type="checkbox" className="sr-only" defaultChecked />
        <span className="skyline-switch" aria-hidden="true" />
        Animate skyline
      </label>
    </>
  );
}
