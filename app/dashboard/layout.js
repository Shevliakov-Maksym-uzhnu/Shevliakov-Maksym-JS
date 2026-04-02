// app/dashboard/layout.js
import DashboardShell from "@/components/DashboardShell";

export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}