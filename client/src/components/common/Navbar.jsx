import { Search, ShoppingBag, User } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black border-b border-zinc-800 px-8 lg:px-16 py-6 flex items-center justify-between sticky top-0 z-50">
      <Link to="/">
        <h1 className="text-5xl font-light tracking-[10px]">
          VELTOR
        </h1>
      </Link>

      <ul className="hidden lg:flex items-center gap-14 uppercase text-sm tracking-[2px] text-zinc-300">
        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          Home
        </li>

        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          Shop
        </li>

        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          New Arrivals
        </li>

        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          Collections
        </li>

        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          About
        </li>

        <li className="hover:text-yellow-500 duration-300 cursor-pointer">
          Contact
        </li>
      </ul>

      <div className="flex items-center gap-6 text-zinc-300">
        <Search className="cursor-pointer hover:text-yellow-500 duration-300" />

        <User className="cursor-pointer hover:text-yellow-500 duration-300" />

        <ShoppingBag className="cursor-pointer hover:text-yellow-500 duration-300" />
      </div>
    </nav>
  );
}

export default Navbar;