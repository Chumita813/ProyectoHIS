import { createHashRouter } from "react-router";
import HomePage from "./pages/home/HomePage";
import PatientLogin from "./pages/patient/PatientLogin";
import PatientLayout from "./components/layouts/PatientLayout";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientTelemedicine from "./pages/patient/PatientTelemedicine";
import PatientLabResults from "./pages/patient/PatientLabResults";
import PatientProfile from "./pages/patient/PatientProfile";
import PatientMessages from "./pages/patient/PatientMessages";
import PatientPayments from "./pages/patient/PatientPayments";
import ChangePassword from "./pages/patient/ChangePassword";



import DoctorLogin from "./pages/doctor/DoctorLogin";
import DoctorLayout from "./components/layouts/DoctorLayout";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import DoctorMedicalHistory from "./pages/doctor/DoctorMedicalHistory";
import DoctorEvolutions from "./pages/doctor/DoctorEvolutions";
import DoctorLaboratory from "./pages/doctor/DoctorLaboratory";
import DoctorTelemedicine from "./pages/doctor/DoctorTelemedicine";
import DoctorAdmissions from "./pages/doctor/DoctorAdmissions";
import Changepassworddoctor from "./pages/doctor/Changepassworddoctor";
import DoctorSchedule from "./pages/doctor/DoctorSchedule";

import BillingLogin from "./pages/billing/BillingLogin";
import BillingLayout from "./components/layouts/BillingLayout";
import BillingDashboard from "./pages/billing/BillingDashboard";
import BillingCollections from "./pages/billing/BillingCollections";
import BillingInvoicing from "./pages/billing/BillingInvoicing";
import BillingPayments from "./pages/billing/BillingPayments";
import BillingReports from "./pages/billing/BillingReports";

import PharmacyLogin from "./pages/pharmacy/PharmacyLogin";
import PharmacyLayout from "./components/layouts/PharmacyLayout";
import PharmacyDashboard from "./pages/pharmacy/PharmacyDashboard";
import PharmacyDispensing from "./pages/pharmacy/PharmacyDispensing";
import PharmacyPrescriptions from "./pages/pharmacy/PharmacyPrescriptions";
import PharmacyInventory from "./pages/pharmacy/PharmacyInventory";
import PharmacyAlerts from "./pages/pharmacy/PharmacyAlerts";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./components/layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminRoles from "./pages/admin/AdminRoles";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminStatistics from "./pages/admin/AdminStatistics";

export const router = createHashRouter([
  {
    path: "/",
    Component: HomePage,
  },
  // Patient Portal
  {
    path: "/change-password",
    Component: ChangePassword,
  },
  {
    path: "/patient/login",
    Component: PatientLogin,
  },
  {
    path: "/patient",
    Component: PatientLayout,
    children: [
      { index: true, Component: PatientDashboard },
      { path: "appointments", Component: PatientAppointments },
      { path: "schedule", Component: DoctorSchedule },
      { path: "telemedicine", Component: PatientTelemedicine },
      { path: "lab-results", Component: PatientLabResults },
      { path: "profile", Component: PatientProfile },
      { path: "messages", Component: PatientMessages },
      { path: "payments", Component: PatientPayments },
    ],
  },
  // Doctor Portal
  {
    path: "/doctor/login",
    Component: DoctorLogin,
  },
  {
    path: "/doctor/change-password",
    Component: Changepassworddoctor,
  },
  {
    path: "/doctor",
    Component: DoctorLayout,
    children: [
      { index: true, Component: DoctorDashboard },
      { path: "patients", Component: DoctorPatients },
      { path: "medical-history", Component: DoctorMedicalHistory },
      { path: "evolutions", Component: DoctorEvolutions },
      { path: "laboratory", Component: DoctorLaboratory },
      { path: "telemedicine", Component: DoctorTelemedicine },
      { path: "admissions", Component: DoctorAdmissions },
      { path: "schedule", Component: DoctorSchedule },
    ],
  },
  // Billing Portal
  {
    path: "/billing/login",
    Component: BillingLogin,
  },
  {
    path: "/billing",
    Component: BillingLayout,
    children: [
      { index: true, Component: BillingDashboard },
      { path: "collections", Component: BillingCollections },
      { path: "invoicing", Component: BillingInvoicing },
      { path: "payments", Component: BillingPayments },
      { path: "reports", Component: BillingReports },
    ],
  },
  // Pharmacy Portal
  {
    path: "/pharmacy/login",
    Component: PharmacyLogin,
  },
  {
    path: "/pharmacy",
    Component: PharmacyLayout,
    children: [
      { index: true, Component: PharmacyDashboard },
      { path: "dispensing", Component: PharmacyDispensing },
      { path: "prescriptions", Component: PharmacyPrescriptions },
      { path: "inventory", Component: PharmacyInventory },
      { path: "alerts", Component: PharmacyAlerts },
    ],
  },
  // Admin Portal
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "users", Component: AdminUsers },
      { path: "roles", Component: AdminRoles },
      { path: "settings", Component: AdminSettings },
      { path: "statistics", Component: AdminStatistics },
    ],
  },
]);