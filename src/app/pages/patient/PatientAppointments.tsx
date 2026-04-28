import { Calendar, Clock, MapPin, Plus, User, X, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useState, useEffect } from "react";
import { generarTurnos, convertirDiaHIS } from "../doctor/DoctorSchedule";

const API = "http://localhost:8000";

// ─── Tipos ───────────────────────────────────────────────
interface Appointment {
  id: number;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  motivo: string;
  status: string;
}

interface Doctor {
  id:              number;
  nombre:          string;
  especialidad:    string;
  consultorio:     string;
  diasDisponibles: number[];
}

interface SlotBackend {
  id:          number;
  dia_semana:  number;   // 1 = Lunes … 7 = Domingo
  hora_inicio: string;   // "HH:MM"
  hora_fin:    string;
}

// ─── Hook para obtener disponibilidad del médico seleccionado ───
export function useDisponibilidadMedico(idMedico: number | null) {
  const [slots, setSlots]       = useState<SlotBackend[]>([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!idMedico) { setSlots([]); return; }

    setCargando(true);
    fetch(`${API}/medicos/${idMedico}/disponibilidad`)
      .then((r) => r.json())
      .then((data: SlotBackend[]) => setSlots(Array.isArray(data) ? data : []))
      .catch(() => setSlots([]))
      .finally(() => setCargando(false));
  }, [idMedico]);

  return { slots, cargando };
}

// ─── Función que genera los turnos disponibles para una fecha concreta ───
export function turnosParaFecha(slots: SlotBackend[], fecha: Date): string[] {
  const jsDay  = fecha.getDay();                     // 0–6
  const diaHIS = jsDay === 0 ? 7 : jsDay;            // 0→7, resto igual

  const slotDelDia = slots.find((s) => s.dia_semana === diaHIS);
  if (!slotDelDia) return [];                        // médico no trabaja ese día

  return generarTurnos(slotDelDia.hora_inicio, slotDelDia.hora_fin);
}

