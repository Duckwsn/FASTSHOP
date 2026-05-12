const categories = [
  "Sneakers",
  "Running",
  "Casual",
  "Slides",
  "Boots",
  "Streetwear",
];

export function Categories() {
  return (
    <section className="py-24 px-6 bg-surface">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold mb-14">
          Categorias
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-5">

          {categories.map((item) => (
            <div
              key={item}
              className="bg-card border border-white/5 rounded-2xl p-10 text-center hover:border-primary hover:shadow-neon transition cursor-pointer"
            >
              <h3 className="font-semibold">
                {item}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}