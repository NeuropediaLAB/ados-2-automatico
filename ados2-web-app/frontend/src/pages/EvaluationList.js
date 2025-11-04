import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvaluations } from '../services/api';

function EvaluationList() {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEvaluations();
  }, []);

  const loadEvaluations = async () => {
    try {
      const response = await getEvaluations();
      setEvaluations(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading evaluations:', error);
      setError('Error al cargar las evaluaciones');
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Cargando evaluaciones...</div>;
  }

  if (error) {
    return (
      <div className="card">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="evaluation-list">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1>Evaluaciones</h1>
          <Link to="/new-evaluation" className="btn btn-primary">
            Nueva Evaluación
          </Link>
        </div>

        {evaluations.length === 0 ? (
          <div className="alert alert-info">
            No hay evaluaciones registradas. <Link to="/new-evaluation">Crear primera evaluación</Link>
          </div>
        ) : (
          <div>
            {evaluations.map(evaluation => (
              <Link 
                key={evaluation.id} 
                to={`/evaluations/${evaluation.id}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="evaluation-item">
                  <div>
                    <h3>{evaluation.patient_name}</h3>
                    <p><strong>Edad:</strong> {evaluation.patient_age} meses</p>
                    <p><strong>Módulo:</strong> Módulo {evaluation.module_id}</p>
                    <p><strong>Evaluador:</strong> {evaluation.evaluator_name}</p>
                    <p><strong>Fecha:</strong> {formatDate(evaluation.evaluation_date)}</p>
                  </div>
                  <div>
                    <span className={`status-badge status-${evaluation.status}`}>
                      {evaluation.status === 'in_progress' ? 'En Progreso' : 'Completada'}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default EvaluationList;
