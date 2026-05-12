import { ProductCard } from "../ui/ProductCard";

const products = [
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "Neon Runner X",
    price: "R$ 799",
  },

  {
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
    title: "Street Air",
    price: "R$ 599",
  },

  {
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5",
    title: "Urban Force",
    price: "R$ 899",
  },
];

export function FeaturedProducts() {
  return (
    <section className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-14">
          <h2 className="text-4xl font-bold">
            Destaques
          </h2>

          <button className="text-primary">
            Ver tudo
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {products.map((product) => (
            <ProductCard
              key={product.title}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}

        </div>

      </div>

    </section>
  );
}