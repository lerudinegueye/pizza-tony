



import Header from "../components/Header";
import Footer from "../components/Footer";



export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col justify-between bg-[#fff8f0]">
      <Header />
      <main className="flex flex-col items-center justify-center flex-1 px-4 py-12 text-center gap-10">
        <div>
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-4 text-[#d35400]">Benvenuto da Pizzeria Tony!</h1>
          <p className="text-lg sm:text-2xl text-gray-700 mb-6">Le migliori pizze artigianali, cotte nel forno a legna.</p>
          <a href="#order" className="inline-block bg-[#d35400] text-white px-8 py-3 rounded-full text-lg font-semibold shadow hover:bg-[#e67e22] transition">Ordina ora</a>
        </div>
        {/* Featured Pizzas */}
        <section className="flex flex-col sm:flex-row gap-8 justify-center items-center mt-8">
          <div className="bg-white rounded-xl shadow-lg p-6 w-72 flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2">Margherita</h2>
            <p className="text-gray-600 mb-2">Pomodoro, mozzarella, basilico fresco.</p>
            <span className="text-[#d35400] font-semibold">€7,00</span>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 w-72 flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2">Diavola</h2>
            <p className="text-gray-600 mb-2">Pomodoro, mozzarella, salame piccante.</p>
            <span className="text-[#d35400] font-semibold">€8,00</span>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 w-72 flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2">Quattro Stagioni</h2>
            <p className="text-gray-600 mb-2">Pomodoro, mozzarella, funghi, prosciutto, carciofi, olive.</p>
            <span className="text-[#d35400] font-semibold">€9,00</span>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
