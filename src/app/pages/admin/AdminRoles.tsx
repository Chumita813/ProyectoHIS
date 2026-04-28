import { Shield, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function AdminRoles() {
  const roles = [
    { id: 1, name: "Administrador", users: 5, permissions: 24, description: "Acceso completo al sistema" },
    { id: 2, name: "Médico", users: 45, permissions: 18, description: "Gestión de pacientes y consultas" },
    { id: 3, name: "Farmacéutico", users: 8, permissions: 12, description: "Gestión de farmacia e inventario" },
    { id: 4, name: "Cajero", users: 12, permissions: 10, description: "Gestión financiera y facturación" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Roles y Permisos</h2>
          <p className="text-sm text-gray-500 mt-1">Configuración de roles del sistema</p>
        </div>
        <Button className="bg-slate-600 hover:bg-slate-700">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Rol
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <Card key={role.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{role.name}</CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Badge className="bg-blue-100 text-blue-700">{role.users} usuarios</Badge>
                <Badge className="bg-green-100 text-green-700">{role.permissions} permisos</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">Ver Permisos</Button>
                <Button variant="outline" size="sm" className="flex-1">Editar</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
