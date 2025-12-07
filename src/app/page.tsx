import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

// Page-level title control: this title will be formatted using the
// template defined in src/app/layout.tsx. Change per route as needed.
export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return <HomeContent />;
}
