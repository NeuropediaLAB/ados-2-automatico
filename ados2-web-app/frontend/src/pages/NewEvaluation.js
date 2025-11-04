import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getModules, createEvaluation } from '../services/api';

function NewEvaluation() {
  const navigate = useNavigate();
  const [modules, setModules] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedModule, setSelectedModule] = useState('');
  const [formData, setFormData] = useState({
    patient_name: '',
    patient_age: '',
    patient_gender: '',
    evaluator_name: '',
    observations: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
      setError('Error al cargar los módulos');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!selectedModule) {
      setError('Por favor selecciona un módulo');
      return;
    }

    if (!formData.patient_name || !formData.patient_age || !formData.evaluator_name) {
      setError('Por favor completa todos los campos obligatorios');
      return;
    }

    setSubmitting(true);
    
    try {
      const evaluationData = {
        ...formData,
        module_id: selectedModule,
        evaluation_date: new Date().toISOString()
      };
      
      const response = await createEvaluation(evaluationData);
      navigate(`/evaluations/${response.data.id}`);
    } catch (error) {
      console.error('Error creating evaluation:', error);
      setError('Error al crear la evaluación. Por favor intenta nuevamente.');
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="new-evaluation">
      <div className="card">
        <h1>Nueva Evaluación ADOS-2</h1>
        
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h2>Información del Paciente</h2>
            
            <div className="form-group">
              <label htmlFor="patient_name">Nombre del Paciente *</label>
              <input
                type="text"
                id="patient_name"
                name="patient_name"
                value={formData.patient_name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="patient_age">Edad (en meses) *</label>
              <input
                type="number"
                id="patient_age"
                name="patient_age"
                value={formData.patient_age}
                onChange={handleInputChange}
                min="12"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="patient_gender">Género</label>
              <select
                id="patient_gender"
                name="patient_gender"
                value={formData.patient_gender}
                onChange={handleInputChange}
              >
                <option value="">Seleccionar...</option>
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
                <option value="O">Otro</option>
              </select>
            </div>
          </div>

          <div className="form-section" style={{ marginTop: '2rem' }}>
            <h2>Selección de Módulo</h2>
            <p style={{ color: '#7f8c8d', marginBottom: '1rem' }}>
              Selecciona el módulo apropiado según la edad y nivel de desarrollo del paciente
            </p>
            
            <div className="grid">
              {Object.entries(modules).map(([key, module]) => (
                <div
                  key={key}
                  className={`module-card ${selectedModule === key ? 'selected' : ''}`}
                  onClick={() => setSelectedModule(key)}
                  style={{ cursor: 'pointer' }}
                >
                  <h3>{module.name}</h3>
                  <p><strong>Edad:</strong> {module.age_range}</p>
                  <p><strong>Nivel de lenguaje:</strong> {module.language_level}</p>
                  <p><strong>Duración:</strong> {module.duration} min</p>
                </div>
              ))}
            </div>
          </div>

          <div className="form-section" style={{ marginTop: '2rem' }}>
            <h2>Información del Evaluador</h2>
            
            <div className="form-group">
              <label htmlFor="evaluator_name">Nombre del Evaluador *</label>
              <input
                type="text"
                id="evaluator_name"
                name="evaluator_name"
                value={formData.evaluator_name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="observations">Observaciones Iniciales</label>
              <textarea
                id="observations"
                name="observations"
                value={formData.observations}
                onChange={handleInputChange}
                rows="4"
                placeholder="Notas, contexto o información relevante para la evaluación..."
              />
            </div>
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Creando...' : 'Crear Evaluación'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={() => navigate('/evaluations')}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewEvaluation;
