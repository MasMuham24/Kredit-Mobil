import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./assets/css/bootstrap.css";
import "./assets/css/custom.css";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CarList from "./pages/CarList";
import RequestValidation from "./pages/RequestValidation";
import CarDetail from "./pages/CarDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cars" element={<CarList />} />
        <Route path="/request-validation" element={<RequestValidation />} />
        <Route path="/cars/:id" element={<CarDetail />} />
      </Routes>
    </Router>
  );
}

export default App;