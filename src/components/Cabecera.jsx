function Cabecera({ oscuro, onCambiarTema }) {
    return (
        <header className="sticky top-0 z-10 border-b border-line bg-canvas/90 backdrop-blur dark:border-line-dark dark:bg-canvas-dark/90">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 md:px-6">
                <a href="#inicio" className="flex items-center gap-2 font-display text-lg font-bold text-ink dark:text-ink-dark">
                <svg viewBox="0 0 32 32" className="size-6 text-accent dark:text-accent-dark" aria-hidden="true">
                    <path d="M6 8l10 18 10-18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                vértice
                </a>

                <div className="flex items-center gap-4">
                <nav aria-label="Principal" className="hidden md:block">
                    <ul className="flex gap-6 text-sm text-muted dark:text-muted-dark">
                    <li><a href="#caracteristicas" className="hover:text-ink dark:hover:text-ink-dark">Características</a></li>
                    <li><a href="#instalar" className="hover:text-ink dark:hover:text-ink-dark">Instalar</a></li>
                    </ul>
                </nav>

                <button
                    type="button"
                    onClick={onCambiarTema}
                    aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                    className="size-11 rounded-full text-lg hover:bg-line focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent dark:hover:bg-line-dark dark:focus-visible:ring-accent-dark"
                >
                    <span aria-hidden="true">{oscuro ? '☀' : '☾'}</span>
                </button>
                </div>
            </div>
        </header>
    )
}

export default Cabecera