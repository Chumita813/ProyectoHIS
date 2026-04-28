import { FileText, Download, TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export default function BillingReports() {
  const reports = [
    { id: 1, name: "Reporte Mensual de Ingresos", period: "Marzo 2026", generated: "19 Mar 2026" },
    { id: 2, name: "Análisis de Cobranzas", period: "Marzo 2026", generated: "15 Mar 2026" },
    { id: 3, name: "Reporte de Facturación", period: "Febrero 2026", generated: "28 Feb 2026" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900">Reportes Financieros</h2>
        <p className="text-sm text-gray-500 mt-1">Informes y análisis de gestión financiera</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Ingresos del Mes</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$58,450</div>
            <p className="text-xs text-green-600 mt-1">+15% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Gastos del Mes</CardTitle>
            <TrendingUp className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$32,180</div>
            <p className="text-xs text-gray-500 mt-1">Operacionales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Utilidad Neta</CardTitle>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$26,270</div>
            <p className="text-xs text-green-600 mt-1">Margen 45%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reportes Disponibles</CardTitle>
          <CardDescription>Descarga informes financieros generados</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">{report.name}</p>
                    <p className="text-sm text-gray-500">
                      {report.period} • Generado: {report.generated}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Descargar PDF
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="text-white">Generar Nuevo Reporte</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <p className="text-purple-100">Crea reportes personalizados según tus necesidades</p>
            <Button className="bg-white text-purple-600 hover:bg-purple-50">
              <Calendar className="w-4 h-4 mr-2" />
              Generar Reporte
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
