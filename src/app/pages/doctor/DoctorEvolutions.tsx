import { FileText, Plus, Search, Calendar, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function DoctorEvolutions() {
  const evolutions = [
    {
      id: 1,
      patient: "María González",
      date: "19 Mar 2026",
      diagnosis: "Hipertensión arterial controlada",
      treatment: "Continuar con medicación actual",
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      date: "18 Mar 2026",
      diagnosis: "Diabetes tipo 2 en control",
      treatment: "Ajuste de dosis de insulina",
    },
    {
      id: 3,
      patient: "Ana Martínez",
      date: "17 Mar 2026",
      diagnosis: "Recuperación post-operatoria",
      treatment: "Fisioterapia 3 veces por semana",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Evoluciones Médicas</h2>
          <p className="text-sm text-gray-500 mt-1">Registro de evolución de pacientes</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Evolución
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por paciente o diagnóstico..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Filtrar por fecha
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Evolutions List */}
      <div className="grid gap-4">
        {evolutions.map((evolution) => (
          <Card key={evolution.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{evolution.patient}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <Calendar className="w-4 h-4" />
                      {evolution.date}
                    </CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Ver Completa
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Diagnóstico:</p>
                <p className="text-gray-900">{evolution.diagnosis}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Tratamiento:</p>
                <p className="text-gray-900">{evolution.treatment}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
