import { useEffect, useState } from "react";
import { Camera, Calendar, Heart, Download, ShieldCheck, User as UserIcon, Mail, Phone, MapPin, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function PatientProfile() {
  const [perfil, setPerfil] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerfil = async () => {
      // Obtenemos el correo guardado en el login
      const email = localStorage.getItem("userEmail");
      try {
        const response = await fetch(`http://127.0.0.1:8000/paciente/perfil/${email}`);
        const data = await response.json();
        setPerfil(data);
      } catch (error) {
        console.error("Error cargando perfil:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPerfil();
  }, []);

  if (loading) return <p>Cargando perfil...</p>;
  if (!perfil) return <p>No se encontró información del perfil.</p>;

  // Formatear el ID completo
  const idCompleto = perfil.complemento_ci 
    ? `${perfil.ci} ${perfil.complemento_ci}` 
    : perfil.ci;

  // Función para iniciales
  const getInitials = (name: string) => name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);

  const stats = [
    { icon: Calendar, label: "Consultas 2026", value: "8" },
    { icon: Download, label: "Últimos Resultados", value: "5" },
    { icon: Heart, label: "Medicamentos Activos", value: "2" },
    { icon: ShieldCheck, label: "Alergias Registradas", value: "2" },
  ];

  const personalInfo = [
    { label: "Nombre Completo", value: perfil.nombre_completo },
    { label: "Carnet de Identidad", value: idCompleto },
    { label: "Fecha de Nacimiento", value: perfil.fecha_nacimiento },
    { label: "Tipo de Usuario", value: perfil.tipo_usuario },
    { label: "Grupo Sanguíneo", value: perfil.tipo_sangre },
  ];

  const contactInfo = [
    { icon: Mail, label: "Correo Electrónico", value: perfil.correo },
    { icon: MapPin, label: "Dirección", value: perfil.direccion },
  ];

  const emergencyContact = [
    { label: "Contacto de Emergencia", value: "Juan González - Esposo" },
    { label: "Teléfono", value: "+591 70987654" },
  ];

  const allergies = [
    { name: "Penicilina", severity: "Alta" },
    { name: "Polen", severity: "Media" },
  ];

  const medications = [
    { name: "Losartán 50mg - 1 vez al día", number: "1" },
    { name: "Atorvastatina 20mg - 1 vez al día", number: "2" },
  ];

  const conditions = [
    { name: "Hipertensión arterial", color: "bg-yellow-100 text-yellow-700" },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
        <p className="text-sm text-gray-500 mt-1">Información personal y datos médicos</p>
      </div>

      {/* Profile Header Card */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <CardContent className="p-8">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold">
                  {getInitials(perfil.nombre_completo)}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white hover:bg-blue-700">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-1">{perfil.nombre_completo}</h2>
                <p className="text-blue-100">Paciente ID: {idCompleto}</p>
              </div>
            </div>
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              <UserIcon className="w-4 h-4 mr-2" />
              Editar Perfil
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Icon className="w-5 h-5 text-white mb-2" />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-blue-100">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Información Personal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {personalInfo.map((info) => (
              <div key={info.label}>
                <p className="text-sm text-gray-600 mb-1">{info.label}</p>
                <p className="font-medium text-gray-900">{info.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Información de Contacto</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div key={info.label} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{info.label}</p>
                    <p className="font-medium text-gray-900">{info.value}</p>
                  </div>
                </div>
              );
            })}

            <div className="pt-4 border-t mt-6">
              <p className="text-sm font-semibold text-gray-900 mb-3">Contacto de Emergencia</p>
              {emergencyContact.map((contact) => (
                <div key={contact.label} className="flex items-start gap-3 mb-2">
                  <Users className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">{contact.label}</p>
                    <p className="font-medium text-gray-900">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medical Information */}
      <Card>
        <CardHeader>
          <CardTitle>Información Médica</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Allergies */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">Alergias</p>
            <div className="grid md:grid-cols-2 gap-3">
              {allergies.map((allergy) => (
                <div
                  key={allergy.name}
                  className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-red-600" />
                    <span className="text-gray-900">{allergy.name}</span>
                  </div>
                  <Badge variant="destructive" className="text-xs">
                    {allergy.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Current Medications */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">Medicamentos Actuales</p>
            <div className="space-y-2">
              {medications.map((med) => (
                <div
                  key={med.number}
                  className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {med.number}
                  </div>
                  <span className="text-gray-900">{med.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chronic Conditions */}
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">Condiciones Crónicas</p>
            <div className="flex flex-wrap gap-2">
              {conditions.map((condition) => (
                <Badge key={condition.name} className={condition.color}>
                  {condition.name}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insurance Information */}
      <Card>
        <CardHeader>
          <CardTitle>Información de Seguro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Proveedor de Seguro</p>
            <p className="font-medium text-gray-900">Seguro Universal de Salud</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Número de Póliza</p>
            <p className="font-medium text-gray-900">SUS-2024-001234</p>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Notice */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Privacidad de tus datos</h3>
          <p className="text-sm text-blue-800">
            Toda tu información médica está protegida y solo es accesible por profesionales de salud
            autorizados. Cumplimos con todas las regulaciones de privacidad y protección de datos
            personales.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
