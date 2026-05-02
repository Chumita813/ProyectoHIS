import { FileText, Download, Eye, Calendar, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useState } from "react";

export default function PatientLabResults() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "Todos", count: 6 },
    { id: "lab", label: "Laboratorio", count: 4 },
    { id: "imaging", label: "Imagenología", count: 1 },
    { id: "cardiology", label: "Cardiología", count: 1 },
  ];

  const results = [
    {
      id: 1,
      name: "Hemograma Completo",
      category: "lab",
      categoryLabel: "Laboratorio",
      date: "14 de marzo de 2026",
      doctor: "Dr. Carlos Ramos",
      status: "Normal",
      statusColor: "bg-green-100 text-green-700",
      iconColor: "bg-green-100 text-green-600",
    },
    {
      id: 2,
      name: "Radiografía de Tórax",
      category: "imaging",
      categoryLabel: "Imagenología",
      date: "9 de marzo de 2026",
      doctor: "Dr. Luis Mendoza",
      status: "Normal",
      statusColor: "bg-green-100 text-green-700",
      iconColor: "bg-blue-100 text-blue-600",
    },
    {
      id: 3,
      name: "Análisis de Glucosa",
      category: "lab",
      categoryLabel: "Laboratorio",
      date: "4 de marzo de 2026",
      doctor: "Dra. Ana Mamani",
      status: "Elevado",
      statusColor: "bg-yellow-100 text-yellow-700",
      iconColor: "bg-yellow-100 text-yellow-600",
    },
    {
      id: 4,
      name: "Perfil Lipídico",
      category: "lab",
      categoryLabel: "Laboratorio",
      date: "27 de febrero de 2026",
      doctor: "Dr. Carlos Ramos",
      status: "Normal",
      statusColor: "bg-green-100 text-green-700",
      iconColor: "bg-green-100 text-green-600",
    },
    {
      id: 5,
      name: "Electrocardiograma",
      category: "cardiology",
      categoryLabel: "Cardiología",
      date: "20 de febrero de 2026",
      doctor: "Dra. María Torres",
      status: "Normal",
      statusColor: "bg-green-100 text-green-700",
      iconColor: "bg-purple-100 text-purple-600",
    },
    {
      id: 6,
      name: "Examen General de Orina",
      category: "lab",
      categoryLabel: "Laboratorio",
      date: "15 de febrero de 2026",
      doctor: "Dr. Carlos Ramos",
      status: "Normal",
      statusColor: "bg-green-100 text-green-700",
      iconColor: "bg-green-100 text-green-600",
    },
  ];

  const filteredResults =
    activeCategory === "all"
      ? results
      : results.filter((result) => result.category === activeCategory);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resultados de Laboratorio</h1>
        <p className="text-sm text-gray-500 mt-1">Consulta tus exámenes y estudios médicos</p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`${
              activeCategory === category.id
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            {category.label} ({category.count})
          </Button>
        ))}
      </div>

      {/* Results Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredResults.map((result) => (
          <Card key={result.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${result.iconColor} rounded-lg flex items-center justify-center`}>
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{result.name}</p>
                    <p className="text-sm text-gray-500">{result.categoryLabel}</p>
                  </div>
                </div>
                <Badge className={result.statusColor}>{result.status}</Badge>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{result.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4" />
                  <span>{result.doctor}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  <Eye className="w-4 h-4 mr-2" />
                  Ver Resultado
                </Button>
                <Button variant="outline" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
