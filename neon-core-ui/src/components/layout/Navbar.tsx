import { Heart, Search, ShoppingBag, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b backdrop-blur-md bg-black/40 border-white/5">
      <div className="flex items-center justify-between px-6 py-5 mx-auto max-w-7xl">

        <h1 className="text-2xl font-bold tracking-widest text-primary">
          FastSHOP
        </h1>

        <nav className="hidden gap-8 text-sm font-medium lg:flex">
          <a href="#" className="transition hover:text-primary">
            Home
          </a>

          <a href="#" className="transition hover:text-primary">
            Lançamentos
          </a>

          <a href="#" className="transition hover:text-primary">
            Drops
          </a>

          <a href="#" className="transition hover:text-primary">
            Sneakers
          </a>

          <a href="#" className="transition hover:text-primary">
            Favoritos
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <Search className="transition cursor-pointer hover:text-primary" />
          <Heart className="transition cursor-pointer hover:text-primary" />
          <ShoppingBag className="transition cursor-pointer hover:text-primary" />
          <User className="transition cursor-pointer hover:text-primary" />
        </div>

      </div>
    </header>
  );
}