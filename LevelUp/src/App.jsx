import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Home from './Pages/Home';
import Navbar from './Component/NavBar';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Aquí luego puedes agregar más rutas */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
