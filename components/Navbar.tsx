"use client";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-blue-600 text-white px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
            {/* Logo o título */}
            <div className="text-lg font-bold">Mi Proyecto Next.js</div>
            {/* Botón hamburguesa */}
            <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8"
            aria-label="Abrir menú"
            onClick={() => setIsOpen(!isOpen)}
            >
            <span
                className={`h-1 w-6 my-1 rounded-full bg-white transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
                }`}
            />
            <span
                className={`h-1 w-6 my-1 rounded-full bg-white transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
                }`}
            />
            <span
                className={`h-1 w-6 my-1 rounded-full bg-white transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
            />
            </button>
            {/* Menú enlaces */}
            <div className="hidden md:flex gap-8">
                <a href="#" className="hover:text-gray-200 transition">Inicio</a>
                <a href="#" className="hover:text-gray-200 transition">Acerca de</a>
                <a href="#" className="hover:text-gray-200 transition">Contacto</a>
            </div>
        </div>
        {/* Menú móvil desplegable */}
        {isOpen && (
            <div className="md:hidden mt-2 px-4 pb-3 flex flex-col gap-3">
                <a href="#" className="hover:text-gray-200 transition">Inicio</a>
                <a href="#" className="hover:text-gray-200 transition">Acerca de</a>
                <a href="#" className="hover:text-gray-200 transition">Contacto</a>
            </div>
        )}
        </nav>
    );
}