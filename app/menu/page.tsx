
"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "../../utils/supabaseClient";

const categories = [
  { id: 1, name: "Pizze Classiche" },
  { id: 2, name: "Pizze Bianche" },
  { id: 7, name: "Pizze speciali" },
  { id: 5, name: "Focacce" },
  { id: 4, name: "Calzoni" },
  { id: 3, name: "Hamburger artigianali" },
  { id: 6, name: "Bevande" },
];

// Use server component to fetch pizzas from Supabase


type Pizza = {
  id: number;
  name: string;
  description: string;
  price: number;
  category_id: number;
};

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    supabase
      .from("pizzas")
      .select("id, name, description, price, category_id")
      .eq("category_id", selectedCategory)
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setPizzas(data || []);
        setLoading(false);
      });
  }, [selectedCategory]);

  return (
    <div className="font-sans min-h-screen flex flex-col justify-between bg-[#fff8f0]">
      <Header />
      <main className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center gap-10">
        <h1 className="text-4xl sm:text-6xl font-extrabold mb-8 text-[#d35400]">Menu</h1>
        {/* Categories */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 border rounded-full font-semibold text-base shadow-sm transition
                ${selectedCategory === cat.id ? "bg-[#d35400] text-white border-[#d35400]" : "bg-[#fff] text-[#d35400] border-[#d35400] hover:bg-[#fbeee6]"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
        {error && <div className="text-red-500">Errore nel caricamento delle pizze.</div>}
        {loading ? (
          <div className="text-gray-500">Caricamento...</div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-center mt-8">
            {pizzas && pizzas.length > 0 ? (
              pizzas.map((pizza: Pizza) => (
                <div key={pizza.id} className="bg-white rounded-xl shadow-lg p-6 w-72 min-h-[220px] h-[220px] flex flex-col items-center justify-between overflow-hidden">
                  <h2 className="text-xl font-bold mb-2">
                    {pizza.name.split('Mezza').map((part, idx, arr) =>
                      idx < arr.length - 1 ? <>{part}<br /><span className="text-base font-normal">Mezza</span></> : part
                    )}
                  </h2>
                  <p className="text-gray-600 mb-2">
                    {pizza.description.includes('pomodorini')
                      ? <>{pizza.description.replace('pomodorini', 'pomodorini')}<br /></>
                      : pizza.description}
                  </p>
                  <span className="text-[#d35400] font-semibold">{pizza.price.toFixed(2).replace('.', ',')} €</span>
                </div>
              ))
            ) : (
              <div className="text-gray-500">Nessuna pizza disponibile.</div>
            )}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

