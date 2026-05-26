"use client";

export function JourneyBackground() {
  // Cities scattered across the full height (viewBox 0 0 1440 4000)
  // Route goes top→bottom so scrolling = travelling west→east across Russia
  const cities = [
    // Top — западная часть
    { name: "Калининград",     x: 130,  y: 180,   size: "sm" },
    { name: "Мурманск",        x: 460,  y: 260,   size: "sm" },
    { name: "Санкт-Петербург", x: 370,  y: 480,   size: "lg" },
    { name: "Архангельск",     x: 610,  y: 350,   size: "sm" },
    { name: "Псков",           x: 290,  y: 560,   size: "sm" },
    { name: "Великий Новгород",x: 420,  y: 610,   size: "sm" },
    { name: "Москва",          x: 520,  y: 820,   size: "xl" },
    { name: "Воронеж",         x: 570,  y: 1020,  size: "sm" },
    { name: "Нижний Новгород", x: 660,  y: 940,   size: "md" },
    // Middle — центр и юг
    { name: "Казань",          x: 730,  y: 1060,  size: "md" },
    { name: "Самара",          x: 760,  y: 1220,  size: "sm" },
    { name: "Саратов",         x: 700,  y: 1340,  size: "sm" },
    { name: "Волгоград",       x: 680,  y: 1460,  size: "sm" },
    { name: "Ростов-на-Дону",  x: 590,  y: 1560,  size: "sm" },
    { name: "Краснодар",       x: 530,  y: 1640,  size: "sm" },
    { name: "Сочи",            x: 490,  y: 1740,  size: "sm" },
    { name: "Пятигорск",       x: 560,  y: 1820,  size: "sm" },
    // Урал
    { name: "Уфа",             x: 860,  y: 1180,  size: "md" },
    { name: "Пермь",           x: 890,  y: 1040,  size: "sm" },
    { name: "Екатеринбург",    x: 970,  y: 1130,  size: "md" },
    { name: "Челябинск",       x: 960,  y: 1260,  size: "sm" },
    { name: "Тюмень",          x: 1030, y: 1200,  size: "sm" },
    // Сибирь
    { name: "Омск",            x: 1100, y: 1360,  size: "md" },
    { name: "Томск",           x: 1180, y: 1310,  size: "sm" },
    { name: "Новосибирск",     x: 1200, y: 1460,  size: "lg" },
    { name: "Красноярск",      x: 1310, y: 1600,  size: "md" },
    { name: "Норильск",        x: 1160, y: 1080,  size: "sm" },
    { name: "Иркутск",         x: 1370, y: 1780,  size: "md" },
    { name: "Улан-Удэ",        x: 1390, y: 1900,  size: "sm" },
    // Дальний Восток
    { name: "Якутск",          x: 1320, y: 2060,  size: "sm" },
    { name: "Чита",            x: 1410, y: 2020,  size: "sm" },
    { name: "Магадан",         x: 1400, y: 2280,  size: "sm" },
    { name: "Хабаровск",       x: 1390, y: 2500,  size: "md" },
    { name: "Владивосток",     x: 1360, y: 2680,  size: "lg" },
    // Bottom — Камчатка
    { name: "Петропавловск-Камч.", x: 1410, y: 2900, size: "md" },
  ];

  const sizeMap = {
    sm: { r: 3,  fontSize: 9,  opacity: 0.4 },
    md: { r: 5,  fontSize: 10, opacity: 0.6 },
    lg: { r: 7,  fontSize: 11, opacity: 0.78 },
    xl: { r: 10, fontSize: 13, opacity: 0.95 },
  };

  // Route path — starts at very top, winds to very bottom
  const routePath = `
    M 130 180
    C 240 300 320 400 370 480
    C 400 560 460 680 520 820
    C 555 875 600 910 660 940
    C 695 995 715 1030 730 1060
    C 790 1095 830 1130 860 1180
    C 910 1155 945 1140 970 1130
    C 1000 1165 1020 1185 1030 1200
    C 1060 1275 1085 1320 1100 1360
    C 1140 1405 1170 1435 1200 1460
    C 1255 1525 1290 1565 1310 1600
    C 1345 1685 1360 1735 1370 1780
    C 1380 1840 1388 1875 1390 1900
    C 1398 1970 1408 2000 1410 2020
    C 1405 2150 1400 2210 1400 2280
    C 1398 2385 1395 2445 1390 2500
    C 1380 2580 1372 1625 1360 2680
    C 1375 2775 1395 2840 1410 2900
  `;

  const totalHeight = 3100;

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 35% at 15% 8%, rgba(0,100,220,0.5) 0%, transparent 60%),
            radial-gradient(ellipse 60% 30% at 85% 60%, rgba(0,10,80,0.45) 0%, transparent 55%),
            linear-gradient(170deg, #005fc7 0%, #003a8c 35%, #001d5c 70%, #000f3a 100%)
          `,
        }}
      />

      {/* Fine map grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)
          `,
          backgroundSize: "90px 90px",
        }}
      />

      {/* Full-page SVG map — height matches page content */}
      <svg
        className="absolute top-0 left-0 w-full"
        style={{ height: `${totalHeight}px`, minHeight: "100%" }}
        viewBox={`0 0 1440 ${totalHeight}`}
        preserveAspectRatio="xMidYTop meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid lines */}
        {Array.from({ length: 16 }, (_, i) => (i + 1) * 200).map((y) => (
          <line key={`h${y}`} x1={0} y1={y} x2={1440} y2={y}
            stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        ))}
        {[160, 320, 480, 640, 800, 960, 1120, 1280].map((x) => (
          <line key={`v${x}`} x1={x} y1={0} x2={x} y2={totalHeight}
            stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        ))}

        {/* Route glow */}
        <path d={routePath}
          stroke="rgba(255,77,46,0.07)" strokeWidth="28"
          fill="none" strokeLinecap="round" />

        {/* Route — subtle white dashes */}
        <path d={routePath}
          stroke="rgba(255,255,255,0.18)" strokeWidth="1.5"
          strokeDasharray="10 8" fill="none" strokeLinecap="round" />

        {/* Route — accent dots (red-orange) */}
        <path d={routePath}
          stroke="rgba(255,100,60,0.22)" strokeWidth="3"
          strokeDasharray="1 22" fill="none" strokeLinecap="round" />

        {/* Cities */}
        {cities.map((city) => {
          const s = sizeMap[city.size as keyof typeof sizeMap];
          return (
            <g key={city.name}>
              <circle cx={city.x} cy={city.y} r={s.r + 7}
                fill={`rgba(255,255,255,0.03)`} />
              <circle cx={city.x} cy={city.y} r={s.r}
                fill="white" opacity={s.opacity} />
              <circle cx={city.x} cy={city.y} r={s.r * 0.42}
                fill="#009aff" opacity={0.85} />
              <text
                x={city.x + s.r + 5}
                y={city.y + s.r * 0.45}
                fontSize={s.fontSize}
                fill={`rgba(255,255,255,${s.opacity * 0.9})`}
                fontFamily="system-ui, sans-serif"
                fontWeight={city.size === "xl" ? "600" : "400"}
              >
                {city.name}
              </text>
            </g>
          );
        })}

        {/* Start — Kaliningrad pulse */}
        <circle cx={130} cy={180} r={16}
          stroke="rgba(255,100,60,0.45)" strokeWidth="1.5" fill="none" />
        <circle cx={130} cy={180} r={5} fill="#ff4d2e" opacity={0.9} />
        <text x={155} y={176} fontSize={11} fill="rgba(255,120,80,0.8)"
          fontFamily="system-ui" fontWeight="600">Калининград</text>

        {/* End — Kamchatka pulse */}
        <circle cx={1410} cy={2900} r={16}
          stroke="rgba(255,100,60,0.45)" strokeWidth="1.5" fill="none" />
        <circle cx={1410} cy={2900} r={5} fill="#ff4d2e" opacity={0.9} />
        <text x={1260} y={2918} fontSize={11} fill="rgba(255,120,80,0.8)"
          fontFamily="system-ui" fontWeight="600">Камчатка</text>

        {/* Compass */}
        <g transform="translate(80, 2980)" opacity="0.1">
          <circle cx={0} cy={0} r={36} stroke="white" strokeWidth="1" fill="none" />
          <line x1={0} y1={-40} x2={0} y2={40} stroke="white" strokeWidth="1" />
          <line x1={-40} y1={0} x2={40} y2={0} stroke="white" strokeWidth="1" />
          <polygon points="0,-36 3,-10 0,-15 -3,-10" fill="white" />
          <text x={-4} y={-44} fontSize={10} fill="white" fontFamily="system-ui">С</text>
        </g>
      </svg>

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 120% 60% at 50% 20%, transparent 55%, rgba(0,10,45,0.4) 100%)`,
        }}
      />
    </div>
  );
}
