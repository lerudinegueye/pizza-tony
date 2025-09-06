import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <nav className="flex items-center px-8 py-6 bg-white shadow-md w-full">
      {/* Logo, Brand, Login/SignUp */}
      <div className="flex items-center gap-6 flex-shrink-0">
        <Image src="/file.svg" alt="Pizzeria Tony Logo" width={40} height={40} />
        <span className="text-2xl font-bold text-[#d35400]">Pizzeria Tony</span>
        <div className="flex gap-4 ml-6">
          <Link href="#login" className="hover:text-[#d35400] transition font-medium">Login</Link>
          <Link href="#signup" className="hover:text-[#d35400] transition font-medium">Sign Up</Link>
        </div>
      </div>
      {/* Navigation right */}
      <div className="flex gap-6 text-lg ml-auto">
        <Link href="#menu" className="hover:text-[#d35400] transition">Menu</Link>
        <Link href="#order" className="hover:text-[#d35400] transition">Order</Link>
        <Link href="#contact" className="hover:text-[#d35400] transition">Contact</Link>
      </div>
    </nav>
  );
}
