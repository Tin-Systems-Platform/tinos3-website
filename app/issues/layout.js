import Header from '@/components/Header'; // Muuta polku vastaamaan omaa komponenttiasi
import Footer from '@/components/Footer'; // Muuta polku vastaamaan omaa komponenttiasi

export default function NewsLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      {/* Yhteinen Header uutissivuille */}
      <Header />
      
      {/* Itse uutissisältö (oli se sitten asynkroninen lista tai yksittäinen sivu) */}
      <main className="mx-auto w-full max-w-6xl flex-grow px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        {children}
      </main>
      
      {/* Yhteinen Footer uutissivuille */}
      <footer className="border-t border-zinc-800 px-5 py-6 text-zinc-500 sm:px-8"><div className="mx-auto max-w-6xl"><Footer /></div></footer>
    </div>
  );
}
