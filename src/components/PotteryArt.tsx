import React from 'react';

export function SvgFiltersAndGrain() {
  return (
    <>
      <svg className="hidden" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="clay-rough" x="-8%" y="-12%" width="116%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="3" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="brush-rough" x="-14%" y="-14%" width="128%" height="128%">
            <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="4" seed="23" result="brushNoise" />
            <feDisplacementMap in="SourceGraphic" in2="brushNoise" scale="6.8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="clay-dust" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="4" stitchTiles="stitch" result="dust" />
            <feColorMatrix type="saturate" values="0" in="dust" />
          </filter>
        </defs>
      </svg>
      <div className="fixed inset-0 pointer-events-none z-40 opacity-[0.075] mix-blend-multiply" aria-hidden="true">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <rect width="100%" height="100%" filter="url(#clay-dust)" />
        </svg>
      </div>
    </>
  );
}

export function ShelfVessels({
  className = 'pointer-events-none absolute -top-[21px] right-4 md:right-5 w-14 h-6 z-20 text-primary',
  stripeColor = '#FAF7F2',
  stripeOpacity = 0.75,
}: {
  className?: string;
  stripeColor?: string;
  stripeOpacity?: number;
}) {
  return (
    <svg className={className} viewBox="0 0 56 26" fill="none" aria-hidden="true">
      <g className="pottery-vase">
        <path
          d="M12.5 4c2.8-.3 5.6-.3 8.4 0-.4 1.6 0 2.9 1.2 4.3 1.7 2 2 5.9 1 11.2-.2 1.2-.6 3.5-1.1 5.5H11.4c-.5-2-.9-4.3-1.1-5.5-1-5.3-.7-9.2 1-11.2 1.2-1.4 1.6-2.7 1.2-4.3z"
          fill="currentColor"
        />
        <path
          d="M12.2 14.5c2.9.6 5.9.6 8.8 0"
          stroke={stripeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity={stripeOpacity}
        />
      </g>
      <g className="pottery-bowl">
        <path
          d="M27.5 14.5c5.8-.3 11.6-.3 17.4 0-.4 5.1-3.3 8.9-6.9 10.5h-3.6c-3.6-1.6-6.5-5.4-6.9-10.5z"
          fill="currentColor"
        />
        <path
          d="M30.4 17.8c3.8.5 7.8.5 11.6 0"
          stroke={stripeColor}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity={stripeOpacity}
        />
      </g>
    </svg>
  );
}

export function HandDrawnArrow({ className = 'w-4 h-4 shrink-0 transition-transform duration-state-change group-hover:translate-x-1' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10.2c4-.3 8-.2 11.8 0M11.2 5.4c1.6 1.7 3.1 3.3 4.6 4.8-1.5 1.4-3 3-4.6 4.6" />
    </svg>
  );
}

export function HandDrawnClock({ className = 'w-4 h-4 text-primary shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.2 2.9c4.1.1 7.1 3.2 7 7.2-.1 4.1-3.3 7.1-7.3 7-4-.1-7-3.2-6.9-7.2.1-3.9 3.2-7.1 7.2-7z" />
      <path d="M10 6.2c0 1.4 0 2.7.1 3.9l2.4 1.4" />
    </svg>
  );
}

export function HandDrawnUsers({ className = 'w-4 h-4 text-primary shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.6 4.8c1.3 0 2.2 1 2.2 2.3 0 1.2-1 2.2-2.3 2.2-1.2 0-2.2-1-2.2-2.2 0-1.3 1-2.3 2.3-2.3z" />
      <path d="M3.6 15.6c.4-2.3 2-3.5 4-3.5s3.5 1.2 3.9 3.5" />
      <path d="M13.6 5.8c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8c-1.1 0-1.8-.8-1.8-1.8s.7-1.8 1.8-1.8z" />
      <path d="M13.5 12.2c1.6.2 2.8 1.2 3.2 3.3" />
    </svg>
  );
}

export function HandDrawnPin({ className = 'w-4 h-4 shrink-0 mt-0.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.1 17c1.8-1.7 5.3-5 5.4-8.8.1-3.1-2.4-5.4-5.4-5.4-3.1 0-5.5 2.4-5.4 5.5.1 3.7 3.6 7 5.4 8.7z" />
      <path d="M10 6.5c1 0 1.8.8 1.8 1.7 0 1-.8 1.8-1.8 1.8-1 0-1.7-.8-1.7-1.8 0-.9.7-1.7 1.7-1.7z" />
    </svg>
  );
}

export function OchreRays({ className = 'w-8 h-8 text-secondary absolute -top-1 -right-9 animate-float-a clay-edge' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d="M7 13C10 10.5 13 8.5 16 7" strokeWidth="2.3" />
      <path d="M11 20C15 19 19.5 18 23 18.5" strokeWidth="1.6" />
      <path d="M9 27.5C12.5 28.5 15.5 29.5 18 30.5" strokeWidth="2" />
    </svg>
  );
}

export function OchreWhiskers({ className = 'w-6 h-6 text-secondary animate-float-a clay-edge' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d="M4 9.5C6.5 7.8 9 6.2 11.5 5" strokeWidth="2.2" />
      <path d="M6 14.5C9.2 13.8 12.2 13.4 15 13.6" strokeWidth="1.6" />
      <path d="M4.5 19.5C7 20.1 9.4 20.8 11.5 21.4" strokeWidth="2" />
    </svg>
  );
}

export function BrushUnderline({ className = 'w-40 h-3.5 text-secondary -rotate-1 clay-edge' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 14" fill="none" aria-hidden="true">
      <path d="M3 9.5C46 3.5 112 2.5 176 7.5C150 9.5 88 10.5 3 9.5Z" fill="currentColor" />
    </svg>
  );
}

export function WaveDivider({
  id,
  position,
  variant = 'band',
}: {
  id: string;
  position: 'top' | 'bottom';
  variant?: 'band' | 'footer' | 'heroBand';
}) {
  if (variant === 'footer') {
    return (
      <div className="w-full overflow-hidden -mb-4">
        <svg className="w-[200%] h-20 md:h-28 block brush-edge animate-wave-rtl-slow" viewBox="0 0 2880 124" preserveAspectRatio="none" aria-hidden="true">
          <g id={id}>
            <path d="M0 50C120 28 290 88 530 70C770 52 930 8 1150 30C1270 42 1320 72 1440 50V124H0V50Z" className="fill-primary" opacity="0.35">
              <animate
                attributeName="d"
                dur="28s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                values="M0 50C120 28 290 88 530 70C770 52 930 8 1150 30C1270 42 1320 72 1440 50V124H0V50Z;M0 50C120 28 310 80 550 64C790 48 950 16 1170 36C1280 46 1320 72 1440 50V124H0V50Z;M0 50C120 28 290 88 530 70C770 52 930 8 1150 30C1270 42 1320 72 1440 50V124H0V50Z"
              />
            </path>
            <path d="M0 58C120 36 280 96 520 78C760 60 920 16 1140 38C1260 50 1320 80 1440 58V124H0V58Z" className="fill-primary">
              <animate
                attributeName="d"
                dur="24s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                values="M0 58C120 36 280 96 520 78C760 60 920 16 1140 38C1260 50 1320 80 1440 58V124H0V58Z;M0 58C120 36 300 88 540 72C780 56 940 24 1160 44C1270 54 1320 80 1440 58V124H0V58Z;M0 58C120 36 280 96 520 78C760 60 920 16 1140 38C1260 50 1320 80 1440 58V124H0V58Z"
              />
            </path>
          </g>
          <use href={`#${id}`} x="1440" />
        </svg>
      </div>
    );
  }

  if (variant === 'heroBand' && position === 'top') {
    return (
      <div className="w-full overflow-hidden -mb-4">
        <svg className="w-[200%] h-16 md:h-28 block animate-wave-rtl drop-shadow-[0_-4px_10px_rgba(41,63,120,0.08)]" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
          <g id={id}>
            <path d="M0 48C120 26 270 92 490 74C710 56 870 8 1090 28C1230 41 1320 70 1440 48V120H0V48Z" className="fill-primary" opacity="0.35">
              <animate attributeName="d" dur="16s" repeatCount="indefinite" values="M0 48C120 26 270 92 490 74C710 56 870 8 1090 28C1230 41 1320 70 1440 48V120H0V48Z;M0 48C120 26 290 84 510 68C730 52 890 16 1110 34C1240 45 1320 70 1440 48V120H0V48Z;M0 48C120 26 270 92 490 74C710 56 870 8 1090 28C1230 41 1320 70 1440 48V120H0V48Z" />
            </path>
            <path d="M0 56C120 34 260 98 480 82C700 66 860 14 1080 34C1220 47 1320 78 1440 56V120H0V56Z" className="fill-primary">
              <animate attributeName="d" dur="14s" repeatCount="indefinite" values="M0 56C120 34 260 98 480 82C700 66 860 14 1080 34C1220 47 1320 78 1440 56V120H0V56Z;M0 56C120 34 280 90 500 76C720 62 880 22 1100 40C1230 51 1320 78 1440 56V120H0V56Z;M0 56C120 34 260 98 480 82C700 66 860 14 1080 34C1220 47 1320 78 1440 56V120H0V56Z" />
            </path>
          </g>
          <use href={`#${id}`} x="1440" />
        </svg>
      </div>
    );
  }

  if (position === 'top') {
    return (
      <div className="w-full overflow-hidden -mb-px">
        <svg className="w-[200%] h-16 md:h-24 block animate-wave-rtl-slow" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
          <g id={id}>
            <path d="M0 54C180 20 360 90 600 68C840 46 1020 14 1240 36C1340 46 1390 64 1440 54V120H0V54Z" className="fill-primary" opacity="0.32">
              <animate
                attributeName="d"
                dur="28s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                values="M0 54C180 20 360 90 600 68C840 46 1020 14 1240 36C1340 46 1390 64 1440 54V120H0V54Z;M0 54C180 32 380 82 620 60C860 38 1040 24 1260 44C1350 52 1395 62 1440 54V120H0V54Z;M0 54C180 20 360 90 600 68C840 46 1020 14 1240 36C1340 46 1390 64 1440 54V120H0V54Z"
              />
            </path>
            <path d="M0 64C180 30 360 98 600 76C840 54 1020 22 1240 44C1340 54 1390 72 1440 64V120H0V64Z" className="fill-primary">
              <animate
                attributeName="d"
                dur="24s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                values="M0 64C180 30 360 98 600 76C840 54 1020 22 1240 44C1340 54 1390 72 1440 64V120H0V64Z;M0 64C180 42 380 90 620 68C860 46 1040 32 1260 52C1350 60 1395 70 1440 64V120H0V64Z;M0 64C180 30 360 98 600 76C840 54 1020 22 1240 44C1340 54 1390 72 1440 64V120H0V64Z"
              />
            </path>
          </g>
          <use href={`#${id}`} x="1440" />
        </svg>
      </div>
    );
  }

  return (
    <div className={variant === 'heroBand' ? 'w-full overflow-hidden -mt-4' : 'w-full overflow-hidden -mt-px'}>
      <svg className="w-[200%] h-16 md:h-24 block animate-wave-rtl-slow" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
        <g id={id}>
          <path d="M0 64C180 94 360 28 600 48C840 68 1020 104 1240 82C1340 72 1390 54 1440 64V0H0V64Z" className="fill-primary" opacity="0.32">
            <animate
              attributeName="d"
              dur="28s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
              values="M0 64C180 94 360 28 600 48C840 68 1020 104 1240 82C1340 72 1390 54 1440 64V0H0V64Z;M0 64C180 82 380 38 620 56C860 74 1040 94 1260 74C1350 66 1395 56 1440 64V0H0V64Z;M0 64C180 94 360 28 600 48C840 68 1020 104 1240 82C1340 72 1390 54 1440 64V0H0V64Z"
            />
          </path>
          <path d="M0 54C180 84 360 18 600 38C840 58 1020 94 1240 72C1340 62 1390 44 1440 54V0H0V54Z" className="fill-primary">
            <animate
              attributeName="d"
              dur="24s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
              values="M0 54C180 84 360 18 600 38C840 58 1020 94 1240 72C1340 62 1390 44 1440 54V0H0V54Z;M0 54C180 72 380 28 620 46C860 64 1040 84 1260 64C1350 56 1395 46 1440 54V0H0V54Z;M0 54C180 84 360 18 600 38C840 58 1020 94 1240 72C1340 62 1390 44 1440 54V0H0V54Z"
            />
          </path>
        </g>
        <use href={`#${id}`} x="1440" />
      </svg>
    </div>
  );
}

export function TabVesselIcon({ icon }: { icon: 'vase' | 'bowl' | 'mug' | 'jar' }) {
  if (icon === 'vase') {
    return (
      <span className="pointer-events-none absolute -top-[18px] left-1/2 -translate-x-1/2 z-20 block">
        <svg className="w-5 h-5 block text-primary tab-vessel-wobble" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 3c2.3-.3 4.7-.3 7 0-.3 1.4 0 2.6 1 3.9 1.4 1.8 1.6 5.2.8 9.8-.2 1-.5 3.1-.9 4.8H7.6c-.4-1.7-.7-3.8-.9-4.8-.8-4.6-.6-8 .8-9.8 1-1.3 1.3-2.5 1-3.9z" fill="currentColor" />
          <path d="M8.4 12.6c2.4.5 4.8.5 7.2 0" stroke="#FAF7F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.78" />
        </svg>
      </span>
    );
  }
  if (icon === 'bowl') {
    return (
      <span className="pointer-events-none absolute -top-[13px] left-1/2 -translate-x-1/2 z-20 block">
        <svg className="w-6 h-4 block text-primary tab-vessel-wobble" viewBox="0 0 28 18" fill="none" aria-hidden="true">
          <path d="M3 4c7.3-.4 14.7-.4 22 0-.5 6.4-4.2 11.2-8.7 13.2h-4.6C7.2 15.2 3.5 10.4 3 4z" fill="currentColor" />
          <path d="M6.8 8.2c4.8.6 9.6.6 14.4 0" stroke="#FAF7F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.78" />
        </svg>
      </span>
    );
  }
  if (icon === 'mug') {
    return (
      <span className="pointer-events-none absolute -top-[17px] left-1/2 -translate-x-1/2 z-20 block">
        <svg className="w-6 h-5 block text-primary tab-vessel-wobble" viewBox="0 0 26 22" fill="none" aria-hidden="true">
          <path d="M5.5 5c4-.4 8-.4 12 0 .2 5.4-.4 10.8-2 15.5H7.5C5.9 15.8 5.3 10.4 5.5 5z" fill="currentColor" />
          <path d="M17.2 8.2c2.8-.2 4.3 1.2 4.1 3.6-.2 2.2-1.8 3.6-4.5 3.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M7.5 11.5c2.7.5 5.3.5 8 0" stroke="#FAF7F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.78" />
        </svg>
      </span>
    );
  }
  return (
    <span className="pointer-events-none absolute -top-[16px] left-1/2 -translate-x-1/2 z-20 block">
      <svg className="w-6 h-5 block text-primary tab-vessel-wobble" viewBox="0 0 26 22" fill="none" aria-hidden="true">
        <path d="M8.5 3.5c3-.3 6-.3 9 0l-.5 2.5c3.4 2.2 4.8 6.8 3.2 11.8-.4 1.3-1 2.7-1.6 3.7H7.4c-.6-1-1.2-2.4-1.6-3.7-1.6-5-.2-9.6 3.2-11.8l-.5-2.5z" fill="currentColor" />
        <path d="M8.2 12.2c3.2.7 6.4.7 9.6 0" stroke="#FAF7F2" strokeWidth="1.1" strokeLinecap="round" opacity="0.78" />
      </svg>
    </span>
  );
}
