// What each farm sends us, drawn from straight above so it can sit on a plate.
// Every drawing fills a 100 by 100 square.
import type { ReactNode } from 'react';

const turn = (n: number, r: number, draw: (i: number) => ReactNode, from = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = from + (i * 360) / n;
    return (
      <g key={i} transform={`rotate(${a} 50 50) translate(50 ${50 - r}) rotate(${-a * 0.6})`}>
        {draw(i)}
      </g>
    );
  });

const beet = (
  <g>
    {[13, 10.4, 7.8, 5.2, 2.6].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#f6dfe0' : '#c2284f'} />)}
  </g>
);
const leaf = (fill: string) => <path d="M0 -14C9 -8 9 6 0 15C-9 6 -9 -8 0 -14Z" fill={fill} />;

export const PRODUCE: Record<string, ReactNode> = {
  oakrow: (
    <>
      <path d="M50 22C62 14 74 18 78 28C68 34 56 32 50 22Z" fill="#6f8f4e" />
      {[[50, 34], [38, 38], [62, 38], [31, 49], [44, 48], [57, 49], [69, 48], [38, 60], [50, 60], [62, 60], [44, 71], [56, 71], [50, 81]].map(([x, y]) => (
        <g key={`${x}-${y}`}><circle cx={x} cy={y} r="8" fill="#4d2145" /><circle cx={x - 2.4} cy={y - 2.6} r="2.2" fill="#93608a" /></g>
      ))}
    </>
  ),
  beeline: (
    <>
      {[[50, 50], [50, 28.5], [50, 71.5], [31.4, 39.2], [31.4, 60.8], [68.6, 39.2], [68.6, 60.8]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y})`} d="M-11.4 0L-5.7 -9.9H5.7L11.4 0L5.7 9.9H-5.7Z" fill={i % 3 ? '#eda92b' : '#f9cf62'} stroke="#a9660f" strokeWidth="2" />
      ))}
    </>
  ),
  sunnyside: <>{turn(3, 21, () => leaf('#8c2440'), 60)}{turn(5, 19, () => beet)}<g transform="translate(50 50)">{beet}</g></>,
  fivemile: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${26 + i * 11.5} ${46 + i * 2}) rotate(14)`}>
          <rect x="-7" y="-24" width="14" height="48" rx="6" fill="#4b2a1b" />
          <rect x="-4.6" y="-20.5" width="9.2" height="41" rx="4.4" fill="#b4453f" />
        </g>
      ))}
      <path d="M22 76C40 88 66 86 82 72" fill="none" stroke="#5f8a45" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  pasturegate: (
    <>
      <circle cx="50" cy="50" r="25" fill="#fffdf4" />
      <path d="M33 53C35 34 64 32 66 50C67 63 46 66 45 53C45 46 55 45 56 51" fill="none" stroke="#e6dcc0" strokeWidth="4" strokeLinecap="round" />
      {[[31, 32], [70, 34], [66, 70], [34, 71]].map(([x, y]) => <rect key={x} x={x - 6} y={y - 6} width="12" height="12" rx="2" fill="#f5d565" transform={`rotate(20 ${x} ${y})`} />)}
    </>
  ),
  valleygold: (
    <>
      {turn(12, 24, (i) => <ellipse rx="5" ry="7.5" fill={i % 2 ? '#8e2f3a' : '#d9a5a0'} />)}
      {turn(9, 11, () => <path d="M0 -6C5 -4 5 5 0 6C-5 5 -5 -4 0 -6Z" fill="#edb730" />)}
      <circle cx="50" cy="50" r="5" fill="#edb730" />
    </>
  ),
  acornridge: (
    <>
      <path d="M26 56C22 34 44 22 62 28C80 34 80 60 66 70C52 80 30 76 26 56Z" fill="#7c4425" />
      <path d="M33 55C31 40 46 31 60 35C73 40 72 57 62 64C51 71 36 68 33 55Z" fill="#dd9a83" />
      <path d="M62 66L82 82" stroke="#f3ead7" strokeWidth="7" strokeLinecap="round" />
      <path d="M42 50C48 44 56 46 60 52" fill="none" stroke="#c57b64" strokeWidth="3" />
    </>
  ),
  cobblestone: (
    <>
      {[[37, 40, 17], [63, 44, 16], [48, 66, 16]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r={r} fill="#f2b51d" /><circle r={r - 2.6} fill="#fff3bf" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 -1.5L4.2 ${-(r - 4.5)}H-4.2Z`} fill="#f6cc48" />)}
        </g>
      ))}
    </>
  ),
  riverbend: (
    <>
      {[[36, 38], [64, 40], [38, 66], [65, 67]].map(([x, y], n) => (
        <g key={n} transform={`translate(${x} ${y}) rotate(${n * 21})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} cx={9.5 * Math.cos((a * Math.PI) / 180)} cy={9.5 * Math.sin((a * Math.PI) / 180)} r="6.2" fill="#e08a24" />)}
          <circle r="10.5" fill="#f3b04c" /><circle r="5.5" fill="#f4efe2" />
        </g>
      ))}
    </>
  ),
  deltaspirit: (
    <>
      <circle cx="50" cy="50" r="27" fill="#dfe7e4" /><circle cx="50" cy="50" r="23" fill="#b8661b" />
      <rect x="39" y="38" width="21" height="21" rx="3" fill="#f0c98a" transform="rotate(18 50 50)" />
      <path d="M64 28C74 34 76 44 72 52" fill="none" stroke="#e98a1f" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  tworivers: (
    <>
      <path d="M20 52C30 32 58 30 74 46L84 36V68L74 58C58 74 30 72 20 52Z" fill="#8fa5ab" />
      <path d="M27 52C36 40 56 38 70 50C56 62 36 64 27 52Z" fill="#f2efe6" />
      {[38, 46, 54].map((x) => <path key={x} d={`M${x} 43C${x + 5} 48 ${x + 5} 56 ${x} 61`} fill="none" stroke="#c9d0cd" strokeWidth="2.4" />)}
      <circle cx="30" cy="48" r="2" fill="#2c3b2d" />
    </>
  ),
  meadowlark: (
    <>
      <path d="M28 40C34 22 54 30 62 26C80 22 84 44 76 56C74 74 56 70 48 76C32 82 18 62 28 40Z" fill="#fffdf6" />
      <circle cx="51" cy="50" r="13" fill="#f0981c" /><circle cx="47" cy="46" r="3.6" fill="#fbd27c" />
    </>
  ),
  mercier: (
    <>
      {[[37, 42, 0], [63, 58, 150]].map(([x, y, a]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d="M0 -15C6 -21 19 -17 18 -2C17 12 6 19 0 16C-6 19 -17 12 -18 -2C-19 -17 -6 -21 0 -15Z" fill="#b8322c" />
          <path d="M0 -11C5 -16 15 -13 14 -1C13 9 5 15 0 12C-5 15 -13 9 -14 -1C-15 -13 -5 -16 0 -11Z" fill="#fbf0cf" />
          <path d="M-2 -2C-4 2 -4 5 -2 7M2 -2C4 2 4 5 2 7" stroke="#5a3420" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </>
  ),
  foggyhollow: (
    <>
      {[[36, 38, 15], [64, 42, 12], [45, 66, 12], [68, 66, 9]].map(([x, y, r]) => (
        <g key={x}><circle cx={x} cy={y} r={r} fill="#c98d3e" /><circle cx={x} cy={y} r={r * 0.62} fill="#e3b468" /><circle cx={x} cy={y} r={r * 0.22} fill="#a26b28" /></g>
      ))}
      {[[24, 60], [54, 24]].map(([x, y]) => <path key={x} d={`M${x} ${y}l6 9`} stroke="#5f8a45" strokeWidth="4" strokeLinecap="round" />)}
    </>
  ),
  blueheron: (
    <>
      {[[36, 40, 1], [64, 45, 0.85], [48, 67, 0.9]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy="-10" rx="3.6" ry="7" fill="#fffdf6" />)}
          <circle r="5.5" fill="#efb52c" />
        </g>
      ))}
      <path d="M74 72L84 58M78 78L90 68" stroke="#7c6bb0" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 6" />
    </>
  ),
};

export function Plate({ farmId, className = '' }: { farmId?: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <circle cx="80" cy="84" r="75" fill="#120c07" opacity="0.35" />
      <circle cx="80" cy="80" r="75" fill="#f6f2e9" />
      <circle cx="80" cy="80" r="71" fill="none" stroke="#8a9a86" strokeWidth="1.6" />
      <circle cx="80" cy="80" r="54" fill="#fdfbf5" stroke="#ddd5c4" strokeWidth="2" />
      {farmId ? <svg x="29" y="29" width="102" height="102" viewBox="0 0 100 100">{PRODUCE[farmId]}</svg> : null}
    </svg>
  );
}
