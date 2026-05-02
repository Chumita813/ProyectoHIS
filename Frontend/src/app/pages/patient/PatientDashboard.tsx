import { useNavigate } from "react-router";
import { Calendar, FileText, Video, CreditCard, Clock, MapPin, Bell, ArrowRight, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function PatientDashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("nombre_completo")|| "Paciente";

  const quickActions = [
    { icon: Calendar, label: "Agendar Cita", color: "bg-blue-100 text-blue-600", path: "/patient/appointments" },
    { icon: FileText, label: "Ver Resultados", color: "bg-green-100 text-green-600", path: "/patient/lab-results" },
    { icon: Video, label: "Telemedicina", color: "bg-purple-100 text-purple-600", path: "/patient/telemedicine" },
    { icon: CreditCard, label: "Pagar Facturas", color: "bg-orange-100 text-orange-600", path: "/patient/payments" },
  ];

  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Juan Pérez",
      specialty: "Medicina General",
      date: "19 mar",
      time: "10:00",
      location: "Consultorio 201",
      status: "Confirmada",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 2,
      doctor: "Dra. María Torres",
      specialty: "Cardiología",
      date: "24 mar",
      time: "14:30",
      location: "Consultorio 105",
      status: "Pendiente",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
  ];

  const notifications = [
    { id: 1, text: "Recordatorio: Cita mañana a las 10:00 AM", time: "Hace 2 horas", dot: "bg-blue-500" },
    { id: 2, text: "Nuevos resultados de laboratorio disponibles", time: "Hace 1 día", dot: "bg-blue-500" },
    { id: 3, text: "Factura #4567 pendiente de pago", time: "Hace 2 días", dot: "bg-gray-400" },
  ];

  const recentResults = [
    { id: 1, name: "Hemograma Completo", date: "14/3/2026", status: "Normal", statusColor: "bg-green-100 text-green-700", icon: "bg-green-100" },
    { id: 2, name: "Radiografía de Tórax", date: "9/3/2026", status: "Normal", statusColor: "bg-green-100 text-green-700", icon: "bg-green-100" },
  ];

  const healthSummary = [
    { label: "Grupo Sanguíneo", value: "O+", color: "bg-blue-50 text-blue-700" },
    { label: "Alergias", value: "0", color: "bg-green-50 text-green-700" },
    { label: "Consultas 2026", value: "8", color: "bg-purple-50 text-purple-700" },
    { label: "Última Visita", value: "15 Mar", color: "bg-orange-50 text-orange-700" },
  ];

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 border-0">
        <CardContent className="p-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            ¡Hola, {userName}! 👋
          </h1>
          <p className="text-blue-100 text-lg">Bienvenida a tu portal de salud</p>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Card
              key={action.label}
              className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
              onClick={() => navigate(action.path)}
            >
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className={`w-14 h-14 rounded-xl ${action.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-7 h-7" />
                </div>
                <p className="text-sm font-medium text-gray-900">{action.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Appointments */}
        <div className="lg:col-span-2 space-y-6">
          {/* Próximas Citas */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Próximas Citas</CardTitle>
              <Button
                variant="link"
                className="text-blue-600 p-0 h-auto"
                onClick={() => navigate("/patient/appointments")}
              >
                Ver todas <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">{appointment.doctor}</p>
                      <p className="text-sm text-gray-500">{appointment.specialty}</p>
                    </div>
                    <Badge className={appointment.statusColor}>{appointment.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{appointment.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Resultados Recientes */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Resultados Recientes</CardTitle>
              <Button
                variant="link"
                className="text-blue-600 p-0 h-auto"
                onClick={() => navigate("/patient/lab-results")}
              >
                Ver todos los resultados
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentResults.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${result.icon} rounded-lg flex items-center justify-center`}>
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{result.name}</p>
                      <p className="text-sm text-gray-500">{result.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={result.statusColor}>{result.status}</Badge>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Resumen de Salud */}
          <Card>
            <CardHeader>
              <CardTitle>Resumen de Salud</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {healthSummary.map((item) => (
                  <div key={item.label} className={`p-4 rounded-lg ${item.color}`}>
                    <p className="text-xs mb-1">{item.label}</p>
                    <p className="text-2xl font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Notifications */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Notificaciones</CardTitle>
              <Bell className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 ${notification.dot} rounded-full mt-2`}></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{notification.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
