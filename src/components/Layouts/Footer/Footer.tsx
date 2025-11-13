"use client";

import { Link } from "react-router";
import { motion, type Variants } from "framer-motion";
import { Shield, Users, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/logo";

export default function Footer() {
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" },
    }),
  };

  return (
    <footer
      className="bg-gradient-to-br from-blue-100/40 via-blue-50 to-sky-100/40 
                 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950/40 
                 border-t border-blue-200/60 dark:border-blue-800/40"
      role="contentinfo"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-7xl mx-auto px-6 py-8 md:py-12"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Marca */}
          <motion.div variants={fadeIn} className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-sky-600 rounded-lg shadow-md">
                <Logo />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
                Avanza Digital
              </span>
            </div>

            <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed mb-4 max-w-md">
              Plataforma moderna para recarga y gestión de saldo en transportes. 
              Simple, rápida y segura — siempre al alcance del usuario.
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-gray-700 dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span>Seguridad Bancaria</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                <span>500k+ Usuarios</span>
              </div>
            </div>
          </motion.div>

          {/* Enlaces */}
          <motion.nav
            variants={fadeIn}
            aria-label="Enlaces Rápidos"
            className="text-sm"
          >
            <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">
              Enlaces
            </h3>
            <ul className="space-y-2.5">
              {[
                { to: "/sobre", label: "Sobre Nosotros" },
                { to: "/funcionalidades", label: "Funcionalidades" },
                { to: "/painel", label: "Panel" },
                { to: "/faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link> 
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contacto */}
          <motion.div variants={fadeIn}>
            <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-white">
              Contacto
            </h3>
            <address className="not-italic text-sm space-y-3">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-blue-600 dark:text-sky-400 mt-0.5" />
                <a
                  href="mailto:soporte@avanzadigital.com"
                  className="text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-sky-400"
                >
                  soporte@avanzadigital.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-blue-600 dark:text-sky-400 mt-0.5" />
                <a
                  href="tel:+351123456789"
                  className="text-gray-700 dark:text-gray-400 hover:text-blue-600 dark:hover:text-sky-400"
                >
                  +351 123 456 789
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-600 dark:text-sky-400 mt-0.5" />
                <p className="text-gray-700 dark:text-gray-400">
                  Lisboa, Portugal
                </p>
              </div>
            </address>
          </motion.div>
        </div>

        {/* Barra inferior */}
        <motion.div
          variants={fadeIn}
          className="mt-8 pt-6 border-t border-blue-200/70 dark:border-blue-800/40 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-700 dark:text-gray-400 gap-4"
        >
          <p>
            © {new Date().getFullYear()} Avanza Digital. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            {[
              { to: "/privacidade", label: "Privacidad" },
              { to: "/termos", label: "Términos" },
              { to: "/cookies", label: "Cookies" },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400 text-center">
  Desarrollado por{" "}
  <a
    href="https://www.synctechx.com"
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-blue-600 dark:text-sky-400 hover:underline"
  >
    SyncTechX
  </a>
</p>
      </motion.div>
    </footer>
  );
}
