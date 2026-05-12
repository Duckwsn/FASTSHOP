type Props = {
  image: string;
  title: string;
  price: string;
};

export function ProductCard({
  image,
  title,
  price,
}: Props) {
  return (
    <div className="bg-card rounded-3xl overflow-hidden border border-white/5 hover:border-primary transition hover:shadow-neon group">

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-72 w-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-6">

        <h3 className="font-semibold text-lg">
          {title}
        </h3>

        <p className="text-primary text-xl font-bold mt-2">
          {price}
        </p>

        <button className="mt-5 w-full bg-primary py-3 rounded-xl font-semibold hover:scale-105 transition">
          Comprar
        </button>

      </div>

    </div>
  );
}