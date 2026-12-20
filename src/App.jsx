import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Discover from "./pages/Discover";
import Report from "./pages/Report";
import MyReports from "./pages/MyReports";

import { ReportProvider } from "./context/ReportContext";

function App() {
  return (
    <ReportProvider>
      <BrowserRouter basename="/TraceIt">
        <Navbar />

        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="/report" element={<Report />} />
          <Route path="/my-reports" element={<MyReports />} />
        </Routes>
      </BrowserRouter>
    </ReportProvider>
  );
}

export default App;