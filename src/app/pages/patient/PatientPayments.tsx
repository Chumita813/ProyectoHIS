import { CreditCard, AlertCircle, CheckCircle, Eye, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";

export default function PatientPayments() {
  const summary = [
    { label: "Total Pendiente", value: "Bs. 320", icon: AlertCircle, color: "bg-red-50 border-red-200 text-red-700" },
    { label: "Facturas Pagadas", value: "2", icon: CheckCircle, color: "bg-green-50 border-green-200 text-green-700" },
    { label: "Métodos de Pago", value: "2", icon: CreditCard, color: "bg-blue-50 border-blue-200 text-blue-700" },
  ];

  const invoices = [
    {
      id: 1,
      type: "Consulta Medicina General",
      number: "FAC-2026-001234",
      date: "14/3/2026",
      amount: 150,
      paymentMethod: "Tarjeta de Crédito",
      status: "Pagada",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 2,
      type: "Exámenes de Laboratorio - Hemograma",
      number: "FAC-2026-001189",
      date: "8/3/2026",
      amount: 180,
      paymentMethod: "Efectivo",
      status: "Pagada",
      statusColor: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pagos y Facturas</h1>
        <p className="text-sm text-gray-500 mt-1">Gestiona tus pagos y consulta tus facturas</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className={`border-2 ${item.color}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm mb-2">{item.label}</p>
                    <p className="text-2xl font-bold">{item.value}</p>
                  </div>
                  <Icon className="w-8 h-8" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pending Payment Alert */}
      <Card className="bg-red-50 border-2 border-red-200">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-red-900 mb-1">
                  Tienes facturas pendientes de pago
                </h3>
                <p className="text-sm text-red-700">
                  Debes Bs. 320. Por favor, realiza el pago para evitar cargos adicionales.
                </p>
              </div>
            </div>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Pagar Ahora
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Facturas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {invoices.map((invoice) => (
            <div
              key={invoice.id}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{invoice.type}</p>
                  <p className="text-sm text-gray-500">
                    {invoice.number} • {invoice.date} • {invoice.paymentMethod}
                  </p>
                </div>
                <Badge className={invoice.statusColor}>{invoice.status}</Badge>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold text-gray-900">Bs. {invoice.amount}</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Ver
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Descargar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Payment Methods Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Métodos de pago aceptados</h3>
              <p className="text-sm text-gray-700">
                Aceptamos tarjetas de crédito/débito, transferencias bancarias y pagos en efectivo en
                ventanilla. Todos los pagos están protegidos con encriptación de nivel bancario.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
