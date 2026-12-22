import { redirect } from "next/navigation";
import { slides } from "@/lib/slides";

export default function Home() {
  redirect(`/${slides[0].slug}`);
}
