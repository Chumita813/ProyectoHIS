"""
pagos.py — Módulo de Pagos
Hospital San Andrés

Tabla: pago (id, id_cita, id_paciente, monto, metodo_pago, estado_pago, fecha_pago)
Acción secundaria: actualiza cita.estado → 'Confirmada' al completar el pago.
"""

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, Field
from typing import Literal
from datetime import datetime
from Apis.database import get_db

router = APIRouter(tags=["Pagos"])


# ─────────────────────────────────────────
#  Modelos Pydantic
# ─────────────────────────────────────────

class NuevoPago(BaseModel):
    id_cita:     int                                    = Field(..., description="ID de la cita a pagar")
    id_paciente: int                                    = Field(..., description="ID del paciente")
    monto:       float                                  = Field(..., description="Monto en Bs.")
    metodo_pago: Literal["EFECTIVO", "TARJETA", "QR"]  = Field(..., description="Método de pago")


# ─────────────────────────────────────────
#  Endpoints
# ─────────────────────────────────────────

@router.post("/pagos")
def registrar_pago(datos: NuevoPago, db=Depends(get_db)):
    """
    Transacción de 2 pasos:
      1. INSERT en pago con estado_pago = 'COMPLETADO'
      2. UPDATE cita SET estado = 'Confirmada'
    Si algo falla → ROLLBACK completo.
    """
    try:
        fecha_ahora = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        with db.cursor() as cursor:

            # ── 1. Verificar que la cita existe ───────────────────────────
            cursor.execute("SELECT id, estado FROM cita WHERE id = %s", (datos.id_cita,))
            cita = cursor.fetchone()
            if not cita:
                raise HTTPException(status_code=404, detail=f"Cita {datos.id_cita} no encontrada")

            # ── 2. Insertar pago ──────────────────────────────────────────
            cursor.execute(
                """
                INSERT INTO pago
                    (id_cita, id_paciente, monto, metodo_pago, estado_pago, fecha_pago)
                VALUES (%s, %s, %s, %s, 'COMPLETADO', %s)
                """,
                (datos.id_cita, datos.id_paciente, datos.monto, datos.metodo_pago, fecha_ahora)
            )
            id_pago = cursor.lastrowid

            # ── 3. Actualizar estado de la cita a Confirmada ──────────────
            cursor.execute(
                "UPDATE cita SET estado = 'Confirmada' WHERE id = %s",
                (datos.id_cita,)
            )

        db.commit()
        return {
            "ok":       True,
            "id_pago":  id_pago,
            "mensaje":  f"Pago de Bs. {datos.monto} registrado correctamente.",
        }

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"[Pagos] Error en transacción: {e}")
        raise HTTPException(status_code=500, detail=str(e))
