export default loadLocalVisualizationsSpec = async () => {
  const BarChartUsers = await import('../components/TwitterVizualization/BarChartUsers');
  const DatetimeChart = await import('../components/TwitterVizualization/DatetimeChart');
  const LineChartActivity = await import('../components/TwitterVizualization/LineChartActivity');
  const PieChartMedias = await import('../components/TwitterVizualization/PieChartMedias');
  const HashtagsWordCloud = await import('../components/TwitterVizualization/HashtagsWordCloud');
  const TweetsWordCloud = await import('../components/TwitterVizualization/TweetsWordCloud');
  const specs = [
    BarChartUsers.default,
    DatetimeChart.default,
    LineChartActivity.default,
    PieChartMedias.default,
    TweetsWordCloud.default,
    HashtagsWordCloud.default,
  ];
  return specs;
};
