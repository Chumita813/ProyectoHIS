import { Users, Search, CheckCircle, XCircle, Clock, Calendar, ChevronRight, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { useState, useEffect } from "react";
import DoctorMedicalHistory from "./DoctorMedicalHistory";

interface PendingRequest {
  id:              number;
  nombre_paciente: string;
  edad:            number;
  fecha:           string;
  hora:            string;
  motivo:          string;
  especialidad:    string;
}

interface Patient {
  id:              number;
  id_paciente:     number;   // ✅ ya viene del backend corregido
  nombre_paciente: string;   // ← antes era nombre_completo
  edad:            number;
  fecha:           string;   // ← antes era ultima_visita
  hora:            string;
  estado:          string;
  especialidad:    string;
}

const API = "http://localhost:8000";

function fmtDate(iso: string) {
  const [y,m,d] = iso.split("-").map(Number);
  return new Date(y,m-1,d).toLocaleDateString("es-BO",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
}

export default function DoctorPatients() {
  const idMedico = parseInt(localStorage.getItem("idMedico") || "0", 10);
  
  const [activeTab, setActiveTab]           = useState<"requests"|"patients">("requests");
  const [search, setSearch]                 = useState("");
  const [requests, setRequests]             = useState<PendingRequest[]>([]);
  const [patients, setPatients]             = useState<Patient[]>([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState("");
  const [processing, setProcessing]         = useState<number|null>(null);
  const [actionFeedback, setActionFeedback] = useState<{id:number; action:"Confirmada"|"Cancelada"}|null>(null);
  const [citaSeleccionada, setCitaSeleccionada] = useState<any>(null);
  
  const fetchData = () => {
    setLoading(true); setError("");
    fetch(`${API}/citas/medico/${idMedico}`)
      .then(r=>{ if(!r.ok) throw new Error("Error al cargar datos"); return r.json(); })
      .then(data=>{
        setRequests(data.pendientes || []);
        setPatients(data.pacientes  || []);
      })
      .catch(e=>setError(e.message))
      .finally(()=>setLoading(false));
  };

  useEffect(()=>{ fetchData(); },[idMedico]);

  const handleAction = async (id: number, action: "Confirmada"|"Cancelada") => {
    setProcessing(id);
    setActionFeedback({ id, action });
    try {
      const res = await fetch(`${API}/citas/${id}/estado`,{
        method: "PATCH",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ estado: action }),
      });
      if (!res.ok) throw new Error("Error al actualizar");
      setTimeout(()=>{
        setRequests(prev=>prev.filter(r=>r.id!==id));
        setActionFeedback(null);
        setProcessing(null);
        if (action==="Confirmada") fetchData();
      }, 800);
    } catch {
      alert("No se pudo actualizar el estado de la cita");
      setProcessing(null);
      setActionFeedback(null);
    }
  };

  const filteredPatients = patients.filter(p=>
    p.nombre_paciente.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl">
      {citaSeleccionada ? (
        <DoctorMedicalHistory
          citaActiva={citaSeleccionada}
          onVolver={() => {
            setCitaSeleccionada(null);
            fetchData();
          }}
        />
      ) : (
      <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Portal Médico</h2>
          <p className="text-sm text-gray-500 mt-1">Gestiona solicitudes y pacientes</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={()=>setActiveTab("requests")}
          className={`flex-1 relative ${activeTab==="requests"?"bg-blue-600 text-white hover:bg-blue-700":"bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"}`}
        >
          Solicitudes Pendientes
          {requests.length>0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {requests.length}
            </span>
          )}
        </Button>
        <Button
          onClick={()=>setActiveTab("patients")}
          className={`flex-1 ${activeTab==="patients"?"bg-blue-600 text-white hover:bg-blue-700":"bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"}`}
        >
          Mis Pacientes ({patients.length})
        </Button>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12 text-gray-400">
          <Loader2 className="w-6 h-6 animate-spin mr-2"/>Cargando...
        </div>
      )}
      {error && <p className="text-center text-red-500 py-4">{error}</p>}

      {!loading && activeTab==="requests" && (
        <div className="space-y-4">
          {requests.length===0 ? (
            <Card>
              <CardContent className="p-10 text-center text-gray-400">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-400"/>
                <p className="font-medium">Sin solicitudes pendientes</p>
                <p className="text-sm mt-1">Todas las citas han sido gestionadas</p>
              </CardContent>
            </Card>
          ) : requests.map(req=>{
            const isFading   = actionFeedback?.id===req.id;
            const fadeAction = actionFeedback?.action;
            return (
              <Card key={req.id} className={`transition-all duration-500 ${isFading?(fadeAction==="Confirmada"?"border-green-400 bg-green-50":"border-red-300 bg-red-50"):"border-gray-200"}`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600"/>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-gray-900">{req.nombre_paciente}</p>
                        <p className="text-sm text-gray-500">{req.edad} años · {req.especialidad}</p>
                      </div>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-700">
                      <Clock className="w-3 h-3 mr-1"/>Pendiente
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Calendar className="w-4 h-4 text-blue-500"/>
                      <span className="capitalize">{fmtDate(req.fecha)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Clock className="w-4 h-4 text-blue-500"/>
                      <span>{req.hora} hrs</span>
                    </div>
                    {req.motivo && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm md:col-span-2">
                        <ChevronRight className="w-4 h-4 text-blue-500"/>
                        <span><strong>Motivo:</strong> {req.motivo}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={()=>handleAction(req.id,"Confirmada")}
                      disabled={processing===req.id}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      {processing===req.id && actionFeedback?.action==="Confirmada"
                        ? <Loader2 className="w-4 h-4 animate-spin mr-2"/>
                        : <CheckCircle className="w-4 h-4 mr-2"/>}
                      Aceptar Cita
                    </Button>
                    <Button
                      onClick={()=>handleAction(req.id,"Cancelada")}
                      disabled={processing===req.id}
                      variant="outline"
                      className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <XCircle className="w-4 h-4 mr-2"/>Rechazar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {!loading && activeTab==="patients" && (
        <div className="space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400"/>
            <Input placeholder="Buscar paciente..." className="pl-10" value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>

          <div className="grid gap-4">
            {filteredPatients.length===0 ? (
              <p className="text-center text-gray-400 py-6">
                {patients.length===0?"Aún no tienes pacientes con citas confirmadas.":"No se encontraron pacientes."}
              </p>
            ) : filteredPatients.map(p=>(
              <Card key={p.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-green-600"/>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{p.nombre_paciente}</CardTitle>
                        <p className="text-sm text-gray-600">{p.edad} años</p>
                      </div>
                    </div>
                    <Button
                      variant="default"
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => setCitaSeleccionada({
                        id_cita:         p.id,
                        id_paciente:     p.id_paciente,
                        id_medico:       idMedico,
                        nombre_paciente: p.nombre_paciente,
                        motivo:          "Consulta General",
                      })}
                    >
                      Atender
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Última visita: {p.fecha}</span>
                    <span className={`px-2 py-1 rounded text-xs ${p.estado==="Activo"?"bg-green-100 text-green-700":"bg-yellow-100 text-yellow-700"}`}>
                      {p.estado}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
}