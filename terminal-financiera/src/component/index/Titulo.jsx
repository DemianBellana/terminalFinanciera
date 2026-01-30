import { useEffect, useState } from "react";

export default function WallStreetTitle() {
  const [now, setNow] = useState(new Date());

  // ========================
  // Actualizar hora cada segundo
  // ========================
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // ========================
  // Hora UTC
  // ========================
  const utcHour = now.getUTCHours();
  const utcMinutes = now.getUTCMinutes();
  const utcSeconds = now.getUTCSeconds();

  // ========================
  // Mercados con su huso horario (offset en horas)
  // ========================
  const markets = [
    { name: "NYSE / NASDAQ (EEUU)", tzOffset: -5, start: 9.5, end: 16 },
    { name: "LSE (Londres)", tzOffset: 0, start: 8, end: 16.5 },
    { name: "Europa (Fráncfort, París, Milán)", tzOffset: 1, start: 9, end: 17.5 },
    { name: "Tokyo (JPX)", tzOffset: 9, start: 9, end: 15 },

    // 👉 AGREGADOS (Asia)
    { name: "Shanghai (SSE)", tzOffset: 8, start: 9.5, end: 15 },
    { name: "Hong Kong (HKEX)", tzOffset: 8, start: 9.5, end: 16 },

    { name: "Commodities (Oro, Petróleo)", tzOffset: 0, start: 1, end: 22 },
    
  ];

  const marketStatus = markets.map(m => {
    let localDate = new Date(now.getTime() + m.tzOffset * 3600 * 1000);
    const localHourDecimal =
      localDate.getUTCHours() +
      localDate.getUTCMinutes() / 60 +
      localDate.getUTCSeconds() / 3600;

    let status = "Cerrado";
    let color = "text-slate-400";

    if (localHourDecimal >= m.start && localHourDecimal < m.end) {
      status = "Abierto";
      color = "text-emerald-400";

      if (
        (localHourDecimal >= m.start - 0.5 && localHourDecimal < m.start) ||
        (localHourDecimal >= m.end - 0.5 && localHourDecimal < m.end)
      ) {
        color = "text-yellow-400";
      }
    }

    const h = localDate.getUTCHours();
    const mnt = localDate.getUTCMinutes();
    const s = localDate.getUTCSeconds();
    const localTime = `${String(h).padStart(2, "0")}:${String(mnt).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;

    return { ...m, status, color, localTime };
  });

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10">
      <div className="w-full max-w-6xl font-mono rounded-3xl shadow-2xl border border-slate-700 p-10">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-[0.15em] uppercase text-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.8)] mb-8 text-center">
          Terminal Financiera
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-8">
          {marketStatus.map((m, i) => (
            <div
              key={i}
              className="flex flex-col items-center p-4 bg-slate-900/80 rounded-2xl border border-slate-700 shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <span className="text-xs md:text-sm text-slate-400 uppercase tracking-widest text-center">
                {m.name}
              </span>
              <span
                className={`text-sm md:text-base uppercase font-bold mt-2 ${m.color} drop-shadow-[0_0_8px_rgba(0,255,128,0.7)]`}
              >
                {m.status}
              </span>
              <span className="text-xs md:text-sm text-slate-400 mt-1 font-semibold">
                {m.localTime} (hora local)
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-center gap-4 text-sm md:text-base text-slate-400 uppercase tracking-[0.25em] text-center mb-6">
          <span className="text-lg md:text-xl font-bold text-sky-300 drop-shadow-[0_0_6px_rgba(14,165,233,0.8)]">
            Hora UTC: {String(utcHour).padStart(2, "0")}:
            {String(utcMinutes).padStart(2, "0")}:
            {String(utcSeconds).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <span className="text-sm md:text-base text-slate-400 tracking-[0.25em] uppercase">
            4H / Weekly
          </span>
          <span className="h-px flex-1 bg-slate-700/60" />
        </div>
      </div>
    </div>
  );
}
