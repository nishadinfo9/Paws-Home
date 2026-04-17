import Link from "next/link";
import { Button } from "../ui/button";
import Logo from "./Logo";

const Navbar = () => {
  const navItem = [
    { id: 1, path: "/", name: "Home" },
    { id: 2, path: "/our-pets", name: "Our Pets" },
    { id: 3, path: "/about", name: "About" },
    { id: 4, path: "/contact", name: "Contact" },
    { id: 5, path: "/mission", name: "Mission" },
  ];

  return (
    <div className="flex items-center justify-between px-10 py-5 bg-gray-300">
      <Logo />

      <div className="flex gap-10 text-lg font-medium">
        {navItem.map((item) => (
          <Link key={item.id} href={item.path}>
            {item.name}
          </Link>
        ))}
      </div>
      <Link
        href="/"
        className="text-lg font-medium px-5 py-2 rounded-full bg-amber-500 text-white hover:bg-amber-600  transition duration-300 ease-in-out "
      >
        Visit The Shelter
      </Link>
    </div>
  );
};

export default Navbar;
