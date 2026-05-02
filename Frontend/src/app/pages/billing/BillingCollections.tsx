import { DollarSign, Search, Download, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function BillingCollections() {
  const collections = [
    {
      id: 1,
      patient: "María González",
      invoice: "INV-2026-001",
      amount: 450.00,
      date: "15 Mar 2026",
      status: "Pagado",
      method: "Tarjeta",
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      invoice: "INV-2026-002",
      amount: 320.00,
      date: "18 Mar 2026",
      status: "Pendiente",
      method: "-",
    },
    {
      id: 3,
      patient: "Ana Martínez",
      invoice: "INV-2026-003",
      amount: 890.00,
      date: "19 Mar 2026",
      status: "Vencido",
      method: "-",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pagado":
        return <Badge className="bg-green-100 text-green-700">Pagado</Badge>;
      case "Pendiente":
        return <Badge className="bg-yellow-100 text-yellow-700">Pendiente</Badge>;
      case "Vencido":
        return <Badge variant="destructive">Vencido</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Cobranzas</h2>
          <p className="text-sm text-gray-500 mt-1">Gestión de cobros y pagos</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Download className="w-4 h-4 mr-2" />
          Exportar Reporte
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Cobrado</CardTitle>
            <DollarSign className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$45,230</div>
            <p className="text-xs text-gray-500 mt-1">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Por Cobrar</CardTitle>
            <Clock className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$12,340</div>
            <p className="text-xs text-gray-500 mt-1">Pendiente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Vencidos</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$3,890</div>
            <p className="text-xs text-gray-500 mt-1">Requiere acción</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Tasa de Cobro</CardTitle>
            <CheckCircle className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">78%</div>
            <p className="text-xs text-gray-500 mt-1">De efectividad</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por paciente o número de factura..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              Filtrar por estado
            </Button>
            <Button variant="outline">
              Filtrar por fecha
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Collections Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Cobranzas</CardTitle>
          <CardDescription>Historial de cobros y pagos recibidos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {collections.map((collection) => (
              <div
                key={collection.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-gray-900 font-medium">{collection.patient}</p>
                    <Badge variant="outline" className="text-xs">
                      {collection.invoice}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{collection.date}</span>
                    {collection.method !== "-" && (
                      <>
                        <span>•</span>
                        <span>Método: {collection.method}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      ${collection.amount.toFixed(2)}
                    </p>
                  </div>
                  {getStatusBadge(collection.status)}
                  <div className="flex gap-2">
                    {collection.status === "Pagado" && (
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Recibo
                      </Button>
                    )}
                    {collection.status !== "Pagado" && (
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        Registrar Pago
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
