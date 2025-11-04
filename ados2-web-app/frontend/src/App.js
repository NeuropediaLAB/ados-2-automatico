import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import NewEvaluation from './pages/NewEvaluation';
import EvaluationList from './pages/EvaluationList';
import EvaluationDetail from './pages/EvaluationDetail';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav className="navbar">
            <div className="nav-container">
              <Link to="/" className="nav-logo">
                ADOS-2 Sistema de Evaluación
              </Link>
              <ul className="nav-menu">
                <li className="nav-item">
                  <Link to="/" className="nav-link">Inicio</Link>
                </li>
                <li className="nav-item">
                  <Link to="/evaluations" className="nav-link">Evaluaciones</Link>
                </li>
                <li className="nav-item">
                  <Link to="/new-evaluation" className="nav-link btn-primary">Nueva Evaluación</Link>
                </li>
              </ul>
            </div>
          </nav>
        </header>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-evaluation" element={<NewEvaluation />} />
            <Route path="/evaluations" element={<EvaluationList />} />
            <Route path="/evaluations/:id" element={<EvaluationDetail />} />
          </Routes>
        </main>
        
        <footer className="App-footer">
          <p>&copy; 2024 ADOS-2 Sistema de Evaluación - Trastorno del Espectro Autista</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
