const riskOrder = ['Normal', 'Monitor', 'High Risk'];

const symptomWeights = {
  fever: 1,
  cough: 1,
  fatigue: 1,
  headache: 1,
  'breathing difficulty': 2,
};

export function analyzeTriage(temperature, symptoms = []) {
  let risk = 'Normal';

  if (temperature >= 37.5 && temperature <= 38.5) {
    risk = 'Monitor';
  } else if (temperature > 38.5) {
    risk = 'High Risk';
  }

  const normalizedSymptoms = symptoms.map((symptom) => symptom.trim().toLowerCase());
  const symptomScore = normalizedSymptoms.reduce(
    (total, symptom) => total + (symptomWeights[symptom] ?? 0),
    0,
  );

  if (symptomScore >= 2 && risk !== 'High Risk') {
    risk = riskOrder[riskOrder.indexOf(risk) + 1];
  }

  if (symptomScore >= 4) {
    risk = 'High Risk';
  }

  const recommendationMap = {
    Normal: 'Patient is stable. Continue routine observation.',
    Monitor: 'Repeat reading soon and ask for nurse review if symptoms persist.',
    'High Risk': 'Immediate clinical review recommended.',
  };

  return {
    risk,
    symptomScore,
    recommendation: recommendationMap[risk],
  };
}
