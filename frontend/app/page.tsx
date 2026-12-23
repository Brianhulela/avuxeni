
export default function Page() {
  return (
    <main className="flex min-h-svh flex-col">
      <header className="flex h-20 items-center px-6 md:px-12">
        <span className="text-xl font-semibold tracking-tight">
          avuxeni.
        </span>
      </header>

      <section className="flex flex-1 items-center px-6 py-16 md:px-12">
        <div className="mx-auto w-full max-w-5xl space-y-8">
          <p className="text-sm tracking-widest text-muted-foreground">
            XITSONGA · VUTIVI · NDHAVUKO
          </p>

          <h1 className="text-6xl font-semibold tracking-tight md:text-8xl">
            Avuxeni!
          </h1>

          <div className="max-w-xl space-y-4">
            <p className="text-2xl leading-relaxed md:text-3xl">
              Eka hina, hi kona.
            </p>

            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Ririmi ra hina. Ndzhavuko wa hina. Matimu ya hina.
            </p>

            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Avuxeni i ndhawu yo tlangela, hlayisa ni ku kurisa
              ririmi, ndhavuko ni ndhavuko wa Vatsonga.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t px-6 py-6 md:px-12">
        <p className="text-sm text-muted-foreground">
          Avuxeni © {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  )
}
