import { FileText, Plus, Search, Send, Printer } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function BillingInvoicing() {
  const invoices = [
    {
      id: 1,
      number: "INV-2026-001",
      patient: "María González",
      date: "15 Mar 2026",
      dueDate: "30 Mar 2026",
      amount: 450.00,
      status: "Emitida",
      items: 3,
    },
    {
      id: 2,
      number: "INV-2026-002",
      patient: "Carlos Ramírez",
      date: "18 Mar 2026",
      dueDate: "2 Abr 2026",
      amount: 320.00,
      status: "Borrador",
      items: 2,
    },
    {
      id: 3,
      number: "INV-2026-003",
      patient: "Ana Martínez",
      date: "19 Mar 2026",
      dueDate: "3 Abr 2026",
      amount: 890.00,
      status: "Enviada",
      items: 5,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Emitida":
        return <Badge className="bg-blue-100 text-blue-700">Emitida</Badge>;
      case "Borrador":
        return <Badge className="bg-gray-100 text-gray-700">Borrador</Badge>;
      case "Enviada":
        return <Badge className="bg-green-100 text-green-700">Enviada</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900">Facturación</h2>
          <p className="text-sm text-gray-500 mt-1">Gestión de facturas y documentos tributarios</p>
        </div>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Nueva Factura
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Facturas del Mes</CardTitle>
            <FileText className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">127</div>
            <p className="text-xs text-gray-500 mt-1">Marzo 2026</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Facturado</CardTitle>
            <FileText className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$58,450</div>
            <p className="text-xs text-gray-500 mt-1">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Borradores</CardTitle>
            <FileText className="w-4 h-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">8</div>
            <p className="text-xs text-gray-500 mt-1">Por completar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Promedio</CardTitle>
            <FileText className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$460</div>
            <p className="text-xs text-gray-500 mt-1">Por factura</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por número de factura o paciente..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              Filtrar por estado
            </Button>
            <Button variant="outline">
              Filtrar por fecha
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices List */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Facturas</CardTitle>
          <CardDescription>Facturas emitidas y en proceso</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div
                key={invoice.id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <p className="text-lg font-semibold text-gray-900">{invoice.number}</p>
                      {getStatusBadge(invoice.status)}
                    </div>
                    <p className="text-gray-700">{invoice.patient}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                      <span>Emitida: {invoice.date}</span>
                      <span>•</span>
                      <span>Vence: {invoice.dueDate}</span>
                      <span>•</span>
                      <span>{invoice.items} items</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-purple-600">
                      ${invoice.amount.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <Button variant="outline" size="sm">
                    <Printer className="w-4 h-4 mr-2" />
                    Imprimir
                  </Button>
                  {invoice.status === "Borrador" && (
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      Completar
                    </Button>
                  )}
                  {invoice.status === "Emitida" && (
                    <Button size="sm" variant="outline">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar al Paciente
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    Ver Detalles
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
