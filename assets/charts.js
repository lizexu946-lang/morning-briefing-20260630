(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart 1: Global Market Overview (Bar Chart) ---
  var chartMarket = echarts.init(document.getElementById('chart-market'), null, { renderer: 'svg' });
  chartMarket.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    legend: { data: ['涨跌幅(%)'], top: 5, textStyle: { color: muted, fontSize: 11 } },
    grid: { left: 50, right: 20, top: 40, bottom: 60 },
    xAxis: {
      type: 'category',
      data: ['纳斯达克', '标普500', '道琼斯', '美元指数', '美元/日元', 'WTI原油', '布伦特原油', '伦敦金现'],
      axisLabel: { rotate: 30, color: muted, fontSize: 10 },
      axisLine: { lineStyle: { color: rule } }
    },
    yAxis: {
      type: 'value',
      name: '%',
      nameTextStyle: { color: muted, fontSize: 10 },
      axisLabel: { color: muted, fontSize: 10, formatter: '{value}%' },
      splitLine: { lineStyle: { color: rule } }
    },
    series: [{
      name: '涨跌幅(%)',
      type: 'bar',
      data: [
        { value: 2.07, itemStyle: { color: accent } },
        { value: 1.18, itemStyle: { color: accent } },
        { value: 0.59, itemStyle: { color: accent } },
        { value: 0.17, itemStyle: { color: accent } },
        { value: 0.1, itemStyle: { color: accent } },
        { value: null, itemStyle: { color: '#f39c12' } },
        { value: null, itemStyle: { color: '#f39c12' } },
        { value: -1.78, itemStyle: { color: '#27ae60' } }
      ],
      barWidth: '45%',
      label: {
        show: true,
        position: 'top',
        formatter: function(p) {
          if (p.value === null) return '上涨';
          return p.value + '%';
        },
        fontSize: 10,
        color: ink
      }
    }]
  });
  window.addEventListener('resize', function() { chartMarket.resize(); });

  // --- Chart 2: NEV Penetration Rate (Line + Area) ---
  var chartNev = echarts.init(document.getElementById('chart-nev'), null, { renderer: 'svg' });
  chartNev.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: { data: ['新能源渗透率', '50%线'], top: 5, textStyle: { color: muted, fontSize: 11 } },
    grid: { left: 50, right: 20, top: 40, bottom: 40 },
    xAxis: {
      type: 'category',
      data: ['2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'],
      axisLabel: { rotate: 30, color: muted, fontSize: 10 },
      axisLine: { lineStyle: { color: rule } }
    },
    yAxis: {
      type: 'value',
      name: '%',
      nameTextStyle: { color: muted, fontSize: 10 },
      min: 40,
      max: 70,
      axisLabel: { color: muted, fontSize: 10, formatter: '{value}%' },
      splitLine: { lineStyle: { color: rule } }
    },
    series: [
      {
        name: '新能源渗透率',
        type: 'line',
        smooth: true,
        areaStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: accent + '55' }, { offset: 1, color: accent + '05' }] } },
        lineStyle: { color: accent, width: 2.5 },
        itemStyle: { color: accent },
        symbol: 'circle',
        symbolSize: 6,
        data: [50.8, 52.1, 53.5, 54.8, 55.9, 57.2, 56.8, 58.4, 59.7, 60.5, 61.8, 63.6],
        label: { show: true, position: 'top', formatter: '{c}%', fontSize: 9, color: ink }
      },
      {
        name: '50%线',
        type: 'line',
        lineStyle: { color: muted, type: 'dashed', width: 1 },
        symbol: 'none',
        data: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50]
      }
    ]
  });
  window.addEventListener('resize', function() { chartNev.resize(); });
})();
