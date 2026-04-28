import { useEffect, useState } from "react";
import { Clock, Calendar, Save, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

// ─────────────────────────────────────────
//  Tipos
// ─────────────────────────────────────────
interface SlotDia {
  activo: boolean;
  hora_inicio: string;
  hora_fin: string;
}

interface Estado {
  tipo: "exito" | "error" | null;
  mensaje: string;
}

// ─────────────────────────────────────────
//  Constantes
// ─────────────────────────────────────────
const DIAS: { label: string; abrev: string; valor: number }[] = [
  { label: "Lunes",     abrev: "LUN", valor: 1 },
  { label: "Martes",    abrev: "MAR", valor: 2 },
  { label: "Miércoles", abrev: "MIÉ", valor: 3 },
  { label: "Jueves",    abrev: "JUE", valor: 4 },
  { label: "Viernes",   abrev: "VIE", valor: 5 },
  { label: "Sábado",    abrev: "SÁB", valor: 6 },
  { label: "Domingo",   abrev: "DOM", valor: 7 },
];

// Horas disponibles en intervalos de 30 min (06:00 – 22:00)
const HORAS: string[] = Array.from({ length: 33 }, (_, i) => {
  const totalMin = 360 + i * 30; // empieza en 06:00
  const h = Math.floor(totalMin / 60).toString().padStart(2, "0");
  const m = (totalMin % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
});

const ESTADO_INICIAL: Record<number, SlotDia> = Object.fromEntries(
  DIAS.map((d) => [d.valor, { activo: false, hora_inicio: "08:00", hora_fin: "17:00" }])
);

// ─────────────────────────────────────────
//  Componente
// ─────────────────────────────────────────
export default function DoctorSchedule() {
  const [agenda, setAgenda] = useState<Record<number, SlotDia>>(ESTADO_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [estado, setEstado] = useState<Estado>({ tipo: null, mensaje: "" });

  const idMedico = localStorage.getItem("idMedico") ?? "0";

  // ── Cargar horarios actuales ──────────────────────────────────────
  useEffect(() => {
    setCargando(true);
    fetch(`http://127.0.0.1:8000/medicos/${idMedico}/disponibilidad`)
      .then((r) => r.json())
      .then((data: { id: number; dia_semana: number; hora_inicio: string; hora_fin: string }[]) => {
        if (!Array.isArray(data) || data.length === 0) return;

        setAgenda((prev) => {
          const nuevo = { ...prev };
          data.forEach(({ dia_semana, hora_inicio, hora_fin }) => {
            nuevo[dia_semana] = { activo: true, hora_inicio, hora_fin };
          });
          return nuevo;
        });
      })
      .catch(() => {/* Si falla, el médico parte de un estado limpio */})
      .finally(() => setCargando(false));
  }, [idMedico]);

  // ── Handlers ─────────────────────────────────────────────────────
  const toggleDia = (valor: number) =>
    setAgenda((prev) => ({
      ...prev,
      [valor]: { ...prev[valor], activo: !prev[valor].activo },
    }));

  const cambiarHora = (valor: number, campo: "hora_inicio" | "hora_fin", hora: string) =>
    setAgenda((prev) => ({ ...prev, [valor]: { ...prev[valor], [campo]: hora } }));

  // ── Guardar ───────────────────────────────────────────────────────
  const guardar = async () => {
    setGuardando(true);
    setEstado({ tipo: null, mensaje: "" });

    const horarios = DIAS.filter((d) => agenda[d.valor].activo).map((d) => ({
      dia_semana:  d.valor,
      hora_inicio: agenda[d.valor].hora_inicio,
      hora_fin:    agenda[d.valor].hora_fin,
    }));

    // Validar que hay al menos un día activo
    if (horarios.length === 0) {
      setEstado({
        tipo: "error",
        mensaje: "Debes seleccionar al menos un día activo.",
      });
      setGuardando(false);
      return;
    }

    // Validación básica: hora_inicio < hora_fin
    const invalidos = horarios.filter((h) => h.hora_inicio >= h.hora_fin);
    if (invalidos.length > 0) {
      const nombresInvalidos = invalidos
        .map((h) => DIAS.find((d) => d.valor === h.dia_semana)?.label)
        .join(", ");
      setEstado({
        tipo: "error",
        mensaje: `Horario inválido en: ${nombresInvalidos}. La hora de inicio debe ser anterior a la hora de fin.`,
      });
      setGuardando(false);
      return;
    }

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/medicos/${idMedico}/disponibilidad`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ horarios }),
        }
      );
      
      // Verificar respuesta exitosa
      if (res.ok) {
        const json = await res.json();
        setEstado({ 
          tipo: "exito", 
          mensaje: json.mensaje || "Agenda guardada correctamente." 
        });
      } else {
        const json = await res.json();
        throw new Error(json.detail || `Error ${res.status}: No se pudo guardar la agenda.`);
      }
    } catch (err: unknown) {
      setEstado({
        tipo: "error",
        mensaje: err instanceof Error ? err.message : "No se pudo guardar la agenda.",
      });
    } finally {
      setGuardando(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────
  if (cargando) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
        <span className="ml-3 text-gray-500">Cargando agenda…</span>
      </div>
    );
  }

  const diasActivos = DIAS.filter((d) => agenda[d.valor].activo).length;

  return (
    <div className="space-y-6 max-w-3xl">
      {/* ── Encabezado ── */}
      <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
        <CardHeader>
          <CardTitle className="text-xl text-white flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Gestión de Agenda
          </CardTitle>
          <CardDescription className="text-green-100">
            Configura los días y horarios en que atiendes pacientes.
            {diasActivos > 0 && (
              <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {diasActivos} día{diasActivos > 1 ? "s" : ""} activo{diasActivos > 1 ? "s" : ""}
              </span>
            )}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* ── Días ── */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base text-gray-800">
            <Clock className="w-4 h-4 text-green-600" />
            Horario semanal
          </CardTitle>
          <CardDescription>
            Activa los días en que trabajas e indica tu horario de inicio y fin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {DIAS.map((dia) => {
              const slot = agenda[dia.valor];
              return (
                <div
                  key={dia.valor}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${
                    slot.activo
                      ? "border-green-300 bg-green-50"
                      : "border-gray-200 bg-gray-50 opacity-70"
                  }`}
                >
                  {/* Checkbox + nombre del día */}
                  <label className="flex items-center gap-3 cursor-pointer min-w-[120px]">
                    <div
                      onClick={() => toggleDia(dia.valor)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors cursor-pointer ${
                        slot.activo
                          ? "bg-green-600 border-green-600"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      {slot.activo && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                          <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{dia.label}</p>
                      <p className="text-xs text-gray-400">{dia.abrev}</p>
                    </div>
                  </label>

                  {/* Selectores de hora */}
                  <div className="flex items-center gap-2 flex-1">
                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                    <select
                      value={slot.hora_inicio}
                      onChange={(e) => cambiarHora(dia.valor, "hora_inicio", e.target.value)}
                      disabled={!slot.activo}
                      className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {HORAS.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>

                    <span className="text-gray-400 text-sm">—</span>

                    <select
                      value={slot.hora_fin}
                      onChange={(e) => cambiarHora(dia.valor, "hora_fin", e.target.value)}
                      disabled={!slot.activo}
                      className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {HORAS.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>

                  {/* Indicador de slots */}
                  {slot.activo && (
                    <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full shrink-0">
                      {calcularSlots(slot.hora_inicio, slot.hora_fin)} turnos
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ── Mensaje de estado ── */}
      {estado.tipo && (
        <div
          className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${
            estado.tipo === "exito"
              ? "bg-green-50 border-green-300 text-green-700"
              : "bg-red-50 border-red-300 text-red-700"
          }`}
        >
          {estado.tipo === "exito" ? (
            <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <p>{estado.mensaje}</p>
        </div>
      )}

      {/* ── Botón guardar ── */}
      <div className="flex justify-end">
        <Button
          onClick={guardar}
          disabled={guardando}
          className="bg-green-600 hover:bg-green-700 text-white px-8"
        >
          {guardando ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Guardando…
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Guardar Agenda
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  Utilidad: calcula turnos de 30 min
// ─────────────────────────────────────────
function calcularSlots(inicio: string, fin: string): number {
  const [hI, mI] = inicio.split(":").map(Number);
  const [hF, mF] = fin.split(":").map(Number);
  const minutos = (hF * 60 + mF) - (hI * 60 + mI);
  return Math.max(0, Math.floor(minutos / 30));
}

// ─────────────────────────────────────────
//  Exportar función helper para agendamiento
// ─────────────────────────────────────────
/**
 * Genera un arreglo de strings con los horarios disponibles
 * cada 30 minutos entre hora_inicio y hora_fin.
 *
 * Ejemplo: generarTurnos("08:00", "10:00") → ["08:00", "08:30", "09:00", "09:30"]
 */
export function generarTurnos(hora_inicio: string, hora_fin: string): string[] {
  const [hI, mI] = hora_inicio.split(":").map(Number);
  const [hF, mF] = hora_fin.split(":").map(Number);
  const inicio = hI * 60 + mI;
  const fin    = hF * 60 + mF;

  const turnos: string[] = [];
  for (let t = inicio; t < fin; t += 30) {
    const h = Math.floor(t / 60).toString().padStart(2, "0");
    const m = (t % 60).toString().padStart(2, "0");
    turnos.push(`${h}:${m}`);
  }
  return turnos;
}

// ─────────────────────────────────────────
//  Utilidad: convierte día JS (0=Dom, 1=Lun…) a día HIS (1=Lun, 7=Dom)
// ─────────────────────────────────────────
export function convertirDiaHIS(diaJS: number): number {
  // JS: 0=Domingo, 1=Lunes, ..., 6=Sábado
  // HIS: 1=Lunes, ..., 6=Sábado, 7=Domingo
  return diaJS === 0 ? 7 : diaJS;
}
