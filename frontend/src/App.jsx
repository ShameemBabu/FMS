import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Faculty from "./Pages/Faculty/Faculty";
import Attendance from "./Pages/Attendance/Attendance";
import Leave from "./Pages/Leave/Leave";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/leave" element={<Leave />} />
      </Routes>
    </BrowserRouter>

  );
}
export default App; 
