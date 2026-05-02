from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from typing import Optional
from typing import List
import hashlib
from Apis.database import get_db
 
router = APIRouter(tags=["Médicos"])
 
# ─────────────────────────────────────────
#  Modelos Pydantic
# ─────────────────────────────────────────
 
class NuevoMedico(BaseModel):
    fullName:            str
    email:               EmailStr
    userType:            str
    role:                str
    birthDate:           str
    bloodType:           str       # no existe en tabla medico, se ignora
    address:             str
    ci:                  str
    complemento_ci:      Optional[str] = None
    genero:              Optional[str] = None
    telefono:            Optional[str] = None
    telefono_emergencia: Optional[str] = None
    especialidad:        Optional[str] = None
    consultorio:         Optional[str] = None
    password:            str
    photoUrl:            Optional[str] = None
 
class LoginMedicoRequest(BaseModel):
    email:    EmailStr
    password: str
 
class CambioPasswordMedicoRequest(BaseModel):
    email:        EmailStr
    new_password: str

class SlotDisponibilidad(BaseModel):
    dia_semana: int          # 1=Lunes … 7=Domingo
    hora_inicio: str         # "HH:MM"
    hora_fin: str            # "HH:MM"
 
class DisponibilidadRequest(BaseModel):
    horarios: List[SlotDisponibilidad]
 
 
# ─────────────────────────────────────────
#  Endpoints
# ─────────────────────────────────────────
 
@router.post("/medicos")
def crear_medico(data: NuevoMedico, db=Depends(get_db)):
    try:
        partes       = data.fullName.strip().split(" ", 1)
        nombre       = partes[0]
        apellido     = partes[1] if len(partes) > 1 else ""
        especialidad = data.especialidad or data.role
 
        with db.cursor() as cursor:
            password_hash = hashlib.sha256(data.password.encode()).hexdigest()
            sql = """
                INSERT INTO medico
                (ci, complemento_ci, nombre, apellido, fecha_nacimiento,
                 genero, telefono, telefono_emergencia, direccion,
                 correo, especialidad, consultorio,
                 estado, activo, password, requiere_cambio_password)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """
            cursor.execute(sql, (
                data.ci,
                data.complemento_ci,
                nombre,
                apellido,
                data.birthDate,
                data.genero,
                data.telefono,
                data.telefono_emergencia,
                data.address,
                data.email,
                especialidad,
                data.consultorio or "Consultorio 1",
                "activo",
                1,
                password_hash,
                1
            ))
        db.commit()
        return {"mensaje": "Médico creado. Entregar contraseña genérica al personal."}
    except Exception as e:
        db.rollback()
        print(f"Error al crear médico: {e}")
        raise HTTPException(status_code=500, detail=str(e))
 
 
@router.post("/medicos/login")
def login_medico(data: LoginMedicoRequest, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """SELECT password, requiere_cambio_password, nombre, apellido,
                          ci, complemento_ci
                   FROM medico WHERE correo = %s AND activo = 1""",
                (data.email,)
            )
            medico = cursor.fetchone()
 
        if medico is None:
            raise HTTPException(status_code=401, detail="Credenciales incorrectas")
 
        password_hash = hashlib.sha256(data.password.encode()).hexdigest()
        if password_hash != medico["password"]:
            raise HTTPException(status_code=401, detail="Credenciales incorrectas")
 
        return {
            "ok": True,
            "requiere_cambio_password": bool(medico["requiere_cambio_password"]),
            "nombre": f"{medico['nombre']} {medico['apellido']}",
            "CI": medico["ci"],
            "complemento_ci": medico["complemento_ci"]
        }
 
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error en login médico: {e}")
        raise HTTPException(status_code=500, detail="Error interno del servidor")
 
 
@router.post("/medicos/actualizar-password")
def actualizar_password_medico(data: CambioPasswordMedicoRequest, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id FROM medico WHERE correo = %s", (data.email,))
            medico = cursor.fetchone()
 
        if medico is None:
            raise HTTPException(status_code=404, detail="Médico no encontrado")
 
        nuevo_hash = hashlib.sha256(data.new_password.encode()).hexdigest()
 
        with db.cursor() as cursor:
            cursor.execute(
                "UPDATE medico SET password = %s, requiere_cambio_password = 0 WHERE correo = %s",
                (nuevo_hash, data.email)
            )
        db.commit()
        return {"ok": True, "mensaje": "Contraseña actualizada correctamente"}
 
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"Error al actualizar contraseña médico: {e}")
        raise HTTPException(status_code=500, detail="Error interno del servidor")
 
 
@router.get("/medicos/perfil/{email}")
def obtener_perfil_medico(email: str, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            sql = """SELECT id, ci, complemento_ci, nombre, apellido,
                            fecha_nacimiento, genero, telefono, telefono_emergencia,
                            direccion, correo, especialidad,
                            consultorio, estado, activo
                     FROM medico WHERE correo = %s"""
            cursor.execute(sql, (email,))
            medico = cursor.fetchone()

        if medico is None:
            raise HTTPException(status_code=404, detail="Médico no encontrado")
        return medico
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/medicos/lista")
def listar_medicos_agendamiento(db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            # Seleccionamos solo lo necesario para el agendamiento
            sql = "SELECT id, nombre, especialidad, consultorio FROM medico WHERE activo = 1"
            cursor.execute(sql)
            medicos = cursor.fetchall()
            return medicos
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail="Error al obtener médicos") 
    
@router.get("/medicos/{id_medico}/disponibilidad")
def obtener_disponibilidad(id_medico: int, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            # Quitamos 'id' de la lista de columnas seleccionadas
            sql = "SELECT dia_semana, hora_inicio, hora_fin FROM disponibilidad_medica WHERE id_medico = %s AND activo = 1"
            cursor.execute(sql, (id_medico,))
            res = cursor.fetchall()
            
            # Convertimos los objetos de tiempo a string para evitar errores de JSON
            for row in res:
                row['hora_inicio'] = str(row['hora_inicio'])
                row['hora_fin'] = str(row['hora_fin'])
            return res
    except Exception as e:
        print(f"Error en disponibilidad: {e}") # Esto te imprimirá el error real en la consola
        raise HTTPException(status_code=500, detail=str(e))
    
@router.post("/medicos/{id_medico}/disponibilidad")
def guardar_disponibilidad(
    id_medico: int,
    data: DisponibilidadRequest,
    db=Depends(get_db)
):
    """
    Reemplaza TODOS los horarios del médico.
    Primero desactiva los existentes y luego inserta los nuevos.
    """
    try:
        with db.cursor() as cursor:
            # 1. Desactivar (soft-delete) los horarios anteriores
            cursor.execute(
                "UPDATE disponibilidad_medica SET activo = 0 WHERE id_medico = %s",
                (id_medico,)
            )
 
            # 2. Insertar los nuevos horarios
            if data.horarios:
                sql_insert = """
                    INSERT INTO disponibilidad_medica
                        (id_medico, dia_semana, hora_inicio, hora_fin, activo)
                    VALUES (%s, %s, %s, %s, 1)
                """
                valores = [
                    (id_medico, h.dia_semana, h.hora_inicio, h.hora_fin)
                    for h in data.horarios
                ]
                cursor.executemany(sql_insert, valores)
 
        db.commit()
        return {
            "ok": True,
            "mensaje": f"Agenda guardada: {len(data.horarios)} día(s) configurado(s)."
        }
 
    except Exception as e:
        db.rollback()
        print(f"Error al guardar disponibilidad: {e}")
        raise HTTPException(status_code=500, detail=str(e))