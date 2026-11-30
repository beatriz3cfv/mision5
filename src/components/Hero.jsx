import Terminal from './Terminal.jsx';

export default function Hero() {
    return (
        <section id="inicio" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
            <div>
                <p className="mb-4 inline-block rounded-full border border-accent px-3 py-1 font-display text-sm text-accent dark:border-accent-dark dark:text-accent-dark">
                    versión 1.0.0
                </p>
                <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-ink dark:text-ink-dark md:text-4xl lg:text-5xl">
                    Tus contenedores, a un comando de distancia
                </h1>
                <p className="mt-4 max-w-prose text-lg text-muted dark:text-muted-dark">
                    Vértice muestra la CPU, la memoria y el estado de cada contenedor en tu terminal, sin instalar agentes ni abrir un panel web.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href="#instalar" className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 font-semibold text-white transition hover:bg-accent/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:bg-accent-dark dark:text-canvas-dark dark:hover:bg-accent-dark/90 dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-canvas-dark">
                    Instalar Vértice
                    </a>
                    <a href="#caracteristicas" className="inline-flex items-center justify-center rounded-md border border-line px-5 py-3 font-semibold text-ink transition hover:bg-line/50 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:border-line-dark dark:text-ink-dark dark:hover:bg-line-dark dark:focus-visible:ring-accent-dark dark:focus-visible:ring-offset-canvas-dark">
                    Ver características
                    </a>
                </div>
            </div>
            <Terminal />
        </div>
        </section>
    );
}