export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center py-8">
      <h2 className="text-4xl font-extrabold text-blue-600">¡Bienvenido a proyecto!</h2>
      <p className="mt-4 text-lg text-gray-600">Este proyecto Next.js con Tailwind está personalizado.</p>
      <button className="mt-8 px-6 py-2 bg-green-700 text-white rounded hover:bg-green-800 transition">
        Boton
      </button>
    </section>
  );
}