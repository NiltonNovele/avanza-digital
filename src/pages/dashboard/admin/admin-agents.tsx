/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  MoreHorizontal,
  Eye,
  Truck,
  CheckCircle,
  XCircle,
  Trash2,
  Activity,
} from "lucide-react";

// Mock API hooks (replace with real API)
const useGetBusStatsQuery = () => {
  return {
    data: {
      totalBuses: 12,
      activeBuses: 8,
      stoppedBuses: 2,
      maintenanceBuses: 2,
      totalTrips: 158,
      totalPassengers: 3200,
    },
  };
};

const useGetAllBusesQuery = () => {
  return {
    data: [
      {
        _id: "bus1",
        licensePlate: "ABC-123",
        driver: "John Doe",
        status: "ACTIVE",
        trips: 15,
        passengers: 300,
        createdAt: "2025-01-10",
      },
      {
        _id: "bus2",
        licensePlate: "XYZ-987",
        driver: "Jane Smith",
        status: "STOPPED",
        trips: 7,
        passengers: 120,
        createdAt: "2025-02-05",
      },
      {
        _id: "bus3",
        licensePlate: "LMN-456",
        driver: "Bob Brown",
        status: "MAINTENANCE",
        trips: 0,
        passengers: 0,
        createdAt: "2025-03-01",
      },
    ],
    refetch: () => {},
  };
};

export function AdminBuses() {
  const { data: busStats } = useGetBusStatsQuery();
  const { data: buses = [], refetch } = useGetAllBusesQuery();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [detailModalBus, setDetailModalBus] = useState<any>(null);
  const [confirmation, setConfirmation] = useState<{
    open: boolean;
    action: "delete" | "stop" | "start" | null;
    bus?: any;
  }>({ open: false, action: null });

  const openConfirmation = (action: typeof confirmation.action, bus: any) => {
    setConfirmation({ open: true, action, bus });
  };
  const closeConfirmation = () =>
    setConfirmation({ open: false, action: null });

  const handleConfirm = () => {
    if (!confirmation.bus) return;
    toast.success(
      `${confirmation.action === "delete" ? "Deleted" : "Updated"} ${
        confirmation.bus.licensePlate
      } successfully`
    );
    refetch();
    closeConfirmation();
  };

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case "ACTIVE":
        return <Badge variant="default">Active</Badge>;
      case "STOPPED":
        return <Badge variant="secondary">Stopped</Badge>;
      case "MAINTENANCE":
        return <Badge variant="destructive">Maintenance</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  // Filter buses
  const filteredBuses = buses.filter((bus: any) => {
    const matchesSearch =
      searchTerm === "" ||
      bus.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.driver.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || bus.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Manage Buses</h1>
        <p className="text-muted-foreground">
          View and manage all buses and their operations
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2 flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Total Buses</CardTitle>
            <Truck className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{busStats?.totalBuses}</div>
            <p className="text-xs text-muted-foreground">All buses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Active Buses</CardTitle>
            <CheckCircle className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {busStats?.activeBuses}
            </div>
            <p className="text-xs text-muted-foreground">Currently operating</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Stopped Buses</CardTitle>
            <XCircle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {busStats?.stoppedBuses}
            </div>
            <p className="text-xs text-muted-foreground">Not operating</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
            <Activity className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {busStats?.totalTrips}
            </div>
            <p className="text-xs text-muted-foreground">Completed trips</p>
          </CardContent>
        </Card>
      </div>

      {/* Buses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Bus Management</CardTitle>
          <CardDescription>Search, filter, and manage buses</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by license plate or driver..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="stopped">Stopped</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus ID</TableHead>
                  <TableHead>License Plate</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Trips</TableHead>
                  <TableHead>Passengers</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBuses.length > 0 ? (
                  filteredBuses.map((bus: any) => (
                    <TableRow key={bus._id}>
                      <TableCell>{bus._id}</TableCell>
                      <TableCell>{bus.licensePlate}</TableCell>
                      <TableCell>{bus.driver}</TableCell>
                      <TableCell>{getStatusBadge(bus.status)}</TableCell>
                      <TableCell>{bus.trips}</TableCell>
                      <TableCell>{bus.passengers}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => setDetailModalBus(bus)}
                            >
                              <Eye className="mr-2 h-4 w-4" /> View Details
                            </DropdownMenuItem>
                            {bus.status.toUpperCase() === "ACTIVE" ? (
                              <DropdownMenuItem
                                onClick={() => openConfirmation("stop", bus)}
                              >
                                <XCircle className="mr-2 h-4 w-4 text-red-600" />{" "}
                                Stop Bus
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem
                                onClick={() => openConfirmation("start", bus)}
                              >
                                <CheckCircle className="mr-2 h-4 w-4 text-green-600" />{" "}
                                Start Bus
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => openConfirmation("delete", bus)}
                            >
                              <Trash2 className="mr-2 h-4 w-4 text-red-600" /> Delete
                              Bus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-6">
                      No buses found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmation.open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded-lg w-11/12 sm:w-96 shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-lg font-semibold mb-4">
                {confirmation.action === "delete" && "Delete Bus"}
                {confirmation.action === "stop" && "Stop Bus"}
                {confirmation.action === "start" && "Start Bus"}
              </h2>
              <p className="mb-6">
                Are you sure you want to{" "}
                {confirmation.action} <strong>{confirmation.bus?.licensePlate}</strong>?
              </p>
              <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={closeConfirmation}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={handleConfirm}>
                  Confirm
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bus Details Modal */}
      <AnimatePresence>
        {detailModalBus && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 p-6 rounded-lg w-11/12 sm:w-96 shadow-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-lg font-semibold mb-4">Bus Details</h2>
              <div className="space-y-2">
                <p>
                  <strong>Bus ID:</strong> {detailModalBus._id}
                </p>
                <p>
                  <strong>License Plate:</strong> {detailModalBus.licensePlate}
                </p>
                <p>
                  <strong>Driver:</strong> {detailModalBus.driver}
                </p>
                <p>
                  <strong>Status:</strong> {detailModalBus.status}
                </p>
                <p>
                  <strong>Trips Completed:</strong> {detailModalBus.trips}
                </p>
                <p>
                  <strong>Passengers:</strong> {detailModalBus.passengers}
                </p>
                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(detailModalBus.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex justify-end mt-4">
                <Button
                  variant="outline"
                  onClick={() => setDetailModalBus(null)}
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
