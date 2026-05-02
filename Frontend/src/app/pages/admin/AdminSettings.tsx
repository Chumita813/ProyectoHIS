import { Settings, Save } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

export default function AdminSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900">Configuración del Sistema</h2>
        <p className="text-sm text-gray-500 mt-1">Parámetros generales y ajustes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información General</CardTitle>
          <CardDescription>Datos básicos de la institución</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hospital-name">Nombre del Hospital</Label>
              <Input id="hospital-name" defaultValue="Hospital San Andrés" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hospital-phone">Teléfono</Label>
              <Input id="hospital-phone" defaultValue="+34 123 456 789" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hospital-address">Dirección</Label>
            <Input id="hospital-address" defaultValue="Av. Principal 123, Ciudad" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="hospital-email">Email de Contacto</Label>
            <Input id="hospital-email" type="email" defaultValue="contacto@hospitalsanandres.com" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuración de Facturación</CardTitle>
          <CardDescription>Parámetros para facturación y cobros</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tax-id">NIT / RUC</Label>
              <Input id="tax-id" defaultValue="123456789-0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invoice-prefix">Prefijo de Factura</Label>
              <Input id="invoice-prefix" defaultValue="INV-2026-" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configuración de Seguridad</CardTitle>
          <CardDescription>Opciones de seguridad y acceso</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-gray-900 font-medium">Autenticación de dos factores</p>
              <p className="text-sm text-gray-500">Requerir 2FA para todos los usuarios</p>
            </div>
            <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="text-gray-900 font-medium">Registro de auditoría</p>
              <p className="text-sm text-gray-500">Guardar logs de todas las acciones</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300" />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-slate-600 hover:bg-slate-700">
          <Save className="w-4 h-4 mr-2" />
          Guardar Cambios
        </Button>
      </div>
    </div>
  );
}
