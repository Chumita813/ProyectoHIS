from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from Apis.routers import paciente, medico, citas, HCE  # Importar el router de HCE

app = FastAPI(title="HIS San Andrés API")

app.add_middleware(
    CORSMiddleware,
    # Cambia esto a ["*"] para pruebas locales, evita problemas de bloqueo
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)
# Registrar rutas de pacientes
app.include_router(paciente.router)
app.include_router(medico.router)
app.include_router(citas.router) # <-- ¡IMPORTANTE! Agregar esta línea
app.include_router(HCE.router)   # <-- ¡IMPORTANTE! Agregar esta línea

@app.get("/")
def home():
    return {"mensaje": "API del HIS San Andrés funcionando"}