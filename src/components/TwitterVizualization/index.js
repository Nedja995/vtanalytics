/* eslint-disable import/prefer-default-export */
import React from 'react';
import Vizualization from '../Visualization';

import BarChartUsers from './BarChartUsers';
import DatetimeChart from './DatetimeChart';
import LineChartActivity from './LineChartActivity';
import PieChartMedias from './PieChartMedias';
import WordCloud from './WordCloud';

export const MakeVis = (elasticsearch, index, props, visSpec, filters = []) => (
  <Vizualization
    title="Users Activity"
    visSpec={visSpec}
    elasticsearch={elasticsearch}
    index={index}
  />
);

export const TwitterVizualization = (
  elasticsearch,
  index, type,
  props,
  filters = [],
) => {
  if (type === 'DatetimeChart') {
    return MakeVis(elasticsearch, index, props, DatetimeChart, filters);
  }
  if (type === 'BarChartUsers') {
    return MakeVis(elasticsearch, index, props, BarChartUsers, filters);
  }
  if (type === 'LineChartActivity') {
    return MakeVis(elasticsearch, index, props, LineChartActivity, filters);
  }
  if (type === 'WordCloud') {
    return MakeVis(elasticsearch, index, props, WordCloud, filters);
  }
  if (type === 'PieChartMedias') {
    return MakeVis(elasticsearch, index, props, PieChartMedias, filters);
  }
  // if (type === 'DatetimeChart') {
  //   return DatetimeChart(elasticsearch, index, props, filters);
  // }
  return <div />;
};
