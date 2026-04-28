from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from typing import Optional
import hashlib
import datetime
from Apis.database import get_db

router = APIRouter(tags=["Pacientes"])

# ─────────────────────────────────────────
#  Modelos Pydantic
# ─────────────────────────────────────────

class NuevoPaciente(BaseModel):
    fullName:            str
    email:               EmailStr
    userType:            str
    role:                str
    birthDate:           str
    bloodType:           str
    address:             str
    ci:                  str
    complemento_ci:      Optional[str] = None
    genero:              Optional[str] = None
    telefono:            Optional[str] = None
    telefono_emergencia: Optional[str] = None
    password:            str
    photoUrl:            Optional[str] = None

class LoginRequest(BaseModel):
    email:    EmailStr
    password: str

class CambioPasswordRequest(BaseModel):
    email:        EmailStr
    new_password: str


# ─────────────────────────────────────────
#  Endpoints
# ─────────────────────────────────────────

@router.post("/pacientes")
def crear_paciente(data: NuevoPaciente, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            password_hash = hashlib.sha256(data.password.encode()).hexdigest()
            sql = """
                INSERT INTO paciente
                (nombre_completo, fecha_nacimiento, tipo_sangre, genero,
                 direccion, telefono, telefono_emergencia,
                 correo, tipo_usuario, rol_especifico, ci, complemento_ci,
                 password, requiere_cambio_password)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """
            cursor.execute(sql, (
                data.fullName,
                data.birthDate,
                data.bloodType,
                data.genero,
                data.address,
                data.telefono,
                data.telefono_emergencia,
                data.email,
                data.userType,
                data.role,
                data.ci,
                data.complemento_ci,
                password_hash,
                1
            ))
        db.commit()
        return {"mensaje": "Usuario creado. Entregar contraseña genérica al personal."}
    except Exception as e:
        db.rollback()
        print(f"Error en la base de datos: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/login")
def login(data: LoginRequest, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            cursor.execute(
                """SELECT password, requiere_cambio_password, nombre_completo,
                          ci, complemento_ci
                   FROM paciente WHERE correo = %s""",
                (data.email,)
            )
            usuario = cursor.fetchone()

        if usuario is None:
            raise HTTPException(status_code=401, detail="Credenciales incorrectas")

        password_hash = hashlib.sha256(data.password.encode()).hexdigest()
        if password_hash != usuario["password"]:
            raise HTTPException(status_code=401, detail="Credenciales incorrectas")

        return {
            "ok": True,
            "requiere_cambio_password": bool(usuario["requiere_cambio_password"]),
            "nombre": usuario["nombre_completo"],
            "CI": usuario["ci"],
            "complemento_ci": usuario["complemento_ci"]
        }

    except HTTPException:
        raise
    except Exception as e:
        print(f"Error en login: {e}")
        raise HTTPException(status_code=500, detail="Error interno del servidor")


@router.post("/actualizar-password")
def actualizar_password(data: CambioPasswordRequest, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            cursor.execute("SELECT id FROM paciente WHERE correo = %s", (data.email,))
            usuario = cursor.fetchone()

        if usuario is None:
            raise HTTPException(status_code=404, detail="Usuario no encontrado")

        nuevo_hash = hashlib.sha256(data.new_password.encode()).hexdigest()

        with db.cursor() as cursor:
            cursor.execute(
                "UPDATE paciente SET password = %s, requiere_cambio_password = 0 WHERE correo = %s",
                (nuevo_hash, data.email)
            )
        db.commit()
        return {"ok": True, "mensaje": "Contraseña actualizada correctamente"}

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"Error al actualizar contraseña: {e}")
        raise HTTPException(status_code=500, detail="Error interno del servidor")


@router.get("/paciente/perfil/{email}")
def obtener_perfil(email: str, db=Depends(get_db)):
    try:
        with db.cursor() as cursor:
            sql = """SELECT id, ci, complemento_ci, nombre_completo, fecha_nacimiento,
                            tipo_sangre, genero, telefono, telefono_emergencia,
                            direccion, correo, tipo_usuario
                     FROM paciente WHERE correo = %s"""
            cursor.execute(sql, (email,))
            usuario = cursor.fetchone()

        if usuario is None:
            raise HTTPException(status_code=404, detail="Paciente no encontrado")
        return usuario
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    