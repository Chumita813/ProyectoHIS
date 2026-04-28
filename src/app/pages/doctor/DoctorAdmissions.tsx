import { Bed, Plus, Search, AlertCircle, Clock, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function DoctorAdmissions() {
  const admissions = [
    {
      id: 1,
      patient: "María González",
      bed: "301-A",
      ward: "Cardiología",
      admissionDate: "15 Mar 2026",
      diagnosis: "Insuficiencia cardíaca",
      status: "Estable",
      priority: "Media",
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      bed: "205-B",
      ward: "Medicina Interna",
      admissionDate: "18 Mar 2026",
      diagnosis: "Neumonía bacteriana",
      status: "En Observación",
      priority: "Alta",
    },
    {
      id: 3,
      patient: "Ana Martínez",
      bed: "410-A",
      ward: "Cirugía",
      admissionDate: "19 Mar 2026",
      diagnosis: "Post-operatorio apendicectomía",
      status: "Recuperación",
      priority: "Baja",
    },
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "Alta":
        return <Badge variant="destructive">Alta</Badge>;
      case "Media":
        return <Badge className="bg-yellow-100 text-yellow-700">Media</Badge>;
      case "Baja":
        return <Badge className="bg-green-100 text-green-700">Baja</Badge>;
      default:
        return <Badge>{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Estable":
        return <Badge className="bg-green-100 text-green-700">Estable</Badge>;
      case "En Observación":
        return <Badge className="bg-yellow-100 text-yellow-700">En Observación</Badge>;
      case "Recuperación":
        return <Badge className="bg-blue-100 text-blue-700">Recuperación</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Admisiones</h2>
          <p className="text-sm text-gray-500 mt-1">Pacientes hospitalizados bajo su cuidado</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Admisión
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pacientes Activos</CardTitle>
            <Bed className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">12</div>
            <p className="text-xs text-gray-500 mt-1">Hospitalizados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Alta Prioridad</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">3</div>
            <p className="text-xs text-gray-500 mt-1">Requieren atención</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Altas Hoy</CardTitle>
            <Clock className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">2</div>
            <p className="text-xs text-gray-500 mt-1">Programadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Estancia Promedio</CardTitle>
            <Bed className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">4.5</div>
            <p className="text-xs text-gray-500 mt-1">días</p>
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
                placeholder="Buscar por nombre, cama o diagnóstico..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              Filtrar por sala
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Admissions List */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Hospitalizados</CardTitle>
          <CardDescription>Lista de admisiones activas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {admissions.map((admission) => (
              <div
                key={admission.id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-lg text-gray-900">{admission.patient}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          <Bed className="w-3 h-3 mr-1" />
                          Cama {admission.bed}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {admission.ward}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getPriorityBadge(admission.priority)}
                    {getStatusBadge(admission.status)}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 pl-16">
                  <div>
                    <p className="text-sm text-gray-600">Diagnóstico:</p>
                    <p className="text-gray-900">{admission.diagnosis}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Fecha de Admisión:</p>
                    <p className="text-gray-900">{admission.admissionDate}</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pl-16">
                  <Button variant="outline" size="sm">
                    Ver Historia
                  </Button>
                  <Button variant="outline" size="sm">
                    Evolución
                  </Button>
                  <Button variant="outline" size="sm">
                    Órdenes Médicas
                  </Button>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Gestionar Alta
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
