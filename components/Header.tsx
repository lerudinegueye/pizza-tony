import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <nav className="flex items-center px-8 py-6 bg-white shadow-md w-full">
      {/* Left: Logo + Brand */}
      <div className="flex items-center gap-6 flex-shrink-0" style={{ minHeight: 110 }}>
        <div className="flex flex-col items-center justify-center" style={{ width: 220, height: 110 }}>
          <Image src="/logo.jpg" alt="Pizzeria Tony Logo" width={200} height={80} style={{ objectFit: 'contain', background: 'transparent' }} />
        </div>
        <span className="text-2xl font-bold text-[#d35400]">Pizzeria Tony</span>
      </div>
      {/* Navigation right */}
      <div className="flex gap-6 text-lg ml-auto items-center">
        <Link href="/menu" className="hover:text-[#d35400] transition">Menu</Link>
        <Link href="#order" className="hover:text-[#d35400] transition">Order</Link>
        <Link href="#contact" className="hover:text-[#d35400] transition">Contact</Link>
        <div className="flex gap-4 ml-8">
          <Link href="/login" className="hover:text-[#d35400] transition font-medium">Login</Link>
          <Link href="/signup" className="hover:text-[#d35400] transition font-medium">Sign Up</Link>
        </div>
      </div>
    </nav>
  );
}
