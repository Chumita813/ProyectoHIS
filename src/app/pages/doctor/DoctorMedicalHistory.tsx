import { useState } from "react";
import {
  ClipboardList, CheckCircle2, AlertCircle,
  Loader2, Plus, Trash2, Pill, UserX,
} from "lucide-react";
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "../../components/ui/card";

const API = "http://localhost:8000";

// ─── Tipos ────────────────────────────────────────────────────────────────────

/** Interfaz de la cita que viene desde el componente padre */
export interface CitaActiva {
  id_cita:         number;
  id_paciente:     number;
  id_medico:       number;
  nombre_paciente: string;
  motivo:          string;
}

interface Props {
  citaActiva?: CitaActiva;   // opcional para no romper si llega undefined
  onVolver?:   () => void;   // opcional con fallback seguro
}

// ─── Componente ───────────────────────────────────────────────────────────────

export default function DoctorMedicalHistory({ citaActiva, onVolver }: Props) {

  // ── Formulario ─────────────────────────────────────────────────────────
  const [tratamientos,     setTratamientos]     = useState("");
  const [medicamentos,     setMedicamentos]     = useState<string[]>([]);
  const [nuevoMedicamento, setNuevoMedicamento] = useState("");

  // ── Estado petición ─────────────────────────────────────────────────────
  const [enviando, setEnviando] = useState(false);
  const [exito,    setExito]    = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // ── Callback seguro (nunca rompe aunque onVolver sea undefined) ─────────
  const volver = () => onVolver?.();

  // ════════════════════════════════════════════════════════════════════════
  //  🛡️ GUARD CLAUSE — Pantalla segura si no hay cita seleccionada
  // ════════════════════════════════════════════════════════════════════════
  if (!citaActiva) {
    return (
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-900">Historia Clínica Electrónica</h2>
        <Card className="border border-yellow-200">
          <CardContent className="flex flex-col items-center justify-center py-16 gap-3">
            <UserX className="w-12 h-12 text-yellow-400" />
            <p className="text-lg font-semibold text-gray-700">
              Ningún paciente seleccionado
            </p>
            <p className="text-sm text-gray-400 text-center">
              Regresa a la lista de pacientes y presiona <strong>"Atender"</strong>{" "}
              en la cita que deseas registrar.
            </p>
            <button
              onClick={volver}
              className="mt-2 text-sm text-green-600 hover:text-green-800 underline transition-colors"
            >
              ← Volver a la lista de pacientes
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Handlers prescripción ───────────────────────────────────────────────

  const agregarMedicamento = () => {
    const nombre = nuevoMedicamento.trim();
    if (!nombre) return;
    setMedicamentos((prev) => [...prev, nombre]);
    setNuevoMedicamento("");
  };

  const quitarMedicamento = (idx: number) =>
    setMedicamentos((prev) => prev.filter((_, i) => i !== idx));

  const handleMedKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") { e.preventDefault(); agregarMedicamento(); }
  };

  // ── Submit ──────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    if (!tratamientos.trim()) {
      setErrorMsg("El campo de Diagnóstico / Notas clínicas es obligatorio.");
      return;
    }

    setEnviando(true);
    setErrorMsg(null);

    // Usamos optional chaining como red de seguridad extra
    const payload = {
      id_cita:      citaActiva?.id_cita,
      id_paciente:  citaActiva?.id_paciente,
      id_medico:    citaActiva?.id_medico,
      tratamientos: tratamientos.trim(),
      medicamentos: medicamentos.map((nombre) => ({ nombre })),
    };

    try {
      const res = await fetch(`${API}/historia-clinica`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.detail ?? `Error del servidor (${res.status})`);
      }

      setExito(true);
      // Regresa a la lista después de 2 s para que el médico vea la confirmación
      setTimeout(volver, 2000);

    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Error desconocido";
      setErrorMsg(`No se pudo guardar: ${msg}`);
    } finally {
      setEnviando(false);
    }
  };

  // ── Pantalla de éxito ───────────────────────────────────────────────────

  if (exito) {
    return (
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-900">Historia Clínica Electrónica</h2>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <CheckCircle2 className="w-16 h-16 text-green-600 mb-4 animate-bounce" />
            <p className="text-xl font-semibold text-green-700">¡Registro completado!</p>
            <p className="text-gray-500 mt-1 text-sm">
              Historia clínica guardada y cita de{" "}
              <span className="font-medium">{citaActiva?.nombre_paciente}</span> marcada
              como <span className="font-medium">Atendida</span>.
            </p>
            {medicamentos.length > 0 && (
              <p className="text-gray-400 text-xs mt-1">
                {medicamentos.length} prescripción(es) enviadas a farmacia.
              </p>
            )}
            <p className="text-gray-400 text-xs mt-3">Regresando a la lista…</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ── Render principal ────────────────────────────────────────────────────

  return (
    <div className="space-y-6 max-w-2xl">

      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Historia Clínica Electrónica</h2>
          <p className="text-sm text-gray-500 mt-0.5">Registro de consulta — Hospital San Andrés</p>
        </div>
        <button
          onClick={volver}
          className="text-sm text-gray-500 hover:text-gray-700 underline transition-colors"
        >
          ← Volver a lista
        </button>
      </div>

      {/* Tarjeta del paciente — usa ?. en cada campo */}
      <Card className="border border-green-100">
        <CardHeader className="bg-green-50 rounded-t-lg py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5 text-green-700" />
            </div>
            <div>
              <CardTitle className="text-green-800 text-base">
                {citaActiva?.nombre_paciente ?? "—"}
              </CardTitle>
              <CardDescription className="text-green-600 text-xs">
                Motivo: {citaActiva?.motivo ?? "Sin motivo registrado"}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-3 pb-3">
          <p className="text-xs text-gray-400">
            ID Cita:{" "}<span className="font-medium">{citaActiva?.id_cita}</span>
            {" · "}Paciente #{citaActiva?.id_paciente}
            {" · "}Médico #{citaActiva?.id_medico}
          </p>
        </CardContent>
      </Card>

      {/* ── Sección 1: Diagnóstico y notas ── */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base text-gray-800">
            Diagnóstico y notas clínicas{" "}
            <span className="text-red-500">*</span>
          </CardTitle>
          <CardDescription className="text-xs">
            Se guardará en{" "}
            <code className="bg-gray-100 px-1 rounded">historial_clinico.tratamientos</code>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <textarea
            value={tratamientos}
            onChange={(e) => { setTratamientos(e.target.value); setErrorMsg(null); }}
            rows={5}
            placeholder={`Diagnóstico y evolución clínica del paciente ${citaActiva?.nombre_paciente ?? ""}…`}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
                       text-gray-800 placeholder-gray-400 resize-none
                       focus:outline-none focus:ring-2 focus:ring-green-400
                       focus:border-transparent transition"
          />
        </CardContent>
      </Card>

      {/* ── Sección 2: Prescripción médica ── */}
      <Card className="border border-gray-200">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base text-gray-800 flex items-center gap-2">
                <Pill className="w-4 h-4 text-green-600" />
                Prescripción médica
                <span className="text-xs font-normal text-gray-400">(opcional)</span>
              </CardTitle>
              <CardDescription className="text-xs mt-0.5">
                Cada ítem → fila en{" "}
                <code className="bg-gray-100 px-1 rounded">prescripcion_medica</code>
                {" "}· disponible para el portal de farmacia
              </CardDescription>
            </div>
            {medicamentos.length > 0 && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                {medicamentos.length} medicamento{medicamentos.length > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">

          {/* Input + botón agregar */}
          <div className="flex gap-2">
            <input
              type="text"
              value={nuevoMedicamento}
              onChange={(e) => setNuevoMedicamento(e.target.value)}
              onKeyDown={handleMedKeyDown}
              placeholder="Ej.: Amoxicilina 500 mg cada 8 h por 7 días"
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm
                         text-gray-800 placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-green-400
                         focus:border-transparent transition"
            />
            <button
              onClick={agregarMedicamento}
              disabled={!nuevoMedicamento.trim()}
              className="inline-flex items-center gap-1 bg-green-600 hover:bg-green-700
                         disabled:opacity-40 disabled:cursor-not-allowed
                         text-white text-sm font-medium px-3 py-2 rounded-lg
                         transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Agregar
            </button>
          </div>

          {/* Lista de medicamentos */}
          {medicamentos.length > 0 ? (
            <ul className="space-y-2">
              {medicamentos.map((med, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between bg-green-50 border
                             border-green-100 rounded-lg px-3 py-2"
                >
                  <span className="text-sm text-gray-800 flex items-center gap-2 min-w-0">
                    <Pill className="w-3.5 h-3.5 text-green-500 shrink-0" />
                    <span className="truncate">{med}</span>
                  </span>
                  <button
                    onClick={() => quitarMedicamento(idx)}
                    className="text-gray-400 hover:text-red-500 transition-colors ml-3 shrink-0"
                    title="Quitar medicamento"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-gray-400 text-center py-4 border border-dashed
                          border-gray-200 rounded-lg">
              Sin medicamentos agregados. Escribe uno arriba y presiona{" "}
              <kbd className="bg-gray-100 px-1 rounded text-gray-500">Enter</kbd> o el botón.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Error */}
      {errorMsg && (
        <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200
                        px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Acciones */}
      <div className="flex items-center gap-3 pb-8">
        <button
          onClick={handleSubmit}
          disabled={enviando}
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700
                     disabled:opacity-60 disabled:cursor-not-allowed
                     text-white text-sm font-medium px-6 py-2.5 rounded-lg
                     transition-colors shadow-sm"
        >
          {enviando ? (
            <><Loader2 className="w-4 h-4 animate-spin" />Guardando…</>
          ) : (
            <><CheckCircle2 className="w-4 h-4" />Guardar y Finalizar Consulta</>
          )}
        </button>
        <button
          onClick={volver}
          disabled={enviando}
          className="text-sm text-gray-500 hover:text-gray-700
                     disabled:opacity-50 transition-colors"
        >
          Cancelar
        </button>
      </div>

    </div>
  );
}