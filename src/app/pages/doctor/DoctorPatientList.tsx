
import { useState, useEffect } from "react";
import { User, Clock, Stethoscope, Loader2, AlertCircle, Calendar } from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import DoctorMedicalHistory, { type CitaActiva } from "./DoctorMedicalHistory";

const API = "http://localhost:8000";

// ─── Tipos ────────────────────────────────────────────────────────────────────

/** Forma que llega desde GET /citas/medico/{id} — ahora incluye id_paciente */
interface CitaBackend {
  id:              number;
  id_paciente:     number;   // ✅ ya viene del backend corregido
  nombre_paciente: string;
  edad:            number;
  fecha:           string;
  hora:            string;
  motivo:          string;
  estado:          string;
  especialidad:    string;
}

// ─── Helper badge ─────────────────────────────────────────────────────────────

function estadoBadge(estado: string) {
  const base = "px-2 py-0.5 rounded-full text-xs font-medium";
  if (estado === "Confirmada") return `${base} bg-green-100 text-green-700`;
  if (estado === "Pendiente")  return `${base} bg-yellow-100 text-yellow-700`;
  if (estado === "Atendida")   return `${base} bg-blue-100 text-blue-700`;
  return `${base} bg-gray-100 text-gray-600`;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export default function DoctorPatientList() {

  // ID del médico guardado en localStorage al hacer login
  const idMedico = Number(localStorage.getItem("id_medico") || "0");

  const [pendientes,  setPendientes]  = useState<CitaBackend[]>([]);
  const [confirmadas, setConfirmadas] = useState<CitaBackend[]>([]);
  const [cargando,    setCargando]    = useState(true);
  const [errorMsg,    setErrorMsg]    = useState<string | null>(null);
  const [tab,         setTab]         = useState<"confirmadas" | "pendientes">("confirmadas");

  // ── Estado clave: null = lista, objeto = formulario HCE ──────────────────
  const [citaSeleccionada, setCitaSeleccionada] = useState<CitaActiva | null>(null);

  // ── Carga de citas ────────────────────────────────────────────────────────
  const cargarCitas = async () => {
    if (!idMedico) {
      setErrorMsg("No se encontró el ID del médico en sesión.");
      setCargando(false);
      return;
    }
    setCargando(true);
    setErrorMsg(null);
    try {
      const res  = await fetch(`${API}/citas/medico/${idMedico}`);
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setPendientes(data.pendientes  || []);
      setConfirmadas(data.pacientes  || []);
    } catch {
      setErrorMsg("No se pudieron cargar las citas. Verifica la conexión.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargarCitas(); }, [idMedico]);

  // ── handleAtender: construye CitaActiva sin fetch adicional ───────────────
  const handleAtender = (cita: CitaBackend) => {
    setCitaSeleccionada({
      id_cita:         cita.id,
      id_paciente:     cita.id_paciente,   // ✅ viene directo del backend
      id_medico:       idMedico,
      nombre_paciente: cita.nombre_paciente,
      motivo:          cita.motivo || "Sin motivo registrado",
    });
  };

  // ════════════════════════════════════════════════════════════════════════════
  //  Si hay cita seleccionada → mostrar HCE y OCULTAR lista completamente
  // ════════════════════════════════════════════════════════════════════════════
  if (citaSeleccionada) {
    return (
      <DoctorMedicalHistory
        citaActiva={citaSeleccionada}
        onVolver={() => {
          setCitaSeleccionada(null);   // vuelve a lista
          cargarCitas();               // refresca estados
        }}
      />
    );
  }

  // ── Render: lista ─────────────────────────────────────────────────────────
  const lista = tab === "confirmadas" ? confirmadas : pendientes;

  return (
    <div className="space-y-6 max-w-4xl">

      {/* Encabezado */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pacientes del Día</h1>
        <p className="text-sm text-gray-500 mt-1">
          Haz clic en <strong>Atender</strong> para abrir la Historia Clínica del paciente.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["confirmadas", "pendientes"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {t === "confirmadas"
              ? `Confirmadas (${confirmadas.length})`
              : `Pendientes (${pendientes.length})`}
          </button>
        ))}
      </div>

      {/* Cargando */}
      {cargando && (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          Cargando pacientes…
        </div>
      )}

      {/* Error */}
      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200
                        px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      {/* Lista de citas */}
      {!cargando && !errorMsg && (
        <div className="space-y-3">
          {lista.length === 0 ? (
            <Card>
              <CardContent className="p-10 text-center text-gray-400">
                No hay pacientes en esta sección.
              </CardContent>
            </Card>
          ) : (
            lista.map((cita) => (
              <Card
                key={cita.id}
                className="border border-gray-200 hover:border-green-200 transition-colors"
              >
                <CardContent className="p-5">
                  <div className="flex items-center justify-between gap-4">

                    {/* Avatar + datos */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-green-100 flex items-center
                                      justify-center shrink-0">
                        <User className="w-5 h-5 text-green-700" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {cita.nombre_paciente}
                        </p>
                        <p className="text-xs text-gray-500">
                          {cita.edad} años · {cita.especialidad}
                        </p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />{cita.fecha}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />{cita.hora}
                          </span>
                        </div>
                        {cita.motivo && (
                          <p className="text-xs text-gray-500 mt-1 truncate">
                            Motivo: {cita.motivo}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Estado + botón Atender */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className={estadoBadge(cita.estado)}>{cita.estado}</span>
                      {cita.estado !== "Atendida" && (
                        <button
                          onClick={() => handleAtender(cita)}
                          className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700
                                     text-white text-xs font-medium px-3 py-1.5 rounded-lg
                                     transition-colors shadow-sm"
                        >
                          <Stethoscope className="w-3.5 h-3.5" />
                          Atender
                        </button>
                      )}
                    </div>

                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}