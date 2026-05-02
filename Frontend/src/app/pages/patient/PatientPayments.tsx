import { useState } from "react";
import {
  CreditCard, AlertCircle, CheckCircle, Eye, Download,
  Banknote, QrCode, X, Loader2, ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge }  from "../../components/ui/badge";

const API          = "http://localhost:8000";
const MONTO_FIJO   = 30;           // Bs.
const idPaciente = Number(localStorage.getItem("id_paciente") || "0");
const idCitaActiva = Number(localStorage.getItem("id_cita_pendiente") || "0");
// ─── Tipos ────────────────────────────────────────────────────────────────────

type MetodoPago = "EFECTIVO" | "TARJETA" | "QR";
type PasoModal  = "seleccion" | "detalle" | "exito";

// ─── Componente Modal ─────────────────────────────────────────────────────────

interface ModalPagoProps {
  onCerrar: () => void;
  onPagado: () => void;
}

function ModalPago({ onCerrar, onPagado }: ModalPagoProps) {
  const [paso,        setPaso]        = useState<PasoModal>("seleccion");
  const [metodo,      setMetodo]      = useState<MetodoPago | null>(null);
  const [enviando,    setEnviando]    = useState(false);
  const [errorMsg,    setErrorMsg]    = useState<string | null>(null);

  // Formulario tarjeta (simulado)
  const [tarjeta, setTarjeta] = useState({ numero: "", nombre: "", expira: "", cvv: "" });

  const opciones: { tipo: MetodoPago; label: string; desc: string; Icon: typeof Banknote }[] = [
    { tipo: "EFECTIVO", label: "Efectivo",       desc: "Pago en ventanilla de caja",      Icon: Banknote  },
    { tipo: "TARJETA",  label: "Tarjeta",         desc: "Débito o crédito — simulado",     Icon: CreditCard },
    { tipo: "QR",       label: "Código QR",       desc: "Escanea con tu billetera digital", Icon: QrCode    },
  ];

  const seleccionar = (tipo: MetodoPago) => {
    setMetodo(tipo);
    setPaso("detalle");
    setErrorMsg(null);
  };

  const confirmarPago = async () => {
    if (!metodo) return;
    setEnviando(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`${API}/pagos`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id_cita:     idCitaActiva,
          id_paciente: idPaciente,
          monto:       MONTO_FIJO,
          metodo_pago: metodo,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.detail ?? `Error ${res.status}`);
      }
      setPaso("exito");
      setTimeout(() => { onPagado(); onCerrar(); }, 2500);
    } catch (e: unknown) {
      setErrorMsg(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setEnviando(false);
    }
  };

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(3px)" }}
    >
      {/* Panel */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden
                      animate-in fade-in zoom-in-95 duration-200">

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Pagar consulta</h2>
            <p className="text-xs text-gray-400 mt-0.5">Hospital San Andrés</p>
          </div>
          <button
            onClick={onCerrar}
            disabled={enviando}
            className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Monto destacado ── */}
        <div className="px-6 pt-5 pb-2 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Monto a pagar</p>
          <p className="text-5xl font-black text-gray-900">
            Bs. <span className="text-green-600">{MONTO_FIJO}</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">Consulta Medicina General</p>
        </div>

        <div className="px-6 pb-6 pt-4">

          {/* ════ PASO 1: Selección de método ════ */}
          {paso === "seleccion" && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-600 mb-3">Elige tu método de pago</p>
              {opciones.map(({ tipo, label, desc, Icon }) => (
                <button
                  key={tipo}
                  onClick={() => seleccionar(tipo)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200
                             hover:border-green-400 hover:bg-green-50 transition-all duration-150
                             group text-left"
                >
                  <div className="w-11 h-11 rounded-full bg-gray-100 group-hover:bg-green-100
                                  flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5 text-gray-500 group-hover:text-green-600 transition-colors" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{label}</p>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* ════ PASO 2a: Detalle — Efectivo ════ */}
          {paso === "detalle" && metodo === "EFECTIVO" && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                <Banknote className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-800 text-sm">Pago en ventanilla</p>
                  <p className="text-xs text-amber-700 mt-1">
                    Presenta este comprobante en la caja del hospital. El sistema registrará
                    tu pago automáticamente al confirmar.
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1">
                <div className="flex justify-between text-gray-600">
                  <span>Servicio</span>
                  <span className="font-medium">Consulta General</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Monto</span>
                  <span className="font-bold text-gray-900">Bs. {MONTO_FIJO}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Método</span>
                  <span className="font-medium">Efectivo</span>
                </div>
              </div>
              <BotonesAccion
                onVolver={() => setPaso("seleccion")}
                onConfirmar={confirmarPago}
                enviando={enviando}
                errorMsg={errorMsg}
              />
            </div>
          )}

          {/* ════ PASO 2b: Detalle — Tarjeta (simulado) ════ */}
          {paso === "detalle" && metodo === "TARJETA" && (
            <div className="space-y-4">
              {/* Tarjeta visual */}
              <div className="rounded-xl p-5 text-white"
                   style={{ background: "linear-gradient(135deg, #1a6b3c 0%, #22c55e 100%)" }}>
                <div className="flex justify-between items-start mb-6">
                  <p className="text-xs opacity-70 uppercase tracking-widest">Hospital San Andrés</p>
                  <CreditCard className="w-6 h-6 opacity-80" />
                </div>
                <p className="text-xl font-mono tracking-widest mb-4">
                  {tarjeta.numero
                    ? tarjeta.numero.replace(/(.{4})/g, "$1 ").trim()
                    : "•••• •••• •••• ••••"}
                </p>
                <div className="flex justify-between text-xs">
                  <span>{tarjeta.nombre || "NOMBRE DEL TITULAR"}</span>
                  <span>{tarjeta.expira || "MM/AA"}</span>
                </div>
              </div>

              {/* Campos */}
              <div className="space-y-2">
                <input
                  maxLength={16}
                  placeholder="Número de tarjeta"
                  value={tarjeta.numero}
                  onChange={(e) => setTarjeta((p) => ({ ...p, numero: e.target.value.replace(/\D/g, "") }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                             focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <input
                  placeholder="Nombre del titular"
                  value={tarjeta.nombre}
                  onChange={(e) => setTarjeta((p) => ({ ...p, nombre: e.target.value.toUpperCase() }))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                             focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <div className="flex gap-2">
                  <input
                    maxLength={5}
                    placeholder="MM/AA"
                    value={tarjeta.expira}
                    onChange={(e) => setTarjeta((p) => ({ ...p, expira: e.target.value }))}
                    className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm
                               focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <input
                    maxLength={3}
                    placeholder="CVV"
                    type="password"
                    value={tarjeta.cvv}
                    onChange={(e) => setTarjeta((p) => ({ ...p, cvv: e.target.value.replace(/\D/g, "") }))}
                    className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm
                               focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                Pago simulado — sin cobro real
              </div>

              <BotonesAccion
                onVolver={() => setPaso("seleccion")}
                onConfirmar={confirmarPago}
                enviando={enviando}
                errorMsg={errorMsg}
              />
            </div>
          )}

          {/* ════ PASO 2c: Detalle — QR ════ */}
          {paso === "detalle" && metodo === "QR" && (
            <div className="space-y-4">
              <div className="flex flex-col items-center gap-3 py-2">
                {/* Placeholder QR */}
                <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-xl
                                flex flex-col items-center justify-center bg-gray-50 gap-2">
                  <QrCode className="w-16 h-16 text-gray-300" />
                  <p className="text-xs text-gray-400 text-center px-4">
                    Aquí irá el QR generado por tu banco o billetera digital
                  </p>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  Escanea con <strong>Tigo Money, BancoSol, BCP</strong> u otra billetera digital.
                  El pago se verifica automáticamente.
                </p>
                <div className="bg-gray-50 rounded-xl p-3 w-full text-sm flex justify-between">
                  <span className="text-gray-500">Total a pagar</span>
                  <span className="font-bold text-green-700">Bs. {MONTO_FIJO}</span>
                </div>
              </div>
              <BotonesAccion
                onVolver={() => setPaso("seleccion")}
                onConfirmar={confirmarPago}
                enviando={enviando}
                errorMsg={errorMsg}
              />
            </div>
          )}

          {/* ════ PASO 3: Éxito ════ */}
          {paso === "exito" && (
            <div className="flex flex-col items-center py-4 gap-3 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-green-600 animate-bounce" />
              </div>
              <p className="text-xl font-bold text-gray-900">¡Pago completado!</p>
              <p className="text-sm text-gray-500">
                Tu pago de <strong>Bs. {MONTO_FIJO}</strong> fue registrado exitosamente.<br />
                Tu cita ha sido confirmada.
              </p>
              <p className="text-xs text-gray-400">Cerrando automáticamente…</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// ─── Sub-componente: botones Confirmar / Volver + error ───────────────────────

function BotonesAccion({
  onVolver, onConfirmar, enviando, errorMsg,
}: {
  onVolver:    () => void;
  onConfirmar: () => void;
  enviando:    boolean;
  errorMsg:    string | null;
}) {
  return (
    <div className="space-y-2 pt-1">
      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200
                        px-3 py-2 text-xs text-red-700">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {errorMsg}
        </div>
      )}
      <Button
        onClick={onConfirmar}
        disabled={enviando}
        className="w-full bg-green-600 hover:bg-green-700 text-white disabled:opacity-60"
      >
        {enviando
          ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Procesando…</>
          : <><ShieldCheck className="w-4 h-4 mr-2" />Confirmar pago — Bs. {MONTO_FIJO}</>
        }
      </Button>
      <button
        onClick={onVolver}
        disabled={enviando}
        className="w-full text-sm text-gray-400 hover:text-gray-600 transition-colors py-1 disabled:opacity-40"
      >
        ← Cambiar método de pago
      </button>
    </div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function PatientPayments() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [pagado,       setPagado]       = useState(false);

  const summary = [
    {
      label: "Total Pendiente",
      value: pagado ? "Bs. 0"  : "Bs. 320",
      icon:  pagado ? CheckCircle : AlertCircle,
      color: pagado
        ? "bg-green-50 border-green-200 text-green-700"
        : "bg-red-50 border-red-200 text-red-700",
    },
    { label: "Facturas Pagadas", value: pagado ? "3" : "2",   icon: CheckCircle, color: "bg-green-50 border-green-200 text-green-700" },
    { label: "Métodos de Pago",  value: "3",                   icon: CreditCard,  color: "bg-blue-50 border-blue-200 text-blue-700"   },
  ];

  const invoices = [
    {
      id: 1, type: "Consulta Medicina General", number: "FAC-2026-001234",
      date: "14/3/2026", amount: 150, paymentMethod: "Tarjeta de Crédito",
      status: "Pagada", statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 2, type: "Exámenes de Laboratorio - Hemograma", number: "FAC-2026-001189",
      date: "8/3/2026", amount: 180, paymentMethod: "Efectivo",
      status: "Pagada", statusColor: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl">

      {/* Modal */}
      {modalAbierto && (
        <ModalPago
          onCerrar={() => setModalAbierto(false)}
          onPagado={() => setPagado(true)}
        />
      )}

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

      {/* Alerta de pago pendiente / confirmación de pago */}
      {!pagado ? (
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
              {/* ✅ Botón que abre el modal */}
              <Button
                onClick={() => setModalAbierto(true)}
                className="bg-red-600 hover:bg-red-700 text-white shrink-0"
              >
                Pagar Ahora
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-green-50 border-2 border-green-200">
          <CardContent className="p-6 flex items-center gap-4">
            <CheckCircle className="w-6 h-6 text-green-600 shrink-0" />
            <div>
              <h3 className="font-semibold text-green-900">¡Pago registrado correctamente!</h3>
              <p className="text-sm text-green-700">Tu cita de Consulta General ha sido confirmada.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Historial de Facturas */}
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
                    <Eye className="w-4 h-4 mr-2" />Ver
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />Descargar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Métodos de pago */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Métodos de pago aceptados</h3>
              <p className="text-sm text-gray-700">
                Aceptamos tarjetas de crédito/débito, QR (Tigo Money, BancoSol, BCP) y
                pagos en efectivo en ventanilla. Todos los pagos están protegidos con
                encriptación de nivel bancario.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}