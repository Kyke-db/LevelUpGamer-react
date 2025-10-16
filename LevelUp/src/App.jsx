import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Home from "./Pages/home";
import Navbar from './Component/NavBar';
import Login from "./Pages/Login";
import Registro from "./Pages/Registro";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Login" element={<Login/>}/>
            <Route path="/Registro" element={<Registro/>}/>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
