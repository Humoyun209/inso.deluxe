'use client';

import { useCallback, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectedAnchor } from '@/components/HumanAnatomy3D';
import { BRANDS_SHOWCASE, type BrandShowcaseItem, type OrganTarget } from '@/lib/brandsData';
import type { Language } from '@/lib/insopharm-data';

const HumanAnatomy3D = dynamic(() => import('@/components/HumanAnatomy3D'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-cyan-300/30 border-t-cyan-300 animate-spin" />
    </div>
  ),
});

const UNIQUE_MINI_IMAGES = Array.from(
  new Set(
    BRANDS_SHOWCASE.flatMap((item) => [
      item.miniCardImage,
      ...(item.featuredDrugs?.map((d) => d.image) ?? []),
    ])
  )
);

// Real Natural Earth / GeoJSON-derived Central Asia borders (projected onto 460x320 SVG)
const CENTRAL_ASIA_COUNTRIES = [
  {
    id: 'kazakhstan',
    d: 'M386.6 106.9L382.4 106.6L379.6 114.2L372.1 116.2L370.1 132.9L363.2 136L362.5 133.8L355.7 133.9L347.7 130.9L341.1 152.1L344 153.6L343.3 157.6L338 157.4L335.4 154.7L319 160.4L324.8 162.7L323.4 170.7L327.5 182.9L323.6 184.5L325.3 186.4L321.6 189.4L322.6 195L315.1 191.6L312.6 187.5L292.9 185L282.2 185.6L280.6 187.3L267.6 181.5L262.1 184.4L261.5 192.5L246.5 186.9L241 188.1L235.3 197.3L233 196.8L221 205.6L215.8 215.8L211.5 212.9L212.8 210L211.1 207.9L199.7 207.9L198.1 197.7L193.6 197.6L194.4 184.9L191.7 186.4L183.8 175.6L179.4 177.8L168.2 176.8L157.5 178.7L148.6 167.1L125.9 152L102.7 159.3L102.7 206.3L98 206.9L93.3 198.8L85.9 193.3L75.6 196L70.7 200.8L71.8 188.1L73.2 190.1L73.4 188.6L65.9 186.8L63.6 182.4L60 182.7L60.6 179.1L56.3 169.6L51.1 167.7L50.6 164.7L62.7 165.5L57.3 160.9L61.4 154.2L78.1 154.9L73.3 152.1L76.8 145.1L76.4 135.1L70.7 133.6L67.7 136L59.6 132L46.9 139.5L42.3 138.9L41.6 142.2L34.6 137.9L39.6 136.5L32.1 124.5L25.2 122.9L24.7 124.8L21.8 121L22.3 117.4L16.7 115.5L21.6 106.7L19.4 103.7L24.2 91.4L26.9 89.4L32.7 96.9L37.6 96L35.6 87L42.9 84.6L43.5 80.9L51.6 78.5L53.9 74.2L55.8 74.7L55.5 72.6L60.9 74.2L61.1 76.4L69.5 72.4L71.7 76.5L78.9 75.9L89.2 84.2L89.4 88.5L91 87.4L90.6 82L99.9 88.4L107.3 81.4L109.4 82.7L113.4 81.1L116.2 84.2L119 80.8L123.8 80.4L126.9 84.9L134.1 87.1L134.8 89.1L139.4 84.2L145.7 86.8L151.6 85.1L154.2 79L152.6 77L142.6 73.9L143.3 72L139 70.2L148.6 65.3L145.3 61L148 57.1L158.1 56.8L157.7 55.1L149.7 52.9L150.2 50.4L153.3 50.3L147.1 48.6L150.1 46.2L148.2 44.7L161.2 43.6L162 45.6L162.5 43.2L175.4 39.8L186.1 40L186.2 37.3L188.8 35.8L213.1 31.7L213.2 28.9L217.1 28.6L218 26.5L220.2 27.7L219.9 25.6L231.5 29.4L237.2 27.4L238.8 34L241.2 35.5L240.5 39.9L238.5 40L240.3 42.6L244.5 42.6L245.5 40.8L249.3 42.3L248.2 39.1L252.2 42.2L251.7 45.2L254.2 44.5L252.4 43.3L253.5 42.2L260.2 44.7L263.6 43.2L258.9 48.5L260.6 51.2L265.4 48.5L269.5 50.8L269.9 48.1L279.2 42.6L292.2 38L290.1 42.2L287.5 42L288.8 44.4L301 53.3L320.2 85.1L324.3 82.9L324 80.2L326.3 78.5L330.8 80.1L329.8 82.9L333 82.9L333.5 85.8L342.7 86L351.4 82.4L356.1 85.2L358.9 91.9L365.5 94.3L367.6 100.3L376.2 102L381.4 97.9L380.2 100.8L386.6 106.9Z',
    isHubCountry: false,
  },
  {
    id: 'turkmenistan',
    d: 'M150.7 279.4L149.7 266.3L142.3 266.3L139.3 261.3L134.3 259L132.9 254.9L128.3 252.8L124.3 253.6L115.2 249.3L113.7 245.3L97.9 247.8L92.3 252.2L90.8 256L84 257.3L84.7 237.1L80.9 231.5L77.1 231.6L77.2 233.7L78.3 227.5L77.7 229.3L82.4 229.3L79.5 227.7L80.6 223.5L74.8 223.1L75.7 226.1L73.4 222.6L73.4 217L75 209.3L76.7 213.3L80.2 213.8L81.3 211.8L82.3 215.2L88.5 214.6L87.1 211.8L90.2 212.7L91.8 210L85.6 204.4L84 196.8L81.9 195.8L75.4 197.8L73.7 201.5L74.6 209.8L70.7 200.8L73.6 197.7L85.9 193.3L93.3 198.8L98 206.9L112.1 207.2L113.5 205.7L111.5 199.3L115.5 195.5L119.7 195.2L121.2 191.2L125.4 193.9L122.2 189.4L125.5 189.4L126.4 187.5L132.5 193.2L139.5 195.2L138.3 198.1L141.5 200.4L139.6 200.8L140 205.4L143.5 207.7L150.8 208.4L152.5 206.6L156.2 208.8L162 224L172.8 233.6L189.9 245.8L199.2 248.9L197.7 257.5L191.3 254.3L189 258.6L182.7 259.9L179.7 271L175.8 274.5L167.3 276.3L167.1 281.7L163.6 284.1L159.9 285.5L157.1 281.5L150.7 279.4Z',
    isHubCountry: false,
  },
  {
    id: 'kyrgyzstan',
    d: 'M322.2 195.2L322.4 197.2L305.4 205.6L302.9 209.9L291.6 210.5L287.1 218.8L281.2 219.5L280.1 215.1L276.8 217.6L273.5 216.7L273.8 219.1L265.7 222.7L264.3 230.1L252.5 231.2L249.9 233.6L248.3 231.3L245.4 232.4L243 228.2L236.7 231.2L234.1 228.3L223.4 229.4L222.9 225.4L225.4 221.6L229.5 220.5L234.5 222.8L234.1 224.5L238.7 219.8L245.2 221.4L249.3 217.4L251.4 218.3L251 215.5L253.5 216.7L258.3 212.8L249.3 210.4L244.9 203.4L242.4 209L236.7 207.4L235.8 204.4L231.2 203.8L240.9 195.6L237.5 193.7L242.5 187.4L250.5 187.9L261.5 192.5L262.1 184.4L267.6 181.5L280.6 187.3L282.2 185.6L292.9 185L312.6 187.5L315.1 191.6L319.6 192.2L322.2 195.2Z',
    isHubCountry: false,
  },
  {
    id: 'tajikistan',
    d: 'M238.4 220.2L234.1 224.5L234.5 222.8L229.8 220.6L225.4 221.6L222.9 225.4L223.4 229.4L234.1 228.3L236.7 231.2L243 228.2L245.4 232.4L248.3 231.3L249.9 233.6L252.5 231.2L262.6 230.3L264.1 241.1L266.4 242.1L269 240.3L273.5 242.9L275.6 257.7L268.8 256.2L263.3 258.9L263.7 256.2L259.6 255.7L253.8 261.3L244.7 265.7L242.7 261L244.2 250.2L241.1 249.8L242 245.6L238.3 242.8L231.3 249.5L231.2 254.7L225.3 254.2L223.5 260.2L219.2 257.4L211.7 262.6L209.6 260.3L209.8 255.7L214.9 246.6L212.1 242L212.4 236.1L208.8 236.2L205.7 233.2L206.4 229.9L209.1 228.1L216.3 229L218.5 223.5L219.6 224.8L218.6 222.2L220.6 222.1L216.9 221.1L223.3 220.7L223.9 213.2L227.2 215.1L233 210L236.7 213.8L233.1 218.6L238.4 220.2Z',
    isHubCountry: false,
  },
  {
    id: 'uzbekistan',
    d: 'M238.4 220.2L233.1 218.6L236.7 213.8L233.4 209.9L227.2 215.1L224 213.1L223.3 220.7L216.9 221.1L220.6 222.1L218.6 222.2L219.6 224.8L218.5 223.5L216.3 229L209.1 228.1L206.4 229.9L205.7 233.2L208.8 236.2L212.4 236.1L212.1 242L214.9 246.6L209.7 259.1L198.2 257L199.2 248.9L189.9 245.8L172.8 233.6L162 224L156.2 208.8L152.5 206.6L150.8 208.4L143.5 207.7L140 205.4L139.6 200.8L141.5 200.4L138.3 198.1L139.5 195.2L132.5 193.2L126.6 187.6L122.2 189.4L125.4 193.9L121.2 191.2L119.7 195.2L115.5 195.5L111.5 199.3L112.3 207.1L102.7 206.3L102.7 159.3L125.9 152L148.6 167.1L157.5 178.7L168.2 176.8L179.4 177.8L183.8 175.6L191.7 186.4L194.4 184.9L193.6 197.6L198.1 197.7L199.7 207.9L211.1 207.9L212.8 210L211.5 212.9L215.8 215.8L221 205.6L239.5 194L240.9 195.6L231.2 203.8L235.8 204.4L236.7 207.4L242.4 209L244.9 203.4L249.3 210.4L258.3 212.8L253.5 216.7L251 215.5L251.4 218.3L249.3 217.4L245.2 221.4L241.1 219.1L238.4 220.2Z',
    isHubCountry: true,
  },
];

