import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import Home from "./Pages/home";
import Navbar from './Component/NavBar';
import Login from "./Pages/Login";
import Registro from "./Pages/Registro";
import Productos from "./Pages/Productos";
import DetalleProducto from "./Pages/DetalleProducto";
import Carrito from "./Pages/Carrito";
import { useAuth } from "./Context/AuthContext";
import Profile from "./Pages/Profile";

function App() {
  const { user } = useAuth();

  return (
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Login" element={<Login />} />
              <Route path="/Registro" element={<Registro />} />
              <Route path="/Productos" element={<Productos />} />
              <Route path="/producto/:id" element={<DetalleProducto />} />
              <Route path="/Carrito" element={<Carrito />} />
              <Route path="/Perfil" element={user ? <Profile/>: <Navigate to="/Login" replace/>}/>
            </Routes>
          </main>
        </div>
      </Router>
  );
}



export default App;
