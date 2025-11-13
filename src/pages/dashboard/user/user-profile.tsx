"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Calendar, Shield, Camera, Save, Edit } from "lucide-react";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import {
  useGetUserInfoQuery,
  useUpdateUserInfoMutation,
} from "@/redux/features/user/userApi";
import { useChangePasswordMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

type UserFormValues = {
  name: string;
  phone: string;
  password?: string;
  profile_picture?: File | string;
  pass_card_number?: string;
};

type PasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

/**
 * Perfil ficticio (mock) — se usa cuando la API no devuelve datos reales.
 * TODO: reemplazar por la API real en producción.
 */
const MOCK_PROFILE = {
  name: "Yuri Elton",
  email: "yuri.elton@example.es",
  phone: "+34 612 345 678",
  profile_picture: "/images/mock-yuri.jpg", // pon una imagen existente o deja string vacío
  verified: true,
  createdAt: "2023-04-15T10:23:00.000Z",
  status: "active",
  role: "USER",
  twoFactorAuth: false,
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  marketingEmails: false,
  pass_card_number: "PC-ES-79A4-1209", // número ficticio
};

export function UserProfile() {
  const { data, isLoading } = useGetUserInfoQuery(undefined);
  const profileInfoFromApi = data?.data;

  // si no hay datos de API, usamos el perfil simulado (MOCK_PROFILE)
  const profileInfo = profileInfoFromApi ?? MOCK_PROFILE;

  const [updateUserInfo] = useUpdateUserInfoMutation();
  const [changePassword] = useChangePasswordMutation();
  const [isEditing, setIsEditing] = useState(true);

  const form = useForm<UserFormValues>({
    defaultValues: {
      name: profileInfo?.name || "",
      phone: profileInfo?.phone || "",
      password: "",
      profile_picture: profileInfo?.profile_picture || "",
      pass_card_number: profileInfo?.pass_card_number || "",
    },
  });

  const passwordForm = useForm<PasswordFormValues>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const [preferences, setPreferences] = useState({
    twoFactorAuth: profileInfo?.twoFactorAuth || false,
    emailNotifications: profileInfo?.emailNotifications || false,
    smsNotifications: profileInfo?.smsNotifications || false,
    pushNotifications: profileInfo?.pushNotifications || false,
    marketingEmails: profileInfo?.marketingEmails || false,
  });

  useEffect(() => {
    if (profileInfo) {
      form.reset({
        name: profileInfo.name,
        phone: profileInfo.phone,
        password: "",
        profile_picture: profileInfo.profile_picture,
        pass_card_number: profileInfo.pass_card_number,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileInfo]);

  const handleAvatarChange = (file: File) => {
    form.setValue("profile_picture", file);
  };

  const handleSaveProfile = async (values: UserFormValues) => {
    try {
      // Preparamos payload como FormData para subir imagen si es File
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("phone", values.phone);
      if (values.password) formData.append("password", values.password);
      if (values.pass_card_number) formData.append("pass_card_number", values.pass_card_number);
      if (values.profile_picture instanceof File) {
        formData.append("profile_picture", values.profile_picture);
      }

      // Si updateUserInfo viene de RTK Query, la llamamos; en mock no hará nada
      if (updateUserInfo) {
        await updateUserInfo(formData).unwrap();
        toast.success("Perfil actualizado con éxito");
      } else {
        // fallback: simulación
        toast.success("Perfil actualizado (simulado)");
      }

      setIsEditing(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Error al actualizar el perfil");
    }
  };

  const handleChangePassword = async (values: PasswordFormValues) => {
    const { oldPassword, newPassword, confirmPassword } = values;

    if (!oldPassword || !newPassword || !confirmPassword) {
      return toast.error("Todos los campos de la contraseña son obligatorios");
    }
    if (newPassword !== confirmPassword) {
      return toast.error("La nueva contraseña y su confirmación no coinciden");
    }

    try {
      if (changePassword) {
        await changePassword({ oldPassword, newPassword }).unwrap();
        toast.success("Contraseña cambiada con éxito");
      } else {
        // fallback simulado
        await new Promise((r) => setTimeout(r, 800));
        toast.success("Contraseña cambiada (simulado)");
      }
      passwordForm.reset();
    } catch (err: any) {
      toast.error(err?.data?.message || "Error al cambiar la contraseña");
    }
  };

  // Si aún se está cargando la API y no hay mock (pero sí tenemos mock), mostramos el mock sin bloquear UX.
  if (isLoading && !profileInfo) {
    return <div className="animate-pulse space-y-6">Cargando perfil...</div>;
  }

  // Avatar: si en el formulario hay un File, creamos objeto URL; si es string, lo usamos
  const avatarValue = form.getValues("profile_picture");

  let avatarSrc: string | undefined;
  if (avatarValue instanceof File) {
    avatarSrc = URL.createObjectURL(avatarValue);
  } else if (typeof avatarValue === "string" && avatarValue.length > 0) {
    avatarSrc = avatarValue;
  } else {
    avatarSrc = undefined;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Perfil</h1>
        <p className="text-muted-foreground">
          Gestiona la información y las preferencias de tu cuenta
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Información del perfil</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
          <TabsTrigger value="preferences">Preferencias</TabsTrigger>
        </TabsList>

        {/* ===== INFORMACIÓN DEL PERFIL ===== */}
        <TabsContent value="profile" className="space-y-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSaveProfile)}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Información personal</CardTitle>
                    <div>
                      <Button
                        type="button"
                        variant={isEditing ? "default" : "outline"}
                        onClick={() => {
                          if (isEditing) {
                            handleSaveProfile(form.getValues());
                          } else {
                            setIsEditing(true);
                          }
                        }}
                      >
                        {isEditing ? (
                          <>
                            <Save className="mr-2 h-4 w-4" /> Guardar
                          </>
                        ) : (
                          <>
                            <Edit className="mr-2 h-4 w-4" /> Editar
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Avatar className="h-20 w-20">
                        {avatarSrc ? (
                          <AvatarImage src={avatarSrc} />
                        ) : (
                          <>
                            <AvatarImage src={profileInfo.profile_picture} />
                            <AvatarFallback>
                              {(form.getValues("name") || profileInfo.name || "U").charAt(0)}
                            </AvatarFallback>
                          </>
                        )}
                      </Avatar>
                      {isEditing && (
                        <label className="absolute -bottom-2 -right-2 cursor-pointer h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <Camera className="h-4 w-4" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files?.[0])
                                handleAvatarChange(e.target.files[0]);
                            }}
                          />
                        </label>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {form.getValues("name") || profileInfo.name}
                      </p>
                      <p className="text-muted-foreground">{profileInfo.email}</p>
                      <Badge variant="default" className="mt-2">
                        {profileInfo.verified ? "Verificado" : "No verificado"}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  {/* Campos del formulario */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor="name">Nombre completo</Label>
                          <FormControl>
                            <Input {...field} id="name" disabled={!isEditing} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor="phone">Teléfono</Label>
                          <FormControl>
                            <Input {...field} id="phone" disabled={!isEditing} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor="password">Contraseña</Label>
                          <FormControl>
                            <Input
                              {...field}
                              id="password"
                              type="password"
                              placeholder="Dejar en blanco para mantener"
                              disabled={!isEditing}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="pass_card_number"
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor="pass_card_number">Número de pass/card</Label>
                          <FormControl>
                            <Input
                              {...field}
                              id="pass_card_number"
                              placeholder="PC-ES-XXXX-YYYY"
                              disabled={!isEditing}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        Registro:{" "}
                        {new Date(profileInfo.createdAt).toLocaleDateString("es-ES")}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        Estado: {profileInfo.status === "active" ? "Activo" : "Inactivo"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </form>
          </Form>
        </TabsContent>

        {/* ===== SEGURIDAD ===== */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cambiar contraseña</CardTitle>
              <CardDescription>Gestiona la seguridad de tu cuenta</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form
                  onSubmit={passwordForm.handleSubmit(handleChangePassword)}
                  className="space-y-4"
                >
                  <Input
                    type="password"
                    placeholder="Contraseña actual"
                    {...passwordForm.register("oldPassword")}
                  />
                  <Input
                    type="password"
                    placeholder="Nueva contraseña"
                    {...passwordForm.register("newPassword")}
                  />
                  <Input
                    type="password"
                    placeholder="Confirmar nueva contraseña"
                    {...passwordForm.register("confirmPassword")}
                  />
                  <Button type="submit">Actualizar contraseña</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ===== PREFERENCIAS ===== */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de notificación</CardTitle>
              <CardDescription>Elige cómo deseas recibir notificaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  label: "Notificaciones por correo",
                  key: "emailNotifications",
                  description: "Recibir alertas de transacciones por correo",
                },
                {
                  label: "Notificaciones por SMS",
                  key: "smsNotifications",
                  description: "Recibir actualizaciones importantes por SMS",
                },
                {
                  label: "Notificaciones push",
                  key: "pushNotifications",
                  description: "Recibir notificaciones push",
                },
                {
                  label: "Emails de marketing",
                  key: "marketingEmails",
                  description: "Recibir ofertas y promociones",
                },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>{item.label}</Label>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch
                    checked={preferences[item.key as keyof typeof preferences]}
                    onCheckedChange={(checked) =>
                      setPreferences((prev) => ({ ...prev, [item.key]: checked }))
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
