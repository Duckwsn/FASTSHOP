import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Glow Background */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/20 blur-[180px] rounded-full"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-2 items-center gap-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >

          {/* Tag */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-[2px] bg-primary"></div>

            <span className="uppercase tracking-[4px] text-primary text-sm font-semibold">
              New Collection 2026
            </span>
          </div>

          {/* Title */}
          <h1 className="leading-none font-black">

            <span className="block text-6xl md:text-8xl text-white">
              FUTURE
            </span>

            <span className="block text-[5rem] md:text-[9rem] text-primary relative">
              STREETWEAR
            </span>

          </h1>

          {/* Description */}
          <div className="mt-8 max-w-xl">
            <p className="text-zinc-400 text-lg leading-relaxed">
              Estética futurista, conforto premium e atitude urbana.
            </p>

            <p className="text-white text-2xl mt-3 font-medium">
              Vista quem você é. Viva o futuro.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            <button className="bg-primary hover:bg-sky-400 transition px-8 py-4 rounded-2xl font-semibold flex items-center gap-3 shadow-neon hover:scale-105">

              COMPRAR AGORA

              <ArrowRight size={20} />

            </button>

            <button className="border border-primary/40 hover:border-primary transition px-8 py-4 rounded-2xl font-semibold">
              EXPLORAR COLEÇÃO
            </button>

          </div>

          {/* Reviews */}
          <div className="flex items-center gap-5 mt-12">

            {/* Avatars */}
            <div className="flex -space-x-4">

              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-12 h-12 rounded-full border-2 border-black"
              />

              <img
                src="https://randomuser.me/api/portraits/men/44.jpg"
                className="w-12 h-12 rounded-full border-2 border-black"
              />

              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                className="w-12 h-12 rounded-full border-2 border-black"
              />

            </div>

            {/* Rating */}
            <div>

              <div className="flex items-center gap-1 text-primary">

                <span className="font-bold text-xl">
                  5.0
                </span>

                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />

              </div>

              <p className="text-zinc-400">
                +2.500 clientes satisfeitos
              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex items-center justify-center"
        >

          {/* Circle Glow */}
          <div className="absolute w-[600px] h-[600px] rounded-full border border-primary/40 shadow-neon bg-primary/10 blur-[2px]"></div>

          {/* Shoe Image */}
          <img
            src="https://img.freepik.com/psd-gratuitas/sapatos-de-corrida-ou-tenis-com-fundo-transparente_84443-1670.jpg"
            alt="Sneaker"
            className="relative z-10 w-full max-w-4xl object-contain drop-shadow-[0_0_60px_rgba(0,174,239,0.55)] hover:scale-105 transition duration-700"
         />

        </motion.div>

      </div>

    </section>
  );
}