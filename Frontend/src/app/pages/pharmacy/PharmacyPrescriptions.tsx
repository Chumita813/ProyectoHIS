import { FileText, Search, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function PharmacyPrescriptions() {
  const prescriptions = [
    { id: 1, patient: "María González", doctor: "Dr. Carlos Ruiz", date: "19 Mar 2026", medications: 2 },
    { id: 2, patient: "Carlos Ramírez", doctor: "Dra. Ana López", date: "19 Mar 2026", medications: 3 },
    { id: 3, patient: "Ana Martínez", doctor: "Dr. Luis Torres", date: "18 Mar 2026", medications: 1 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900">Prescripciones</h2>
        <p className="text-sm text-gray-500 mt-1">Recetas médicas registradas</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input placeholder="Buscar prescripciones..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Filtrar por fecha
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Prescripciones</CardTitle>
          <CardDescription>Recetas médicas activas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div>
                  <p className="text-gray-900 font-medium">{prescription.patient}</p>
                  <p className="text-sm text-gray-500">
                    {prescription.doctor} • {prescription.date} • {prescription.medications} medicamento(s)
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Ver Detalles
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
