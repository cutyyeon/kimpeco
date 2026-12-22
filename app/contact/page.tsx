import type { Metadata } from "next";
import Footer from "../components/Footer";
import ContactView from "./ContactView";

export const metadata: Metadata = {
  title: "Contact — KIMPECO",
};

export default function ContactPage() {
  return (
    <main>
      <ContactView />
      <div className="h-[240px] bg-white max-md:h-[120px]" />
      <Footer />
    </main>
  );
}
