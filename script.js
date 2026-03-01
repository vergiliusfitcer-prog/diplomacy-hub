const regionData = {
  'North America': {
    temperature: 'Stable / Competitive',
    pressure: 'Technology export controls rising',
    security: 'Alliance reassurance operations active'
  },
  'South America': {
    temperature: 'Selective realignment',
    pressure: 'Commodity cycle sensitivity high',
    security: 'Low-intensity regional disputes'
  },
  Europe: {
    temperature: 'Coordination-heavy',
    pressure: 'Energy diversification ongoing',
    security: 'Extended deterrence posture elevated'
  },
  Africa: {
    temperature: 'Multipolar engagement',
    pressure: 'Debt and food-price fragility',
    security: 'Hotspots require mediation bandwidth'
  },
  'Middle East': {
    temperature: 'Fluid / tactical',
    pressure: 'Oil and shipping route exposure',
    security: 'High volatility in strategic corridors'
  },
  Asia: {
    temperature: 'Systemic competition',
    pressure: 'Supply-chain decoupling risk',
    security: 'Maritime flashpoints monitored'
  },
  Oceania: {
    temperature: 'Partnership deepening',
    pressure: 'Critical minerals leverage growth',
    security: 'Regional security integration increasing'
  }
};

const scenarioData = {
  oil: 'Projected effects: importer stress in Europe and Asia, fiscal gains in Gulf states, and sharper inflation risk in fragile economies.',
  sanctions: 'Projected effects: trade rerouting, shadow logistics expansion, and accelerated bloc-based financial fragmentation.',
  strait: 'Projected effects: shipping insurance surge, naval posturing increase, and immediate commodity market volatility.'
};

const insight = document.getElementById('regionInsight');

document.querySelectorAll('.region').forEach((region) => {
  region.addEventListener('mouseenter', () => {
    document.querySelectorAll('.region').forEach((r) => r.classList.remove('active'));
    region.classList.add('active');

    const key = region.dataset.region;
    const data = regionData[key];

    insight.innerHTML = `
      <h3>${key}</h3>
      <p>Strategic pulse updated from GeoPulse baseline model.</p>
      <ul>
        <li>Diplomatic Temperature: <strong>${data.temperature}</strong></li>
        <li>Economic Pressure: <strong>${data.pressure}</strong></li>
        <li>Security Risk: <strong>${data.security}</strong></li>
      </ul>
    `;
  });
});

const scenarioOutput = document.getElementById('scenarioOutput');

document.querySelectorAll('#simulator button').forEach((button) => {
  button.addEventListener('click', () => {
    scenarioOutput.textContent = scenarioData[button.dataset.scenario];
  });
});
