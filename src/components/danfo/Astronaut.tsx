/**
 * Vector redraw of Mahmud's line-art astronaut portrait, so he can sit on the
 * danfo's roof. Drawn facing left in the portrait's own coordinates.
 */
export function Astronaut({ transform }: { transform?: string }) {
  return (
    <g transform={transform} fill="#fff" stroke="#14110a" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1235 760h65q72 4 77 92 16 140 14 280-10 62-98 66Z" fill="#ffd9c9" />
      <path d="M1290 798q30-16 62-14" fill="none" />
      <path d="M945 860c-45 46-62 122-95 140l45 190 200-10-55 150q185-12 228-75 34-60 36-255-6-150-70-186Z" />
      <path d="M948 838q142 84 297-54v18q-14 40-95 68-150 32-202-10Z" />
      <circle cx="1062" cy="640" r="211" />
      <path d="M862 598q118-100 288 22 32 80-18 152-62 58-190 48-94-70-80-222Z" fill="#1d2c5e" />
      <path d="M892 640q-14 54 14 104M908 605h.1" fill="none" stroke="#fff" />
      <ellipse cx="1195" cy="657" rx="47" ry="58" />
      <ellipse cx="1210" cy="657" rx="25" ry="42" fill="#ffc21a" />
      <rect x="968" y="932" width="146" height="96" rx="18" fill="#ffc21a" />
      <path d="M995 966h18M995 994h18" fill="none" />
      <path d="M690 1188q-44 46 0 104l78 54 176-146Z" />
      <path d="M940 1430l86-80q46 10 36 54-32 86-72 96-42-12-50-70Z" />
      <path d="M755 1350l200-154q56-32 98-10 34 48 6 126l-228 144q-42 34-82 34-58-2-78-90 8-42 84-50Z" />
      <path d="M848 1280q14 74 86 116" fill="none" />
      <path d="M1170 1005q-86-8-136 20-112 4-116 88 46 34 84-4 96 24 188 2" />
      <path d="M948 1068q-20 20-18 46M975 1086q-18 16-20 36" fill="none" />
      <path d="M540 910l260 8q22 8 30 32l66 216-276-16q-14-4-20-20l-74-196q-2-22 14-24Z" fill="#cfd6e6" />
      <ellipse cx="694" cy="1040" rx="27" ry="30" />
      <path d="M610 1150l286 18 198-38q12 14-4 32l-184 34-282-18q-18-8-14-28Z" />
    </g>
  );
}
