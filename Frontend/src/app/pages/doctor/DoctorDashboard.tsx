import { useOutletContext } from "react-router";
import { Users, Calendar, TestTube, FileText, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

// ─────────────────────────────────────────
//  Tipo compartido desde DoctorLayout
// ─────────────────────────────────────────
interface PerfilMedico {
  id:             number;
  ci:             string;
  complemento_ci: string | null;
  nombre:         string;
  apellido:       string;
  fecha_nacimiento: string;
  genero:         string | null;
  telefono:       string | null;
  telefono_emergencia: string | null;
  direccion:      string;
  correo:         string;
  especialidad:   string;
  nro_matricula:  string | null;
  consultorio:    string | null;
  estado:         string;
  activo:         number;
}

interface OutletContext {
  perfil: PerfilMedico | null;
}

export default function DoctorDashboard() {
  // Recibir el perfil que DoctorLayout pasa por contexto
  const { perfil } = useOutletContext<OutletContext>();

  const nombreCompleto = perfil
    ? `${perfil.nombre} ${perfil.apellido}`.trim()
    : "...";

  const especialidad = perfil?.especialidad ?? "—";
  const consultorio  = perfil?.consultorio  ? ` · Consultorio ${perfil.consultorio}` : "";

  // ── Datos de ejemplo (se reemplazarán con llamadas reales a la API) ──
  const todaySchedule = [
    { id: 1, patient: "Juan Pérez",    time: "09:00 AM", type: "Consulta" },
    { id: 2, patient: "María López",   time: "10:30 AM", type: "Control"  },
    { id: 3, patient: "Carlos Ruiz",   time: "02:00 PM", type: "Urgencia" },
  ];

  const pendingResults = [
    { id: 1, patient: "Ana García",    test: "Hemograma",    requested: "18 Mar 2026" },
    { id: 2, patient: "Pedro Sánchez", test: "Radiografía",  requested: "19 Mar 2026" },
  ];

  return (
    <div className="space-y-6">

      {/* ── Bienvenida con datos reales ── */}
      <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
        <CardHeader>
          <CardTitle className="text-2xl text-white">
            Bienvenido/a, Dr. {nombreCompleto}
          </CardTitle>
          <CardDescription className="text-green-100">
            {especialidad}{consultorio}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-green-100">
            Tienes 3 consultas programadas para hoy y 2 resultados pendientes de revisión.
          </p>
          {/* Matrícula si existe */}
          {perfil?.nro_matricula && (
            <p className="text-green-200 text-xs mt-1">
              Matrícula: {perfil.nro_matricula}
            </p>
          )}
        </CardContent>
      </Card>

      {/* ── Estadísticas rápidas ── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pacientes Hoy</CardTitle>
            <Users className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">8</div>
            <p className="text-xs text-gray-500 mt-1">3 completados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pendientes</CardTitle>
            <Clock className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">12</div>
            <p className="text-xs text-gray-500 mt-1">Evoluciones sin firmar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Laboratorios</CardTitle>
            <TestTube className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">5</div>
            <p className="text-xs text-gray-500 mt-1">Resultados nuevos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Urgencias</CardTitle>
            <AlertCircle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">2</div>
            <p className="text-xs text-gray-500 mt-1">Requieren atención</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agenda de hoy */}
        <Card>
          <CardHeader>
            <CardTitle>Agenda de Hoy</CardTitle>
            <CardDescription>
              Consultas programadas — {new Date().toLocaleDateString("es-BO", {
                day: "numeric", month: "long", year: "numeric"
              })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{appointment.patient}</p>
                      <p className="text-xs text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-900">{appointment.time}</p>
                    <Button variant="link" className="text-green-600 p-0 h-auto text-xs">
                      Ver HCE
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resultados pendientes */}
        <Card>
          <CardHeader>
            <CardTitle>Resultados Pendientes</CardTitle>
            <CardDescription>Laboratorios que requieren tu revisión</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingResults.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <TestTube className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{result.patient}</p>
                      <p className="text-xs text-gray-500">{result.test}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{result.requested}</p>
                    <Button variant="outline" size="sm" className="mt-1">
                      Revisar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Acciones rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <Users className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="text-sm text-gray-900 mb-1">Mis Pacientes</h3>
            <p className="text-xs text-gray-600">Ver lista completa</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <FileText className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-sm text-gray-900 mb-1">Nueva Evolución</h3>
            <p className="text-xs text-gray-600">Registrar consulta</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <TestTube className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-sm text-gray-900 mb-1">Ordenar Lab</h3>
            <p className="text-xs text-gray-600">Solicitar exámenes</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6">
            <Calendar className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="text-sm text-gray-900 mb-1">Admisiones</h3>
            <p className="text-xs text-gray-600">Pacientes internados</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}