export function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-10">

        <div>
          <h2 className="text-3xl font-black text-primary">
            NEONSOLE
          </h2>

          <p className="text-zinc-500 mt-4 max-w-sm">
            O futuro do streetwear começa aqui.
          </p>
        </div>

        <div className="flex gap-16">

          <div>
            <h3 className="font-semibold mb-5">
              Navegação
            </h3>

            <ul className="space-y-3 text-zinc-400">
              <li>Home</li>
              <li>Drops</li>
              <li>Lançamentos</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-5">
              Suporte
            </h3>

            <ul className="space-y-3 text-zinc-400">
              <li>Contato</li>
              <li>Ajuda</li>
              <li>Trocas</li>
            </ul>
          </div>

        </div>

      </div>

    </footer>
  );
}