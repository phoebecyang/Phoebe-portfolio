const year = document.getElementById('reporting-year');
const countsByYear = JSON.parse(document.getElementById('nyc-quarter-data').textContent);
const charts = Array.from(document.querySelectorAll('[data-program]'));
const summary = document.querySelector('.nyc-year-summary');
const format = new Intl.NumberFormat('en-US');

year.addEventListener('change', () => {
  const peakQuarters = charts.map(chart => {
    const counts = Object.values(countsByYear[year.value][chart.dataset.program]);
    const peak = Math.max(...counts);
    chart.querySelectorAll('.bar-chart li').forEach((row, index) => {
      row.querySelector('strong').textContent = format.format(counts[index]);
      row.querySelector('.bar-track span').style.setProperty('--size', `${100 * counts[index] / peak}%`);
    });
    return counts.flatMap((count, index) => count === peak ? [`Q${index + 1}`] : []).join(' and ');
  });
  summary.textContent = `In ${year.value}, pantry service peaked in ${peakQuarters[0]} and soup kitchen meals peaked in ${peakQuarters[1]}.`;
});
year.closest('label').hidden = false;
