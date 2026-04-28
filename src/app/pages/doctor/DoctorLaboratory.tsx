import { FlaskConical, Plus, Search, Download, AlertCircle, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function DoctorLaboratory() {
  const labOrders = [
    {
      id: 1,
      patient: "María González",
      test: "Hemograma Completo",
      date: "19 Mar 2026",
      status: "Completado",
      urgent: false,
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      test: "Perfil Lipídico",
      date: "19 Mar 2026",
      status: "Pendiente",
      urgent: true,
    },
    {
      id: 3,
      patient: "Ana Martínez",
      test: "Glucosa en Ayunas",
      date: "18 Mar 2026",
      status: "Completado",
      urgent: false,
    },
    {
      id: 4,
      patient: "Luis Torres",
      test: "Función Renal",
      date: "18 Mar 2026",
      status: "En Proceso",
      urgent: false,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completado":
        return <Badge className="bg-green-100 text-green-700">Completado</Badge>;
      case "Pendiente":
        return <Badge className="bg-yellow-100 text-yellow-700">Pendiente</Badge>;
      case "En Proceso":
        return <Badge className="bg-blue-100 text-blue-700">En Proceso</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Laboratorio</h2>
          <p className="text-sm text-gray-500 mt-1">Órdenes y resultados de laboratorio</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Orden
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Órdenes</CardTitle>
            <FlaskConical className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">24</div>
            <p className="text-xs text-gray-500 mt-1">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Completadas</CardTitle>
            <CheckCircle className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">18</div>
            <p className="text-xs text-gray-500 mt-1">75% del total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pendientes</CardTitle>
            <AlertCircle className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">4</div>
            <p className="text-xs text-gray-500 mt-1">Requieren atención</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Urgentes</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">2</div>
            <p className="text-xs text-gray-500 mt-1">Prioridad alta</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar por paciente o tipo de examen..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Lab Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Órdenes de Laboratorio</CardTitle>
          <CardDescription>Lista de exámenes solicitados y resultados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {labOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <FlaskConical className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-gray-900">{order.patient}</p>
                      {order.urgent && (
                        <Badge variant="destructive" className="text-xs">URGENTE</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{order.test}</p>
                    <p className="text-xs text-gray-500">{order.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {getStatusBadge(order.status)}
                  {order.status === "Completado" && (
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Descargar
                    </Button>
                  )}
                  {order.status !== "Completado" && (
                    <Button variant="outline" size="sm">
                      Ver Detalles
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
