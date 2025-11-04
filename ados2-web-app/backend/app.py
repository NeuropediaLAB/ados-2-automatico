from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json

app = Flask(__name__)
CORS(app)

# ADOS-2 Modules configuration
MODULES = {
    'T': {
        'name': 'Módulo T',
        'age_range': '12-30 meses',
        'language_level': 'Ausencia de habla hasta expresiones simples',
        'duration': 45
    },
    '1': {
        'name': 'Módulo 1',
        'age_range': '31+ meses',
        'language_level': 'Preverbal o palabras sueltas',
        'duration': 45
    },
    '2': {
        'name': 'Módulo 2',
        'age_range': 'Niños',
        'language_level': 'Frases simples',
        'duration': 45
    },
    '3': {
        'name': 'Módulo 3',
        'age_range': 'Niños/Adolescentes',
        'language_level': 'Lenguaje fluido',
        'duration': 45
    },
    '4': {
        'name': 'Módulo 4',
        'age_range': 'Adolescentes/Adultos',
        'language_level': 'Lenguaje fluido',
        'duration': 45
    }
}

# Evaluation areas
EVALUATION_AREAS = {
    'communication': {
        'name': 'Comunicación',
        'description': 'Evalúa la calidad de la comunicación verbal y no verbal'
    },
    'social_interaction': {
        'name': 'Interacción Social',
        'description': 'Evalúa la reciprocidad social y calidad de interacción'
    },
    'play': {
        'name': 'Juego',
        'description': 'Evalúa el uso imaginativo de materiales'
    },
    'stereotyped_behaviors': {
        'name': 'Conductas Restrictivas y Repetitivas',
        'description': 'Evalúa comportamientos estereotipados'
    }
}

# In-memory storage (replace with database in production)
evaluations = []

@app.route('/')
def home():
    return jsonify({
        'message': 'ADOS-2 Evaluation System API',
        'version': '1.0.0',
        'endpoints': {
            'modules': '/api/modules',
            'evaluations': '/api/evaluations',
            'new_evaluation': '/api/evaluations (POST)',
            'calculate_score': '/api/evaluations/<id>/calculate (POST)'
        }
    })

@app.route('/api/modules', methods=['GET'])
def get_modules():
    """Get all available ADOS-2 modules"""
    return jsonify(MODULES)

@app.route('/api/modules/<module_id>', methods=['GET'])
def get_module(module_id):
    """Get specific module information"""
    if module_id in MODULES:
        return jsonify(MODULES[module_id])
    return jsonify({'error': 'Module not found'}), 404

@app.route('/api/evaluation-areas', methods=['GET'])
def get_evaluation_areas():
    """Get evaluation areas"""
    return jsonify(EVALUATION_AREAS)

@app.route('/api/evaluations', methods=['GET'])
def get_evaluations():
    """Get all evaluations"""
    return jsonify(evaluations)

@app.route('/api/evaluations', methods=['POST'])
def create_evaluation():
    """Create a new evaluation"""
    data = request.json
    
    # Validate required fields
    required_fields = ['patient_name', 'patient_age', 'module_id', 'evaluator_name']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'Missing required field: {field}'}), 400
    
    # Create evaluation
    evaluation = {
        'id': len(evaluations) + 1,
        'patient_name': data['patient_name'],
        'patient_age': data['patient_age'],
        'patient_gender': data.get('patient_gender', ''),
        'module_id': data['module_id'],
        'evaluator_name': data['evaluator_name'],
        'evaluation_date': data.get('evaluation_date', datetime.now().isoformat()),
        'scores': {},
        'observations': data.get('observations', ''),
        'status': 'in_progress',
        'created_at': datetime.now().isoformat()
    }
    
    evaluations.append(evaluation)
    return jsonify(evaluation), 201

@app.route('/api/evaluations/<int:eval_id>', methods=['GET'])
def get_evaluation(eval_id):
    """Get specific evaluation"""
    evaluation = next((e for e in evaluations if e['id'] == eval_id), None)
    if evaluation:
        return jsonify(evaluation)
    return jsonify({'error': 'Evaluation not found'}), 404

