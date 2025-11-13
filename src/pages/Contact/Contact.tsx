"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const Contact = () => {
  const form = useForm<ContactFormData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: ContactFormData) => {
    console.log("Mensaje simulado enviado:", data);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    form.reset();
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Correo electrónico",
      value: "soporte@avanzadigital.com",
      href: "mailto:soporte@avanzadigital.com",
      description:
        "Ponte en contacto con nosotros — respondemos normalmente en menos de 24 horas.",
    },
    {
      icon: Phone,
      label: "Teléfono",
      value: "+258 84 123 4567",
      href: "tel:+258841234567",
      description:
        "Disponible de lunes a viernes durante el horario laboral.",
    },
    {
      icon: MapPin,
      label: "Dirección",
      value: "Av. Julius Nyerere, Maputo, Mozambique",
      href: "https://maps.google.com",
      description: "Visítanos para una reunión o consulta presencial.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-100 dark:from-blue-950 dark:via-sky-950 dark:to-cyan-950 pt-20 pb-32">
      {/* Sección Hero */}
      <section
        className="text-center py-16 px-6"
        aria-labelledby="contact-heading"
      >
        <motion.h1
          id="contact-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent"
        >
          Contáctanos
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300"
        >
          ¿Tienes preguntas, ideas de colaboración o necesitas soporte?  
          El equipo de <strong>Avanza Digital</strong> está aquí para ayudarte.
        </motion.p>
      </section>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
        {/* Formulario de contacto */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="border-blue-200/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                Envíanos un mensaje
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Completa el formulario a continuación — nos pondremos en contacto
                contigo lo antes posible.
              </p>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                  noValidate
                >
                  {/* Nombre completo */}
                  <FormField
                    control={form.control}
                    name="name"
                    rules={{ required: "El nombre completo es obligatorio" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 dark:text-gray-300">
                          Nombre completo *
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Tu nombre completo"
                            className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Correo electrónico */}
                  <FormField
                    control={form.control}
                    name="email"
                    rules={{
                      required: "El correo electrónico es obligatorio",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Dirección de correo no válida",
                      },
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 dark:text-gray-300">
                          Correo electrónico *
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="tu@ejemplo.com"
                            className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Asunto */}
                  <FormField
                    control={form.control}
                    name="subject"
                    rules={{
                      required: "El asunto es obligatorio",
                      minLength: {
                        value: 3,
                        message: "Sé un poco más descriptivo, por favor.",
                      },
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 dark:text-gray-300">
                          Asunto *
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="¿Sobre qué quieres hablar?"
                            className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Mensaje */}
                  <FormField
                    control={form.control}
                    name="message"
                    rules={{
                      required: "Por favor escribe tu mensaje",
                      minLength: {
                        value: 10,
                        message:
                          "El mensaje debe tener al menos 10 caracteres.",
                      },
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-700 dark:text-gray-300">
                          Mensaje *
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="¿Cómo podemos ayudarte?"
                            rows={5}
                            className="resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-[1.02] focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    disabled={submitted}
                  >
                    {submitted ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        ¡Mensaje enviado!
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Enviar mensaje
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Información de contacto */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Contáctanos directamente
          </h2>

          <div className="space-y-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div
                  key={method.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border border-blue-200/40 dark:border-blue-800/40 bg-white/30 dark:bg-gray-800/30 hover:bg-white/40 dark:hover:bg-gray-800/40 transition-all duration-300 backdrop-blur-sm">
                    <CardContent className="flex items-start gap-4 p-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {method.label}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {method.description}
                        </p>
                        <a
                          href={method.href}
                          className="text-blue-600 dark:text-cyan-400 font-medium hover:underline"
                        >
                          {method.value}
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200/50">
            <CardContent className="p-6 text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <p>
                <strong>Horario de atención:</strong> Lunes a viernes, 9:00 – 18:00
              </p>
              <p>
                <strong>Respuesta por correo:</strong> Hasta 24 horas
              </p>
              <p>
                <strong>Atención telefónica:</strong> Durante el horario laboral
              </p>
              <p>
                <strong>Soporte prioritario:</strong> Clientes premium
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
