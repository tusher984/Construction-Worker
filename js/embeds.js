(function syncChartThemes() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncChartThemes, { once: true });
    return;
  }

  const page = document.documentElement;
  const charts = document.querySelectorAll('iframe.cs-embed');

  function sendTheme(chart) {
    const theme = page.classList.contains('dark-mode') ? 'dark' : 'light';
    chart.contentWindow?.postMessage({ netraTheme: theme }, '*');
  }

  function updateCharts() {
    charts.forEach(sendTheme);
  }

  new MutationObserver(updateCharts).observe(page, {
    attributes: true,
    attributeFilter: ['class']
  });

  window.addEventListener('message', function (event) {
    if (!event.data?.netraEmbedReady) return;
    const chart = Array.from(charts).find(frame => frame.contentWindow === event.source);
    if (chart) sendTheme(chart);
  });

  charts.forEach(chart => chart.addEventListener('load', () => sendTheme(chart)));
  updateCharts();
})();
