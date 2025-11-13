"use client";

import {
  HomeIcon,
  InfoIcon,
  MailIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  XIcon,
  MenuIcon,
  LogOutIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Logo from "@/components/logo";
import UserMenu from "@/components/user-menu";
import { Link, useLocation } from "react-router";
import { ModeToggle } from "@/components/theme-toggle";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetUserInfoQuery } from "@/redux/features/user/userApi";
import { useLogoutMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";
import { useAppDispatch } from "@/redux/hook";
import { baseApi } from "@/redux/baseApi";
import { createTour } from "@/config/driverConfig";

export default function Navbar() {
  useEffect(() => {
    const hasSeenTour = localStorage.getItem("navbarTour");
    if (!hasSeenTour) {
      createTour().drive();
      localStorage.setItem("navbarTour", "true");
    }
  }, []);

  const { data } = useGetUserInfoQuery(undefined);
  const dispatch = useAppDispatch();
  const [logout] = useLogoutMutation();

  const user = data?.data;
  const isAuthenticated = user?.email;
  // const userRole = user?.role?.toLowerCase();

  const navigationLinks = [
    { href: "/", label: "Inicio", icon: HomeIcon },
    {
      href: `/dashboard/user/stats`,
      label: "Panel",
      icon: LayoutDashboardIcon,
    },
    { href: "/faq", label: "Ayuda", icon: HelpCircleIcon },
    { href: "/contact", label: "Contacto", icon: MailIcon },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isActiveRoute = (href: string) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  const handleLogout = async () => {
    try {
      await logout(undefined).unwrap();
      toast.success("¡Cierre de sesión exitoso!");
      dispatch(baseApi.util.resetApiState());
      window.location.reload();
    } catch {
      toast.error("Error al cerrar sesión.");
    }
  };

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-blue-100 dark:border-slate-800"
      role="banner"
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Lado izquierdo */}
        <div className="flex flex-1 items-center gap-2">
          {/* Menú móvil */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                className="md:hidden size-10 hover:bg-blue-100 dark:hover:bg-blue-900/30 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                variant="ghost"
                size="icon"
                aria-label="Abrir menú de navegación"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <XIcon size={20} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MenuIcon size={20} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="w-80 p-0 bg-gradient-to-b from-blue-50 to-cyan-50 dark:from-slate-900 dark:to-slate-800"
            >
              <SheetHeader className="p-6 border-b border-blue-100 dark:border-slate-700">
                <SheetTitle className="flex items-center gap-3 text-left">
                  <span className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Avanza Digital
                  </span>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col p-6" aria-label="Menú móvil">
                <ul className="space-y-2">
                  {navigationLinks.map((link, i) => {
                    const Icon = link.icon;
                    const isActive = isActiveRoute(link.href);
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <SheetClose asChild>
                          <Link
                            to={link.href}
                            className={`flex items-center gap-4 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                              isActive
                                ? "bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-slate-800 dark:to-slate-700 text-blue-700 border-l-4 border-blue-500"
                                : "text-gray-700 hover:bg-blue-50 dark:hover:bg-slate-800 dark:text-gray-300"
                            }`}
                          >
                            <Icon
                              size={20}
                              className={
                                isActive ? "text-blue-600" : "text-gray-500"
                              }
                            />
                            {link.label}
                          </Link>
                        </SheetClose>
                      </motion.li>
                    );
                  })}
                </ul>

                {isAuthenticated && (
                  <motion.div
                    className="mt-6 border-t border-blue-100 dark:border-slate-700 pt-4 space-y-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="flex items-center gap-3">
                      {user.profile_picture ? (
                        <img
                          src={user.profile_picture}
                          alt={user.name || user.email}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-slate-700 flex items-center justify-center text-sm font-medium text-blue-700 dark:text-slate-300">
                          {user.name?.[0] || user.email?.[0]}
                        </div>
                      )}
                      <div>
                        <span className="text-sm font-medium">
                          {user.name || user.email}
                        </span>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 border-blue-200 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 dark:text-blue-300"
                      onClick={handleLogout}
                    >
                      <LogOutIcon size={16} />
                      Cerrar sesión
                    </Button>
                  </motion.div>
                )}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo + navegación escritorio */}
          <Link
            to="/"
            className="flex items-center gap-2 text-primary focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md"
            aria-label="Avanza Digital Inicio"
          >
            <span className="hidden md:inline text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Avanza Digital
            </span>
          </Link>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-2">
              <TooltipProvider>
                {navigationLinks.map((link) => {
                  const isActive = isActiveRoute(link.href);
                  return (
                    <NavigationMenuItem key={link.label}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link
                            to={link.href}
                            className={`relative flex size-10 items-center justify-center rounded-lg transition-all duration-200 ${
                              isActive
                                ? "bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-slate-800 dark:to-slate-700 text-blue-600"
                                : "hover:bg-blue-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400"
                            }`}
                          >
                            <link.icon size={20} />
                            <span className="sr-only">{link.label}</span>
                            {isActive && (
                              <motion.div
                                className="absolute -bottom-1 left-1/2 h-1 w-6 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                                layoutId="activeTab"
                                transition={{
                                  type: "spring",
                                  stiffness: 500,
                                  damping: 30,
                                }}
                                style={{ x: "-50%" }}
                              />
                            )}
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent className="px-3 py-2 text-sm bg-white/95 dark:bg-slate-900/95 border border-blue-100 dark:border-slate-800 backdrop-blur-sm">
                          {link.label}
                        </TooltipContent>
                      </Tooltip>
                    </NavigationMenuItem>
                  );
                })}
              </TooltipProvider>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Lado derecho */}
        <div className="flex items-center gap-3">
          <ModeToggle />
          {isAuthenticated ? (
            <UserMenu user={user} />
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:inline-flex border-blue-200 text-blue-700 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-800 dark:text-blue-300 dark:hover:bg-blue-900/20 transition-all"
                asChild
              >
                <Link to="/signup">Registrarse</Link>
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
                asChild
              >
                <Link to="/login">Iniciar sesión</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
