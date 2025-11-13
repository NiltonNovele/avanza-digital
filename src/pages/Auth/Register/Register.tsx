/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import {
  Loader2,
  User,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Shield,
  UserCheck,
  CreditCard,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import type { ApiError } from "@/interfaces";

const registerSchema = z.object({
  name: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre debe tener menos de 50 caracteres"),
  email: z.email("Por favor introduce un correo válido"),
  phone: z
    .string()
    .transform((val) => val.replace(/\D/g, "")) // elimina caracteres no numéricos
    .refine(
      (val) => /^(\+34)?[6-7]\d{8}$/.test(val),
      "Introduce un número de teléfono español válido (6XXXXXXXX o +346XXXXXXXX)"
    ),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "La contraseña debe contener mayúsculas, minúsculas y números"
    ),
  document_number: z
    .string()
    .min(5, "Introduce un número de documento válido")
    .max(20, "El número de documento es demasiado largo"),
  role: z.enum(["USER", "AGENT"], {
    errorMap: () => ({ message: "Selecciona un tipo de cuenta" }),
  }),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function Register() {
  const [
    registerUser,
    { isLoading: isRegistering, isSuccess, isError, error },
  ] = useRegisterMutation();

  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      document_number: "",
      role: "USER",
    },
  });

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 6) strength += 20;
    if (password.length >= 8) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/\d/.test(password)) strength += 20;
    return strength;
  };

  const passwordStrength = calculatePasswordStrength(
    form.watch("password") || ""
  );

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 40) return "bg-red-500";
    if (passwordStrength < 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 40) return "Débil";
    if (passwordStrength < 80) return "Media";
    return "Fuerte";
  };

  const getFormProgress = () => {
    const values = form.getValues();
    const requiredFields = [
      "name",
      "email",
      "phone",
      "password",
      "document_number",
      "role",
    ];
    const completed = requiredFields.filter((field) => values[field as keyof RegisterFormData]).length;
    return (completed / requiredFields.length) * 100;
  };

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });

      await registerUser(formData);

      toast.success(
        data.role === "AGENT"
          ? "¡Cuenta de agente creada! Tu cuenta está pendiente de aprobación."
          : "¡Cuenta creada con éxito! Por favor, inicia sesión."
      );
    } catch (error: any) {
      console.error("Error en el registro:", error);
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "Ocurrió un error durante el registro. Inténtalo de nuevo.";
      toast.error(errorMessage);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-auto text-center p-8"
      >
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-cyan-600 mb-2">
          ¡Registro Exitoso!
        </h2>
        <p className="text-muted-foreground mb-6">
          Tu cuenta ha sido creada correctamente. Serás redirigido al inicio de sesión en{" "}
          <span className="font-semibold">5 segundos</span>.
        </p>
        <Button
          asChild
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
        >
          <Link to="/login">Ir a Iniciar Sesión</Link>
        </Button>
      </motion.div>
    );
  }

  const apiError = error as ApiError;

  return (
    <div className="w-full max-w-lg mx-auto px-4 sm:px-0">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Crea tu cuenta
        </h1>
        <p className="text-muted-foreground mt-2 text-sm sm:text-base">
          Únete a miles de usuarios gestionando su monedero digital
        </p>

        <div className="mt-6 space-y-3">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progreso</span>
            <span>{Math.round(getFormProgress())}% completado</span>
          </div>
          <Progress value={getFormProgress()} className="h-2" />
        </div>
      </motion.div>

      <AnimatePresence>
        {isError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
          >
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Error en el registro</span>
            </div>
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">
              {apiError?.data?.message ||
                "Por favor revisa la información e inténtalo de nuevo."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 dark:border-gray-800">
        <CardContent className="p-6 sm:p-8">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              {/* Nombre */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <User className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Nombre completo
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Introduce tu nombre completo"
                        className="h-12 bg-gray-50/50 border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <Mail className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Correo electrónico
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        placeholder="ejemplo@correo.com"
                        className="h-12 bg-gray-50/50 border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Teléfono */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <Phone className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Número de teléfono
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="+34 6XXXXXXXX"
                        className="h-12 bg-gray-50/50 border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Contraseña */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <Lock className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Contraseña
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          className="h-12 pr-10 bg-gray-50/50 border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-12 px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4 text-gray-400" />
                          ) : (
                            <Eye className="w-4 h-4 text-gray-400" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    {field.value && (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs">
                          <span>Seguridad</span>
                          <span
                            className={`font-medium ${
                              passwordStrength < 40
                                ? "text-red-500"
                                : passwordStrength < 80
                                ? "text-yellow-500"
                                : "text-green-500"
                            }`}
                          >
                            {getPasswordStrengthText()}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                          <div
                            className={`h-1.5 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                            style={{ width: `${passwordStrength}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Número de documento */}
              <FormField
                control={form.control}
                name="document_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <CreditCard className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Número de Pasaporte o DNI
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Introduce tu número de documento"
                        className="h-12 bg-gray-50/50 border-gray-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Tipo de cuenta */}
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      <Shield className="inline w-4 h-4 mr-2 text-cyan-500" />
                      Tipo de cuenta
                    </FormLabel>
                    <FormControl>
                      <select
                        {...field}
                        className="w-full h-12 bg-gray-50/50 border-gray-200 rounded-lg px-3 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                      >
                        <option value="USER">Cuenta de usuario</option>
                        <option value="AGENT">Cuenta de agente (requiere aprobación)</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Botón enviar */}
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                disabled={isRegistering}
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creando tu cuenta...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Crear cuenta
                  </>
                )}
              </Button>

              <div className="text-center pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ¿Ya tienes una cuenta?{" "}
                  <Link
                    to="/login"
                    className="text-cyan-600 hover:underline font-medium"
                  >
                    Inicia sesión aquí
                  </Link>
                </p>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
