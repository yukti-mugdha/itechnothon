import type { Metadata } from "next";
import { AdminConsole } from "@/components/AdminConsole";

export const metadata: Metadata = {
  title: "Admin Console | I-TECHNOTHON207",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminConsole />;
}
