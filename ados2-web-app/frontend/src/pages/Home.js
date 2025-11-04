import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getModules } from '../services/api';

function Home() {
  const [modules, setModules] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    try {
      const response = await getModules();
      setModules(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading modules:', error);
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="card">
        <h1>Sistema de Evaluación ADOS-2</h1>
        <p style={{ fontSize: '1.1rem', color: '#555', marginTop: '1rem' }}>
          Autism Diagnostic Observation Schedule - Segunda Edición
        </p>
        
        <div style={{ margin: '2rem 0', padding: '1.5rem', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h2>Acerca del ADOS-2</h2>
          <p style={{ lineHeight: '1.6', color: '#555' }}>
            El ADOS-2 es una herramienta estandarizada y semiestructurada para la evaluación 
            de la comunicación, interacción social, juego y conductas restrictivas y repetitivas 
            en personas con sospecha de Trastorno del Espectro Autista (TEA).
          </p>
          <p style={{ lineHeight: '1.6', color: '#555', marginTop: '1rem' }}>
            Está compuesto por cinco módulos diseñados para diferentes niveles de desarrollo 
            y edades cronológicas, desde niños de 12 meses hasta adultos.
          </p>
        </div>

        <h2>Módulos Disponibles</h2>
        {loading ? (
          <div className="loading">Cargando módulos...</div>
        ) : (
          <div className="grid">
            {Object.entries(modules).map(([key, module]) => (
              <div key={key} className="module-card">
                <h3>{module.name}</h3>
                <p><strong>Edad:</strong> {module.age_range}</p>
                <p><strong>Nivel de lenguaje:</strong> {module.language_level}</p>
                <p><strong>Duración:</strong> {module.duration} minutos</p>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link to="/new-evaluation" className="btn btn-primary" style={{ 
            display: 'inline-block', 
            textDecoration: 'none',
            padding: '1rem 2rem',
            fontSize: '1.1rem'
          }}>
            Iniciar Nueva Evaluación
          </Link>
        </div>
      </div>

      <div className="card">
        <h2>Áreas de Evaluación</h2>
        <div className="grid">
          <div style={{ padding: '1rem' }}>
            <h3 style={{ color: '#3498db' }}>Comunicación</h3>
            <p>Evalúa la calidad de la comunicación verbal y no verbal</p>
          </div>
          <div style={{ padding: '1rem' }}>
            <h3 style={{ color: '#3498db' }}>Interacción Social</h3>
            <p>Evalúa la reciprocidad social y calidad de interacción</p>
          </div>
          <div style={{ padding: '1rem' }}>
            <h3 style={{ color: '#3498db' }}>Juego</h3>
            <p>Evalúa el uso imaginativo de materiales</p>
          </div>
          <div style={{ padding: '1rem' }}>
            <h3 style={{ color: '#3498db' }}>Conductas Repetitivas</h3>
            <p>Evalúa comportamientos estereotipados y restrictivos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
