




import Header from "../components/Header";
import Footer from "../components/Footer";
import { supabase } from "../utils/supabaseClient";




type Pizza = {
  id: number;
  name: string;
  description: string;
  price: number;
};


export default async function Home() {
  // Mostra solo le pizze classiche (categoria_id = 1)
  const { data: pizzas, error } = await supabase
    .from("pizzas")
    .select("id, name, description, price, category_id")
    .eq("category_id", 1);

  function formatPrice(price: number) {
    return price.toFixed(2).replace(".", ",") + " €";
  }

  return (
    <div className="font-sans min-h-screen flex flex-col justify-between bg-[#fff8f0]">
      <Header />
      <main className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center gap-10">
        <div>
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 text-[#d35400]">Benvenuto da Pizzeria Tony!</h1>
          <p className="text-lg sm:text-2xl text-gray-700 mb-6">Le migliori pizze artigianali, cotte nel forno a legna.</p>
          <a href="#order" className="inline-block bg-[#d35400] text-white px-8 py-3 rounded-full text-lg font-semibold shadow hover:bg-[#e67e22] transition">Ordina ora</a>
        </div>
        {/* Featured Pizzas from Supabase */}
        <section className="flex flex-col sm:flex-row gap-8 justify-center items-center mt-8">
          {error && <div className="text-red-500">Errore nel caricamento delle pizze.</div>}
          {pizzas && pizzas.length > 0 ? (
            pizzas.map((pizza: Pizza) => (
              <div key={pizza.id} className="bg-white rounded-xl shadow-lg p-6 w-72 min-h-[220px] h-[220px] flex flex-col items-center justify-between overflow-hidden">
                <h2 className="text-xl font-bold mb-2">{pizza.name}</h2>
                <p className="text-gray-600 mb-2">{pizza.description}</p>
                <span className="text-[#d35400] font-semibold">{formatPrice(pizza.price)}</span>
              </div>
            ))
          ) : (
            <div className="text-gray-500">Nessuna pizza disponibile.</div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
