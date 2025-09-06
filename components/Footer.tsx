export default function Footer() {
  return (
    <footer className="bg-[#fff3e0] text-gray-700 text-center py-6 mt-8 relative">
      <div className="mb-2">© {new Date().getFullYear()} Pizzeria Tony. Tutti i diritti riservati.</div>
      <div className="flex justify-center gap-4">
        <a
          href="https://www.instagram.com/explore/locations/1029699642/pizzeria-tony-via-provinciale-8-samone-to/"
          className="hover:text-[#d35400]"
        >
          Instagram
        </a>
        <a href="#" className="hover:text-[#d35400]">Facebook</a>
      </div>
      {/* Badge N in basso a sinistra, solo visuale, readonly */}
    </footer>
  );
}
