import { useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import {
  Stethoscope, LayoutDashboard, Users, ClipboardList,
  FileText, TestTube, Video, Bed, LogOut, Bell, User,
  CalendarDays
} from "lucide-react";
import { Button } from "../ui/button";

// ─────────────────────────────────────────
//  Tipo del perfil que devuelve la API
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

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard",       path: "/doctor" },
  { icon: CalendarDays,    label: "Mi Agenda",       path: "/doctor/schedule" },   // ← NUEVO
  { icon: Users,           label: "Mis Pacientes",   path: "/doctor/patients" },
  { icon: ClipboardList,   label: "Historia Clínica", path: "/doctor/medical-history" },
  { icon: FileText,        label: "Evoluciones",     path: "/doctor/evolutions" },
  { icon: TestTube,        label: "Laboratorio",     path: "/doctor/laboratory" },
  { icon: Video,           label: "Telemedicina",    path: "/doctor/telemedicine" },
  { icon: Bed,             label: "Admisiones",      path: "/doctor/admissions" },
];

export default function DoctorLayout() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [perfil, setPerfil] = useState<PerfilMedico | null>(null);

  // ── Cargar perfil completo desde la API ──────────────────────────
  useEffect(() => {
    const email = sessionStorage.getItem("medico_email");

    if (!email) {
      navigate("/doctor/login");
      return;
    }

    fetch(`http://127.0.0.1:8000/medicos/perfil/${encodeURIComponent(email)}`)
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar el perfil");
        return res.json();
      })
      .then((data: PerfilMedico) => {
        setPerfil(data);
        // Guardar el id en localStorage para que DoctorSchedule lo use
        localStorage.setItem("idMedico", String(data.id));
      })
      .catch(() => {
        const nombre = sessionStorage.getItem("medico_nombre") ?? "Médico";
        setPerfil({
          id: 0,
          ci: sessionStorage.getItem("medico_ci") ?? "",
          complemento_ci: null,
          nombre:       nombre.split(" ")[0] ?? nombre,
          apellido:     nombre.split(" ").slice(1).join(" ") ?? "",
          fecha_nacimiento: "",
          genero:       null,
          telefono:     null,
          telefono_emergencia: null,
          direccion:    "",
          correo:       email,
          especialidad: "",
          nro_matricula: null,
          consultorio:  null,
          estado:       "activo",
          activo:       1,
        });
      });
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("medico_email");
    sessionStorage.removeItem("medico_nombre");
    sessionStorage.removeItem("medico_ci");
    localStorage.removeItem("idMedico");
    navigate("/");
  };

  const isActive = (path: string) =>
    path === "/doctor"
      ? location.pathname === path
      : location.pathname.startsWith(path);

  const nombreCompleto = perfil
    ? `${perfil.nombre} ${perfil.apellido}`.trim()
    : "Cargando...";

  const especialidad = perfil?.especialidad ?? "";

  return (
    <div className="flex h-screen bg-gray-50">
      {/* ── Sidebar ── */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg text-gray-900">Portal Médico</h2>
              <p className="text-xs text-gray-500">Hospital San Andrés</p>
            </div>
          </div>
        </div>

        {/* Menú */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon   = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? "bg-green-50 text-green-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Info del médico logueado */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 truncate">
                Dr. {nombreCompleto}
              </p>
              <p className="text-xs text-gray-500 truncate">{especialidad}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* ── Contenido principal ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl text-gray-900">
              {menuItems.find((item) => isActive(item.path))?.label ?? "Portal Médico"}
            </h1>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Pasar el perfil a las páginas hijas via Outlet context */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet context={{ perfil }} />
        </main>
      </div>
    </div>
  );
}