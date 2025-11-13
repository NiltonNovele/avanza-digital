/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import { useNavigate, useSearchParams } from "react-router";

const resetSchema = z.object({
  newPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

type ResetFormData = z.infer<typeof resetSchema>;

const ResetPassword = () => {
  const navigation = useNavigate();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const token = searchParams.get("token");

  const form = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
    defaultValues: { newPassword: "" },
  });

  const onSubmit = async (data: ResetFormData) => {
    if (!id || !token) {
      toast.error("Enlace de restablecimiento inválido o faltante");
      return;
    }

    try {
      await resetPassword({
        id,
        token,
        newPassword: data.newPassword,
      }).unwrap();
      toast.success("¡Contraseña cambiada con éxito!");
      navigation("/login");
    } catch (err: any) {
      console.error(err);
      const message = err?.data?.message || "No se pudo restablecer la contraseña";
      toast.error(message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-100 dark:from-blue-950 dark:via-sky-950 dark:to-cyan-950">
      <div className="w-full max-w-md bg-white/70 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-cyan-100 dark:border-cyan-900/30 p-6 space-y-6">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Restablecer Contraseña
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          Ingresa tu nueva contraseña a continuación.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nueva Contraseña</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-4 h-4 text-cyan-500" />
                      <Input
                        {...field}
                        type="password"
                        placeholder="********"
                        className="pl-10 bg-white/70 dark:bg-gray-800/70 border-cyan-200 dark:border-cyan-800 focus:ring-2 focus:ring-cyan-500 rounded-xl"
                        autoComplete="new-password"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl rounded-full py-3 transition-all duration-300"
              disabled={isLoading}
            >
              {isLoading ? "Restableciendo..." : "Restablecer Contraseña"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ResetPassword;
