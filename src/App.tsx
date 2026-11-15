import { Navigate, Route, Routes } from "react-router-dom";

import { ScrollToHash } from "@/components/layout/ScrollToHash";
import { GoatCounter } from "@/components/layout/GoatCounter";
import { HomePage } from "@/pages/HomePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { SoftwarePage } from "@/pages/SoftwarePage";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <GoatCounter />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/software" element={<SoftwarePage />} />
        <Route path="/hackathons" element={<Navigate to="/software" replace />} />
      </Routes>
    </>
  );
}
