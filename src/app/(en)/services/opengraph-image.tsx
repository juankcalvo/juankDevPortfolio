import { ogImage } from "@/components/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Juan Carlos Calvo González";

export default function Image() {
  return ogImage("en");
}
