/* eslint-disable import/prefer-default-export */
import BarChartUsers from './BarChartUsers';
import DatetimeChart from './DatetimeChart';
import LineChartActivity from './LineChartActivity';
import PieChartMedias from './PieChartMedias';
import HashtagsWordCloud from './HashtagsWordCloud';
import TweetsWordCloud from './TweetsWordCloud';

const specs = [
  BarChartUsers,
  DatetimeChart,
  LineChartActivity,
  PieChartMedias,
  TweetsWordCloud,
  HashtagsWordCloud,
];
export const getSpecs = () => specs;

export const getSpec = type => specs.find(i => i.type === type);
