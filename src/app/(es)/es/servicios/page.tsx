import { Services } from "@/components/services";
import { metadataFor } from "@/components/shell";

export const metadata = metadataFor("es", "services");

export default function Page() {
  return <Services lang="es" />;
}
