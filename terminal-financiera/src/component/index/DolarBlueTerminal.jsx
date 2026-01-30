import { useEffect, useState } from "react";

export default function DolarBlueTerminal() {
  const [dolar, setDolar] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchDolar = async () => {
      try {
        const res = await fetch("https://dolarhoy.com/api/dolarblue");
        const data = await res.json();
        setDolar(data);
      } catch (err) {
        setError(true);
      }
    };

    fetchDolar();
    const interval = setInterval(fetchDolar, 60_000); // refresca cada 1 min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10">
      <div className="w-full max-w-4xl font-mono rounded-3xl shadow-2xl border border-slate-700 p-10 bg-slate-900/80">

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-[0.2em] uppercase text-emerald-400 drop-shadow-[0_2px_12px_rgba(16,185,129,0.9)] mb-10 text-center">
          Dólar Blue ARG
        </h1>

        {error && (
          <p className="text-red-400 text-center uppercase tracking-widest">
            Error cargando datos
          </p>
        )}

        {!dolar && !error && (
          <p className="text-slate-400 text-center uppercase tracking-widest animate-pulse">
            Cargando cotización...
          </p>
        )}

        {dolar && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            <div className="p-6 rounded-2xl border border-slate-700 bg-slate-950 shadow-lg">
              <span className="text-xs text-slate-400 uppercase tracking-widest">
                Compra
              </span>
              <p className="text-3xl font-bold text-sky-400 mt-2 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]">
                ${dolar.compra}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-500/40 bg-slate-950 shadow-xl scale-105">
              <span className="text-xs text-slate-400 uppercase tracking-widest">
                Venta
              </span>
              <p className="text-4xl font-extrabold text-emerald-400 mt-2 drop-shadow-[0_0_14px_rgba(16,185,129,1)]">
                ${dolar.venta}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-700 bg-slate-950 shadow-lg">
              <span className="text-xs text-slate-400 uppercase tracking-widest">
                Fecha
              </span>
              <p className="text-sm text-slate-300 mt-3 tracking-wider">
                {dolar.fecha}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 mt-10">
          <span className="text-sm text-slate-400 tracking-[0.25em] uppercase">
            Fuente: dolarhoy.com
          </span>
          <span className="h-px flex-1 bg-slate-700/60" />
        </div>
      </div>
    </div>
  );
}
