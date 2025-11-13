"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Search, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router";

const faqList = [
  {
    question: "¿Cómo puedo consultar mi saldo?",
    answer:
      "Solo tienes que iniciar sesión con el número de tu tarjeta Avanza y la contraseña correspondiente. El saldo se muestra en tiempo real en el panel principal, junto con el historial de tus últimas recargas.",
    category: "saldo",
  },
  {
    question: "¿Es posible realizar recargas en línea?",
    answer:
      "¡Sí! La plataforma Avanza permite recargar la tarjeta de forma rápida y segura. Elige el monto, selecciona el método de pago disponible y confirma la operación. El saldo se actualiza de inmediato.",
    category: "recarga",
  },
  {
    question: "¿Mis datos están seguros en Avanza?",
    answer:
      "Sí. Todos los datos están protegidos mediante encriptación y autenticación segura. Además, ninguna información sensible se comparte con terceros.",
    category: "seguridad",
  },
  {
    question: "¿La plataforma realiza pagos reales?",
    answer:
      "No. La versión actual de Avanza Recarga Online utiliza un sistema simulado de pagos, sin integración con servicios bancarios reales. El objetivo es demostrar el funcionamiento y la experiencia del usuario.",
    category: "pagos",
  },
  {
    question: "¿Puedo acceder a mi historial de recargas?",
    answer:
      "Sí. El historial se actualiza automáticamente después de cada operación y puede consultarse en cualquier momento desde el panel principal. Los datos se guardan localmente en tu dispositivo.",
    category: "historial",
  },
  {
    question: "¿Avanza está disponible en otros idiomas?",
    answer:
      "Sí. La plataforma admite seis idiomas: portugués, inglés, español, ruso, holandés y árabe. Puedes cambiar el idioma en cualquier momento desde el selector en la parte superior de la pantalla.",
    category: "idiomas",
  },
  {
    question: "¿Cómo funcionan las alertas de saldo bajo?",
    answer:
      "Los usuarios reciben notificaciones automáticas cuando el saldo alcanza un valor mínimo. Esta función ayuda a evitar sorpresas y garantiza una gestión eficiente de tus recargas.",
    category: "alertas",
  },
  {
    question: "¿La plataforma es compatible con teléfonos móviles?",
    answer:
      "¡Sí! El diseño es totalmente adaptable, ajustándose a dispositivos móviles, tabletas y computadoras, garantizando una experiencia fluida en cualquier pantalla.",
    category: "experiencia",
  },
];

const FaqPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todas");

  const categories = [
    { id: "todas", label: "Todas las Preguntas" },
    { id: "saldo", label: "Saldo" },
    { id: "recarga", label: "Recarga" },
    { id: "historial", label: "Historial" },
    { id: "alertas", label: "Alertas" },
    { id: "pagos", label: "Pagos" },
    { id: "idiomas", label: "Idiomas" },
    { id: "seguridad", label: "Seguridad" },
    { id: "experiencia", label: "Experiencia del Usuario" },
  ];

  const filteredFaqs = faqList.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "todas" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-100 dark:from-blue-950 dark:via-sky-950 dark:to-cyan-950 pt-20 pb-32">
      {/* Hero Section */}
      <section
        className="text-center py-16 px-6"
        aria-labelledby="faq-heading"
      >
        <motion.h1
          id="faq-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-600 to-green-600 bg-clip-text text-transparent"
        >
          Preguntas Frecuentes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300"
        >
          Encuentra respuestas rápidas sobre el funcionamiento de la plataforma
          Avanza Digital. Si no encuentras lo que buscas, nuestro equipo está
          listo para ayudarte.
        </motion.p>
      </section>

      {/* Search + Filter Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 space-y-6"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar preguntas frecuentes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-3 text-lg bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border-cyan-200 dark:border-cyan-800 focus:ring-2 focus:ring-cyan-500 rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={
                selectedCategory === category.id ? "default" : "outline"
              }
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full transition-all duration-200 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-cyan-500 to-green-600 text-white shadow-lg"
                  : "bg-white/70 dark:bg-gray-800/70 hover:bg-cyan-50 dark:hover:bg-cyan-900/30"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* FAQ List */}
      <section
        className="py-16 px-6 md:px-12 max-w-5xl mx-auto"
        aria-labelledby="faq-content"
      >
        {filteredFaqs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No se encontró ninguna pregunta
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Intenta ajustar el término de búsqueda o el filtro de categoría.
            </p>
          </motion.div>
        ) : (
          <Accordion type="single" collapsible className="space-y-4">
            {filteredFaqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <AccordionItem value={`item-${i}`} className="border-0">
                  <Card className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl border border-cyan-100 dark:border-cyan-900/30 hover:border-cyan-200 dark:hover:border-cyan-800/50">
                    <CardContent className="p-0">
                      <AccordionTrigger className="px-6 py-4 text-left text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100 hover:text-cyan-600 dark:hover:text-cyan-400">
                        <span className="flex items-start gap-3">
                          <HelpCircle className="w-5 h-5 mt-1 text-cyan-500 flex-shrink-0" />
                          {faq.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <div className="pl-8 border-l-2 border-cyan-200 dark:border-cyan-800">
                          {faq.answer}
                        </div>
                      </AccordionContent>
                    </CardContent>
                  </Card>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        )}
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100"
          >
            ¿Aún tienes dudas?
          </motion.h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300 mb-8">
            Nuestro equipo de soporte está disponible para resolver cualquier
            duda sobre el funcionamiento de Avanza Digital.
          </p>

          <Link to="/contact">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-green-600 hover:from-cyan-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl rounded-full px-8 py-3 transition-all duration-300"
            >
              Contactar Soporte
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default FaqPage;