// ─── Helpers ─────────────────────────────────────────────
// DAY_NAMES indexado por valor HIS: 1=Lun … 7=Dom (índice 0 vacío)
const DAY_NAMES   = ["", "Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const MONTH_NAMES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

function toDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function buildCalendar(year: number, month: number): (number|null)[] {
  const first = new Date(year, month, 1).getDay();
  const days  = new Date(year, month+1, 0).getDate();
  const cells: (number|null)[] = Array(first).fill(null);
  for (let d=1; d<=days; d++) cells.push(d);
  return cells;
}
function statusStyle(s: string) {
  if (s === "Confirmada") return "bg-green-100 text-green-700";
  if (s === "Pendiente")  return "bg-yellow-100 text-yellow-700";
  if (s === "Cancelada")  return "bg-red-100 text-red-700";
  return "bg-gray-100 text-gray-700";
}
function fmtDate(iso: string) {
  const [y,m,d] = iso.split("-").map(Number);
  return new Date(y,m-1,d).toLocaleDateString("es-BO",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
}

// ─── Modal ────────────────────────────────────────────────
function SchedulingModal({ correo, onClose, onSuccess }: { correo: string; onClose: ()=>void; onSuccess: ()=>void }) {
  const today = new Date();
  const [step, setStep]                     = useState<1|2|3>(1);
  const [doctors, setDoctors]               = useState<Doctor[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor|null>(null);
  const [calYear, setCalYear]               = useState(today.getFullYear());
  const [calMonth, setCalMonth]             = useState(today.getMonth());
  const [selectedDate, setSelectedDate]     = useState<Date|null>(null);
  const [doctorSlots, setDoctorSlots]       = useState<SlotBackend[]>([]);
  const [loadingSlots, setLoadingSlots]     = useState(false);
  const [selectedSlot, setSelectedSlot]     = useState<string|null>(null);
  const [motivo, setMotivo]                 = useState("");
  const [submitting, setSubmitting]         = useState(false);
  const [error, setError]                   = useState("");

  // Cargar lista de médicos con su disponibilidad completa
  useEffect(() => {
    fetch(`${API}/medicos/lista`)
      .then(r => r.json())
      .then(async (lista: Omit<Doctor,"diasDisponibles">[]) => {
        const enriched = await Promise.all(lista.map(async doc => {
          if (!doc.id) return { ...doc, diasDisponibles: [] };
          try {
            const r = await fetch(`${API}/medicos/${doc.id}/disponibilidad`);
            const data = await r.json();
            // Extraer dias_disponibles del array de slots
            const dias = Array.isArray(data) ? data.map((s: SlotBackend) => s.dia_semana) : [];
            return { ...doc, diasDisponibles: dias };
          } catch { return { ...doc, diasDisponibles: [] }; }
        }));
        setDoctors(enriched);
      })
      .catch(() => setError("No se pudo cargar la lista de médicos"))
      .finally(() => setLoadingDoctors(false));
  }, []);

  // Cargar slots completos del médico seleccionado
  useEffect(() => {
    if (!selectedDoctor?.id) {
      setDoctorSlots([]);
      return;
    }
    setLoadingSlots(true);
    fetch(`${API}/medicos/${selectedDoctor.id}/disponibilidad`)
      .then(r => r.json())
      .then((data: SlotBackend[]) => setDoctorSlots(Array.isArray(data) ? data : []))
      .catch(() => setDoctorSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [selectedDoctor]);

  // Generar turnos cuando se selecciona una fecha
  const getTurnosForDate = (fecha: Date): string[] => {
    return turnosParaFecha(doctorSlots, fecha);
  };

  const isDayAvailable = (day: number) => {
    if (!selectedDoctor) return false;
    const d = new Date(calYear, calMonth, day);
    if (d < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return false;
    // Convertir día JS (0=Dom) a día HIS (1=Lun, 7=Dom)
    const diaHIS = convertirDiaHIS(d.getDay());
    return selectedDoctor.diasDisponibles.includes(diaHIS);
  };

  const prevMonth = () => calMonth===0 ? (setCalMonth(11),setCalYear(y=>y-1)) : setCalMonth(m=>m-1);
  const nextMonth = () => calMonth===11? (setCalMonth(0), setCalYear(y=>y+1)) : setCalMonth(m=>m+1);

  const handleAgendarCita = async () => {
    if (!selectedDoctor || !selectedDate || !selectedSlot) {
      alert("Completa los datos de médico, fecha y hora.");
      return;
    }
    
    // Extraer el correo del paciente
    const correo = localStorage.getItem("email_paciente");
    
    // Validación Crítica: Si correo es nulo, mostrar alert y no permitir fetch
    if (!correo) {
      alert("Sesión expirada, por favor inicia sesión de nuevo");
      return;
    }

    // Construimos el body asegurando los tipos de datos
    const citaData = {
      correo_paciente: correo,
      id_medico: Number(selectedDoctor.id), // Forzamos que sea número
      fecha: toDateKey(selectedDate),
      hora: selectedSlot.substring(0, 5),    // Aseguramos formato HH:MM (sin segundos)
      motivo: motivo || "Consulta general"   // Si está vacío, mandamos texto
    };

    console.log("Enviando a FastAPI:", citaData);

    try {
      const res = await fetch(`${API}/citas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(citaData),
      });

      if (res.ok) {
        onSuccess();
        onClose();
      } else {
        const errorJson = await res.json();
        console.log("Detalle del error 422:", errorJson.detail);
        alert("Error de validación: Revisa la consola (F12)");
      }
    } catch (x) {
      alert("Error de conexión");
    }
  };

  const cells = buildCalendar(calYear, calMonth);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Agendar Cita</h2>
            <p className="text-sm text-gray-500">Paso {step} de 3 — {step===1?"Elige un médico":step===2?"Fecha y hora":"Confirma tu cita"}</p>
          </div>
          <button onClick={()=>{setSelectedDoctor(null); setSelectedDate(null); setSelectedSlot(null); setMotivo(''); onClose();}} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5"/></button>
        </div>

        <div className="p-6 space-y-5">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>}

          {/* PASO 1 */}
          {step===1 && (
            <div className="space-y-3">
              {loadingDoctors ? (
                <div className="flex items-center justify-center py-10 text-gray-400">
                  <Loader2 className="w-6 h-6 animate-spin mr-2"/>Cargando médicos...
                </div>
              ) : doctors.length===0 ? (
                <p className="text-center text-gray-400 py-8">No hay médicos disponibles.</p>
              ) : doctors.map(doc=>(
                <button key={doc.id} onClick={()=>{setSelectedDoctor(doc);setSelectedDate(null);setSelectedSlot(null);}}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selectedDoctor?.id===doc.id?"border-blue-500 bg-blue-50":"border-gray-200 hover:border-blue-300"}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-blue-600"/>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{doc.nombre}</p>
                      <p className="text-sm text-gray-500">{doc.especialidad}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {doc.diasDisponibles.length>0
                          ? `Días: ${doc.diasDisponibles.sort().map(d=>DAY_NAMES[d]).join(", ")}`
                          : <span className="text-red-400">Sin horarios cargados</span>}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
              <Button disabled={!selectedDoctor || selectedDoctor?.diasDisponibles?.length === 0} onClick={()=>setStep(2)} className="w-full bg-blue-600 hover:bg-blue-700">
                Continuar
              </Button>
            </div>
          )}

          {/* PASO 2 */}
          {step===2 && selectedDoctor && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <button onClick={prevMonth} className="p-1 rounded hover:bg-gray-100"><ChevronLeft className="w-5 h-5"/></button>
                <p className="font-semibold text-gray-800">{MONTH_NAMES[calMonth]} {calYear}</p>
                <button onClick={nextMonth} className="p-1 rounded hover:bg-gray-100"><ChevronRight className="w-5 h-5"/></button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {DAY_NAMES.map(d=><p key={d} className="text-xs text-gray-400 font-medium py-1">{d}</p>)}
                {cells.map((day,i)=>{
                  if (!day) return <div key={i}/>;
                  const av = isDayAvailable(day);
                  const dt = new Date(calYear,calMonth,day);
                  const sel= selectedDate?.toDateString()===dt.toDateString();
                  return (
                    <button key={i} disabled={!av} onClick={()=>{setSelectedDate(dt);setSelectedSlot(null);}}
                      className={`text-sm rounded-lg py-2 transition-all font-medium ${sel?"bg-blue-600 text-white":av?"bg-blue-50 text-blue-700 hover:bg-blue-100":"text-gray-300 cursor-not-allowed"}`}>
                      {day}
                    </button>
                  );
                })}
              </div>

              {selectedDate && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2 capitalize">
                    {selectedDate.toLocaleDateString("es-BO",{weekday:"long",day:"numeric",month:"long"})}
                  </p>
                  {loadingSlots ? (
                    <div className="flex items-center gap-2 text-gray-400 text-sm py-2">
                      <Loader2 className="w-4 h-4 animate-spin"/>Cargando horarios...
                    </div>
                  ) : (
                    <>
                      {(() => {
                        const turnos = getTurnosForDate(selectedDate);
                        return turnos.length === 0 ? (
                          <p className="text-sm text-gray-400">No hay horas disponibles para este día.</p>
                        ) : (
                          <div className="grid grid-cols-4 gap-2">
                            {turnos.map(slot => (
                              <button key={slot} onClick={() => setSelectedSlot(slot)}
                                className={`py-2 rounded-lg text-sm font-medium border transition-all ${selectedSlot === slot ? "bg-blue-600 text-white border-blue-600" : "bg-white border-gray-200 text-gray-700 hover:border-blue-400"}`}>
                                {slot}
                              </button>
                            ))}
                          </div>
                        );
                      })()}
                    </>
                  )}
                </div>
              )}

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">Motivo <span className="text-gray-400 font-normal">(opcional)</span></label>
                <textarea value={motivo} onChange={e=>setMotivo(e.target.value)} rows={2} placeholder="Ej: Control de presión..."
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm resize-none focus:outline-none focus:border-blue-400"/>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={()=>setStep(1)} className="flex-1">Volver</Button>
                <Button disabled={!selectedDate||!selectedSlot} onClick={()=>setStep(3)} className="flex-1 bg-blue-600 hover:bg-blue-700">Continuar</Button>
              </div>
            </div>
          )}

          {/* PASO 3 */}
          {step===3 && selectedDoctor && selectedDate && selectedSlot && (
            <div className="space-y-5">
              <div className="bg-blue-50 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600"/>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{selectedDoctor.nombre}</p>
                    <p className="text-sm text-gray-500">{selectedDoctor.especialidad}</p>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-blue-100">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Calendar className="w-4 h-4 text-blue-500"/>
                    <span className="capitalize">{fmtDate(toDateKey(selectedDate))}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-blue-500"/>
                    <span>{selectedSlot} hrs</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <MapPin className="w-4 h-4 text-blue-500"/>
                    <span>{selectedDoctor.consultorio}</span>
                  </div>
                  {motivo && <p className="text-sm text-gray-600 italic pt-1">"{motivo}"</p>}
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                Tu cita quedará en estado <strong>Pendiente</strong> hasta que el médico la confirme.
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={()=>setStep(2)} className="flex-1">Volver</Button>
                <Button disabled={submitting} onClick={handleAgendarCita} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  {submitting?<><Loader2 className="w-4 h-4 animate-spin mr-2"/>Guardando...</>:"Confirmar Solicitud"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Principal ────────────────────────────────────────────
export default function PatientAppointments() {
  const correo = localStorage.getItem("email_paciente") || localStorage.getItem("userEmail") || "";
  
  const [activeTab, setActiveTab] = useState<"upcoming"|"history">("upcoming");
  const [showModal, setShowModal] = useState(false);
  const [proximas, setProximas]   = useState<Appointment[]>([]);
  const [historial, setHistorial] = useState<Appointment[]>([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");

  useEffect(() => {
    fetchCitas();
  }, []);

  const fetchCitas = async (userEmail?: string) => {
    const email = userEmail || localStorage.getItem("email_paciente") || localStorage.getItem("userEmail");
    if (!email) {
      console.warn("Esperando por el correo del usuario...");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API}/citas/paciente/${encodeURIComponent(email)}`);
      if (response.status === 404) {
        console.error("La ruta no existe en el backend");
        return;
      }
      if (!response.ok) {
        throw new Error("Error al cargar citas");
      }
      const data = await response.json();
      setProximas(data.proximas || []);
      setHistorial(data.historial || []);
    } catch (error) {
      console.error("Error de conexión:", error);
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id: number) => {
    if (!confirm("¿Seguro que quieres cancelar esta cita?")) return;
    try {
      await fetch(`${API}/citas/${id}/estado`,{ method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({estado:"Cancelada"}) });
      fetchCitas();
    } catch { alert("No se pudo cancelar la cita"); }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {showModal && <SchedulingModal correo={correo} onClose={()=>setShowModal(false)} onSuccess={fetchCitas}/>}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mis Citas Médicas</h1>
          <p className="text-sm text-gray-500 mt-1">Gestiona tus citas médicas</p>
        </div>
        <Button onClick={()=>setShowModal(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2"/>Agendar Cita
        </Button>
      </div>

      <div className="flex gap-2">
        <Button onClick={()=>setActiveTab("upcoming")} className={`flex-1 ${activeTab==="upcoming"?"bg-blue-600 text-white hover:bg-blue-700":"bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"}`}>
          Próximas ({proximas.length})
        </Button>
        <Button onClick={()=>setActiveTab("history")} className={`flex-1 ${activeTab==="history"?"bg-blue-600 text-white hover:bg-blue-700":"bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"}`}>
          Historial ({historial.length})
        </Button>
      </div>

      {loading && <div className="flex items-center justify-center py-12 text-gray-400"><Loader2 className="w-6 h-6 animate-spin mr-2"/>Cargando citas...</div>}
      {error   && <p className="text-center text-red-500 py-4">{error}</p>}

      {!loading && activeTab==="upcoming" && (
        <div className="space-y-4">
          {proximas.length===0
            ? <Card><CardContent className="p-10 text-center text-gray-400">No tienes citas próximas.</CardContent></Card>
            : proximas.map(a=>(
              <Card key={a.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${a.status==="Confirmada"?"bg-green-100":"bg-blue-100"}`}>
                        <User className={`w-6 h-6 ${a.status==="Confirmada"?"text-green-600":"text-blue-600"}`}/>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-gray-900">{a.doctor}</p>
                        <p className="text-sm text-gray-500">{a.specialty}</p>
                      </div>
                    </div>
                    <Badge className={statusStyle(a.status)}>{a.status}</Badge>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-600 text-sm"><Calendar className="w-4 h-4"/><span className="capitalize">{fmtDate(a.date)}</span></div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm"><Clock className="w-4 h-4"/><span>{a.time}</span></div>
                    {a.location && <div className="flex items-center gap-2 text-gray-600 text-sm"><MapPin className="w-4 h-4"/><span>{a.location}</span></div>}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">Reagendar</Button>
                    <Button variant="outline" onClick={()=>handleCancel(a.id)} className="flex-1 text-red-600 border-red-200 hover:bg-red-50">Cancelar</Button>
                  </div>
                </CardContent>
              </Card>
          ))}
        </div>
      )}

      {!loading && activeTab==="history" && (
        <div className="space-y-4">
          {historial.length===0
            ? <Card><CardContent className="p-10 text-center text-gray-400">Sin historial de citas.</CardContent></Card>
            : historial.map(a=>(
              <Card key={a.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-gray-600"/>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-gray-900">{a.doctor}</p>
                        <p className="text-sm text-gray-500">{a.specialty}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1"><Calendar className="w-4 h-4"/><span className="capitalize">{fmtDate(a.date)}</span></div>
                          <div className="flex items-center gap-1"><Clock className="w-4 h-4"/><span>{a.time}</span></div>
                        </div>
                      </div>
                    </div>
                    <Badge className={statusStyle(a.status)}>{a.status}</Badge>
                  </div>
                </CardContent>
              </Card>
          ))}
        </div>
      )}
    </div>
  );
}