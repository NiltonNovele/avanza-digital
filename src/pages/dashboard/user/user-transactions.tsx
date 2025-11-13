/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Download, ArrowDownRight, ArrowUpRight } from "lucide-react";

export function UserTransactionsMock() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Transacciones simuladas
  const transactions = useMemo(() => {
    const mock: any[] = [];
    const busRoutes = [
      { route: "Madrid - Barcelona", plate: "ES-1234" },
      { route: "Sevilla - Granada", plate: "ES-5678" },
      { route: "Valencia - Alicante", plate: "ES-9101" },
      { route: "Bilbao - Santander", plate: "ES-1121" },
      { route: "Málaga - Marbella", plate: "ES-3141" },
    ];
    const statusOptions = ["completed", "pending", "failed"];

    for (let i = 1; i <= 50; i++) {
      const isTopUp = Math.random() < 0.4;
      const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
      if (isTopUp) {
        const amount = Number((Math.random() * 100 + 10).toFixed(2));
        mock.push({
          id: `TX${i.toString().padStart(4, "0")}`,
          type: "add-money",
          amount,
          status,
          notes: "Recarga mediante tarjeta / PayPal",
          sender: "Sistema",
          receiver: "Usuario",
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
        });
      } else {
        const bus = busRoutes[Math.floor(Math.random() * busRoutes.length)];
        const amount = Number((Math.random() * 20 + 2).toFixed(2));
        mock.push({
          id: `TX${i.toString().padStart(4, "0")}`,
          type: "bus-ticket",
          amount,
          status,
          notes: `Pago billete: ${bus.route} [${bus.plate}]`,
          sender: "Sistema",
          receiver: "Usuario",
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
        });
      }
    }
    return mock;
  }, []);

  // Filtrado
  const filteredTransactions = useMemo(
    () =>
      transactions.filter((tx: any) => {
        const matchesSearch =
          tx.notes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tx.receiver?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tx.sender?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === "all" || tx.type === filterType;
        const matchesStatus = filterStatus === "all" || tx.status === filterStatus;
        return matchesSearch && matchesType && matchesStatus;
      }),
    [transactions, searchTerm, filterType, filterStatus]
  );

  // Resumen
  const summary = useMemo(() => {
    let totalTopUp = 0;
    let totalBus = 0;
    transactions.forEach((tx: any) => {
      if (tx.type === "add-money") totalTopUp += tx.amount;
      if (tx.type === "bus-ticket") totalBus += tx.amount;
    });
    return {
      totalTopUp,
      totalBus,
      balance: totalTopUp - totalBus,
    };
  }, [transactions]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completado</Badge>;
      case "pending":
        return <Badge variant="secondary">Pendiente</Badge>;
      case "failed":
        return <Badge variant="destructive">Fallido</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTransactionIcon = (type: string) =>
    type === "add-money" ? (
      <ArrowDownRight className="h-4 w-4 text-green-600" />
    ) : (
      <ArrowUpRight className="h-4 w-4 text-red-600" />
    );

  return (
    <div className="space-y-6 p-4 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transacciones</h1>
        <p className="text-muted-foreground mt-1">
          Visualiza y gestiona todas tus transacciones de recarga y billetes de autobús
        </p>
      </div>

      {/* Cards resumen */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Saldo Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{summary.balance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Recargas menos pagos de billetes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Recargas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              €{summary.totalTopUp.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {transactions.filter((tx) => tx.type === "add-money").length} transacciones
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Billetes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              €{summary.totalBus.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              {transactions.filter((tx) => tx.type === "bus-ticket").length} billetes pagados
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros y búsqueda */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Transacciones</CardTitle>
          <CardDescription>Todas tus transacciones de recargas y billetes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar transacciones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="add-money">Recarga</SelectItem>
                <SelectItem value="bus-ticket">Billete de autobús</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="completed">Completado</SelectItem>
                <SelectItem value="pending">Pendiente</SelectItem>
                <SelectItem value="failed">Fallido</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>

          {/* Tabla de transacciones */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transacción</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Fecha y hora</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Importe</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((tx: any) => (
                  <TableRow key={tx.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getTransactionIcon(tx.type)}
                        <span className="font-medium">{tx.id}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{tx.notes}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {tx.type === "bus-ticket" ? "Billete" : "Recarga"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {new Date(tx.createdAt).toLocaleDateString("es-ES")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(tx.createdAt).toLocaleTimeString("es-ES")}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(tx.status)}</TableCell>
                    <TableCell className="text-right">
                      <span
                        className={`font-medium ${
                          tx.type === "add-money" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {tx.type === "add-money" ? "+" : "-"}€{Math.abs(tx.amount).toFixed(2)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No se encontraron transacciones.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
