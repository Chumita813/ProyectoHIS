
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field
from typing import List
from datetime import datetime
from Apis.database import get_db

router = APIRouter(tags=["Historia Clínica"])


# ─────────────────────────────────────────
#  Modelos Pydantic
# ─────────────────────────────────────────

class Medicamento(BaseModel):
    """Un ítem de la lista de prescripción que irá a prescripcion_medica."""
    nombre: str = Field(..., description="Nombre del medicamento, dosis e indicaciones")


class RegistroHCE(BaseModel):
    """
    Payload completo que envía el frontend al guardar una consulta.

    Campos persistidos en historial_clinico:
      id_cita, id_paciente, id_medico, fecha_creacion (servidor), tratamientos

    Campos auxiliares:
      medicamentos → lista que se inserta en prescripcion_medica
    """
    id_cita:       int              = Field(..., description="ID de la cita")
    id_paciente:   int              = Field(..., description="ID del paciente")
    id_medico:     int              = Field(..., description="ID del médico")
    tratamientos:  str              = Field(..., description="Diagnóstico y notas clínicas")
    medicamentos:  List[Medicamento] = Field(default=[], description="Lista de prescripciones")


# ─────────────────────────────────────────
#  Endpoints
# ─────────────────────────────────────────

@router.post("/historia-clinica")
def crear_historia_clinica(datos: RegistroHCE, db=Depends(get_db)):
    """
    Transacción de 3 pasos (todo o nada):
      1. INSERT en historial_clinico          → obtiene id_historial
      2. INSERT en prescripcion_medica        → uno por cada medicamento (si hay)
      3. UPDATE cita SET estado = 'Atendida'

    Si cualquier paso falla → ROLLBACK completo.
    """
    try:
        fecha_ahora = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        with db.cursor() as cursor:

            # ── Paso 1: Insertar en historial_clinico ─────────────────────
            cursor.execute(
                """
                INSERT INTO historial_clinico
                    (id_cita, id_paciente, id_medico, fecha_creacion, tratamientos)
                VALUES (%s, %s, %s, %s, %s)
                """,
                (
                    datos.id_cita,
                    datos.id_paciente,
                    datos.id_medico,
                    fecha_ahora,
                    datos.tratamientos,
                )
            )
            id_historial = cursor.lastrowid   # FK necesaria para prescripcion_medica

            # ── Paso 2: Insertar prescripciones (solo si el médico agregó) ─
            if datos.medicamentos:
                valores_rx = [
                    (
                        datos.id_medico,
                        datos.id_paciente,
                        id_historial,
                        med.nombre,
                        fecha_ahora,
                    )
                    for med in datos.medicamentos
                ]
                cursor.executemany(
                    """
                    INSERT INTO prescripcion_medica
                        (id_medico, id_paciente, id_historial, medicamentos, fecha)
                    VALUES (%s, %s, %s, %s, %s)
                    """,
                    valores_rx,
                )

            # ── Paso 3: Marcar la cita como Atendida ──────────────────────
            cursor.execute(
                "UPDATE cita SET estado = 'Atendida' WHERE id = %s",
                (datos.id_cita,)
            )
            if cursor.rowcount == 0:
                # La cita no existe → forzamos rollback con excepción
                raise Exception(f"No se encontró la cita con id={datos.id_cita}")

        db.commit()
        return {
            "ok":           True,
            "id_historial": id_historial,
            "recetas":      len(datos.medicamentos),
            "mensaje":      "Historia clínica y prescripciones registradas. Cita marcada como Atendida.",
        }

    except Exception as e:
        db.rollback()
        print(f"[HCE] Error en transacción: {e}")
        raise HTTPException(status_code=500, detail=str(e))