const CA_TASHKENT = {
  x: 222.9,
  y: 206.6,
  label: { ru: 'Ташкент', uz: 'Toshkent', en: 'Tashkent', zh: '塔什干' },
};

const CA_CAPITALS: {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: 'start' | 'middle' | 'end';
  label: Record<Language, string>;
}[] = [
  {
    id: 'astana',
    x: 243.0,
    y: 80.3,
    dx: -8,
    dy: -7,
    anchor: 'end',
    label: { ru: 'Астана', uz: 'Ostona', en: 'Astana', zh: '阿斯塔纳' },
  },
  {
    id: 'bishkek',
    x: 271.3,
    y: 186.5,
    dx: 9,
    dy: -6,
    anchor: 'start',
    label: { ru: 'Бишкек', uz: 'Bishkek', en: 'Bishkek', zh: '比什凯克' },
  },
  {
    id: 'dushanbe',
    x: 218.8,
    y: 241.7,
    dx: 9,
    dy: 10,
    anchor: 'start',
    label: { ru: 'Душанбе', uz: 'Dushanbe', en: 'Dushanbe', zh: '杜尚别' },
  },
  {
    id: 'ashgabat',
    x: 124.0,
    y: 249.4,
    dx: -8,
    dy: 14,
    anchor: 'end',
    label: { ru: 'Ашхабад', uz: 'Ashxobod', en: 'Ashgabat', zh: '阿什哈巴德' },
  },
];

