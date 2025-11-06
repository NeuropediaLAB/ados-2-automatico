import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEvaluation, updateEvaluation, calculateScore, generateReport } from '../services/api';
import { ados2ModuleTTasks, getTotalItemsCount } from '../data/ados2Tasks';
import ados2Module1Tasks from '../data/ados2Module1Tasks';
import ados2Module2Tasks from '../data/ados2Module2Tasks';
import ados2Module4Tasks from '../data/ados2Module4Tasks';

function EvaluationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evaluation, setEvaluation] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [scores, setScores] = useState({
    communication: {},
    social_interaction: {},
    play: {},
    imagination: {},
    stereotyped_behaviors: {}
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [currentCategory, setCurrentCategory] = useState('communication');
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [guidedMode, setGuidedMode] = useState(true);
  const [tasks, setTasks] = useState(null);
  
  const categories = tasks ? Object.keys(tasks) : [];
  const totalItems = tasks ? getTotalItemsCount(tasks) : 0;

  useEffect(() => {
    loadEvaluation();
  }, [id]);

  const loadEvaluation = async () => {
    try {
      const response = await getEvaluation(id);
      setEvaluation(response.data);
      
      // Seleccionar las tareas según el módulo
      const moduleId = response.data.module_id;
      let moduleTasks;
      
      if (moduleId === '1') {
        moduleTasks = ados2Module1Tasks;
      } else if (moduleId === '2') {
        moduleTasks = ados2Module2Tasks;
      } else if (moduleId === '4') {
        moduleTasks = ados2Module4Tasks;
      } else if (moduleId === 'T') {
        moduleTasks = ados2ModuleTTasks;
      } else {
        // Por defecto usar Módulo T
        moduleTasks = ados2ModuleTTasks;
      }
      
      setTasks(moduleTasks);
      
      // Ensure all score categories are initialized as objects
      const initializedScores = {
        communication: response.data.scores?.communication || {},
        social_interaction: response.data.scores?.social_interaction || {},
        play: response.data.scores?.play || {},
        imagination: response.data.scores?.imagination || {},
        stereotyped_behaviors: response.data.scores?.stereotyped_behaviors || {}
      };
      setScores(initializedScores);
      setLoading(false);
    } catch (error) {
      console.error('Error loading evaluation:', error);
      if (error.response && error.response.status === 404) {
        setError('Evaluación no encontrada. Es posible que no exista o haya sido eliminada.');
      } else {
        setError('Error al cargar la evaluación. Por favor, intenta de nuevo.');
      }
      setLoading(false);
    }
  };

  const loadReport = async () => {
    try {
      const response = await generateReport(id);
      setReport(response.data);
    } catch (error) {
      console.error('Error loading report:', error);
    }
  };

  const handleScoreChange = (area, item, value) => {
    setScores(prev => ({
      ...prev,
      [area]: {
        ...(prev[area] || {}),
        [item]: parseInt(value) || 0
      }
    }));
  };

  const getCurrentTask = () => {
    if (!tasks) return null;
    const category = tasks[currentCategory];
    if (!category || !category.items) return null;
    return category.items[currentItemIndex];
  };

  const handleNext = async () => {
    if (!tasks) return;
    const category = tasks[currentCategory];
    
    // Guardar automáticamente al avanzar
    await updateEvaluation(id, { scores }).catch(err => console.error('Error auto-saving:', err));
    
    if (currentItemIndex < category.items.length - 1) {
      // Siguiente item en la misma categoría
      setCurrentItemIndex(currentItemIndex + 1);
      setCurrentStep(currentStep + 1);
    } else {
      // Pasar a la siguiente categoría
      const currentCategoryIndex = categories.indexOf(currentCategory);
      if (currentCategoryIndex < categories.length - 1) {
        setCurrentCategory(categories[currentCategoryIndex + 1]);
        setCurrentItemIndex(0);
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (!tasks) return;
    if (currentItemIndex > 0) {
      // Item anterior en la misma categoría
      setCurrentItemIndex(currentItemIndex - 1);
      setCurrentStep(currentStep - 1);
    } else {
      // Pasar a la categoría anterior
      const currentCategoryIndex = categories.indexOf(currentCategory);
      if (currentCategoryIndex > 0) {
        const prevCategory = categories[currentCategoryIndex - 1];
        setCurrentCategory(prevCategory);
        setCurrentItemIndex(tasks[prevCategory].items.length - 1);
        setCurrentStep(currentStep - 1);
      }
    }
  };

  const isFirstItem = () => {
    if (!tasks || categories.length === 0) return true;
    return currentCategory === categories[0] && currentItemIndex === 0;
  };

  const isLastItem = () => {
    if (!tasks || categories.length === 0) return false;
    const lastCategory = categories[categories.length - 1];
    return currentCategory === lastCategory && 
           tasks[lastCategory] && 
           currentItemIndex === tasks[lastCategory].items.length - 1;
  };

  const getProgress = () => {
    return Math.round((currentStep / totalItems) * 100);
  };

  const handleSaveScores = async () => {
    try {
      await updateEvaluation(id, { scores });
      alert('Puntuaciones guardadas correctamente');
    } catch (error) {
      console.error('Error saving scores:', error);
      alert('Error al guardar las puntuaciones');
    }
  };

  const handleCalculate = async () => {
    try {
      // First save current scores
      await updateEvaluation(id, { scores });
      // Then calculate
      const response = await calculateScore(id);
      // Reload evaluation to get updated data
      await loadEvaluation();
      await loadReport();
      alert('Cálculo completado correctamente');
    } catch (error) {
      console.error('Error calculating scores:', error);
      alert('Error al calcular las puntuaciones');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Cargando evaluación...</div>;
  }

  if (error) {
    return (
      <div className="card">
        <div className="alert alert-error">
          {error}
        </div>
        <button 
          onClick={() => navigate('/evaluations')} 
          className="btn btn-secondary"
          style={{ marginTop: '1rem' }}
        >
          ← Volver a la lista de evaluaciones
        </button>
      </div>
    );
  }

  if (!evaluation || !scores) {
    return (
      <div className="card">
        <div className="alert alert-error">Evaluación no encontrada</div>
        <button 
          onClick={() => navigate('/evaluations')} 
          className="btn btn-secondary"
          style={{ marginTop: '1rem' }}
        >
          ← Volver a la lista de evaluaciones
        </button>
      </div>
    );
  }

  return (
    <div className="evaluation-detail">
      <div className="card">
        <button 
          onClick={() => navigate('/evaluations')} 
          className="btn btn-secondary"
          style={{ marginBottom: '1rem' }}
        >
          ← Volver a Evaluaciones
        </button>

        <h1>Evaluación #{evaluation.id}</h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', margin: '2rem 0' }}>
          <div>
            <h3>Información del Paciente</h3>
            <p><strong>Nombre:</strong> {evaluation.patient_name}</p>
            <p><strong>Edad:</strong> {evaluation.patient_age} meses</p>
            <p><strong>Género:</strong> {evaluation.patient_gender || 'No especificado'}</p>
          </div>
          <div>
            <h3>Información de la Evaluación</h3>
            <p><strong>Módulo:</strong> Módulo {evaluation.module_id}</p>
            <p><strong>Evaluador:</strong> {evaluation.evaluator_name}</p>
            <p><strong>Fecha:</strong> {formatDate(evaluation.evaluation_date)}</p>
            <p>
              <strong>Estado:</strong>{' '}
              <span className={`status-badge status-${evaluation.status}`}>
                {evaluation.status === 'in_progress' ? 'En Progreso' : 'Completada'}
              </span>
            </p>
          </div>
        </div>

        {evaluation.observations && (
          <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '4px', margin: '1rem 0' }}>
            <h3>Observaciones Iniciales</h3>
            <p>{evaluation.observations}</p>
          </div>
        )}
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Puntuaciones ADOS-2</h2>
          <button 
            onClick={() => setGuidedMode(!guidedMode)}
            className="btn btn-secondary"
            style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
          >
            {guidedMode ? '📋 Modo Lista' : '🎯 Modo Guiado'}
          </button>
        </div>

        {guidedMode ? (
          // MODO GUIADO - PASO A PASO
          <div className="guided-mode">
            {/* Barra de progreso */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                  Progreso: {currentStep + 1} de {totalItems} items
                </span>
                <span style={{ fontSize: '0.9rem', color: '#3498db', fontWeight: 'bold' }}>
                  {getProgress()}%
                </span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '10px', 
                backgroundColor: '#ecf0f1', 
                borderRadius: '5px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${getProgress()}%`, 
                  height: '100%', 
                  backgroundColor: '#3498db',
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>

            {/* Tarea actual */}
            {getCurrentTask() && (
              <div className="task-card">
                <div style={{ marginBottom: '1.5rem' }}>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    backgroundColor: '#e8f4f8',
                    color: '#2980b9',
                    borderRadius: '12px',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    marginBottom: '0.75rem'
                  }}>
                    {tasks && tasks[currentCategory] && tasks[currentCategory].title}
                  </span>
                  <h3 style={{ margin: '0.5rem 0', color: '#2c3e50', fontSize: '1.4rem' }}>
                    {getCurrentTask().code && `${getCurrentTask().code}. `}{getCurrentTask().name}
                  </h3>
                  <p style={{ color: '#7f8c8d', fontSize: '1rem', lineHeight: '1.6' }}>
                    {getCurrentTask().description}
                  </p>
                </div>

                {/* Instrucciones */}
                <div style={{ 
                  backgroundColor: '#f8f9fa', 
                  padding: '1.25rem', 
                  borderRadius: '8px',
                  borderLeft: '4px solid #3498db',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{ marginTop: 0, color: '#2c3e50', fontSize: '1.1rem' }}>
                    📋 Pasos a seguir:
                  </h4>
                  <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                    {getCurrentTask().instructions.map((instruction, idx) => (
                      <li key={idx} style={{ marginBottom: '0.5rem', lineHeight: '1.6' }}>
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Criterios de puntuación */}
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ color: '#2c3e50', fontSize: '1.1rem', marginBottom: '1rem' }}>
                    🎯 Criterios de Baremación:
                  </h4>
                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {Object.entries(getCurrentTask().scoring).map(([score, description]) => (
                      <label 
                        key={score}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          padding: '1rem',
                          border: scores[currentCategory]?.[getCurrentTask().id] === parseInt(score) 
                            ? '2px solid #3498db' 
                            : '2px solid #e0e0e0',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          backgroundColor: scores[currentCategory]?.[getCurrentTask().id] === parseInt(score)
                            ? '#e8f4f8'
                            : 'white',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          if (scores[currentCategory]?.[getCurrentTask().id] !== parseInt(score)) {
                            e.currentTarget.style.borderColor = '#b0b0b0';
                          }
                        }}
                        onMouseOut={(e) => {
                          if (scores[currentCategory]?.[getCurrentTask().id] !== parseInt(score)) {
                            e.currentTarget.style.borderColor = '#e0e0e0';
                          }
                        }}
                      >
                        <input
                          type="radio"
                          name={`score-${currentCategory}-${getCurrentTask().id}`}
                          value={score}
                          checked={scores[currentCategory]?.[getCurrentTask().id] === parseInt(score)}
                          onChange={(e) => handleScoreChange(currentCategory, getCurrentTask().id, e.target.value)}
                          style={{ 
                            marginRight: '0.75rem', 
                            marginTop: '0.25rem',
                            cursor: 'pointer',
                            width: '18px',
                            height: '18px'
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <strong style={{ 
                            fontSize: '1.1rem',
                            color: scores[currentCategory]?.[getCurrentTask().id] === parseInt(score) 
                              ? '#2980b9' 
                              : '#34495e'
                          }}>
                            Puntuación {score}:
                          </strong>
                          <p style={{ margin: '0.25rem 0 0 0', lineHeight: '1.5', color: '#555' }}>
                            {description}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Botones de navegación */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  gap: '1rem',
                  paddingTop: '1.5rem',
                  borderTop: '2px solid #ecf0f1'
                }}>
                  <button
                    onClick={handlePrevious}
                    disabled={isFirstItem()}
                    className="btn btn-secondary"
                    style={{ 
                      flex: 1,
                      opacity: isFirstItem() ? 0.5 : 1,
                      cursor: isFirstItem() ? 'not-allowed' : 'pointer'
                    }}
                  >
                    ← Anterior
                  </button>
                  
                  {!isLastItem() ? (
                    <button
                      onClick={handleNext}
                      disabled={scores[currentCategory]?.[getCurrentTask().id] === undefined}
                      className="btn btn-primary"
                      style={{ 
                        flex: 1,
                        opacity: scores[currentCategory]?.[getCurrentTask().id] === undefined ? 0.5 : 1,
                        cursor: scores[currentCategory]?.[getCurrentTask().id] === undefined ? 'not-allowed' : 'pointer'
                      }}
                    >
                      Siguiente →
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        if (scores[currentCategory]?.[getCurrentTask().id] === undefined) {
                          alert('Por favor, selecciona una puntuación para esta tarea antes de finalizar');
                          return;
                        }
                        // Guardar y calcular
                        await handleCalculate();
                      }}
                      disabled={scores[currentCategory]?.[getCurrentTask().id] === undefined}
                      className="btn btn-success"
                      style={{ 
                        flex: 1,
                        backgroundColor: scores[currentCategory]?.[getCurrentTask().id] === undefined ? '#95a5a6' : '#27ae60',
                        opacity: scores[currentCategory]?.[getCurrentTask().id] === undefined ? 0.5 : 1,
                        cursor: scores[currentCategory]?.[getCurrentTask().id] === undefined ? 'not-allowed' : 'pointer',
                        border: 'none',
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                      }}
                    >
                      ✓ Finalizar y Calcular Resultados
                    </button>
                  )}
                </div>

                {scores[currentCategory]?.[getCurrentTask().id] === undefined && (
                  <p style={{ 
                    textAlign: 'center', 
                    color: '#e74c3c', 
                    fontSize: '0.9rem',
                    marginTop: '0.75rem',
                    marginBottom: 0
                  }}>
                    ⚠️ Selecciona una puntuación para continuar
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          // MODO LISTA - VISTA TRADICIONAL
          <div>
            <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
              Ingresa las puntuaciones para cada área de evaluación (0-3)
            </p>

        <div className="score-section">
          <h3>Comunicación</h3>
          <div className="score-grid">
            {['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'].map((item, idx) => (
              <div key={idx} className="score-item">
                <label>{item}</label>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={scores.communication?.[`item${idx + 1}`] || 0}
                  onChange={(e) => handleScoreChange('communication', `item${idx + 1}`, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="score-section">
          <h3>Interacción Social</h3>
          <div className="score-grid">
            {['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'].map((item, idx) => (
              <div key={idx} className="score-item">
                <label>{item}</label>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={scores.social_interaction?.[`item${idx + 1}`] || 0}
                  onChange={(e) => handleScoreChange('social_interaction', `item${idx + 1}`, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="score-section">
          <h3>Juego</h3>
          <div className="score-grid">
            {['Item 1', 'Item 2', 'Item 3'].map((item, idx) => (
              <div key={idx} className="score-item">
                <label>{item}</label>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={scores.play?.[`item${idx + 1}`] || 0}
                  onChange={(e) => handleScoreChange('play', `item${idx + 1}`, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="score-section">
          <h3>Conductas Restrictivas y Repetitivas</h3>
          <div className="score-grid">
            {['Item 1', 'Item 2', 'Item 3'].map((item, idx) => (
              <div key={idx} className="score-item">
                <label>{item}</label>
                <input
                  type="number"
                  min="0"
                  max="3"
                  value={scores.stereotyped_behaviors?.[`item${idx + 1}`] || 0}
                  onChange={(e) => handleScoreChange('stereotyped_behaviors', `item${idx + 1}`, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
              <button onClick={handleSaveScores} className="btn btn-secondary">
                Guardar Puntuaciones
              </button>
              <button onClick={handleCalculate} className="btn btn-success">
                Calcular y Finalizar
              </button>
            </div>
          </div>
        )}
      </div>

      {evaluation.result && (
        <div className="result-section">
          <h2>Resultados de la Evaluación</h2>
          
          <div className="result-grid">
            <div className="result-item">
              <h4>Comunicación</h4>
              <div className="value">{evaluation.result.communication_total}</div>
            </div>
            <div className="result-item">
              <h4>Interacción Social</h4>
              <div className="value">{evaluation.result.social_interaction_total}</div>
            </div>
            <div className="result-item">
              <h4>Juego</h4>
              <div className="value">{evaluation.result.play_total}</div>
            </div>
            <div className="result-item">
              <h4>Conductas Repetitivas</h4>
              <div className="value">{evaluation.result.stereotyped_total}</div>
            </div>
            <div className="result-item">
              <h4>Puntuación Total</h4>
              <div className="value">{evaluation.result.total_score}</div>
            </div>
          </div>

          <div className="classification">
            <h3>Clasificación</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea', marginTop: '0.5rem' }}>
              {evaluation.result.classification}
            </div>
          </div>
        </div>
      )}

      {report && report.recommendations && (
        <div className="card">
          <div className="recommendations">
            <h3>Recomendaciones</h3>
            <ul>
              {report.recommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default EvaluationDetail;
