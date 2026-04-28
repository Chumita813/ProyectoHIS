import { Video, Calendar, Clock, User, CheckCircle, Wifi, Mic, Monitor } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function PatientTelemedicine() {
  const scheduledConsultations = [
    {
      id: 1,
      doctor: "Dr. Juan Pérez",
      specialty: "Medicina General",
      date: "19 de marzo de 2026",
      time: "10:00 hrs",
      status: "Disponible el 19/3/2026 a las 10:00",
      ready: false,
    },
    {
      id: 2,
      doctor: "Dra. María Torres",
      specialty: "Cardiología",
      date: "17 de marzo de 2026",
      time: "14:30 hrs",
      status: "Lista para iniciar",
      ready: true,
    },
  ];

  const systemStatus = [
    { label: "Cámara", status: "Activa", icon: Video, color: "text-green-600" },
    { label: "Micrófono", status: "Activo", icon: Mic, color: "text-green-600" },
    { label: "Conexión", status: "Excelente", icon: Wifi, color: "text-green-600" },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Telemedicina</h1>
        <p className="text-sm text-gray-500 mt-1">Consultas virtuales desde tu hogar</p>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>Estado del Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {systemStatus.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      <p className="text-xs text-green-600">{item.status}</p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Scheduled Consultations */}
      <Card>
        <CardHeader>
          <CardTitle>Teleconsultas Programadas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {scheduledConsultations.map((consultation) => (
            <div
              key={consultation.id}
              className={`p-6 rounded-lg border-2 ${
                consultation.ready
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 ${
                    consultation.ready ? "bg-green-100" : "bg-blue-100"
                  } rounded-full flex items-center justify-center`}>
                    <User className={`w-7 h-7 ${
                      consultation.ready ? "text-green-600" : "text-blue-600"
                    }`} />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{consultation.doctor}</p>
                    <p className="text-sm text-gray-500">{consultation.specialty}</p>
                  </div>
                </div>
                {consultation.ready && (
                  <Badge className="bg-green-600 text-white">Lista para iniciar</Badge>
                )}
              </div>

              <div className="flex items-center gap-6 mb-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{consultation.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{consultation.time}</span>
                </div>
              </div>

              {!consultation.ready && (
                <p className="text-sm text-gray-600 mb-4">{consultation.status}</p>
              )}

              {consultation.ready && (
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-base py-6">
                  <Video className="w-5 h-5 mr-2" />
                  Iniciar Videollamada
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Monitor className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Recomendaciones para tu teleconsulta
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Encuentra un lugar tranquilo y con buena iluminación</li>
                <li>• Verifica que tu cámara y micrófono funcionen correctamente</li>
                <li>• Ten a mano tus documentos médicos si es necesario</li>
                <li>• Conéctate 5 minutos antes de tu cita</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
