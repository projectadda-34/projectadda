import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ProjectAdda Admin Panel",
  description: "Admin Control Center for ProjectAdda",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0E1117] text-white flex flex-col">
      {children}
    </div>
  );
}
