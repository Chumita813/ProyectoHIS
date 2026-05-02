import { Outlet, useNavigate, useLocation } from "react-router";
import { Pill, LayoutDashboard, Package, FileText, Archive, AlertTriangle, LogOut, Bell, User } from "lucide-react";
import { Button } from "../ui/button";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/pharmacy" },
  { icon: Package, label: "Dispensación", path: "/pharmacy/dispensing" },
  { icon: FileText, label: "Prescripciones", path: "/pharmacy/prescriptions" },
  { icon: Archive, label: "Inventario", path: "/pharmacy/inventory" },
  { icon: AlertTriangle, label: "Alertas", path: "/pharmacy/alerts" },
];

export default function PharmacyLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/pharmacy") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg text-gray-900">Portal Farmacia</h2>
              <p className="text-xs text-gray-500">Hospital San Andrés</p>
            </div>
          </div>
        </div>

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
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Carlos Ruiz</p>
              <p className="text-xs text-gray-500">Farmacéutico</p>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={() => navigate("/")}>
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl text-gray-900">
              {menuItems.find((item) => isActive(item.path))?.label || "Portal de Farmacia"}
            </h1>
            <button className="relative p-2 text-gray-400 hover:text-gray-600">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
