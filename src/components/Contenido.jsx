const caracteristicas = [
  { titulo: 'Un solo binario', texto: 'Se instala en segundos y no necesita agente ni servidor. Usa unos 12 MB de memoria en reposo.' },
  { titulo: 'Datos en tiempo real', texto: 'CPU, memoria y red de cada contenedor, actualizados cada segundo en tu terminal.' },
  { titulo: 'Alertas útiles', texto: 'Marca en pantalla los contenedores que superan el umbral que tú elijas.' },
];

export default function Contenido() {
  return (
    <main>
      {/* Características (Grid de 3 columnas) */}
      <section id="caracteristicas" className="scroll-mt-16 border-t border-line dark:border-line-dark">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark md:text-3xl">Qué hace Vértice</h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {caracteristicas.map((c) => (
              <li key={c.titulo} className="rounded-lg border border-line bg-white p-6 dark:border-line-dark dark:bg-canvas-dark">
                <h3 className="font-display text-lg font-semibold text-ink dark:text-ink-dark">{c.titulo}</h3>
                <p className="mt-2 text-muted dark:text-muted-dark">{c.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Instalación (Grid de 2 columnas) */}
      <section id="instalar" className="scroll-mt-16 border-t border-line dark:border-line-dark">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h2 className="font-display text-2xl font-bold text-ink dark:text-ink-dark md:text-3xl">Instálalo en tres pasos</h2>
          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
            <p className="max-w-prose text-lg text-muted dark:text-muted-dark">
              Funciona en Linux, macOS y Windows con Docker 24 o superior. Instálalo, comprueba la versión y abre el panel.
            </p>
            <pre className="overflow-x-auto rounded-lg border border-line bg-gray-950 p-4 font-display text-xs leading-loose text-slate-200 md:text-sm dark:border-line-dark">
              <span className="block text-slate-400"># instalar</span>
              <span className="block">npm install -g vertice-cli</span>
              <span className="block text-slate-400"># comprobar la versión</span>
              <span className="block">vertice --version</span>
              <span className="block text-slate-400"># abrir el panel</span>
              <span className="block">vertice watch</span>
            </pre>
          </div>
        </div>
      </section>
    </main>
  );
}