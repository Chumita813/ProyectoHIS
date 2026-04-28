import { useState } from "react";
import { X, Upload, Eye, EyeOff, RefreshCw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface NewUserModalProps {
  open: boolean;
  onClose: () => void;
}

const generateRandomPassword = (): string => {
  const length = 12;
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
};

export default function NewUserModal({ open, onClose }: NewUserModalProps) {
  const [showPassword, setShowPassword]   = useState(false);
  const [photoPreview, setPhotoPreview]   = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName:             "",
    email:                "",
    userType:             "",
    role:                 "",
    address:              "",
    bloodType:            "",
    birthDate:            "",
    ci:                   "",
    complemento_ci:       "",
    genero:               "",
    telefono:             "",
    telefono_emergencia:  "",
    password:             generateRandomPassword(),
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGeneratePassword = () =>
    setFormData((prev) => ({ ...prev, password: generateRandomPassword() }));

  const handleCopyPassword = () =>
    navigator.clipboard.writeText(formData.password);

  const handleChange = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // Al cambiar tipo de usuario: si es paciente el rol se fija automáticamente
  const handleUserTypeChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      userType: value,
      role: value === "paciente" ? "Paciente" : "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const endpoint = formData.userType === "medico" ? "/medicos" : "/pacientes";

    try {
      const response = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName:            formData.fullName,
          email:               formData.email,
          userType:            formData.userType,
          role:                formData.role,
          birthDate:           formData.birthDate,
          bloodType:           formData.bloodType,
          address:             formData.address,
          ci:                  formData.ci,
          complemento_ci:      formData.complemento_ci,
          genero:              formData.genero,
          telefono:            formData.telefono,
          telefono_emergencia: formData.telefono_emergencia,
          password:            formData.password,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert("Error: " + error.detail);
        return;
      }

      const result = await response.json();
      alert("✓ " + result.mensaje);
      onClose();
    } catch {
      alert("No se pudo conectar con el servidor. ¿Está corriendo la API?");
    }
  };

  const doctorRoles = ["Médico General", "Médico Especialista", "Cirujano", "Residente", "Interno"];
  const isMedico    = formData.userType === "medico";
  const isPaciente  = formData.userType === "paciente";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gray-900">Nuevo Usuario</DialogTitle>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Nombre completo */}
            <div className="md:col-span-2">
              <Label htmlFor="fullName" className="text-gray-700">Nombre Completo *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                placeholder="Ej: Juan Carlos Pérez García"
                required
                className="mt-1.5"
              />
            </div>

            {/* Correo */}
            <div className="md:col-span-2">
              <Label htmlFor="email" className="text-gray-700">Correo Institucional *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="usuario@hospitalsanandres.com"
                required
                className="mt-1.5"
              />
            </div>

            {/* CI + Complemento */}
            <div>
              <Label htmlFor="ci" className="text-gray-700">Cédula de Identidad (CI) *</Label>
              <Input
                id="ci"
                value={formData.ci}
                onChange={(e) => handleChange("ci", e.target.value)}
                placeholder="Ej: 12345678"
                required
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="complemento_ci" className="text-gray-700">Complemento CI</Label>
              <Input
                id="complemento_ci"
                value={formData.complemento_ci}
                onChange={(e) => handleChange("complemento_ci", e.target.value)}
                placeholder="Ej: 1A (opcional)"
                className="mt-1.5"
              />
            </div>

            {/* Tipo de usuario */}
            <div>
              <Label className="text-gray-700">Tipo de Usuario *</Label>
              <Select value={formData.userType} onValueChange={handleUserTypeChange}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Seleccione tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paciente">Paciente</SelectItem>
                  <SelectItem value="medico">Médico</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Rol — solo visible para médicos */}
            {isMedico && (
              <div>
                <Label className="text-gray-700">Especialidad / Rol *</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) => handleChange("role", value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Seleccione rol" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctorRoles.map((role) => (
                      <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Paciente: indicador de rol fijo (no editable) */}
            {isPaciente && (
              <div>
                <Label className="text-gray-700">Rol</Label>
                <Input
                  value="Paciente"
                  readOnly
                  className="mt-1.5 bg-gray-50 text-gray-500 cursor-not-allowed"
                />
              </div>
            )}

            {/* Género */}
            <div>
              <Label className="text-gray-700">Género *</Label>
              <Select value={formData.genero} onValueChange={(value) => handleChange("genero", value)}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Seleccione género" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Masculino">Masculino</SelectItem>
                  <SelectItem value="Femenino">Femenino</SelectItem>
                  <SelectItem value="Otro">Otro</SelectItem>
                  <SelectItem value="Prefiero no decir">Prefiero no decir</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Fecha de nacimiento */}
            <div>
              <Label htmlFor="birthDate" className="text-gray-700">Fecha de Nacimiento *</Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => handleChange("birthDate", e.target.value)}
                required
                className="mt-1.5"
              />
            </div>

            {/* Tipo de sangre — solo pacientes */}
            {isPaciente && (
              <div>
                <Label className="text-gray-700">Tipo de Sangre *</Label>
                <Select
                  value={formData.bloodType}
                  onValueChange={(value) => handleChange("bloodType", value)}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Seleccione tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Teléfono principal */}
            <div>
              <Label htmlFor="telefono" className="text-gray-700">
                Teléfono Principal *
              </Label>
              <Input
                id="telefono"
                type="tel"
                value={formData.telefono}
                onChange={(e) => handleChange("telefono", e.target.value)}
                placeholder="Ej: 70012345"
                required
                className="mt-1.5"
              />
            </div>

            {/* Teléfono de emergencia */}
            <div>
              <Label htmlFor="telefono_emergencia" className="text-gray-700">
                Teléfono de Emergencia *
              </Label>
              <Input
                id="telefono_emergencia"
                type="tel"
                value={formData.telefono_emergencia}
                onChange={(e) => handleChange("telefono_emergencia", e.target.value)}
                placeholder="Ej: 71198765"
                required
                className="mt-1.5"
              />
            </div>

            {/* Dirección */}
            <div className="md:col-span-2">
              <Label htmlFor="address" className="text-gray-700">Dirección *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="Calle, número, colonia, ciudad"
                required
                className="mt-1.5"
              />
            </div>

            {/* Foto de perfil */}
            <div className="md:col-span-2">
              <Label htmlFor="photo" className="text-gray-700">Foto de Perfil</Label>
              <div className="mt-1.5 flex items-center gap-4">
                {photoPreview ? (
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200">
                    <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border-2 border-gray-200">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <label
                  htmlFor="photo"
                  className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Seleccionar foto
                </label>
                <input id="photo" type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              </div>
            </div>

            {/* Contraseña generada */}
            <div className="md:col-span-2">
              <Label htmlFor="password" className="text-gray-700">
                Contraseña Generada Automáticamente
              </Label>
              <div className="mt-1.5 flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    readOnly
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <Button type="button" variant="outline" onClick={handleGeneratePassword}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button type="button" variant="outline" onClick={handleCopyPassword}>
                  Copiar
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Contraseña generada automáticamente. Asegúrese de copiarla y proporcionarla al usuario.
              </p>
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
            <Button type="submit" className="bg-slate-600 hover:bg-slate-700">Crear Usuario</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}