const lineas = [
  { texto: '$ vertice watch', clase: 'text-white' },
  { texto: 'OK    conectado a docker.sock', clase: 'text-sky-300' },
  { texto: 'nombre   cpu     mem     estado', clase: 'text-slate-400' },
  { texto: 'api      3.2%    120MB   OK', clase: 'text-slate-200' },
  { texto: 'db       11.8%   512MB   OK', clase: 'text-slate-200' },
  { texto: 'worker   92.4%   980MB   WARN', clase: 'text-amber-300' },
  { texto: 'WARN  worker supera el 90% de cpu', clase: 'text-amber-300' },
];

export default function Terminal() {
    return (
        <figure
        aria-label="Ejemplo de salida del comando vertice watch"
        className="overflow-hidden rounded-lg border border-line bg-terminal dark:border-line-dark"
        >
            
        <div className="flex items-center gap-2 border-b border-line-dark px-4 py-3" aria-hidden="true">
            <span className="size-3 rounded-full bg-slate-600" />
            <span className="size-3 rounded-full bg-slate-600" />
            <span className="size-3 rounded-full bg-slate-600" />
            <span className="ml-2 text-xs text-slate-400">vertice en zsh</span>
        </div>

        <pre className="overflow-x-auto p-4 text-xs leading-relaxed md:text-sm">
            {lineas.map((linea, i) => (
            <span
                key={i}
                className={`block motion-safe:animate-slide-in ${linea.clase}`}
                style={{ animationDelay: `${i * 150}ms` }}
            >
                {linea.texto}
            </span>
            ))}
        </pre>
        </figure>
    );
}
