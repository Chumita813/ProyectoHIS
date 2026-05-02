import { MessageSquare, Search, Send, Paperclip, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { useState } from "react";

export default function PatientMessages() {
  const [selectedChat, setSelectedChat] = useState(1);

  const conversations = [
    {
      id: 1,
      doctor: "Dr. Juan Pérez",
      specialty: "Medicina General",
      lastMessage: "Buenos días, los resultados están listos...",
      time: "Hace 3 horas",
      unread: 2,
      online: true,
    },
    {
      id: 2,
      doctor: "Dra. María Torres",
      specialty: "Cardiología",
      lastMessage: "Recuerda tomar el medicamento...",
      time: "Ayer",
      unread: 0,
      online: false,
    },
    {
      id: 3,
      doctor: "Dr. Carlos Ramos",
      specialty: "Dermatología",
      lastMessage: "Puede agendar su próxima cita...",
      time: "Hace 2 días",
      unread: 0,
      online: false,
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "doctor",
      text: "Buenos días María, al acabar de revisar sus resultados y todo está normal.",
      time: "09:15",
    },
    {
      id: 2,
      sender: "patient",
      text: "Buenos días doctor, ¿ya están listos los resultados de laboratorio?",
      time: "09:00",
    },
    {
      id: 3,
      sender: "doctor",
      text: "Buenos días, los resultados están listos...",
      time: "Hace 3 horas",
    },
    {
      id: 4,
      sender: "patient",
      text: "Sus valores de glucosa y colesterol están dentro del rango esperado.",
      time: "09:15",
    },
  ];

  const selectedConversation = conversations.find((c) => c.id === selectedChat);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mensajes</h1>
        <p className="text-sm text-gray-500 mt-1">Comunícate con tus médicos</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Conversaciones</CardTitle>
            <div className="mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input placeholder="Buscar conversación..." className="pl-10" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedChat(conversation.id)}
                className={`p-4 rounded-lg cursor-pointer transition-colors ${
                  selectedChat === conversation.id
                    ? "bg-blue-50 border-2 border-blue-200"
                    : "hover:bg-gray-50 border-2 border-transparent"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      {conversation.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{conversation.doctor}</p>
                      <p className="text-xs text-gray-500">{conversation.specialty}</p>
                    </div>
                  </div>
                  {conversation.unread > 0 && (
                    <Badge className="bg-blue-600 text-white">{conversation.unread}</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                <p className="text-xs text-gray-400 mt-1">{conversation.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2 flex flex-col">
          {/* Chat Header */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  {selectedConversation?.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{selectedConversation?.doctor}</p>
                  <p className="text-sm text-gray-500">{selectedConversation?.specialty}</p>
                </div>
              </div>
              <Button variant="link" className="text-blue-600">
                Ver perfil
              </Button>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "patient" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.sender === "patient"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === "patient" ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Paperclip className="w-5 h-5 text-gray-400" />
              </Button>
              <Input placeholder="Escribe tu mensaje..." className="flex-1" />
              <Button className="bg-blue-600 hover:bg-blue-700" size="icon">
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              El tiempo de respuesta promedio es de 2-4 horas
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
