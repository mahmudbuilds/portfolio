import { useLagosTime } from "../../../hooks/useLagosTime";
import { Room } from "../Room";

/** Ground floor: the way out, a desk, and a clock set to Nigerian time. */
export function Lobby() {
  const time = useLagosTime();
  const [hours, minutes] = (time ?? "10:10").split(":").map(Number);

  return (
    <Room
      action="Go outside and say hello"
      onAction={() => document.getElementById("contact")!.scrollIntoView({ behavior: "smooth" })}
      hint={time ? `It is ${time} here in Nigeria.` : ""}
    >
      {/* Street through the doors */}
      <path fill="#1d1a33" d="M40 90h330v470H40z" />
      <path fill="#bfe3fb" d="M56 106h298v454H56z" />
      <path fill="#6aaae0" d="M56 330h50v-60h70v90h60v-70h54v40h64v230H56z" />
      <path fill="#1f8a5b" d="M56 470q30-60 74-30 30-60 78-14 50-40 78 10 40-20 68 20v104H56z" />
      <path fill="#fff" opacity=".45" d="M70 106h50L56 300v-70zM240 106h40L212 330V200z" />
      <path fill="#1d1a33" d="M198 106h14v454h-14zM176 320h8v70h-8zM226 320h8v70h-8z" />

      {/* Clock */}
      <circle cx="572" cy="124" r="86" fill="#1d1a33" opacity=".16" />
      <circle cx="562" cy="114" r="86" fill="#1d1a33" />
      <circle cx="562" cy="114" r="72" fill="#fff" />
      <g stroke="#1d1a33" strokeLinecap="round" transform="translate(562 114)">
        <path strokeWidth="6" d="M0-60v10M0 60v-10M60 0h-10M-60 0h10" />
        <path strokeWidth="10" d="M0 6V-34" transform={`rotate(${hours * 30 + minutes / 2})`} />
        <path strokeWidth="6" d="M0 8V-52" transform={`rotate(${minutes * 6})`} />
      </g>
      <circle cx="562" cy="114" r="7" fill="#ff5a36" />

      <path fill="#6d52b8" d="M0 552h800v68H0z" />
      <path fill="#8b70d6" d="M0 552h800v12H0z" />

      {/* Desk, laptop and mug */}
      <path fill="#1d1a33" opacity=".25" d="M440 566h330l20 22H440z" />
      <path fill="#c43e22" d="M430 400h310v172H430z" />
      <path fill="#ff5a36" d="M430 400h250v172H430z" />
      <path fill="#1d1a33" d="M412 380h346v24H412z" />
      <path fill="#8d86b8" d="M478 298h120l14 82H492z" />
      <circle cx="546" cy="338" r="9" fill="#fff" />
      <path fill="#fff" d="M690 336h38v44h-38z" />
      <path fill="none" stroke="#fff" strokeWidth="7" d="M728 346q18 0 18 13t-18 13" />
      <text x="555" y="502" textAnchor="middle" fontSize="42" fill="#1d1a33">
        Hello
      </text>
    </Room>
  );
}
