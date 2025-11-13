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
};

type PasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export function AdminProfile() {
  const { data, isLoading } = useGetUserInfoQuery(undefined);
  const profileInfo = data?.data;

  const [updateUserInfo] = useUpdateUserInfoMutation();
  const [changePassword] = useChangePasswordMutation();
  const [isEditing, setIsEditing] = useState(true);

  const form = useForm<UserFormValues>({
    defaultValues: {
      name: profileInfo?.name || "",
      phone: profileInfo?.phone || "",
      password: "",
      profile_picture: profileInfo?.profile_picture || "",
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
      });
    }
  }, [form, profileInfo]);

  const handleAvatarChange = (file: File) => {
    form.setValue("profile_picture", file);
  };

  const handleSaveProfile = async (values: UserFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("phone", values.phone);
      if (values.password) formData.append("password", values.password);
      if (values.profile_picture instanceof File) {
        formData.append("profile_picture", values.profile_picture);
      }

      await updateUserInfo(formData).unwrap();
      toast.success("Perfil atualizado com sucesso");
      setIsEditing(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Falha ao atualizar o perfil");
    }
  };

  const handleChangePassword = async (values: PasswordFormValues) => {
    const { oldPassword, newPassword, confirmPassword } = values;

    if (!oldPassword || !newPassword || !confirmPassword) {
      return toast.error("Todos os campos de senha são obrigatórios");
    }
    if (newPassword !== confirmPassword) {
      return toast.error("Nova senha e confirmação não coincidem");
    }

    try {
      await changePassword({ oldPassword, newPassword }).unwrap();
      toast.success("Senha alterada com sucesso");
      passwordForm.reset();
    } catch (err: any) {
      toast.error(err?.data?.message || "Falha ao alterar a senha");
    }
  };

  if (isLoading || !profileInfo) {
    return <div className='animate-pulse space-y-6'>A carregar perfil...</div>;
  }

  const avatarValue = form.getValues("profile_picture");

  let avatarSrc: string | undefined;
  if (avatarValue instanceof File) {
    avatarSrc = URL.createObjectURL(avatarValue);
  } else if (typeof avatarValue === "string") {
    avatarSrc = avatarValue;
  } else {
    avatarSrc = undefined;
  }

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Perfil</h1>
        <p className='text-muted-foreground'>
          Gerencie as informações e preferências da sua conta
        </p>
      </div>

      <Tabs defaultValue='profile' className='w-full'>
        <TabsList>
          <TabsTrigger value='profile'>Informações do Perfil</TabsTrigger>
          <TabsTrigger value='security'>Segurança</TabsTrigger>
          <TabsTrigger value='preferences'>Preferências</TabsTrigger>
        </TabsList>

        {/* ===== INFORMAÇÕES DO PERFIL ===== */}
        <TabsContent value='profile' className='space-y-6'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSaveProfile)}>
              <Card>
                <CardHeader>
                  <div className='flex items-center justify-between'>
                    <CardTitle>Informações Pessoais</CardTitle>
                    <Button
                      type='button'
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
                          <Save className='mr-2 h-4 w-4' /> Guardar
                        </>
                      ) : (
                        <>
                          <Edit className='mr-2 h-4 w-4' /> Editar
                        </>
                      )}
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className='space-y-6'>
                  {/* Avatar */}
                  <div className='flex items-center space-x-4'>
                    <div className='relative'>
                      <Avatar className='h-20 w-20'>
                        <AvatarImage src={avatarSrc} />
                        <AvatarFallback>
                          {form.getValues("name").charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      {isEditing && (
                        <label className='absolute -bottom-2 -right-2 cursor-pointer h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center'>
                          <Camera className='h-4 w-4' />
                          <input
                            type='file'
                            accept='image/*'
                            className='hidden'
                            onChange={(e) => {
                              if (e.target.files?.[0])
                                handleAvatarChange(e.target.files[0]);
                            }}
                          />
                        </label>
                      )}
                    </div>
                    <div>
                      <p className='font-semibold'>{form.getValues("name")}</p>
                      <p className='text-muted-foreground'>
                        {profileInfo.email}
                      </p>
                      <Badge variant='default'>
                        {profileInfo.verified ? "Verificado" : "Não Verificado"}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  {/* Campos do Formulário */}
                  <div className='grid gap-4 md:grid-cols-2'>
                    <FormField
                      control={form.control}
                      name='name'
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor='name'>Nome Completo</Label>
                          <FormControl>
                            <Input {...field} id='name' disabled={!isEditing} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='phone'
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor='phone'>Telemóvel</Label>
                          <FormControl>
                            <Input {...field} id='phone' disabled={!isEditing} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='password'
                      render={({ field }) => (
                        <FormItem>
                          <Label htmlFor='password'>Senha</Label>
                          <FormControl>
                            <Input
                              {...field}
                              id='password'
                              type='password'
                              placeholder='Deixe em branco para manter atual'
                              disabled={!isEditing}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className='grid gap-4 md:grid-cols-2'>
                    <div className='flex items-center space-x-2'>
                      <Calendar className='h-4 w-4 text-muted-foreground' />
                      <span className='text-sm'>
                        Registo:{" "}
                        {new Date(profileInfo.createdAt).toLocaleDateString("pt-PT")}
                      </span>
                    </div>
                    <div className='flex items-center space-x-2'>
                      <Shield className='h-4 w-4 text-muted-foreground' />
                      <span className='text-sm'>
                        Estado: {profileInfo.status === "active" ? "Ativo" : "Inativo"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </form>
          </Form>
        </TabsContent>

        {/* ===== SEGURANÇA ===== */}
        <TabsContent value='security' className='space-y-6'>
          <Card>
            <CardHeader>
              <CardTitle>Alterar Senha</CardTitle>
              <CardDescription>Gerencie a segurança da sua conta</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form
                  onSubmit={passwordForm.handleSubmit(handleChangePassword)}
                  className='space-y-4'
                >
                  <Input
                    type='password'
                    placeholder='Senha atual'
                    {...passwordForm.register("oldPassword")}
                  />
                  <Input
                    type='password'
                    placeholder='Nova senha'
                    {...passwordForm.register("newPassword")}
                  />
                  <Input
                    type='password'
                    placeholder='Confirmar nova senha'
                    {...passwordForm.register("confirmPassword")}
                  />
                  <Button type='submit'>Atualizar Senha</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ===== PREFERÊNCIAS ===== */}
        <TabsContent value='preferences' className='space-y-6'>
          <Card>
            <CardHeader>
              <CardTitle>Preferências de Notificação</CardTitle>
              <CardDescription>
                Escolha como deseja receber notificações
              </CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              {[
                {
                  label: "Notificações por Email",
                  key: "emailNotifications",
                  description: "Receber alertas de transações por email",
                },
                {
                  label: "Notificações por SMS",
                  key: "smsNotifications",
                  description: "Receber atualizações importantes via SMS",
                },
                {
                  label: "Notificações Push",
                  key: "pushNotifications",
                  description: "Receber notificações push",
                },
                {
                  label: "Emails de Marketing",
                  key: "marketingEmails",
                  description: "Receber ofertas promocionais",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className='flex items-center justify-between'
                >
                  <div className='space-y-0.5'>
                    <Label>{item.label}</Label>
                    <p className='text-sm text-muted-foreground'>
                      {item.description}
                    </p>
                  </div>
                  <Switch
                    checked={preferences[item.key as keyof typeof preferences]}
                    onCheckedChange={(checked) =>
                      setPreferences((prev) => ({
                        ...prev,
                        [item.key]: checked,
                      }))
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
