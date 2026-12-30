import "@/app/globals.css";
import { metadataFor, Shell } from "@/components/shell";

export { viewport } from "@/components/shell";
export const metadata = metadataFor("es");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="es">{children}</Shell>;
}
