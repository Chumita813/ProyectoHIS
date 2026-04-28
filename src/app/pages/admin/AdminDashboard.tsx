import { Users, Shield, Activity, Database } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-slate-600 to-slate-700 text-white">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Dashboard de Administración</CardTitle>
          <CardDescription className="text-slate-100">
            Control total del sistema hospitalario
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Usuarios Activos</CardTitle>
            <Users className="w-4 h-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">342</div>
            <p className="text-xs text-gray-500 mt-1">+12 esta semana</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Roles Configurados</CardTitle>
            <Shield className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">8</div>
            <p className="text-xs text-gray-500 mt-1">Con 45 permisos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Actividad Sistema</CardTitle>
            <Activity className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">98%</div>
            <p className="text-xs text-gray-500 mt-1">Uptime</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Base de Datos</CardTitle>
            <Database className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">2.4 GB</div>
            <p className="text-xs text-gray-500 mt-1">Uso actual</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Panel de Administración</CardTitle>
          <CardDescription>Gestión y configuración del sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Sistema operativo con todos los módulos activos</p>
        </CardContent>
      </Card>
    </div>
  );
}
