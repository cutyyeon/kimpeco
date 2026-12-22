import type { Metadata } from "next";
import Footer from "../components/Footer";
import ProjectView from "./ProjectView";

export const metadata: Metadata = {
  title: "Project — KIMPECO",
};

export default function ProjectPage() {
  return (
    <main>
      <ProjectView />
      <Footer />
    </main>
  );
}
