import { Package, Search, TrendingDown, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";

export default function PharmacyInventory() {
  const inventory = [
    { id: 1, name: "Paracetamol 500mg", stock: 250, minStock: 100, status: "Normal" },
    { id: 2, name: "Ibuprofeno 400mg", stock: 45, minStock: 50, status: "Bajo" },
    { id: 3, name: "Amoxicilina 500mg", stock: 15, minStock: 50, status: "Crítico" },
  ];

  const getStockBadge = (status: string) => {
    switch (status) {
      case "Normal":
        return <Badge className="bg-green-100 text-green-700">Normal</Badge>;
      case "Bajo":
        return <Badge className="bg-yellow-100 text-yellow-700">Bajo</Badge>;
      case "Crítico":
        return <Badge variant="destructive">Crítico</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900">Inventario</h2>
        <p className="text-sm text-gray-500 mt-1">Control de stock de medicamentos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Productos</CardTitle>
            <Package className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">342</div>
            <p className="text-xs text-gray-500 mt-1">En catálogo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Stock Bajo</CardTitle>
            <TrendingDown className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">12</div>
            <p className="text-xs text-gray-500 mt-1">Requieren reposición</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Stock Crítico</CardTitle>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-gray-900">3</div>
            <p className="text-xs text-red-600 mt-1">Urgente</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input placeholder="Buscar medicamento..." className="pl-10" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stock de Medicamentos</CardTitle>
          <CardDescription>Inventario actual de farmacia</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {inventory.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{item.name}</p>
                  <p className="text-sm text-gray-500">Stock mínimo: {item.minStock} unidades</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-gray-900">{item.stock}</p>
                    <p className="text-xs text-gray-500">unidades</p>
                  </div>
                  {getStockBadge(item.status)}
                  {item.status !== "Normal" && (
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      Solicitar Reposición
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
