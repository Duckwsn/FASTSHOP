import {
  CreditCard,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "Frete grátis",
  },

  {
    icon: ShieldCheck,
    title: "Pagamento seguro",
  },

  {
    icon: Headphones,
    title: "Suporte premium",
  },

  {
    icon: CreditCard,
    title: "Parcelamento",
  },
];

export function Benefits() {
  return (
    <section className="py-24 px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-6">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-card rounded-3xl p-10 border border-white/5 text-center hover:border-primary transition"
            >
              <Icon
                size={40}
                className="mx-auto text-primary"
              />

              <h3 className="mt-6 text-xl font-semibold">
                {item.title}
              </h3>
            </div>
          );
        })}

      </div>

    </section>
  );
}