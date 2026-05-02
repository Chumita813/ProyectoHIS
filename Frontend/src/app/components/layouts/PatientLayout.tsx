import { Outlet, useNavigate, useLocation } from "react-router";
import { Heart, Home, Calendar, FileText, Video, MessageSquare, CreditCard, User, LogOut, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";

const menuItems = [
  { icon: Home, label: "Inicio", path: "/patient" },
  { icon: Calendar, label: "Mis Citas", path: "/patient/appointments" },
  { icon: FileText, label: "Resultados", path: "/patient/lab-results" },
  { icon: Video, label: "Telemedicina", path: "/patient/telemedicine" },
  { icon: MessageSquare, label: "Mensajes", path: "/patient/messages" },
  { icon: CreditCard, label: "Pagos", path: "/patient/payments" },
  { icon: User, label: "Mi Perfil", path: "/patient/profile" },
];

export default function PatientLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Obtener los datos guardados
  const nombre = localStorage.getItem("nombre_completo") || "Usuario";
  const ci = localStorage.getItem("ci") || "Sin ID";

  // 2. Función para sacar las iniciales (Ej: "María González" -> "MG")
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const isActive = (path: string) => {
    if (path === "/patient") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Back Button */}
        <div className="p-4 border-b border-gray-100">
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio</span>
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-semibold">
              {getInitials(nombre)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{nombre}</p>
              <p className="text-xs text-gray-500">ID: {ci}</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <Button
            variant="outline"
            className="w-full text-red-600 border-red-200 hover:bg-red-50"
            onClick={() => navigate("/")}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}