@app.route('/api/evaluations/<int:eval_id>', methods=['PUT'])
def update_evaluation(eval_id):
    """Update evaluation scores"""
    evaluation = next((e for e in evaluations if e['id'] == eval_id), None)
    if not evaluation:
        return jsonify({'error': 'Evaluation not found'}), 404
    
    data = request.json
    evaluation['scores'] = data.get('scores', evaluation['scores'])
    evaluation['observations'] = data.get('observations', evaluation['observations'])
    evaluation['updated_at'] = datetime.now().isoformat()
    
    return jsonify(evaluation)

@app.route('/api/evaluations/<int:eval_id>/calculate', methods=['POST'])
def calculate_score(eval_id):
    """Calculate final scores and classification"""
    evaluation = next((e for e in evaluations if e['id'] == eval_id), None)
    if not evaluation:
        return jsonify({'error': 'Evaluation not found'}), 404
    
    scores = evaluation.get('scores', {})
    
    # Calculate totals
    communication_total = sum(scores.get('communication', {}).values())
    social_interaction_total = sum(scores.get('social_interaction', {}).values())
    play_total = sum(scores.get('play', {}).values())
    stereotyped_total = sum(scores.get('stereotyped_behaviors', {}).values())
    
    total_score = communication_total + social_interaction_total
    
    # Classification (simplified - adjust based on actual ADOS-2 criteria)
    classification = 'No TEA'
    if total_score >= 10:
        classification = 'TEA - Alto'
    elif total_score >= 7:
        classification = 'TEA - Moderado'
    elif total_score >= 4:
        classification = 'TEA - Leve'
    
    result = {
        'communication_total': communication_total,
        'social_interaction_total': social_interaction_total,
        'play_total': play_total,
        'stereotyped_total': stereotyped_total,
        'total_score': total_score,
        'classification': classification,
        'calculated_at': datetime.now().isoformat()
    }
    
    evaluation['result'] = result
    evaluation['status'] = 'completed'
    
    return jsonify(result)

@app.route('/api/evaluations/<int:eval_id>/report', methods=['GET'])
def generate_report(eval_id):
    """Generate evaluation report"""
    evaluation = next((e for e in evaluations if e['id'] == eval_id), None)
    if not evaluation:
        return jsonify({'error': 'Evaluation not found'}), 404
    
    report = {
        'patient_info': {
            'name': evaluation['patient_name'],
            'age': evaluation['patient_age'],
            'gender': evaluation.get('patient_gender', 'No especificado')
        },
        'evaluation_info': {
            'date': evaluation['evaluation_date'],
            'module': MODULES[evaluation['module_id']]['name'],
            'evaluator': evaluation['evaluator_name']
        },
        'scores': evaluation.get('scores', {}),
        'result': evaluation.get('result', {}),
        'observations': evaluation.get('observations', ''),
        'recommendations': generate_recommendations(evaluation)
    }
    
    return jsonify(report)

def generate_recommendations(evaluation):
    """Generate recommendations based on evaluation results"""
    result = evaluation.get('result', {})
    classification = result.get('classification', 'No TEA')
    
    recommendations = {
        'TEA - Alto': [
            'Se recomienda iniciar intervención intensiva especializada',
            'Evaluación complementaria con ADI-R',
            'Derivación a equipo multidisciplinario',
            'Apoyo familiar y psicoeducación'
        ],
        'TEA - Moderado': [
            'Intervención especializada adaptada',
            'Seguimiento periódico cada 6 meses',
            'Apoyo en contexto educativo',
            'Talleres de habilidades sociales'
        ],
        'TEA - Leve': [
            'Seguimiento y monitoreo',
            'Apoyo específico en áreas identificadas',
            'Evaluación de necesidades educativas',
            'Terapia de apoyo según necesidad'
        ],
        'No TEA': [
            'No se evidencian criterios diagnósticos para TEA',
            'Considerar reevaluación si aparecen nuevos síntomas',
            'Seguimiento del desarrollo general'
        ]
    }
    
    return recommendations.get(classification, [])

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
