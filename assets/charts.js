(function() {
  var navy = '#0a1628';
  var indigo = '#4f46e5';
  var amber = '#f59e0b';
  var ink = '#1a1a2e';
  var muted = '#8b8ba7';
  var border = '#e2ddd4';
  var cream = '#faf8f5';

  // --- Chart 1: Global Market Overview ---
  var chartMarket = echarts.init(document.getElementById('chart-market'), null, { renderer: 'svg' });
  chartMarket.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' }, backgroundColor: '#fff', borderColor: border, textStyle: { color: ink, fontSize: 12 } },
    grid: { left: 45, right: 15, top: 30, bottom: 55 },
    xAxis: {
      type: 'category',
      data: ['纳斯达克', '标普500', '道琼斯', '美元指数', '美元/日元', 'WTI原油', '布伦特原油', '伦敦金现'],
      axisLabel: { rotate: 35, color: muted, fontSize: 10, fontFamily: 'Noto Sans SC' },
      axisLine: { lineStyle: { color: border } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '涨跌幅 %',
      nameTextStyle: { color: muted, fontSize: 10, fontFamily: 'Noto Sans SC' },
      axisLabel: { color: muted, fontSize: 10, formatter: '{value}%' },
      splitLine: { lineStyle: { color: '#f0ece6', type: 'dashed' } },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [{
      type: 'bar',
      data: [
        { value: 2.07, itemStyle: { color: indigo, borderRadius: [4, 4, 0, 0] } },
        { value: 1.18, itemStyle: { color: indigo, borderRadius: [4, 4, 0, 0] } },
        { value: 0.59, itemStyle: { color: indigo, borderRadius: [4, 4, 0, 0] } },
        { value: 0.17, itemStyle: { color: indigo, borderRadius: [4, 4, 0, 0] } },
        { value: 0.1, itemStyle: { color: indigo, borderRadius: [4, 4, 0, 0] } },
        { value: null, itemStyle: { color: amber, borderRadius: [4, 4, 0, 0] } },
        { value: null, itemStyle: { color: amber, borderRadius: [4, 4, 0, 0] } },
        { value: -1.78, itemStyle: { color: '#10b981', borderRadius: [0, 0, 4, 4] } }
      ],
      barWidth: '42%',
      label: {
        show: true,
        position: function(p) { return p.value >= 0 ? 'top' : 'bottom'; },
        formatter: function(p) { return p.value === null ? '上涨' : p.value + '%'; },
        fontSize: 10,
        color: ink,
        fontFamily: 'JetBrains Mono'
      }
    }]
  });
  window.addEventListener('resize', function() { chartMarket.resize(); });

  // --- Chart 2: NEV Penetration ---
  var chartNev = echarts.init(document.getElementById('chart-nev'), null, { renderer: 'svg' });
  chartNev.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, backgroundColor: '#fff', borderColor: border, textStyle: { color: ink, fontSize: 12 } },
    legend: { data: ['新能源渗透率', '50%基准线'], top: 5, textStyle: { color: muted, fontSize: 11, fontFamily: 'Noto Sans SC' } },
    grid: { left: 50, right: 20, top: 40, bottom: 45 },
    xAxis: {
      type: 'category',
      data: ['2025-07', '08', '09', '10', '11', '12', '2026-01', '02', '03', '04', '05', '06'],
      axisLabel: { color: muted, fontSize: 10, fontFamily: 'Noto Sans SC' },
      axisLine: { lineStyle: { color: border } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '渗透率 %',
      nameTextStyle: { color: muted, fontSize: 10, fontFamily: 'Noto Sans SC' },
      min: 45, max: 70,
      axisLabel: { color: muted, fontSize: 10, formatter: '{value}%', fontFamily: 'JetBrains Mono' },
      splitLine: { lineStyle: { color: '#f0ece6', type: 'dashed' } },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        name: '新能源渗透率',
        type: 'line',
        smooth: 0.4,
        symbol: 'circle',
        symbolSize: 7,
        lineStyle: { color: indigo, width: 3 },
        itemStyle: { color: '#fff', borderColor: indigo, borderWidth: 2.5 },
        areaStyle: {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [{ offset: 0, color: 'rgba(79,70,229,0.2)' }, { offset: 1, color: 'rgba(79,70,229,0.02)' }]
          }
        },
        data: [50.8, 52.1, 53.5, 54.8, 55.9, 57.2, 56.8, 58.4, 59.7, 60.5, 61.8, 63.6],
        label: { show: true, position: 'top', formatter: '{c}%', fontSize: 9, color: ink, fontFamily: 'JetBrains Mono' }
      },
      {
        name: '50%基准线',
        type: 'line',
        lineStyle: { color: muted, type: 'dashed', width: 1 },
        symbol: 'none',
        data: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50]
      }
    ]
  });
  window.addEventListener('resize', function() { chartNev.resize(); });
})();
