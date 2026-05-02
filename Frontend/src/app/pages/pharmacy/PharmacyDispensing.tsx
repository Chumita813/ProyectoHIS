import { Pill, Search, CheckCircle, Clock, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function PharmacyDispensing() {
  const prescriptions = [
    {
      id: 1,
      patient: "María González",
      doctor: "Dr. Carlos Ruiz",
      medication: "Losartán 50mg",
      quantity: 30,
      status: "Listo",
      priority: "Normal",
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      doctor: "Dra. Ana López",
      medication: "Metformina 850mg",
      quantity: 60,
      status: "Preparando",
      priority: "Alta",
    },
    {
      id: 3,
      patient: "Ana Martínez",
      doctor: "Dr. Luis Torres",
      medication: "Amoxicilina 500mg",
      quantity: 21,
      status: "Pendiente",
      priority: "Normal",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Listo":
        return <Badge className="bg-green-100 text-green-700">Listo</Badge>;
      case "Preparando":
        return <Badge className="bg-blue-100 text-blue-700">Preparando</Badge>;
      case "Pendiente":
        return <Badge className="bg-yellow-100 text-yellow-700">Pendiente</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Dispensación</h2>
          <p className="text-sm text-gray-500 mt-1">Preparación y entrega de medicamentos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pendientes</CardTitle>
            <Clock className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">8</div>
            <p className="text-xs text-gray-500 mt-1">Por preparar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">En Proceso</CardTitle>
            <Pill className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">5</div>
            <p className="text-xs text-gray-500 mt-1">Preparando</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Listos</CardTitle>
            <CheckCircle className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">12</div>
            <p className="text-xs text-gray-500 mt-1">Para retirar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Dispensados Hoy</CardTitle>
            <CheckCircle className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">34</div>
            <p className="text-xs text-gray-500 mt-1">Entregados</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input placeholder="Buscar por paciente o medicamento..." className="pl-10" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cola de Dispensación</CardTitle>
          <CardDescription>Prescripciones en proceso de preparación</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">{prescription.patient}</p>
                      <p className="text-sm text-gray-500">Prescrito por: {prescription.doctor}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {prescription.priority === "Alta" && (
                      <Badge variant="destructive" className="text-xs">URGENTE</Badge>
                    )}
                    {getStatusBadge(prescription.status)}
                  </div>
                </div>
                <div className="flex items-center justify-between pl-16">
                  <div>
                    <p className="text-gray-900"><span className="text-gray-600">Medicamento:</span> {prescription.medication}</p>
                    <p className="text-sm text-gray-600">Cantidad: {prescription.quantity} unidades</p>
                  </div>
                  <div className="flex gap-2">
                    {prescription.status === "Pendiente" && (
                      <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                        Iniciar Preparación
                      </Button>
                    )}
                    {prescription.status === "Preparando" && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Marcar Listo
                      </Button>
                    )}
                    {prescription.status === "Listo" && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Entregar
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