const UZ_NODES = [
  { x: 132, y: 178 },
  { x: 174, y: 216 },
  { x: 196, y: 218 },
  { x: 247, y: 210 },
];

const CALLOUT_ANCHORS: Record<OrganTarget | 'logistics-map', { x1: number; y1: number; dotColor?: string }> = {
  'lungs-gi': { x1: 186, y1: 146, dotColor: '#FDA4AF' },
  'stomach-gi': { x1: 142, y1: 176, dotColor: '#FB923C' },
  'heart-vessels': { x1: 144, y1: 152, dotColor: '#FB7185' },
  'brain-cns': { x1: 168, y1: 108, dotColor: '#F9A8D4' },
  'blood-hematology': { x1: 156, y1: 150, dotColor: '#EF4444' },
  'muscles-motor': { x1: 196, y1: 136, dotColor: '#FB7185' },
  vitality: { x1: 156, y1: 154, dotColor: '#FBBF24' },
  'systemic-gmp': { x1: 156, y1: 150, dotColor: '#93C5FD' },
  'logistics-map': { x1: 222.9, y1: 206.6 },
};

function CentralAsiaMapSvg({
  lang,
  reducedMotion,
}: {
  lang: Language;
  reducedMotion: boolean;
}) {
  return (
    <svg
      viewBox="0 0 460 320"
      className="w-full h-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ca-country-fill" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#1E4E79" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0D2849" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id="ca-uz-fill" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#1D5D9B" stopOpacity="0.62" />
        </linearGradient>
        <radialGradient id="ca-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <filter id="ca-rim-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Isometric projection grid plane under Central Asia */}
      <g stroke="rgba(103, 232, 249, 0.11)" strokeWidth="0.7" fill="none">
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 138 + i * 18;
          return <line key={`h-${i}`} x1={18 + i * 5} y1={y} x2={442 - i * 4} y2={y - 46} />;
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 32 + i * 36;
          return <line key={`v-${i}`} x1={x} y1={296} x2={x + 56} y2={92} />;
        })}
      </g>

      {/* Central Asian Republics */}
      <g filter="url(#ca-rim-glow)">
        {CENTRAL_ASIA_COUNTRIES.map((country) => (
          <path
            key={country.id}
            d={country.d}
            fill={country.isHubCountry ? 'url(#ca-uz-fill)' : 'url(#ca-country-fill)'}
            stroke={country.isHubCountry ? '#67E8F9' : 'rgba(103, 232, 249, 0.5)'}
            strokeWidth={country.isHubCountry ? '1.6' : '1.05'}
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Domestic Uzbekistan nodes connected to Tashkent */}
      <g fill="none">
        {UZ_NODES.map((node, i) => (
          <g key={i}>
            <line
              x1={CA_TASHKENT.x}
              y1={CA_TASHKENT.y}
              x2={node.x}
              y2={node.y}
              stroke="rgba(186, 230, 253, 0.35)"
              strokeWidth="0.85"
              strokeDasharray="2 3"
            />
            <circle cx={node.x} cy={node.y} r="2" fill="#BAE6FD" opacity="0.85" />
          </g>
        ))}
      </g>

      {/* Animated Regional Supply Arcs from Tashkent to Central Asian Capitals */}
      <g fill="none">
        {CA_CAPITALS.map((cap, idx) => {
          const midX = (CA_TASHKENT.x + cap.x) / 2 - (cap.id === 'astana' ? 24 : 0);
          const midY = Math.min(CA_TASHKENT.y, cap.y) - (cap.id === 'astana' ? 8 : 22 + idx * 4);
          const d = `M ${CA_TASHKENT.x} ${CA_TASHKENT.y} Q ${midX} ${midY} ${cap.x} ${cap.y}`;
          return (
            <g key={cap.id}>
              <path d={d} stroke="rgba(103, 232, 249, 0.32)" strokeWidth="1.15" />
              {!reducedMotion && (
                <path
                  d={d}
                  stroke="#E0F2FE"
                  strokeWidth="1.6"
                  strokeDasharray="6 18"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="24"
                    to="0"
                    dur={`${2.0 + idx * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </path>
              )}
            </g>
          );
        })}
      </g>

      {/* 4 Neighboring Capitals (Pins + Labels) */}
      {CA_CAPITALS.map((cap) => (
        <g key={cap.id}>
          <circle cx={cap.x} cy={cap.y} r="5.5" fill="rgba(103, 232, 249, 0.2)" />
          <circle cx={cap.x} cy={cap.y} r="2.7" fill="#E0F2FE" stroke="#0B1B3B" strokeWidth="0.8" />
          <text
            x={cap.x + cap.dx}
            y={cap.y + cap.dy}
            textAnchor={cap.anchor}
            className="fill-white/90 text-[10px] font-semibold tracking-[0.04em]"
            style={{ paintOrder: 'stroke', stroke: '#0D1B34', strokeWidth: '3px', strokeLinejoin: 'round' }}
          >
            {cap.label[lang]}
          </text>
        </g>
      ))}

      {/* Tashkent Primary Hub (Pin + Pulse + Label) */}
      <g>
        <circle cx={CA_TASHKENT.x} cy={CA_TASHKENT.y} r="18" fill="url(#ca-hub-glow)" />
        <circle cx={CA_TASHKENT.x} cy={CA_TASHKENT.y} r="4.2" fill="#FFFFFF" stroke="#0B1B3B" strokeWidth="1" />
        {!reducedMotion && (
          <circle
            cx={CA_TASHKENT.x}
            cy={CA_TASHKENT.y}
            r="8"
            stroke="#BAE6FD"
            strokeWidth="1.2"
            fill="none"
          >
            <animate attributeName="r" values="6;17;6" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.9;0;0.9" dur="2.4s" repeatCount="indefinite" />
          </circle>
        )}
        <text
          x={CA_TASHKENT.x - 10}
          y={CA_TASHKENT.y - 7}
          textAnchor="end"
          className="fill-[#67E8F9] text-[10.5px] font-bold tracking-[0.05em]"
          style={{ paintOrder: 'stroke', stroke: '#0D1B34', strokeWidth: '3.5px', strokeLinejoin: 'round' }}
        >
          {CA_TASHKENT.label[lang]}
        </text>
      </g>
    </svg>
  );
}

export default function InsoBrandStage({
  brand,
  lang,
  selectedDrugId,
  compact = false,
}: {
  brand: BrandShowcaseItem;
  lang: Language;
  selectedDrugId?: string | null;
  compact?: boolean;
}) {
  const reducedMotion = Boolean(useReducedMotion());
  const isMap = brand.sceneMode === 'logistics-map';
  const activeDrug =
    brand.featuredDrugs?.find((d) => d.id === selectedDrugId) ?? brand.featuredDrugs?.[0];
  const effectiveTarget = activeDrug?.targetOrgan ?? brand.targetOrgan ?? 'lungs-gi';
  const effectiveCallout = activeDrug ? activeDrug.callout[lang] : brand.callout[lang];
  const effectiveMiniImage = activeDrug ? activeDrug.image : brand.miniCardImage;
  const effectiveMiniTitle = activeDrug
    ? `${activeDrug.name[lang]} · ${activeDrug.priceWithVat}`
    : brand.miniCardTitle[lang];

  const anchorKey = isMap ? 'logistics-map' : effectiveTarget;
  const anchor = CALLOUT_ANCHORS[anchorKey];
  const dotColor = anchor.dotColor ?? brand.accentColor;

  const lineEndY = 54;
  const elbowX = Math.min(anchor.x1 + Math.round(Math.abs(anchor.y1 - lineEndY) * 0.36), 340);

  const lineRef = useRef<SVGPolylineElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const pulseRef = useRef<SVGCircleElement | null>(null);

  const handleProjectAnchor = useCallback((pt: ProjectedAnchor) => {
    const x = pt.x.toFixed(1);
    const y = pt.y.toFixed(1);
    const ex = Math.min(pt.x + Math.abs(pt.y - lineEndY) * 0.36, 340).toFixed(1);
    if (lineRef.current) {
      lineRef.current.setAttribute('points', `${x},${y} ${ex},${lineEndY} 436,${lineEndY}`);
    }
    if (dotRef.current) {
      dotRef.current.setAttribute('cx', x);
      dotRef.current.setAttribute('cy', y);
    }
    if (pulseRef.current) {
      pulseRef.current.setAttribute('cx', x);
      pulseRef.current.setAttribute('cy', y);
    }
  }, []);

  return (
    <div
      className={`relative rounded-2xl border border-white/10 bg-[#112240] overflow-hidden shadow-[0_24px_64px_-22px_rgba(0,0,0,0.65)] ${
        compact ? 'aspect-[23/16]' : 'aspect-[23/16]'
      }`}
    >
      {/* Engineering coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Soft dynamic radial glow matching the active brand & silhouette focus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${isMap ? '50% 48%' : '34% 52%'}, ${brand.glowColor}, transparent 68%)`,
        }}
      />

      {/* 4 corner crosshair marks (+) */}
      {[
        'top-3 left-3',
        'top-3 right-3',
        'bottom-3 left-3',
        'bottom-3 right-3',
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} z-20 text-white/25 font-light text-base leading-none select-none`}
        >
          +
        </span>
      ))}

      {/* Central Visual Scene: Interactive 3D Upper-Body Anatomy or Central Asia Logistics Map */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={isMap ? 'logistics-map' : 'anatomy-3d'}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 1.01 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            {isMap ? (
              <CentralAsiaMapSvg lang={lang} reducedMotion={reducedMotion} />
            ) : (
              <HumanAnatomy3D
                target={effectiveTarget}
                vitality={brand.sceneMode === 'full-body-vitality' || activeDrug?.targetOrgan === 'vitality'}
                reducedMotion={reducedMotion}
                lang={lang}
                onProjectAnchor={handleProjectAnchor}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Technical Callout Leader Line + Pulsing Target Dot (shares 460x320 aspect 1:1) */}
        <svg
          key={isMap ? 'map-callout' : 'anatomy-callout'}
          viewBox="0 0 460 320"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-20 hidden sm:block"
        >
          <polyline
            ref={lineRef}
            points={`${anchor.x1},${anchor.y1} ${elbowX},${lineEndY} 436,${lineEndY}`}
            fill="none"
            stroke="rgba(255,255,255,0.48)"
            strokeWidth="0.95"
          />
          <circle ref={dotRef} cx={anchor.x1} cy={anchor.y1} r="3" fill={dotColor} />
          {!reducedMotion && (
            <circle
              ref={pulseRef}
              cx={anchor.x1}
              cy={anchor.y1}
              r="7"
              stroke={dotColor}
              strokeWidth="1"
              fill="none"
              opacity="0.7"
            >
              <animate attributeName="r" values="4;12;4" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2.6s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>

        {/* Label pinned directly above y=54/320 leader line */}
        <div
          style={{ bottom: '84.5%' }}
          className="pointer-events-none absolute right-5 sm:right-6 z-20 text-right"
        >
          <span className="inline-block whitespace-nowrap text-[0.625rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-white/90 leading-tight drop-shadow-xs">
            {effectiveCallout}
          </span>
        </div>
      </div>

      {/* Bottom-Right Spotlight Product / Complex Photo Showcase */}
      <div
        className={`absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-20 rounded-2xl overflow-hidden bg-[#0A162B]/92 border border-white/20 shadow-[0_22px_48px_rgba(0,0,0,0.72)] backdrop-blur-md transition-all ${
          isMap
            ? 'w-36 sm:w-48'
            : activeDrug
            ? 'w-44 sm:w-60 lg:w-[16rem]'
            : 'w-40 sm:w-52 lg:w-56'
        }`}
      >
        <div
          className={`relative w-full bg-[#071022] ${
            isMap ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          {UNIQUE_MINI_IMAGES.map((src) => {
            const visible = src === effectiveMiniImage;
            return (
              <Image
                key={src}
                src={src}
                alt={visible ? effectiveMiniTitle : ''}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 260px, 200px"
                aria-hidden={!visible}
                className={`object-cover object-center transition-opacity duration-300 ${
                  visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            );
          })}
        </div>
        <div className="px-3 py-2.5 border-t border-white/10">
          {activeDrug ? (
            <div className="space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs sm:text-[0.8125rem] font-semibold text-white truncate">
                  {activeDrug.name[lang]}
                </p>
                <span className="text-[0.625rem] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-[#93C5FD] shrink-0">
                  {activeDrug.organLabel[lang]}
                </span>
              </div>
              <p className="text-[0.6875rem] font-medium text-white/75">
                {activeDrug.priceWithVat}
              </p>
            </div>
          ) : (
            <p className="text-[0.6875rem] sm:text-xs font-medium text-white/90 truncate text-center">
              {effectiveMiniTitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
