import { redirect } from "next/navigation";
import { SERVICE_CATALOGS } from "@/components/services/services-data";

export default function ServiciosIndexPage() {
  redirect(SERVICE_CATALOGS.facial.href);
}
