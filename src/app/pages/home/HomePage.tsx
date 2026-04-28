import { useNavigate } from "react-router";
import { Heart, Stethoscope, DollarSign, Pill, Settings, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const portals = [
  {
    id: "patient",
    title: "Portal del Paciente",
    description: "Accede a tus citas, resultados y telemedicina",
    icon: Heart,
    color: "bg-blue-500",
    hoverColor: "hover:bg-blue-600",
    path: "/patient/login",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    id: "doctor",
    title: "Portal del Médico",
    description: "Gestiona pacientes, historias clínicas y consultas",
    icon: Stethoscope,
    color: "bg-green-500",
    hoverColor: "hover:bg-green-600",
    path: "/doctor/login",
    gradient: "from-green-500 to-green-600",
  },
  {
    id: "billing",
    title: "Portal Administrativo / Caja",
    description: "Facturación, pagos y reportes financieros",
    icon: DollarSign,
    color: "bg-purple-500",
    hoverColor: "hover:bg-purple-600",
    path: "/billing/login",
    gradient: "from-purple-500 to-purple-600",
  },
  {
    id: "pharmacy",
    title: "Portal de Farmacia",
    description: "Dispensación, prescripciones e inventario",
    icon: Pill,
    color: "bg-orange-500",
    hoverColor: "hover:bg-orange-600",
    path: "/pharmacy/login",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    id: "admin",
    title: "Portal de Administración / TI",
    description: "Gestión de usuarios, roles y configuración",
    icon: Settings,
    color: "bg-slate-500",
    hoverColor: "hover:bg-slate-600",
    path: "/admin/login",
    gradient: "from-slate-500 to-slate-600",
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center">
              <Heart className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl text-gray-900">Hospital San Andrés</h1>
              <p className="text-sm text-gray-600">Sistema Integral de Gestión Hospitalaria</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 mb-4">
            Bienvenido al Sistema Hospitalario
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Selecciona el portal correspondiente a tu rol para acceder a tu área de trabajo
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <Card
                key={portal.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-gray-300"
                onClick={() => navigate(portal.path)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${portal.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{portal.title}</CardTitle>
                  <CardDescription className="text-base">
                    {portal.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className={`w-full ${portal.color} ${portal.hoverColor} text-white`}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(portal.path);
                    }}
                  >
                    Acceder
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Acceso Seguro</h3>
              <p className="text-sm text-gray-600">
                Cada portal requiere credenciales específicas para garantizar la seguridad de la información
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Módulos Independientes</h3>
              <p className="text-sm text-gray-600">
                Cada subsistema está diseñado específicamente para las necesidades de cada rol
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Gestión Completa</h3>
              <p className="text-sm text-gray-600">
                Sistema integral que cubre todas las áreas del hospital de manera eficiente
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2026 Hospital San Andrés. Todos los derechos reservados.</p>
            <p className="mt-2">Sistema de Gestión Hospitalaria v2.0</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
