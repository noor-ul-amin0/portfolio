import { ReactNode } from "react";

// Abstract illustrations of what each product does. They are drawings, not
// screenshots, so they are hidden from assistive technology.

const surface = "fill-white dark:fill-dark-800";
const line = "stroke-dark-300 dark:stroke-dark-600";
const muted = "fill-dark-200 dark:fill-dark-600";
const primary = "fill-primary-500";
const secondary = "fill-secondary-500";
const primarySoft = "fill-primary-200 dark:fill-primary-800";
const secondarySoft = "fill-secondary-200 dark:fill-secondary-800";
const label = "fill-dark-500 dark:fill-dark-300 text-[9px] font-semibold";

// Restaurant floor plan next to kitchen tickets
function RestaurantVisual() {
  return (
    <>
      <rect x="40" y="30" width="190" height="140" rx="12" className={`${surface} ${line}`} />
      <text x="54" y="50" className={label}>FLOOR</text>
      <circle cx="80" cy="82" r="16" className={primary} />
      <circle cx="135" cy="82" r="16" className={secondarySoft} />
      <circle cx="190" cy="82" r="16" className={primarySoft} />
      <rect x="62" y="118" width="62" height="32" rx="8" className={secondary} />
      <rect x="146" y="118" width="62" height="32" rx="8" className={primarySoft} />
      <text x="248" y="42" className={label}>KITCHEN</text>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${246 + i * 60} 50)`}>
          <rect width="52" height={i ? 84 : 118} rx="8" className={`${surface} ${line}`} />
          <rect width="52" height="14" rx="6" className={i ? secondary : primary} />
          {[26, 40, 54].map((y) => (
            <rect key={y} x="8" y={y} width={y === 40 ? 24 : 36} height="5" rx="2.5" className={muted} />
          ))}
          {i === 0 && <rect x="8" y="94" width="36" height="12" rx="6" className={primarySoft} />}
        </g>
      ))}
    </>
  );
}

// Video frame with an editing timeline and selected moments
function VideoVisual() {
  return (
    <>
      <rect x="120" y="22" width="160" height="92" rx="12" className={`${surface} ${line}`} />
      <circle cx="200" cy="68" r="22" className={primary} />
      <path d="M193 57v22l19-11z" className="fill-white" />
      <rect x="40" y="130" width="320" height="46" rx="10" className={`${surface} ${line}`} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={48 + i * 44}
          y="138"
          width="38"
          height="30"
          rx="5"
          className={i === 1 || i === 4 ? primary : i === 5 ? secondary : muted}
        />
      ))}
      <path d="M200 122v62" className="stroke-secondary-500" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="200" cy="122" r="5" className={secondary} />
    </>
  );
}

// Chat with an answer that cites source documents, in three languages
function AssistantVisual() {
  return (
    <>
      <rect x="150" y="24" width="150" height="34" rx="14" className={primary} />
      <rect x="166" y="38" width="96" height="6" rx="3" className="fill-white/80" />
      <rect x="60" y="72" width="200" height="66" rx="14" className={`${surface} ${line}`} />
      <rect x="78" y="86" width="160" height="6" rx="3" className={muted} />
      <rect x="78" y="100" width="126" height="6" rx="3" className={muted} />
      {[0, 1].map((i) => (
        <rect key={i} x={78 + i * 40} y="116" width="32" height="12" rx="6" className={secondarySoft} />
      ))}
      <path d="M260 105h36" className={line} strokeWidth="2" strokeDasharray="4 4" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={298 + i * 8} y={78 + i * 8} width="36" height="46" rx="5" className={`${i === 2 ? secondary : surface} ${line}`} />
      ))}
      {["EN", "ES", "PT"].map((lang, i) => (
        <g key={lang} transform={`translate(${60 + i * 42} 152)`}>
          <rect width="34" height="20" rx="10" className={primarySoft} />
          <text x="17" y="13.5" textAnchor="middle" className="fill-primary-700 dark:fill-primary-200 text-[9px] font-semibold">{lang}</text>
        </g>
      ))}
    </>
  );
}

// Video interview beside an evaluation checklist
function InterviewVisual() {
  return (
    <>
      <rect x="50" y="34" width="150" height="132" rx="12" className={`${surface} ${line}`} />
      <circle cx="125" cy="82" r="20" className={primary} />
      <path d="M88 140a37 30 0 0 1 74 0z" className={primary} />
      <circle cx="184" cy="50" r="5" className={secondary} />
      <rect x="216" y="34" width="134" height="132" rx="12" className={`${surface} ${line}`} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(230 ${52 + i * 28})`}>
          <circle cx="8" cy="6" r="7" className={i < 3 ? secondary : muted} />
          <rect x="24" y="3" width={[76, 58, 68, 44][i]} height="6" rx="3" className={muted} />
        </g>
      ))}
    </>
  );
}

// Approval workflow between vendors and resources
function WorkflowVisual() {
  return (
    <>
      <path d="M110 100h60M230 100c30 0 20-46 60-46M230 100c30 0 20 46 60 46" className="fill-none stroke-primary-400" strokeWidth="2.5" />
      <rect x="44" y="74" width="66" height="52" rx="12" className={`${surface} ${line}`} />
      <circle cx="77" cy="93" r="8" className={primary} />
      <rect x="59" y="108" width="36" height="6" rx="3" className={muted} />
      <rect x="168" y="68" width="64" height="64" rx="16" className={primary} />
      <path d="m186 101 10 10 19-21" className="fill-none stroke-white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[28, 120].map((y) => (
        <g key={y}>
          <rect x="290" y={y} width="66" height="52" rx="12" className={`${surface} ${line}`} />
          <circle cx="323" cy={y + 19} r="8" className={secondary} />
          <rect x="305" y={y + 34} width="36" height="6" rx="3" className={muted} />
        </g>
      ))}
    </>
  );
}

// Plant shop catalogue
function ShopVisual() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${58 + i * 100} 32)`}>
          <rect width="84" height="136" rx="12" className={`${surface} ${line}`} />
          <path d="M42 70c-24-2-28-22-24-38 18 2 26 16 24 38zM42 70c24-4 28-24 22-42-18 4-26 20-22 42z" className={i === 1 ? primary : secondary} />
          <path d="M28 70h28l-5 22H33z" className={i === 1 ? secondarySoft : primarySoft} />
          <rect x="14" y="104" width="56" height="6" rx="3" className={muted} />
          <rect x="14" y="117" width="30" height="8" rx="4" className={i === 1 ? primary : secondary} />
        </g>
      ))}
    </>
  );
}

const visuals: Record<string, () => ReactNode> = {
  "abareez-rms": RestaurantVisual,
  moovieme: VideoVisual,
  "femsa-ai-assistant": AssistantVisual,
  interwiz: InterviewVisual,
  "expedient-vms": WorkflowVisual,
  plantsera: ShopVisual,
};

export default function ProjectVisual({ projectId }: { projectId: string }) {
  const Visual = visuals[projectId];

  return (
    <div
      aria-hidden
      className="relative w-full h-full overflow-hidden bg-gradient-to-br from-primary-500/20 via-secondary-500/15 to-primary-500/20 dark:from-primary-600/25 dark:via-secondary-600/20 dark:to-primary-600/25"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />
      {Visual && (
        <svg
          viewBox="0 0 400 200"
          className="absolute inset-0 w-full h-full p-4 group-hover:scale-105 transition-transform duration-500"
        >
          <Visual />
        </svg>
      )}
    </div>
  );
}
