/** The skyline and the roof the lift starts from. */
export function Rooftop() {
  return (
    <svg className="rooftop" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path
        fill="#8ec5ee"
        d="M0 420V250H90V190H170V260H240V150H262V120H300V150H330V270H420V210H520V280H600V170H690V240H780V200H850V280H930V130H950V90H956V130H1010V260H1100V190H1190V250H1270V160H1360V270H1440V210H1530V240H1600V420Z"
      />
      <path
        fill="#6aaae0"
        d="M0 420V320H120V270H210V330H330V290H440V340H560V260H640V330H800V300H900V345H1040V280H1130V330H1290V290H1400V340H1500V300H1600V420Z"
      />
      {/* Water tanks */}
      <g>
        <path fill="#5b2a1c" d="M150 300h10v90h-10zM300 300h10v90h-10zM224 300h10v90h-10z" />
        <path fill="#7a3a26" d="M136 288h188v14H136z" />
        <path fill="#1d1a33" d="M156 184q0-22 72-22t72 22v104H156z" />
        <path fill="#332e57" d="M156 184q0-22 72-22v126h-72z" />
        <path stroke="#1d1a33" strokeWidth="5" d="M156 214h144M156 246h144" />
        <path fill="#1d1a33" d="M206 150h44v14h-44z" />
      </g>
      {/* Washing line */}
      <g>
        <path fill="none" stroke="#5b2a1c" strokeWidth="8" d="M430 390V232M720 390V232" />
        <path fill="none" stroke="#fff" strokeWidth="3" d="M430 240Q575 274 720 240" />
        <g className="washing">
          <path fill="#fff" d="M462 247l58 8-4 84-54-4z" />
          <path fill="#ff5a36" d="M540 257l16-1q10 10 20 1l18-1 18 22-14 10-6-6v56h-48v-56l-6 6-14-10z" />
          <path fill="#ffc531" d="M632 254l54-7 4 40-10 44-18-2-6-36-10 38-18-2z" />
        </g>
      </g>
      {/* Dish and aerial */}
      <g>
        <path fill="none" stroke="#5b2a1c" strokeWidth="8" d="M1330 390V320" />
        <path fill="#e9f3fb" d="M1272 246a66 66 0 0 0 108 74z" />
        <path fill="#b9d3e8" d="M1290 268a66 66 0 0 0 90 52z" />
        <path fill="none" stroke="#5b2a1c" strokeWidth="5" d="M1326 283l34-40" />
        <circle cx="1362" cy="241" r="7" fill="#ff5a36" />
        <path fill="none" stroke="#5b2a1c" strokeWidth="6" d="M1480 390V200M1444 222h72M1454 246h52M1464 270h32" />
      </g>
      <path fill="#c43e22" d="M0 384h1600v36H0z" />
      <path fill="#ff5a36" d="M0 372h1600v18H0z" />
    </svg>
  );
}
