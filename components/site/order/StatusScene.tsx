import type { ReactElement } from "react";
import type { OrderStatus } from "@/lib/orders";
import { RiderArt } from "./OrderSteps";

// One drawn, gently moving scene per order status (D065). Animations live in globals.css (.scene-*),
// all stopped under reduced motion. Drawn in a 240x240 box; the arch frame is in OrderAside.

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The logo's mountains and ground. Drawn twice as wide as the box so the road scene can loop them. */
function Mountains({ moving = false }: { moving?: boolean }) {
  const far = (o: number) => `M${o} 176l40-58 30 30 40-52 46 54 30-24 54 50z`;
  const mid = (o: number) => `M${o} 176l30-30 40 30 50-44 46 44 34-26 40 26z`;
  return (
    <>
      <g className={moving ? "scene-pan" : undefined}>
        <path d={far(0) + far(240)} className="fill-mountain-far" />
        <path d={mid(0) + mid(240)} className="fill-mountain-mid" />
      </g>
      <rect y="176" width="240" height="64" className="fill-mountain-near" />
    </>
  );
}

function Verifying() {
  return (
    <>
      <Mountains />
      {/* phone with the payment receipt */}
      <rect x="78" y="58" width="84" height="140" rx="12" className="fill-cream" />
      <rect x="86" y="72" width="68" height="112" rx="4" className="fill-surface" />
      <path
        d="M96 90h48M96 104h32M96 118h40M96 132h24"
        className="stroke-border"
        strokeWidth="5"
        {...line}
      />
      <path d="M96 156h48" className="stroke-gold" strokeWidth="8" {...line} />
      {/* magnifier checking it */}
      <g className="scene-scan">
        <circle cx="112" cy="118" r="20" className="fill-surface/40 stroke-red" strokeWidth="6" />
        <path d="M126 132l18 18" className="stroke-red" strokeWidth="8" {...line} />
      </g>
    </>
  );
}

function Received() {
  return (
    <>
      <Mountains />
      {/* order slip printing from the kitchen printer */}
      <g className="scene-print">
        <rect
          x="88"
          y="56"
          width="64"
          height="90"
          className="fill-surface stroke-border"
          strokeWidth="2"
        />
        <path d="M98 70h44" className="stroke-red" strokeWidth="6" {...line} />
        <path
          d="M98 86h32M98 98h40M98 110h28M98 122h36"
          className="stroke-border"
          strokeWidth="4"
          {...line}
        />
      </g>
      <rect x="64" y="132" width="112" height="54" rx="10" className="fill-cream" />
      <rect x="82" y="140" width="76" height="8" rx="4" className="fill-bg" />
      <circle cx="152" cy="168" r="6" className="fill-success" />
      <rect x="40" y="186" width="160" height="10" rx="5" className="fill-border" />
    </>
  );
}

function Cooking() {
  return (
    <>
      <Mountains />
      {/* steam */}
      {[96, 120, 144].map((x, i) => (
        <path
          key={x}
          d={`M${x} 104q-8-12 0-24t0-24`}
          className="scene-steam stroke-muted-foreground"
          style={{ animationDelay: `${i * 400}ms` }}
          strokeWidth="5"
          {...line}
        />
      ))}
      {/* karahi with handles and curry */}
      <path d="M58 122h124q-6 44-62 44t-62-44z" className="fill-cream" />
      <ellipse cx="120" cy="122" rx="62" ry="10" className="fill-red" />
      <path
        d="M58 122q-14-4-16 6M182 122q14-4 16 6"
        className="stroke-cream"
        strokeWidth="6"
        {...line}
      />
      {/* flames */}
      {[92, 120, 148].map((x, i) => (
        <path
          key={x}
          d={`M${x - 10} 190q0-16 10-26q10 10 10 26z`}
          className="scene-flame fill-warning"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
      <rect x="50" y="188" width="140" height="14" rx="4" className="fill-cream" />
    </>
  );
}

function OnTheWay() {
  return (
    <>
      <Mountains moving />
      {/* road with moving lane marks */}
      <rect x="0" y="176" width="240" height="40" className="fill-cream" />
      <path
        d="M0 196h240"
        className="scene-road stroke-bg"
        strokeWidth="4"
        strokeDasharray="18 14"
      />
      <g transform="translate(66 92) scale(1.7)">
        <g className="ride-bob">
          <RiderArt riding />
        </g>
      </g>
    </>
  );
}

function Delivered() {
  return (
    <>
      <Mountains />
      {/* house */}
      <rect
        x="62"
        y="110"
        width="116"
        height="80"
        className="fill-surface stroke-border"
        strokeWidth="2"
      />
      <path d="M50 114l70-56 70 56z" className="fill-red" />
      <rect x="106" y="140" width="30" height="50" rx="2" className="fill-gold" />
      <rect
        x="146"
        y="128"
        width="20"
        height="20"
        className="fill-mountain-mid stroke-border"
        strokeWidth="2"
      />
      <rect x="36" y="188" width="168" height="10" rx="5" className="fill-border" />
      {/* food bag at the door */}
      <path d="M140 170h26l-3 20h-20z" className="fill-red" />
      <path d="M146 170q7-12 14 0" className="stroke-gold" strokeWidth="3" {...line} />
      {/* tick */}
      <g className="scene-pop">
        <circle cx="176" cy="74" r="20" className="fill-success" />
        <path d="M166 74l7 7 13-14" className="stroke-on-red" strokeWidth="5" {...line} />
      </g>
    </>
  );
}

function Plate() {
  return (
    <>
      <Mountains />
      <ellipse
        cx="120"
        cy="150"
        rx="70"
        ry="30"
        className="fill-surface stroke-border"
        strokeWidth="3"
      />
      <ellipse
        cx="120"
        cy="150"
        rx="44"
        ry="18"
        className="fill-bg stroke-border"
        strokeWidth="2"
      />
      <path
        d="M36 112v62M30 112v18q6 8 12 0v-18M204 112v62M204 112q12 10 0 30"
        className="stroke-muted-foreground"
        strokeWidth="4"
        {...line}
      />
    </>
  );
}

const SCENES: Record<OrderStatus | "none", () => ReactElement> = {
  none: Plate,
  verifying: Verifying,
  new: Received,
  cooking: Cooking,
  on_the_way: OnTheWay,
  delivered: Delivered,
  cancelled: Plate,
};

/** Animated drawing for the current status, sized to fill its frame. */
export function StatusScene({ status }: { status?: OrderStatus }) {
  const Scene = SCENES[status ?? "none"];
  return (
    <svg viewBox="0 0 240 240" aria-hidden className="size-full bg-surface-raised">
      <Scene />
    </svg>
  );
}
