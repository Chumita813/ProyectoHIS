from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from typing import Optional
import hashlib
import datetime
from Apis.database import get_db

router = APIRouter(tags=["Citas"])

# ─────────────────────────────────────────
#  Modelos Pydantic
# ─────────────────────────────────────────
class NuevaCita(BaseModel):
    correo_paciente: EmailStr
    id_medico:       int
    fecha:           str  # Formato 'YYYY-MM-DD'
    hora:            str  # Formato 'HH:MM'
    motivo:          Optional[str] = ""

class AccionCita(BaseModel):
    estado: str

# Para CREAR la agendación (Lo que usa el Paciente)
@router.post("/citas")
def crear_cita(data: NuevaCita, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            # 1. Obtener id_paciente
            cursor.execute("SELECT id FROM paciente WHERE correo = %s", (data.correo_paciente,))
            paciente = cursor.fetchone()
            if not paciente:
                raise HTTPException(status_code=404, detail="Paciente no encontrado")
            
            id_paciente = paciente["id"]
            fecha_hora_combinada = f"{data.fecha} {data.hora}:00"
            
            sql = """INSERT INTO cita (id_paciente, id_medico, fecha_hora, motivo, estado, ubicacion, metodo_cita) 
                     VALUES (%s, %s, %s, %s, 'Pendiente', 'Consultorio', 'Presencial')"""
            
            cursor.execute(sql, (id_paciente, data.id_medico, fecha_hora_combinada, data.motivo))
            
        db.commit()
        return {"ok": True, "mensaje": "Cita creada con éxito"}
    except Exception as e:
        db.rollback()
        print(f"Error en DB: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/citas/paciente/{email}")
def obtener_citas_paciente(email: str, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            sql = """
                SELECT 
                    c.id, 
                    m.nombre as doctor, 
                    m.especialidad as specialty, 
                    DATE(c.fecha_hora) as date, 
                    TIME_FORMAT(c.fecha_hora, '%%H:%%i') as time, 
                    c.ubicacion as location, 
                    c.motivo, 
                    c.estado as status
                FROM cita c
                JOIN medico m ON c.id_medico = m.id
                JOIN paciente p ON c.id_paciente = p.id
                WHERE p.correo = %s
                ORDER BY c.fecha_hora ASC
            """
            cursor.execute(sql, (email,))
            citas = cursor.fetchall()

            for cita in citas:
                cita["date"] = str(cita["date"])
                cita["time"] = str(cita["time"])

            hoy = str(datetime.date.today())
            proximas = [c for c in citas if c["date"] >= hoy]
            historial = [c for c in citas if c["date"] < hoy]

            return {"proximas": proximas, "historial": historial}
    except Exception as e:
        print(f"Error en GET: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.patch("/citas/{id_cita}/estado")
def actualizar_estado_cita(id_cita: int, data: AccionCita, db=Depends(get_db)):
    if data.estado not in ("Confirmada", "Cancelada"):
        raise HTTPException(status_code=400, detail="Estado debe ser 'Confirmada' o 'Cancelada'")
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "UPDATE cita SET estado = %s WHERE id = %s",
                (data.estado, id_cita)
            )
            if cursor.rowcount == 0:
                raise HTTPException(status_code=404, detail="Cita no encontrada")
        db.commit()
        return {"ok": True, "estado": data.estado}
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/citas/medico/{id_medico}")
def obtener_citas_medico(id_medico: int, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            sql = """
                SELECT 
                    c.id,
                    c.id_paciente,                              -- ✅ AÑADIDO: necesario para HCE
                    p.nombre_completo   AS nombre_paciente,
                    TIMESTAMPDIFF(YEAR, p.fecha_nacimiento, CURDATE()) AS edad,
                    DATE(c.fecha_hora)                          AS fecha, 
                    TIME_FORMAT(c.fecha_hora, '%%H:%%i')        AS hora, 
                    c.motivo, 
                    c.estado,
                    m.especialidad
                FROM cita c
                JOIN paciente p ON c.id_paciente = p.id
                JOIN medico  m ON c.id_medico    = m.id
                WHERE c.id_medico = %s
                ORDER BY c.fecha_hora ASC
            """
            cursor.execute(sql, (id_medico,))
            citas = cursor.fetchall()

        for cita in citas:
            cita["fecha"] = str(cita["fecha"])
            cita["hora"]  = str(cita["hora"])

        pendientes  = [c for c in citas if c["estado"] == "Pendiente"]
        confirmadas = [c for c in citas if c["estado"] == "Confirmada"]

        return {"pendientes": pendientes, "pacientes": confirmadas}

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))