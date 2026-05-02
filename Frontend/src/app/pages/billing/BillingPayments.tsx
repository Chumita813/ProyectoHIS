import { CreditCard, DollarSign, TrendingUp, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

export default function BillingPayments() {
  const recentPayments = [
    { id: 1, patient: "María González", amount: 450.00, method: "Tarjeta", date: "19 Mar 2026", time: "10:30 AM" },
    { id: 2, patient: "Luis Torres", amount: 280.00, method: "Efectivo", date: "19 Mar 2026", time: "9:15 AM" },
    { id: 3, patient: "Elena Díaz", amount: 620.00, method: "Transferencia", date: "18 Mar 2026", time: "4:45 PM" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Pagos Hoy</CardTitle>
            <DollarSign className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$1,350</div>
            <p className="text-xs text-gray-500 mt-1">8 transacciones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Mes Actual</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">$45,230</div>
            <p className="text-xs text-green-600 mt-1">+12% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Método Preferido</CardTitle>
            <CreditCard className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">Tarjeta</div>
            <p className="text-xs text-gray-500 mt-1">65% de pagos</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pagos Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="text-gray-900 font-medium">{payment.patient}</p>
                  <p className="text-sm text-gray-500">{payment.method} • {payment.date} {payment.time}</p>
                </div>
                <p className="text-lg font-semibold text-purple-600">${payment.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
