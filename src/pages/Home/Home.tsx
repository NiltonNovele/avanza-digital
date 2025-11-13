"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  CreditCard,
  Bell,
  LayoutDashboard,
  Globe,
  Languages,
  CheckCircle,
  Palette,
  MonitorSmartphone,
  MousePointerClick,
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center min-h-screen font-inter text-blue-900 bg-gradient-to-b from-sky-100 via-white to-cyan-50 dark:from-blue-950 dark:via-slate-900 dark:to-cyan-950">
      {/* Fondo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-200/40 to-cyan-100/30 dark:from-blue-900/50 dark:to-cyan-800/40" />

      {/* Presentación */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full text-center py-28 px-6"
      >
        <h3 className="uppercase text-sm font-semibold text-blue-600 mb-3 tracking-wider">
          Presentación
        </h3>
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-6">
          Avanza Digital
        </h1>
        <p className="text-lg md:text-xl text-blue-700 max-w-3xl mx-auto leading-relaxed">
          Una plataforma moderna para la recarga y gestión de saldo en
          transportes, que ofrece seguridad, rapidez y transparencia. Diseñada
          con un enfoque en la usabilidad, la fluidez y una experiencia
          completamente responsiva.
        </p>

        {/* Imágenes principales */}
        <div className="grid md:grid-cols-2 gap-10 mt-16">
          <motion.img
            src="/preview.png"
            alt="Vista previa de la app Avanza"
            className="rounded-3xl shadow-2xl w-full border border-blue-100 dark:border-slate-700"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </div>
      </motion.section>

      {/* Funcionalidades */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl w-full py-24 px-6 text-center"
      >
        <h2 className="text-3xl font-bold mb-14 text-blue-800">
          Funcionalidades Principales de Avanza
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Smartphone,
              title: "Consulta de Saldo en Tiempo Real",
              desc: "Los usuarios pueden verificar su saldo al instante, facilitando un control eficaz de sus recargas y gastos de transporte.",
            },
            {
              icon: CreditCard,
              title: "Recarga Online Segura y Rápida",
              desc: "Ofrece una experiencia de recarga fluida con múltiples opciones de pago, garantizando comodidad y seguridad.",
            },
            {
              icon: Bell,
              title: "Alertas e Historial de Recargas",
              desc: "Recibe notificaciones automáticas de saldo bajo y accede al historial completo de transacciones.",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="p-8 bg-white/80 dark:bg-slate-800/70 backdrop-blur-lg border border-blue-100 dark:border-slate-700 rounded-2xl shadow-xl"
            >
              <Icon className="mx-auto mb-5 text-blue-600 w-12 h-12" />
              <h3 className="font-semibold text-xl mb-3 text-blue-800 dark:text-blue-200">
                {title}
              </h3>
              <p className="text-blue-700 dark:text-slate-300 leading-relaxed">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Estructura Modular */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl w-full py-24 px-6 text-center"
      >
        <h2 className="text-3xl font-bold mb-14 text-blue-800">
          Estructura Modular de la Plataforma
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: LayoutDashboard,
              title: "Inicio y Acceso",
              desc: "Acceso seguro mediante número de tarjeta y contraseña, garantizando autenticidad desde el primer uso.",
            },
            {
              icon: LayoutDashboard,
              title: "Panel Principal",
              desc: "Vista clara del saldo actual y acceso rápido a recargas y transacciones recientes.",
            },
            {
              icon: CreditCard,
              title: "Módulo de Recarga",
              desc: "Selección práctica de montos y métodos de pago con experiencia simple e intuitiva.",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-slate-800 dark:to-slate-700 rounded-2xl shadow-md"
            >
              <Icon className="mx-auto mb-3 text-blue-600 w-12 h-12" />
              <h3 className="font-semibold text-xl mb-2">{title}</h3>
              <p className="text-blue-700 dark:text-slate-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Diseño y UX */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl w-full py-24 px-6 text-center"
      >
        <h2 className="text-3xl font-bold mb-14 text-blue-800">
          Diseño y Experiencia del Usuario (UI/UX)
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: MonitorSmartphone,
              title: "Estilo Moderno y Responsivo",
              desc: "Diseño limpio, adaptable a cualquier dispositivo, garantizando una navegación fluida en escritorio y móvil.",
            },
            {
              icon: Palette,
              title: "Paleta de Colores",
              desc: "Azul, cian, blanco y verde: una combinación equilibrada que transmite confianza y profesionalismo.",
            },
            {
              icon: MousePointerClick,
              title: "Fuentes y Botones",
              desc: "Tipografías Inter y Poppins con botones redondeados y accesibles, priorizando la legibilidad y usabilidad.",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 bg-white/70 dark:bg-slate-800/60 rounded-2xl shadow-lg border border-blue-100 dark:border-slate-700"
            >
              <Icon className="mx-auto mb-3 text-blue-600 w-10 h-10" />
              <h3 className="font-semibold text-xl mb-2">{title}</h3>
              <p className="text-blue-700 dark:text-slate-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Simulación de Pago */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl w-full text-center py-24 px-6"
      >
        <h2 className="text-3xl font-bold mb-6 text-blue-800">
          Simulación de Pago
        </h2>
        <p className="text-lg text-blue-700 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto">
          La plataforma Avanza Recarga Online implementa un sistema simulado de
          pago sin integración real con sistemas externos. Tras una recarga, el
          usuario recibe una notificación de éxito con el nuevo saldo
          actualizado. Los datos se almacenan localmente, permitiendo un
          seguimiento inmediato de las transacciones.
        </p>
      </motion.section>

      {/* Multilingüe */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl w-full py-24 px-6 text-center"
      >
        <h2 className="text-3xl font-bold mb-14 text-blue-800">
          Funcionalidad Multilingüe
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Globe,
              title: "Selector de Idioma",
              desc: "Un selector visible en la parte superior permite elegir el idioma preferido con facilidad.",
            },
            {
              icon: Languages,
              title: "Traducción Automática",
              desc: "Textos, botones y mensajes traducidos dinámicamente, adaptando la experiencia a cada usuario.",
            },
            {
              icon: CheckCircle,
              title: "Idiomas Disponibles",
              desc: "Inglés, Español, Portugués, Ruso, Holandés y Árabe (con soporte completo RTL).",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 bg-white/70 dark:bg-slate-800/60 rounded-2xl shadow-lg border border-blue-100 dark:border-slate-700"
            >
              <Icon className="mx-auto mb-3 text-blue-600 w-10 h-10" />
              <h3 className="font-semibold text-xl mb-2">{title}</h3>
              <p className="text-blue-700 dark:text-slate-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Resultados */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full text-center py-28 px-6"
      >
        <h2 className="text-3xl font-bold mb-6 text-blue-800">
          Resultado Esperado
        </h2>
        <p className="text-lg text-blue-700 dark:text-slate-300 leading-relaxed">
          El prototipo funcional de Avanza Recarga Online es una solución
          moderna que simula todo el proceso de recarga de tarjetas de transporte.
          Con una interfaz intuitiva y responsiva, los usuarios pueden navegar y
          recargar fácilmente. Este prototipo permite al equipo de Avanza
          visualizar las funcionalidades, alinear expectativas y garantizar un
          desarrollo ágil y eficiente.
        </p>
      </motion.section>

      <footer className="py-10 text-center text-blue-700 text-sm opacity-70">
        © {new Date().getFullYear()} Avanza Digital — Todos los derechos reservados.
      </footer>
    </main>
  );
}
