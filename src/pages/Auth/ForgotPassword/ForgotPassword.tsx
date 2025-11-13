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
import { Mail } from "lucide-react";
import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";

const forgotSchema = z.object({
  email: z.string().email("Por favor, introduce un correo electrónico válido"),
});

type ForgotFormData = z.infer<typeof forgotSchema>;

const ForgotPassword = () => {
  const form = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const onSubmit = async (data: ForgotFormData) => {
    try {
      const res = await forgotPassword(data).unwrap();
      toast.success(res.message || "¡Correo enviado con éxito!");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "No se pudo enviar el correo de restablecimiento");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-100 dark:from-blue-950 dark:via-sky-950 dark:to-cyan-950">
      <div className="w-full max-w-md bg-white/70 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-cyan-100 dark:border-cyan-900/30 p-6 space-y-6">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
          Recuperar Contraseña
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          Introduce tu correo electrónico para recibir un enlace de restablecimiento.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo electrónico</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-cyan-500" />
                      <Input
                        {...field}
                        type="email"
                        placeholder="tucorreo@ejemplo.com"
                        className="pl-10 bg-white/70 dark:bg-gray-800/70 border-cyan-200 dark:border-cyan-800 focus:ring-2 focus:ring-cyan-500 rounded-xl"
                        autoComplete="email"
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
              {isLoading ? "Enviando..." : "Enviar enlace de restablecimiento"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ForgotPassword;
