export function DropSection() {
  return (
    <section className="py-28 px-6 bg-surface">

      <div className="max-w-7xl mx-auto bg-card rounded-[40px] overflow-hidden grid lg:grid-cols-2">

        <div className="p-14 flex flex-col justify-center">

          <span className="text-primary uppercase tracking-[5px]">
            Limited Drop
          </span>

          <h2 className="text-5xl font-black mt-5 leading-tight">
            DROP DA
            <br />
            SEMANA
          </h2>

          <p className="text-zinc-400 mt-6 leading-relaxed">
            Edição limitada criada para quem vive o streetwear
            de forma autêntica.
          </p>

          <button className="mt-10 bg-primary px-8 py-4 rounded-xl w-fit font-semibold shadow-neon">
            Comprar Drop
          </button>

        </div>

        <img
          src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
          alt=""
          className="h-full object-cover"
        />

      </div>

    </section>
  );
}