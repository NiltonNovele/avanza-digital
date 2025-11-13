"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useState, useMemo } from "react";

export function UserStats() {
  // Mock stats para un usuario
  const [stats] = useState({
    balance: 350.25,
    totalReceived: 1250.75,
    totalSent: 900.5,
    totalTransactions: 42,
    userId: "user-001",
  });

  // Mock viajes en Barcelona
  const trips = useMemo(() => {
    const rutas = [
      { route: "Barcelona - Badalona", plate: "B-1234" },
      { route: "Barcelona - Hospitalet de Llobregat", plate: "B-5678" },
      { route: "Barcelona - Sabadell", plate: "B-9101" },
      { route: "Barcelona - Terrassa", plate: "B-1121" },
      { route: "Barcelona - Sant Cugat", plate: "B-3141" },
    ];
    const mockTrips = [];
    for (let i = 1; i <= 10; i++) {
      const bus = rutas[Math.floor(Math.random() * rutas.length)];
      mockTrips.push({
        id: `TR${i.toString().padStart(3, "0")}`,
        route: bus.route,
        plate: bus.plate,
        date: new Date(Date.now() - Math.floor(Math.random() * 60 * 24 * 60 * 60 * 1000)), // últimos 60 días
        price: Number((Math.random() * 10 + 2).toFixed(2)), // precios más realistas
        status: Math.random() > 0.1 ? "Completado" : "Cancelado",
      });
    }
    return mockTrips;
  }, []);

  return (
    <div className="space-y-6 overflow-hidden p-4 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Panel de Usuario</h1>
        <p className="text-muted-foreground mt-1">
          Bienvenido a tu panel de billetera. Aquí tienes un resumen de tu cuenta.
        </p>
      </div>

      {/* Cards de estadísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Actual</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{stats.balance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Disponible en la billetera</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recargas Totales</CardTitle>
            <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{stats.totalReceived.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Todas las recargas recibidas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gastado</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{stats.totalSent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Todas las transferencias salientes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transacciones</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTransactions}</div>
            <p className="text-xs text-muted-foreground">Transacciones totales</p>
          </CardContent>
        </Card>
      </div>

      {/* Sección de viajes */}
      <div className="space-y-4 mt-8">
        <h2 className="text-2xl font-bold tracking-tight">Viajes Recientes</h2>
        <p className="text-muted-foreground">Aquí puedes ver los viajes que has realizado recientemente en Barcelona.</p>

        <div className="grid gap-4 md:grid-cols-2">
          {trips.map((trip) => (
            <Card key={trip.id}>
              <CardHeader className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-2">
                <CardTitle className="text-sm font-medium">{trip.route}</CardTitle>
                <span className={`text-xs font-semibold ${trip.status === "Completado" ? "text-green-600" : "text-red-600"}`}>
                  {trip.status}
                </span>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row sm:justify-between">
                <div className="text-sm text-muted-foreground mb-2 sm:mb-0">
                  Placa: {trip.plate}
                  <br />
                  Fecha: {trip.date.toLocaleDateString("es-ES")}
                </div>
                <div className="text-sm font-bold">€{trip.price.toFixed(2)}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
