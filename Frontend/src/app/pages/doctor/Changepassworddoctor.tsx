import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { ShieldCheck, Lock, Eye, EyeOff, ArrowLeft, Mail, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

type PasswordStrength = "weak" | "fair" | "strong";

const getPasswordStrength = (password: string): PasswordStrength => {
  if (password.length < 8) return "weak";
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
  const score = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  if (score >= 3) return "strong";
  if (score >= 2) return "fair";
  return "weak";
};

const strengthConfig: Record<PasswordStrength, { label: string; color: string; barColor: string; width: string }> = {
  weak:   { label: "Débil",   color: "text-red-500",    barColor: "bg-red-400",    width: "w-1/3" },
  fair:   { label: "Regular", color: "text-yellow-500", barColor: "bg-yellow-400", width: "w-2/3" },
  strong: { label: "Fuerte",  color: "text-green-600",  barColor: "bg-green-500",  width: "w-full" },
};

export default function ChangePasswordDoctor() {
  const navigate = useNavigate();
  const location = useLocation();

  // Email viene del estado de navegación desde DoctorLogin
  const email: string = (location.state as { email?: string })?.email ?? "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const MIN_LENGTH = 8;
  const strength = getPasswordStrength(newPassword);
  const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;
  const isValid = newPassword.length >= MIN_LENGTH && passwordsMatch;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/medicos/actualizar-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, new_password: newPassword }),
      });

      if (!response.ok) {
        const body = await response.json();
        setError(body.detail ?? "No se pudo actualizar la contraseña.");
        return;
      }

      setSuccess(true);
      // Redirigir al portal del médico tras un breve mensaje de éxito
      setTimeout(() => navigate("/doctor"), 1800);
    } catch {
      setError("No se pudo conectar con el servidor. ¿Está corriendo la API?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Panel izquierdo (verde, igual que DoctorLogin) ── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-green-600 to-green-800">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1655313719493-16ebe4906441?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBoZWFsdGhjYXJlJTIwc3RldGhvc2NvcGV8ZW58MXx8fHwxNzczOTI4MTEzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Doctor"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center p-12 text-white">
          <ShieldCheck className="w-16 h-16 mb-6" />
          <h1 className="text-4xl mb-4">Seguridad de Cuenta</h1>
          <p className="text-xl mb-8">Establece tu contraseña personal</p>
          <ul className="space-y-3">
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>Mínimo 8 caracteres</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>Combina mayúsculas y minúsculas</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>Incluye números y símbolos</span>
            </li>
            <li className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span>No compartas tu contraseña con nadie</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Panel derecho ── */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <Button
            variant="ghost"
            onClick={() => navigate("/doctor/login")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio de sesión
          </Button>

          <Card className="shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Cambio de Contraseña</CardTitle>
              <CardDescription>
                Por seguridad, debes establecer una contraseña personal antes de continuar.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* ── Banner de éxito ── */}
                {success && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-sm text-green-700">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    Contraseña actualizada. Redirigiendo…
                  </div>
                )}

                {/* ── Banner de error ── */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
                    {error}
                  </div>
                )}

                {/* ── Cuenta (solo lectura) ── */}
                <div className="space-y-2">
                  <Label htmlFor="email">Cuenta</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      disabled
                      className="pl-10 bg-gray-100 text-gray-500 cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-400">
                    Estás cambiando la contraseña de esta cuenta médica institucional.
                  </p>
                </div>

                {/* ── Nueva contraseña ── */}
                <div className="space-y-2">
                  <Label htmlFor="newPassword">Nueva Contraseña</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="newPassword"
                      type={showNew ? "text" : "password"}
                      placeholder="Mínimo 8 caracteres"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Medidor de seguridad */}
                  {newPassword.length > 0 && (
                    <div className="space-y-1">
                      <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${strengthConfig[strength].barColor} ${strengthConfig[strength].width}`}
                        />
                      </div>
                      <p className={`text-xs font-medium ${strengthConfig[strength].color}`}>
                        Seguridad: {strengthConfig[strength].label}
                      </p>
                    </div>
                  )}

                  {newPassword.length > 0 && newPassword.length < MIN_LENGTH && (
                    <p className="text-xs text-red-500">
                      La contraseña debe tener al menos {MIN_LENGTH} caracteres.
                    </p>
                  )}
                </div>

                {/* ── Confirmar contraseña ── */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Repite la nueva contraseña"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {/* Indicador de coincidencia */}
                  {confirmPassword.length > 0 && (
                    <p className={`text-xs flex items-center gap-1 ${passwordsMatch ? "text-green-600" : "text-red-500"}`}>
                      {passwordsMatch
                        ? <><CheckCircle className="w-3.5 h-3.5" /> Las contraseñas coinciden</>
                        : <><XCircle className="w-3.5 h-3.5" /> Las contraseñas no coinciden</>
                      }
                    </p>
                  )}
                </div>

                {/* ── Enviar ── */}
                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={!isValid || isLoading || success}
                >
                  {isLoading ? "Guardando…" : "Establecer Nueva Contraseña"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}