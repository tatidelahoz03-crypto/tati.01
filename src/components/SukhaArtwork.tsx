import React from 'react';
import type { PortfolioItem } from '../data/portfolioData';

export const OrganicWaveTop: React.FC = () => (
  <div className="w-full overflow-hidden leading-none pointer-events-none select-none">
    <svg
      viewBox="0 0 1440 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-7 sm:h-10 md:h-12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 0H1440V22C1260 44 1080 10 880 28C680 46 470 14 260 32C140 42 60 32 0 24V0Z"
        fill="#B7D1C0"
      />
    </svg>
  </div>
);

export const SukhaFlameMark: React.FC<{
  color?: string;
  className?: string;
}> = ({ color = '#123244', className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M24 7C21.5 11.5 14 16.8 14 25.5C14 31.3 18.5 36 24 36C29.5 36 34 31.3 34 25.5C34 21.3 31.8 17.5 28.8 14.5C28.5 18 26.8 20.4 24.5 21.4C24.8 17.2 26 12.6 24 7Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 36C21.5 36 19.5 33.8 19.5 31C19.5 28.5 21.5 26.8 24 25C26.5 26.8 28.5 28.5 28.5 31C28.5 33.8 26.5 36 24 36Z"
      stroke={color}
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CupcakeIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#123244',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="10" r="2.2" fill="#B7D1C0" />
    <path
      d="M15 24C15 18.5 19 14 24 14C29 14 33 18.5 33 24"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M13 24H35L31.5 37H16.5L13 24Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M17 20C19.5 22 28.5 22 31 20"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const CookieIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#123244',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="12" stroke={color} strokeWidth="2" />
    <circle cx="20" cy="20" r="1.4" fill={color} />
    <circle cx="28" cy="21" r="1.4" fill={color} />
    <circle cx="23" cy="26" r="1.4" fill={color} />
    <circle cx="29" cy="28" r="1.4" fill={color} />
    <circle cx="19" cy="29" r="1.4" fill={color} />
  </svg>
);

export const WhiskIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#123244',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M32 37L24 23"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M24 23C18.5 20 15.5 14 18 11.5C20.5 9 25.5 14 24 23Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M24 23C22 16 20 12 18 11.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const PipingBagIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#123244',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M28 13L35 20L19 34L14 35L15 30L28 13Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M15.5 29.5L19.5 33.5"
      stroke={color}
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const HeartLineIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#8CA996',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 34C24 34 14 27.5 14 20.5C14 17.2 16.6 15 19.5 15C21.6 15 23.2 16.2 24 17.6C24.8 16.2 26.4 15 28.5 15C31.4 15 34 17.2 34 20.5C34 27.5 24 34 24 34Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleLineIcon: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-10 h-10',
  color = '#123244',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 14V34" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    <path d="M14 24H34" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
    <path d="M17.5 17.5L30.5 30.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M30.5 17.5L17.5 30.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

interface ArtworkProps {
  type: PortfolioItem['artworkType'];
  expanded?: boolean;
}

export const SukhaArtwork: React.FC<ArtworkProps> = ({ type, expanded = false }) => {
  const heightClass = expanded ? 'min-h-[340px] sm:min-h-[400px]' : 'h-64 sm:h-72';

  switch (type) {
    case 'logo-principal':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden`}
        >
          <div className="flex items-center justify-center flex-1 gap-5 sm:gap-7">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#B7D1C0] flex flex-col items-center justify-center text-center shadow-xs transition-transform duration-300 group-hover:scale-[1.02]">
              <SukhaFlameMark color="#123244" className="w-9 h-9 mb-1" />
              <span className="font-display text-2xl sm:text-[26px] tracking-wide text-[#123244] leading-none">
                SUKHA
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.18em] text-[#123244]/85 mt-1 font-medium">
                COOKIES &amp; CAKES
              </span>
            </div>

            <div className="hidden sm:flex flex-col gap-2.5 w-36">
              <div className="rounded-xl bg-[#F3F5F0] border border-[#123244]/10 py-3 px-4 flex flex-col items-center">
                <SukhaFlameMark color="#123244" className="w-5 h-5 mb-0.5" />
                <span className="font-display text-sm text-[#123244]">SUKHA</span>
                <span className="text-[6px] tracking-[0.16em] text-[#123244]/75">
                  COOKIES &amp; CAKES
                </span>
              </div>
              <div className="rounded-xl bg-[#123244] py-3 px-4 flex flex-col items-center">
                <SukhaFlameMark color="#F8F6EE" className="w-5 h-5 mb-0.5" />
                <span className="font-display text-sm text-[#F8F6EE]">SUKHA</span>
                <span className="text-[6px] tracking-[0.16em] text-[#F8F6EE]/80">
                  COOKIES &amp; CAKES
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5">
            <span>BrandBook · Pág. 01</span>
            <span>Logotipo Principal &amp; Versiones</span>
          </div>
        </div>
      );

    case 'iconos-reposteria':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 flex-1 items-center">
            {[
              { label: 'Cupcakes', Icon: CupcakeIcon, color: '#123244' },
              { label: 'Galletas', Icon: CookieIcon, color: '#123244' },
              { label: 'Batidores', Icon: WhiskIcon, color: '#123244' },
              { label: 'Mangas', Icon: PipingBagIcon, color: '#123244' },
              { label: 'Corazones', Icon: HeartLineIcon, color: '#8CA996' },
              { label: 'Destellos', Icon: SparkleLineIcon, color: '#8CA996' },
            ].map(({ label, Icon, color }) => (
              <div
                key={label}
                className="bg-white rounded-xl border border-[#123244]/10 py-3 px-2 flex flex-col items-center justify-center gap-1.5"
              >
                <Icon className="w-8 h-8 sm:w-9 sm:h-9" color={color} />
                <span className="text-[10px] font-medium text-[#123244]/80">{label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5 mt-3">
            <span>BrandBook · Pág. 04</span>
            <span>Trazos redondeados lineales</span>
          </div>
        </div>
      );

    case 'post-antojo':
      return (
        <div
          className={`w-full ${heightClass} bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="flex-1 rounded-2xl bg-[#EBF1ED] p-6 sm:p-7 flex flex-col justify-center items-start relative overflow-hidden">
            <div className="absolute right-5 top-5 opacity-70">
              <HeartLineIcon className="w-7 h-7" color="#8CA996" />
            </div>
            <p className="text-xs font-semibold text-[#123244] tracking-wide mb-1.5">
              Antojo del día
            </p>
            <h4 className="font-display italic text-2xl sm:text-3xl text-[#123244] leading-snug mb-5">
              Un momento
              <br />
              más dulce.
            </h4>
            <span className="inline-flex items-center justify-center rounded-full bg-[#8CA996] text-white text-[10px] font-semibold tracking-[0.14em] px-5 py-2">
              DESCÚBRELO
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5 mt-3">
            <span>BrandBook · Pág. 05</span>
            <span>Redes Sociales · Feed 1:1</span>
          </div>
        </div>
      );

    case 'flyer-menu':
      return (
        <div
          className={`w-full ${heightClass} bg-[#EBF1ED] p-4 sm:p-5 flex items-center justify-center`}
        >
          <div className="w-48 sm:w-52 h-full max-h-[310px] bg-[#F8F6EE] rounded-xl border border-[#123244]/15 shadow-xs overflow-hidden flex flex-col justify-between">
            <div className="bg-[#B7D1C0] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <SukhaFlameMark color="#123244" className="w-4 h-4" />
                <span className="font-display text-xs font-semibold text-[#123244]">
                  SUKHA
                </span>
              </div>
              <span className="text-[8px] font-semibold tracking-wider text-[#123244]/80">
                CARTA DULCE
              </span>
            </div>
            <div className="px-4 py-3 flex-1 flex flex-col justify-center gap-2">
              <p className="font-display text-base text-[#123244] leading-tight">
                Repostería artesanal para cada pausa
              </p>
              <div className="space-y-1.5 text-[10px] text-[#123244]/85 border-t border-[#123244]/10 pt-2">
                <div className="flex items-center justify-between">
                  <span>Caja × 6 Galletas</span>
                  <span className="font-semibold tabular-nums">$28.000</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Mini Cakes Vainilla</span>
                  <span className="font-semibold tabular-nums">$34.000</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Box Regalo SUKHA</span>
                  <span className="font-semibold tabular-nums">$52.000</span>
                </div>
              </div>
            </div>
            <div className="bg-[#123244] text-[#F8F6EE] px-4 py-2 flex items-center justify-between text-[9px]">
              <span>Pedidos personalizados</span>
              <span className="text-[#B7D1C0] font-medium">@sukha.cakes</span>
            </div>
          </div>
        </div>
      );

    case 'empaques-stickers':
      return (
        <div
          className={`w-full ${heightClass} bg-[#FFFFFF] p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="grid grid-cols-2 gap-4 flex-1 items-center">
            <div className="flex flex-col items-center justify-center">
              <svg viewBox="0 0 180 135" className="w-full max-w-[165px]" aria-hidden="true">
                <polygon
                  points="20,50 90,14 160,50"
                  fill="#F8F6EE"
                  stroke="#123244"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <rect
                  x="20"
                  y="50"
                  width="140"
                  height="72"
                  fill="#B7D1C0"
                  stroke="#123244"
                  strokeWidth="2"
                />
                <polygon
                  points="20,50 90,88 160,50"
                  fill="#F8F6EE"
                  stroke="#123244"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <text
                  x="90"
                  y="57"
                  textAnchor="middle"
                  fill="#123244"
                  fontSize="13"
                  fontFamily="Playfair Display, Georgia, serif"
                >
                  SUKHA
                </text>
              </svg>
              <span className="text-[11px] text-[#123244]/75 mt-1 font-medium">
                Caja en Marfil &amp; Verde nube
              </span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-[#B7D1C0] flex flex-col items-center justify-center shadow-xs">
                <SukhaFlameMark color="#123244" className="w-7 h-7 mb-0.5" />
                <span className="font-display text-base text-[#123244] leading-none">
                  SUKHA
                </span>
                <span className="text-[6px] tracking-[0.15em] text-[#123244]/85 mt-0.5">
                  COOKIES &amp; CAKES
                </span>
              </div>
              <span className="text-[11px] text-[#123244]/75 mt-2 font-medium">
                Sticker redondo de cierre
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5">
            <span>BrandBook · Pág. 05</span>
            <span>Empaques &amp; Etiquetas</span>
          </div>
        </div>
      );

    case 'patrones-texturas':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="flex-1 rounded-2xl bg-[#E8EFEA] border border-[#123244]/10 p-4 grid grid-cols-5 grid-rows-3 place-items-center">
            {Array.from({ length: 15 }).map((_, idx) =>
              idx % 2 === 0 ? (
                <HeartLineIcon key={idx} className="w-6 h-6" color="#8CA996" />
              ) : (
                <SparkleLineIcon key={idx} className="w-5 h-5" color="#123244" />
              )
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5 mt-3">
            <span>BrandBook · Pág. 04</span>
            <span>Patrón repetible para envoltorio</span>
          </div>
        </div>
      );

    case 'esencia-paleta':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="bg-white rounded-xl border border-[#123244]/10 p-4 flex-1 flex flex-col justify-between">
            <div>
              <p className="font-display italic text-xl text-[#123244] leading-snug">
                “Dulces momentos, hechos con amor”
              </p>
              <p className="text-xs text-[#123244]/75 mt-1.5">
                Cálido · Cercano · Alegre · Dulce
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2 pt-3">
              {[
                { label: '#B7D1C0', bg: '#B7D1C0' },
                { label: '#8CA996', bg: '#8CA996' },
                { label: '#123244', bg: '#123244' },
                { label: '#F8F6EE', bg: '#F8F6EE' },
              ].map((sw) => (
                <div key={sw.label} className="flex flex-col items-center gap-1">
                  <div
                    className="w-9 h-9 rounded-full border border-[#123244]/12"
                    style={{ backgroundColor: sw.bg }}
                  />
                  <span className="text-[9px] font-medium text-[#123244]/75 tabular-nums">
                    {sw.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5 mt-3">
            <span>BrandBook · Pág. 02–03</span>
            <span>Esencia &amp; Sistema Visual</span>
          </div>
        </div>
      );

    case 'carrusel-esencia':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 flex items-center justify-center gap-3`}
        >
          <div className="w-40 h-44 rounded-xl bg-white border border-[#123244]/12 p-4 flex flex-col justify-between shadow-xs">
            <span className="text-[9px] font-semibold tracking-wider text-[#8CA996]">
              01 / ESENCIA
            </span>
            <p className="font-display italic text-base text-[#123244] leading-snug">
              Una pausa dulce en el día.
            </p>
            <HeartLineIcon className="w-5 h-5 self-end" color="#8CA996" />
          </div>
          <div className="w-40 h-44 rounded-xl bg-[#123244] p-4 flex flex-col justify-between text-[#F8F6EE] shadow-xs">
            <span className="text-[9px] font-semibold tracking-wider text-[#B7D1C0]">
              02 / PROMESA
            </span>
            <p className="font-display text-sm leading-snug">
              Postres para disfrutar con todos los sentidos.
            </p>
            <CupcakeIcon className="w-6 h-6 self-end" color="#B7D1C0" />
          </div>
        </div>
      );

    case 'flyer-agradecimiento':
      return (
        <div
          className={`w-full ${heightClass} bg-[#EBF1ED] p-5 flex items-center justify-center`}
        >
          <div className="w-full max-w-[280px] rounded-xl bg-[#F8F6EE] border border-[#123244]/15 p-5 text-center shadow-xs">
            <div className="w-10 h-10 rounded-full bg-[#B7D1C0] mx-auto mb-2.5 flex items-center justify-center">
              <SukhaFlameMark color="#123244" className="w-5 h-5" />
            </div>
            <h4 className="font-display italic text-lg text-[#123244] mb-1.5">
              Gracias por tu pedido
            </h4>
            <p className="text-[11px] text-[#123244]/80 leading-relaxed mb-3">
              Cada detalle fue horneado y empacado con dedicación para hacer tu día un
              poquito más especial.
            </p>
            <div className="border-t border-[#123244]/10 pt-2 text-[9px] font-semibold tracking-widest text-[#8CA996]">
              SUKHA · COOKIES &amp; CAKES
            </div>
          </div>
        </div>
      );

    case 'highlights-kit':
      return (
        <div
          className={`w-full ${heightClass} bg-white p-5 sm:p-6 flex flex-col justify-between`}
        >
          <div className="flex-1 flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
            {[
              { label: 'Cupcakes', Icon: CupcakeIcon },
              { label: 'Galletas', Icon: CookieIcon },
              { label: 'Recetas', Icon: WhiskIcon },
              { label: 'Pedidos', Icon: PipingBagIcon },
            ].map(({ label, Icon }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#B7D1C0]/70 border border-[#8CA996]/50 flex items-center justify-center">
                  <Icon className="w-7 h-7" color="#123244" />
                </div>
                <span className="text-[10px] font-medium text-[#123244]">{label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#123244]/65 border-t border-[#123244]/10 pt-2.5">
            <span>Instagram Highlights</span>
            <span>4 portadas circulares</span>
          </div>
        </div>
      );

    case 'sellos-botanicos':
      return (
        <div
          className={`w-full ${heightClass} bg-[#F8F6EE] p-5 sm:p-6 flex items-center justify-center gap-4`}
        >
          <div className="w-28 h-28 rounded-full border-2 border-dashed border-[#123244]/40 flex flex-col items-center justify-center bg-white">
            <SukhaFlameMark color="#123244" className="w-7 h-7" />
            <span className="font-display text-xs text-[#123244] mt-0.5">HECHO CON AMOR</span>
          </div>
          <div className="w-28 h-28 rounded-2xl border border-[#8CA996]/50 bg-[#EBF1ED] flex flex-col items-center justify-center gap-1">
            <SparkleLineIcon className="w-7 h-7" color="#123244" />
            <span className="text-[10px] font-semibold tracking-wider text-[#123244]">
              ARTESANAL
            </span>
          </div>
        </div>
      );

    case 'flyer-lanzamiento':
      return (
        <div
          className={`w-full ${heightClass} bg-[#123244] p-5 sm:p-6 flex items-center justify-center`}
        >
          <div className="w-full max-w-[260px] rounded-xl bg-[#F8F6EE] p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold tracking-[0.16em] text-[#8CA996]">
                EDICIÓN LIMITADA
              </span>
              <SparkleLineIcon className="w-4 h-4" color="#123244" />
            </div>
            <div>
              <h4 className="font-display text-xl text-[#123244] leading-tight">
                Nueva Caja Degustación
              </h4>
              <p className="text-[11px] text-[#123244]/75 mt-1">
                6 sabores artesanales envueltos con nuestro patrón salvia.
              </p>
            </div>
            <div className="rounded-lg bg-[#B7D1C0]/60 px-3 py-2 flex items-center justify-between text-[11px] font-semibold text-[#123244]">
              <span>Reserva tu caja</span>
              <span>Cupos limitados</span>
            </div>
          </div>
        </div>
      );
  }
};
