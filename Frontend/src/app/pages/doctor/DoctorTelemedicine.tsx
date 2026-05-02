import { Video, Phone, MessageSquare, Calendar, Clock, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function DoctorTelemedicine() {
  const scheduledCalls = [
    {
      id: 1,
      patient: "María González",
      time: "10:00 AM",
      duration: "30 min",
      type: "Video",
      status: "Próxima",
    },
    {
      id: 2,
      patient: "Carlos Ramírez",
      time: "11:30 AM",
      duration: "20 min",
      type: "Video",
      status: "Programada",
    },
    {
      id: 3,
      patient: "Ana Martínez",
      time: "2:00 PM",
      duration: "30 min",
      type: "Llamada",
      status: "Programada",
    },
  ];

  const recentChats = [
    {
      id: 1,
      patient: "Luis Torres",
      lastMessage: "Gracias doctor, seguiré las indicaciones",
      time: "Hace 5 min",
      unread: 0,
    },
    {
      id: 2,
      patient: "Elena Díaz",
      lastMessage: "¿Puedo tomar el medicamento con alimentos?",
      time: "Hace 15 min",
      unread: 2,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Telemedicina</h2>
          <p className="text-sm text-gray-500 mt-1">Consultas virtuales y mensajería con pacientes</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Consultas Hoy</CardTitle>
            <Video className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">3</div>
            <p className="text-xs text-gray-500 mt-1">2 completadas, 1 pendiente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Mensajes Nuevos</CardTitle>
            <MessageSquare className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">2</div>
            <p className="text-xs text-gray-500 mt-1">Requieren respuesta</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Tiempo Promedio</CardTitle>
            <Clock className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">25 min</div>
            <p className="text-xs text-gray-500 mt-1">Por consulta</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Scheduled Calls */}
        <Card>
          <CardHeader>
            <CardTitle>Consultas Programadas</CardTitle>
            <CardDescription>Videollamadas de hoy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduledCalls.map((call) => (
                <div
                  key={call.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      {call.type === "Video" ? (
                        <Video className="w-6 h-6 text-green-600" />
                      ) : (
                        <Phone className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-gray-900">{call.patient}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {call.time}
                        </div>
                        <span>•</span>
                        <span>{call.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {call.status === "Próxima" ? (
                      <Badge className="bg-green-100 text-green-700">
                        {call.status}
                      </Badge>
                    ) : (
                      <Badge className="bg-gray-100 text-gray-700">
                        {call.status}
                      </Badge>
                    )}
                    {call.status === "Próxima" && (
                      <Button className="bg-green-600 hover:bg-green-700" size="sm">
                        <Video className="w-4 h-4 mr-2" />
                        Iniciar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Chats */}
        <Card>
          <CardHeader>
            <CardTitle>Mensajes Recientes</CardTitle>
            <CardDescription>Chat con pacientes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentChats.map((chat) => (
                <div
                  key={chat.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="relative">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      {chat.unread > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white">
                          {chat.unread}
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">{chat.patient}</p>
                      <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                      <p className="text-xs text-gray-400 mt-1">{chat.time}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Abrir
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action */}
      <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
        <CardHeader>
          <CardTitle className="text-white">Sala de Espera Virtual</CardTitle>
          <CardDescription className="text-green-100">
            Pacientes esperando por consulta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl text-white mb-2">0</p>
              <p className="text-green-100">pacientes en espera</p>
            </div>
            <Button className="bg-white text-green-600 hover:bg-green-50">
              <Video className="w-4 h-4 mr-2" />
              Abrir Sala
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
