import { AlertTriangle, Bell, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

export default function PharmacyAlerts() {
  const alerts = [
    { id: 1, type: "stock", message: "Amoxicilina 500mg - Stock crítico (15 unidades)", priority: "Alta", time: "Hace 10 min" },
    { id: 2, type: "expiry", message: "Aspirina 100mg vence en 15 días", priority: "Media", time: "Hace 2 horas" },
    { id: 3, type: "stock", message: "Losartán 50mg - Stock bajo (45 unidades)", priority: "Media", time: "Hace 3 horas" },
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900">Alertas y Notificaciones</h2>
        <p className="text-sm text-gray-500 mt-1">Avisos importantes de farmacia</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Alertas Activas</CardTitle>
            <Bell className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">8</div>
            <p className="text-xs text-gray-500 mt-1">Requieren atención</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Prioridad Alta</CardTitle>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">3</div>
            <p className="text-xs text-red-600 mt-1">Críticas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Resueltas Hoy</CardTitle>
            <Clock className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">12</div>
            <p className="text-xs text-gray-500 mt-1">Atendidas</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alertas Recientes</CardTitle>
          <CardDescription>Notificaciones y avisos del sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start justify-between p-4 border-l-4 border-orange-500 bg-orange-50 rounded-lg">
                <div className="flex items-start space-x-4 flex-1">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
                  <div className="flex-1">
                    <p className="text-gray-900">{alert.message}</p>
                    <p className="text-sm text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getPriorityBadge(alert.priority)}
                  <Button variant="outline" size="sm">
                    Resolver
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
