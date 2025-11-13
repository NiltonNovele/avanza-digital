/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Wallet,
  Plus,
  CreditCard,
  Smartphone,
  Facebook,
  Zap,
  Eye,
  EyeOff,
} from "lucide-react";

export function UserWalletMock() {
  const [showBalance, setShowBalance] = useState(true);
  const [amount, setAmount] = useState<number | "">("");
  const [selectedMethod, setSelectedMethod] = useState<string>("card");

  const wallet = 350.25; // balance simulado

  const mockMethods = [
    { id: "card", name: "Tarjeta", icon: <CreditCard className="h-5 w-5" /> },
    { id: "paypal", name: "PayPal", icon: <Facebook className="h-5 w-5" /> },
    { id: "mobile", name: "Billetera Móvil", icon: <Smartphone className="h-5 w-5" /> },
    { id: "revolut", name: "Revolut", icon: <Zap className="h-5 w-5" /> },
  ];

  const mockCards = [
    {
      id: "card1",
      number: "**** **** **** 1234",
      name: "Yuri Elton",
      expiry: "12/26",
      type: "Visa",
    },
    {
      id: "card2",
      number: "**** **** **** 5678",
      name: "Yuri Elton",
      expiry: "09/25",
      type: "MasterCard",
    },
  ];

  const handleTopUp = () => {
    if (!amount || Number(amount) <= 0) return alert("Ingrese un valor válido");
    alert(`Simulación: añadir €${amount} mediante ${selectedMethod}`);
    setAmount("");
  };

  const quickAmounts = [10, 20, 50, 100];

  return (
    <div className="space-y-6 p-4 max-w-3xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Añadir Fondos</h1>
        <p className="text-muted-foreground mt-1">
          Seleccione un método de pago e ingrese la cantidad
        </p>
      </div>

      {/* Balance */}
      <Card>
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wallet className="h-5 w-5" />
            <CardTitle>Saldo Actual</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {showBalance ? `€${wallet.toFixed(2)}` : "••••••"}
          </div>
          <p className="text-sm text-muted-foreground mt-2">Saldo disponible</p>
        </CardContent>
      </Card>

      {/* Métodos de Pago */}
      <Card>
        <CardHeader>
          <CardTitle>Método de Pago</CardTitle>
          <CardDescription>Seleccione cómo desea añadir fondos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockMethods.map((method) => (
              <Button
                key={method.id}
                variant={selectedMethod === method.id ? "default" : "outline"}
                className="flex flex-col items-center justify-center p-4 h-24"
                onClick={() => setSelectedMethod(method.id)}
              >
                {method.icon}
                <span className="text-sm mt-2">{method.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cantidad */}
      <Card>
        <CardHeader>
          <CardTitle>Cantidad</CardTitle>
          <CardDescription>Ingrese la cantidad que desea añadir</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />

          {/* Botones de cantidad rápida */}
          <div className="flex gap-2 flex-wrap">
            {quickAmounts.map((amt) => (
              <Button key={amt} variant="outline" onClick={() => setAmount(amt)}>
                €{amt}
              </Button>
            ))}
          </div>

          {/* Botón añadir fondos */}
          <Button className="w-full mt-2 flex items-center justify-center" onClick={handleTopUp}>
            <Plus className="mr-2 h-5 w-5" /> Añadir Fondos
          </Button>
        </CardContent>
      </Card>

      {/* Tarjetas Mock */}
      <Card>
        <CardHeader>
          <CardTitle>Tarjetas Asociadas</CardTitle>
          <CardDescription>Información de las tarjetas guardadas</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockCards.map((card) => (
            <Card
              key={card.id}
              className="p-4 bg-blue-50 dark:bg-blue-800 text-blue-900 dark:text-blue-200 flex flex-col justify-between"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold">{card.type}</span>
                <span className="text-sm">{card.expiry}</span>
              </div>
              <div className="mt-4 text-lg font-mono">{card.number}</div>
              <div className="mt-2 text-sm">{card.name}</div>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Resumen Wallet */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de la Billetera</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gray-50 dark:bg-gray-800 text-center">
            <span className="block font-bold text-xl">€350</span>
            <span className="text-sm text-muted-foreground">Saldo Actual</span>
          </Card>
          <Card className="p-4 bg-gray-50 dark:bg-gray-800 text-center">
            <span className="block font-bold text-xl">€50</span>
            <span className="text-sm text-muted-foreground">Recargas Hoy</span>
          </Card>
          <Card className="p-4 bg-gray-50 dark:bg-gray-800 text-center">
            <span className="block font-bold text-xl">€120</span>
            <span className="text-sm text-muted-foreground">Gastos</span>
          </Card>
          <Card className="p-4 bg-gray-50 dark:bg-gray-800 text-center">
            <span className="block font-bold text-xl">5</span>
            <span className="text-sm text-muted-foreground">Transacciones</span>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
