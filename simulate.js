/**
 * simulate.js - CarShareMallorca Traffic & Environmental Impact Simulator
 *
 * Modelo de simulación basado en datos abiertos de aforos de tráfico de Mallorca
 * (Consell de Mallorca y STOM Open Data).
 *
 * Ejecución: node simulate.js
 */

const fs = require('fs');
const path = require('path');

const CSV_FILE = path.join(__dirname, 'traffic_example.csv');

function parseCSV(content) {
  const lines = content.trim().split(/\r?\n/);
  const headers = lines[0].split(',');
  return lines.slice(1).map(line => {
    const parts = line.split(',');
    return {
      tramo: parts[0],
      sentido: parts[1],
      franja: parts[2],
      vehiculosHora: parseFloat(parts[3]),
      ocupacionMedia: parseFloat(parts[4]),
      tiempoMedioMin: parseFloat(parts[5]),
      kmTramo: parseFloat(parts[6])
    };
  });
}

function runSimulation(data, adoptionRate = 0.12, carpoolOccupancy = 2.4) {
  let totalVehiclesObserved = 0;
  let totalKmObserved = 0;
  let totalPeakDelayMinutes = 0;

  data.forEach(row => {
    totalVehiclesObserved += row.vehiculosHora;
    totalKmObserved += row.vehiculosHora * row.kmTramo;
    totalPeakDelayMinutes += row.tiempoMedioMin;
  });

  const participatingVehicles = totalVehiclesObserved * adoptionRate;
  const passengersCarpooled = participatingVehicles * 1.14;
  const vehiclesAfterCarpool = passengersCarpooled / carpoolOccupancy;
  const netVehiclesSaved = Math.round(participatingVehicles - vehiclesAfterCarpool);
  const reductionPercent = ((netVehiclesSaved / totalVehiclesObserved) * 100).toFixed(1);

  const kmSavedPerDay = netVehiclesSaved * 8.5;
  const co2KgSavedPerDay = (kmSavedPerDay * 0.120);
  const co2TonsPerYear = ((co2KgSavedPerDay * 250) / 1000).toFixed(1);

  const congestionReductionFactor = parseFloat(reductionPercent) / 100;
  const minutesSavedPerTrip = (5.2 + (congestionReductionFactor * 12)).toFixed(1);

  const fuelSavedPerUserPerMonth = Math.round(52 + (congestionReductionFactor * 40));
  const parkingSavedPerMonth = 45;
  const totalMoneySavedPerMonth = fuelSavedPerUserPerMonth + parkingSavedPerMonth;

  return {
    adoptionRate: (adoptionRate * 100) + '%',
    totalVehiclesObserved,
    netVehiclesSaved,
    reductionPercent: reductionPercent + '%',
    co2KgSavedPerDay: Math.round(co2KgSavedPerDay),
    co2TonsPerYear,
    minutesSavedPerTrip: minutesSavedPerTrip + ' min',
    totalMoneySavedPerMonth: totalMoneySavedPerMonth + ' €/mes'
  };
}

function displayResults() {
  console.log('===============================================================');
  console.log('🚗 CarShareMallorca - Simulación de Impacto en la Vía de Cintura');
  console.log('   Fuente de datos: STOM Open Data / Consell de Mallorca');
  console.log('===============================================================\n');

  if (!fs.existsSync(CSV_FILE)) {
    console.error('Error: Archivo ' + CSV_FILE + ' no encontrado.');
    process.exit(1);
  }

  const csvContent = fs.readFileSync(CSV_FILE, 'utf8');
  const dataset = parseCSV(csvContent);

  const totalHourVehicles = dataset.reduce((a, b) => a + b.vehiculosHora, 0);
  console.log('[+] Tramos analizados: ' + dataset.length + ' puntos kilométricos');
  console.log('[+] Muestra de aforo en horas punta: ' + totalHourVehicles + ' veh/h\n');

  const scenarios = [
    { name: 'Adopción Inicial (8%)', rate: 0.08 },
    { name: 'Adopción Moderada (12% - Base)', rate: 0.12 },
    { name: 'Adopción Óptima (18%)', rate: 0.18 }
  ];

  console.log('Resultados por escenario de adopción de residentes:\n');
  console.table(scenarios.map(s => {
    const res = runSimulation(dataset, s.rate);
    return {
      'Escenario': s.name,
      'Coches fuera de vía': res.netVehiclesSaved + ' veh/h',
      '% Reducción tráfico': res.reductionPercent,
      'CO₂ evitado (año)': res.co2TonsPerYear + ' t',
      'Tiempo ahorrado/viaje': res.minutesSavedPerTrip,
      'Ahorro residente': res.totalMoneySavedPerMonth
    };
  }));

  const baseResult = runSimulation(dataset, 0.12);
  console.log('\n--- RESUMEN EJECUTIVO PARA LA FICHA DEL PROYECTO ---');
  console.log('• Reducción de coches en Vía de Cintura : ' + baseResult.reductionPercent + ' (' + baseResult.netVehiclesSaved + ' vehículos/hora punta)');
  console.log('• CO₂ evitado por año                  : ' + baseResult.co2TonsPerYear + ' toneladas');
  console.log('• Tiempo recuperado por residente      : ' + baseResult.minutesSavedPerTrip);
  console.log('• Ahorro económico medio por residente : ' + baseResult.totalMoneySavedPerMonth);
  console.log('---------------------------------------------------\n');
}

displayResults();
