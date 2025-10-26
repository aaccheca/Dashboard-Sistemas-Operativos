const ctx = document.getElementById('osChart').getContext('2d');
const chartTypeSelector = document.getElementById('chartType');

// Base de Datos
const years = [2001, 2005, 2010, 2020, 2024];
const dataSets = {
  Windows: {
    label: 'Windows',
    data: [90, 85, 80, 75, 70],
    borderColor: '#0078D7',
    backgroundColor: 'rgba(0,120,215,0.5)'
  },
  Linux: {
    label: 'Linux',
    data: [5, 10, 12, 15, 18],
    borderColor: '#2CBB3F',
    backgroundColor: 'rgba(44,187,63,0.5)'
  },
  macOS: {
    label: 'macOS',
    data: [5, 5, 8, 10, 12],
    borderColor: '#999',
    backgroundColor: 'rgba(153,153,153,0.5)'
  }
};

// Crear el gráfico
let chart;
function createChart(type = 'line') {
  const selectedOS = Array.from(document.querySelectorAll('input[type=checkbox]:checked'))
                          .map(i => i.value);
  const datasets = selectedOS.map(os => ({
    ...dataSets[os],
    fill: type === 'line',
    tension: 0.3
  }));

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type,
    data: {
      labels: years,
      datasets
    },
    options: {
      responsive: true,
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true
          }
        },
        title: {
          display: true,
          text: 'Porcentaje de usuarios por sistema operativo (2001–2024)',
          font: {
            size: 18
          }
        },
        tooltip: {
          backgroundColor: '#333',
          titleColor: '#fff',
          bodyColor: '#fff'
        }
      }
    }
  });
}

// Inicializar gráfico
createChart();

// Eventos
document.querySelectorAll('input[type=checkbox]').forEach(input => {
  input.addEventListener('change', () => createChart(chartTypeSelector.value));
});

chartTypeSelector.addEventListener('change', () => createChart(chartTypeSelector.value));
