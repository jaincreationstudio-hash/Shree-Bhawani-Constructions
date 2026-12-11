import React from 'react';

export type FloorPlanType =
  | 'p1-ground'
  | 'p1-first'
  | 'p1-3d'
  | 'p2-ground'
  | 'p2-first'
  | 'p2-second'
  | 'p2-3d'
  | 'p3-ground'
  | 'p3-first'
  | 'p3-3d'
  | 'p4-ground'
  | 'p4-first'
  | 'p4-second'
  | 'p4-3d'
  | 'p5-ground'
  | 'p5-typical'
  | 'p5-3d';

interface FloorPlanPlateProps {
  planType: FloorPlanType;
  title: string;
  subtitle: string;
  orientation: string;
  darkMode?: boolean;
  accentHex?: string;
  className?: string;
}

/**
 * Clean, legible, true-to-concept SVG architectural floor plans & 3D axonometric drawings
 * tailored for all 5 residential and commercial projects (Ground, First, Second Floors & 3D Views).
 */
export const FloorPlanPlate: React.FC<FloorPlanPlateProps> = ({
  planType,
  title,
  subtitle,
  orientation,
  darkMode = false,
  accentHex = '#9A5B2F',
  className = '',
}) => {
  const bg = darkMode ? '#141210' : '#F4F2EC';
  const ink = darkMode ? '#EAE4D8' : '#1B1D1F';
  const muted = darkMode ? '#9E9688' : '#5C616B';
  const grid = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(20,20,20,0.06)';
  const roomFill = darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.68)';
  const accentFill = darkMode ? `${accentHex}24` : `${accentHex}16`;

  const is3D = planType.endsWith('-3d');

  return (
    <div
      style={{ backgroundColor: bg, color: ink }}
      className={`relative w-full h-full flex flex-col justify-between p-5 sm:p-7 select-none ${className}`}
    >
      {/* Top Blueprint Title Strip */}
      <div className="flex items-center justify-between gap-4 text-[11px] font-mono" style={{ color: muted }}>
        <span className="truncate font-semibold" style={{ color: ink }}>
          {title}
        </span>
        <span className="shrink-0">{subtitle}</span>
      </div>

      {/* Main Architectural Drawing SVG */}
      <svg
        viewBox="0 0 720 440"
        className="w-full h-auto max-h-[78%] my-auto"
        fill="none"
        aria-label={`${title} — ${subtitle}`}
      >
        {/* Subtle Architectural Grid */}
        {[60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="420" stroke={grid} strokeWidth="1" />
        ))}
        {[60, 120, 180, 240, 300, 360].map((y) => (
          <line key={y} x1="20" y1={y} x2="700" y2={y} stroke={grid} strokeWidth="1" />
        ))}

        {/* Compass Rose Top-Right */}
        <g transform="translate(656, 56)">
          <circle cx="0" cy="0" r="20" stroke={muted} strokeWidth="1" />
          <path d="M0 -16 L5 0 L0 -4 L-5 0 Z" fill={accentHex} />
          <line x1="0" y1="-20" x2="0" y2="20" stroke={muted} strokeWidth="0.7" />
          <line x1="-20" y1="0" x2="20" y2="0" stroke={muted} strokeWidth="0.7" />
          <text x="-3.5" y="-23" fill={accentHex} fontSize="10" fontFamily="monospace" fontWeight="700">
            N
          </text>
        </g>

        {/* ===================== 3D AXONOMETRIC VIEWS ===================== */}
        {is3D && (
          <g>
            {/* Base Plot Pad */}
            <polygon
              points="340,382 595,274 375,180 120,288"
              fill={accentFill}
              stroke={muted}
              strokeWidth="1.2"
            />
            {/* Ground Floor Mass */}
            <polygon
              points="170,278 360,358 360,286 170,206"
              fill={roomFill}
              stroke={ink}
              strokeWidth="1.5"
            />
            <polygon
              points="360,358 536,284 536,212 360,286"
              fill={accentFill}
              stroke={ink}
              strokeWidth="1.5"
            />
            {/* Upper Floor Cantilever */}
            <polygon
              points="156,200 368,288 552,210 340,122"
              fill={roomFill}
              stroke={ink}
              strokeWidth="1.5"
            />
            <polygon
              points="156,200 368,288 368,214 156,126"
              fill={roomFill}
              stroke={ink}
              strokeWidth="1.5"
            />
            <polygon
              points="368,288 552,210 552,136 368,214"
              fill={accentFill}
              stroke={ink}
              strokeWidth="1.5"
            />
            {/* Roof Slab / Second Floor Penthouse for G+2 / Commercial */}
            {(planType === 'p2-3d' || planType === 'p4-3d' || planType === 'p5-3d') && (
              <>
                <polygon
                  points="196,124 370,196 520,132 346,60"
                  fill={roomFill}
                  stroke={accentHex}
                  strokeWidth="1.8"
                />
                <polygon
                  points="196,124 370,196 370,136 196,64"
                  fill={roomFill}
                  stroke={ink}
                  strokeWidth="1.4"
                />
                <polygon
                  points="370,196 520,132 520,72 370,136"
                  fill={accentFill}
                  stroke={ink}
                  strokeWidth="1.4"
                />
              </>
            )}
            {/* Architectural Glass & Louver Lines */}
            {[200, 224, 248, 272, 296].map((x, idx) => (
              <line
                key={x}
                x1={x}
                y1={154 + idx * 10}
                x2={x}
                y2={212 + idx * 10}
                stroke={accentHex}
                strokeWidth="1.1"
              />
            ))}
            <text x="86" y="408" fill={muted} fontSize="11" fontFamily="monospace">
              3D AXONOMETRIC MASSING · CANTILEVER & SOLAR SHADING STUDY
            </text>
          </g>
        )}

        {/* ===================== PROJECT 1 (30x40 NORTH G+1) ===================== */}
        {planType === 'p1-ground' && (
          <g>
            {/* Outer 30x40 Plot Setback */}
            <rect x="130" y="40" width="420" height="340" stroke={muted} strokeDasharray="5 4" strokeWidth="1.2" />
            <rect x="160" y="64" width="360" height="292" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            {/* Rooms */}
            <rect x="160" y="64" width="165" height="128" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="325" y="64" width="195" height="128" stroke={ink} strokeWidth="1.3" />
            <rect x="160" y="192" width="145" height="164" stroke={ink} strokeWidth="1.3" />
            <rect x="305" y="192" width="115" height="104" stroke={ink} strokeWidth="1.3" />
            <rect x="420" y="192" width="100" height="164" stroke={ink} strokeWidth="1.3" />
            {/* Staircase treads */}
            {[298, 308, 318, 328, 338, 348].map((y) => (
              <line key={y} x1="305" y1={y} x2="420" y2={y} stroke={accentHex} strokeWidth="1" />
            ))}
            <text x="180" y="126" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">CAR PARKING</text>
            <text x="180" y="142" fill={muted} fontSize="9.5" fontFamily="monospace">13'-6" × 16'-0"</text>
            <text x="355" y="126" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">LIVING HALL</text>
            <text x="355" y="142" fill={muted} fontSize="9.5" fontFamily="monospace">15'-0" × 16'-0"</text>
            <text x="176" y="274" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">MODULAR KITCHEN</text>
            <text x="176" y="290" fill={muted} fontSize="9.5" fontFamily="monospace">11'-6" × 13'-0"</text>
            <text x="326" y="246" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">DINING</text>
            <text x="434" y="270" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">BEDROOM 01</text>
            <text x="434" y="286" fill={muted} fontSize="9" fontFamily="monospace">10'-6" × 13'-0"</text>
            <text x="275" y="34" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="700">
              NORTH ROAD · 30'-0" FRONTAGE
            </text>
          </g>
        )}

        {planType === 'p1-first' && (
          <g>
            <rect x="160" y="64" width="360" height="292" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="160" y="64" width="190" height="72" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="350" y="64" width="170" height="146" stroke={ink} strokeWidth="1.3" />
            <rect x="160" y="136" width="190" height="120" stroke={ink} strokeWidth="1.3" />
            <rect x="160" y="256" width="190" height="100" stroke={ink} strokeWidth="1.3" />
            <rect x="350" y="210" width="170" height="146" stroke={ink} strokeWidth="1.3" />
            <text x="190" y="105" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="600">SIT-OUT BALCONY</text>
            <text x="374" y="134" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">MASTER SUITE</text>
            <text x="374" y="150" fill={muted} fontSize="9.5" fontFamily="monospace">14'-0" × 15'-6"</text>
            <text x="190" y="198" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">FAMILY LOUNGE</text>
            <text x="190" y="310" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">STUDY & PUJA</text>
            <text x="374" y="282" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">BEDROOM 02</text>
            <text x="374" y="298" fill={muted} fontSize="9.5" fontFamily="monospace">12'-0" × 14'-0"</text>
          </g>
        )}

        {/* ===================== PROJECT 2 (40x60 EAST G+2 DUPLEX) ===================== */}
        {planType === 'p2-ground' && (
          <g>
            <rect x="96" y="46" width="528" height="344" stroke={muted} strokeDasharray="5 4" strokeWidth="1.2" />
            <rect x="132" y="72" width="456" height="292" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="448" y="72" width="140" height="156" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="448" y="228" width="140" height="136" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="262" y="72" width="186" height="162" stroke={ink} strokeWidth="1.3" />
            <rect x="132" y="72" width="130" height="162" stroke={ink} strokeWidth="1.3" />
            <rect x="132" y="234" width="160" height="130" stroke={ink} strokeWidth="1.3" />
            <rect x="292" y="234" width="156" height="130" stroke={ink} strokeWidth="1.3" />
            <text x="464" y="150" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">2-CAR PORCH</text>
            <text x="462" y="298" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="600">FRONT LAWN</text>
            <text x="284" y="150" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">DOUBLE-HT LIVING</text>
            <text x="284" y="166" fill={muted} fontSize="9.5" fontFamily="monospace">18'-0" × 20'-0"</text>
            <text x="150" y="150" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">GUEST SUITE</text>
            <text x="148" y="302" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">ISLAND KITCHEN</text>
            <text x="312" y="302" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">DINING & COURT</text>
            <text x="530" y="408" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="700">
              EAST ENTRY · 40'-0" × 60'-0"
            </text>
          </g>
        )}

        {planType === 'p2-first' && (
          <g>
            <rect x="132" y="72" width="456" height="292" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="132" y="72" width="210" height="152" stroke={ink} strokeWidth="1.3" />
            <rect x="342" y="72" width="246" height="152" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="132" y="224" width="210" height="140" stroke={ink} strokeWidth="1.3" />
            <rect x="342" y="224" width="150" height="140" stroke={ink} strokeWidth="1.3" />
            <rect x="492" y="224" width="96" height="140" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <text x="166" y="148" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">MASTER BEDROOM</text>
            <text x="166" y="164" fill={muted} fontSize="9.5" fontFamily="monospace">16'-0" × 18'-0" + WALK-IN</text>
            <text x="380" y="148" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">DOUBLE-HEIGHT VOID</text>
            <text x="166" y="294" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">BEDROOM 03</text>
            <text x="366" y="294" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">FAMILY DEN</text>
            <text x="506" y="294" fill={accentHex} fontSize="10" fontFamily="monospace" fontWeight="600">DECK</text>
          </g>
        )}

        {planType === 'p2-second' && (
          <g>
            <rect x="132" y="72" width="456" height="292" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="132" y="72" width="220" height="170" stroke={ink} strokeWidth="1.3" />
            <rect x="132" y="242" width="220" height="122" stroke={ink} strokeWidth="1.3" />
            <rect x="352" y="72" width="236" height="292" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <text x="164" y="154" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">HOME THEATRE / GYM</text>
            <text x="164" y="306" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">HOME OFFICE SUITE</text>
            <text x="388" y="214" fill={accentHex} fontSize="12" fontFamily="monospace" fontWeight="700">LANDSCAPED TERRACE</text>
            <text x="388" y="232" fill={muted} fontSize="10" fontFamily="monospace">PERGOLA LOUNGE & PLANTERS</text>
          </g>
        )}

        {/* ===================== PROJECT 3 (30x40 SOUTH COMPACT G+1) ===================== */}
        {planType === 'p3-ground' && (
          <g>
            <rect x="150" y="54" width="400" height="320" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="150" y="254" width="180" height="120" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="330" y="254" width="220" height="120" stroke={ink} strokeWidth="1.3" />
            <rect x="150" y="54" width="180" height="120" stroke={ink} strokeWidth="1.3" />
            <rect x="330" y="54" width="220" height="120" stroke={ink} strokeWidth="1.3" />
            <rect x="150" y="174" width="400" height="80" stroke={ink} strokeWidth="1.3" />
            <text x="172" y="318" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="600">PARKING & PORCH</text>
            <text x="366" y="318" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">LIVING LOUNGE</text>
            <text x="260" y="218" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">OPEN DINING & STAIR CORE</text>
            <text x="178" y="118" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">KITCHEN + UTILITY</text>
            <text x="366" y="118" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">PARENTS BEDROOM</text>
            <text x="265" y="400" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="700">
              SOUTH ROAD ACCESS · 30'-0" × 40'-0"
            </text>
          </g>
        )}

        {planType === 'p3-first' && (
          <g>
            <rect x="150" y="54" width="400" height="320" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="150" y="54" width="200" height="156" stroke={ink} strokeWidth="1.3" />
            <rect x="350" y="54" width="200" height="156" stroke={ink} strokeWidth="1.3" />
            <rect x="150" y="210" width="240" height="164" stroke={ink} strokeWidth="1.3" />
            <rect x="390" y="210" width="160" height="164" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <text x="180" y="136" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">MASTER BEDROOM</text>
            <text x="382" y="136" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">KIDS BEDROOM</text>
            <text x="195" y="294" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">MULTI-USE STUDY HALL</text>
            <text x="414" y="294" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="600">SUN BALCONY</text>
          </g>
        )}

        {/* ===================== PROJECT 4 (40x60 CORNER COMMERCIAL G+2) ===================== */}
        {planType === 'p4-ground' && (
          <g>
            <rect x="110" y="56" width="490" height="318" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="110" y="56" width="165" height="200" stroke={ink} strokeWidth="1.4" />
            <rect x="275" y="56" width="165" height="200" stroke={ink} strokeWidth="1.4" />
            <rect x="440" y="56" width="160" height="200" fill={accentFill} stroke={ink} strokeWidth="1.4" />
            <rect x="110" y="256" width="370" height="118" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="480" y="256" width="120" height="118" stroke={ink} strokeWidth="1.3" />
            <text x="134" y="156" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">RETAIL BAY 01</text>
            <text x="300" y="156" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">RETAIL BAY 02</text>
            <text x="462" y="150" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="700">CORNER LOBBY</text>
            <text x="462" y="166" fill={muted} fontSize="9.5" fontFamily="monospace">DOUBLE-HT GLASS</text>
            <text x="200" y="318" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">STILT VISITOR PARKING & SERVICE BAY</text>
            <text x="502" y="318" fill={ink} fontSize="10.5" fontFamily="monospace" fontWeight="600">LIFT + STAIR</text>
            <text x="110" y="402" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="700">
              CORNER PLOT · DUAL STREET FRONTAGE (40'-0" × 60'-0")
            </text>
          </g>
        )}

        {(planType === 'p4-first' || planType === 'p4-second') && (
          <g>
            <rect x="110" y="56" width="490" height="318" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="110" y="56" width="290" height="200" stroke={ink} strokeWidth="1.3" />
            <rect x="400" y="56" width="200" height="130" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="400" y="186" width="200" height="188" stroke={ink} strokeWidth="1.3" />
            <rect x="110" y="256" width="290" height="118" stroke={ink} strokeWidth="1.3" />
            <text x="162" y="158" fill={ink} fontSize="12" fontFamily="monospace" fontWeight="600">
              {planType === 'p4-first' ? 'OPEN WORKSTATION FLOOR' : 'EXECUTIVE STUDIO SUITES'}
            </text>
            <text x="424" y="124" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="700">
              CORNER BOARDROOM
            </text>
            <text x="424" y="282" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">
              RECEPTION + LIFT CORE
            </text>
            <text x="162" y="318" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">
              MEETING CABINS & PANTRY
            </text>
          </g>
        )}

        {/* ===================== PROJECT 5 (50x80 TWO-SIDE ROAD COMPLEX) ===================== */}
        {planType === 'p5-ground' && (
          <g>
            <rect x="86" y="48" width="548" height="332" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="86" y="48" width="182" height="142" stroke={ink} strokeWidth="1.3" />
            <rect x="268" y="48" width="182" height="142" stroke={ink} strokeWidth="1.3" />
            <rect x="450" y="48" width="184" height="142" stroke={ink} strokeWidth="1.3" />
            <rect x="86" y="190" width="548" height="62" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="86" y="252" width="274" height="128" stroke={ink} strokeWidth="1.3" />
            <rect x="360" y="252" width="274" height="128" stroke={ink} strokeWidth="1.3" />
            <text x="122" y="122" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">SHOWROOM 01</text>
            <text x="304" y="122" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">SHOWROOM 02</text>
            <text x="486" y="122" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">ANCHOR RETAIL</text>
            <text x="218" y="226" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="700">
              CENTRAL PUBLIC ATRIUM & DUAL LIFT CORRIDOR
            </text>
            <text x="150" y="320" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">REAR ROAD SHOWROOM</text>
            <text x="422" y="320" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="600">DRIVE-IN PARKING RAMP</text>
            <text x="160" y="406" fill={accentHex} fontSize="10.5" fontFamily="monospace" fontWeight="700">
              TWO-SIDE ROAD ACCESS · 50'-0" × 80'-0" COMMERCIAL COMPLEX
            </text>
          </g>
        )}

        {planType === 'p5-typical' && (
          <g>
            <rect x="86" y="48" width="548" height="332" fill={roomFill} stroke={ink} strokeWidth="2.2" />
            <rect x="86" y="48" width="274" height="148" stroke={ink} strokeWidth="1.3" />
            <rect x="360" y="48" width="274" height="148" stroke={ink} strokeWidth="1.3" />
            <rect x="86" y="196" width="548" height="52" fill={accentFill} stroke={ink} strokeWidth="1.3" />
            <rect x="86" y="248" width="274" height="132" stroke={ink} strokeWidth="1.3" />
            <rect x="360" y="248" width="274" height="132" stroke={ink} strokeWidth="1.3" />
            <text x="148" y="126" fill={ink} fontSize="11.5" fontFamily="monospace" fontWeight="600">COMMERCIAL SUITE A</text>
            <text x="422" y="126" fill={ink} fontSize="11.5" fontFamily="monospace" fontWeight="600">COMMERCIAL SUITE B</text>
            <text x="234" y="226" fill={accentHex} fontSize="11" fontFamily="monospace" fontWeight="700">
              DAYLIT PASSAGE · ELEVATORS · FIRE STAIR
            </text>
            <text x="148" y="318" fill={ink} fontSize="11.5" fontFamily="monospace" fontWeight="600">CLINIC / OFFICE SUITE C</text>
            <text x="422" y="318" fill={ink} fontSize="11.5" fontFamily="monospace" fontWeight="600">CO-WORKING SUITE D</text>
          </g>
        )}
      </svg>

      {/* Bottom Blueprint Legend */}
      <div
        className="flex items-center justify-between gap-4 pt-3 text-[11px] font-mono border-t"
        style={{ color: muted, borderColor: grid }}
      >
        <span>Orientation: {orientation}</span>
        <span>Schematic Architectural Drawing · Not for Construction</span>
      </div>
    </div>
  );
};
