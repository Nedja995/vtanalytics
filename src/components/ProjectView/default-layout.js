export default function create(item) {
  item.visualizations = [{
    id: '1',
    type: 'DatetimeChart',
  }, {
    id: '2',
    type: 'BarChartUsers',
  }, {
    id: '3',
    type: 'LineChartActivity',
  }, {
    field: 'hashtags',
    id: '4',
    type: 'WordCloud',
  }, {
    field: 'tweet',
    id: '5',
    type: 'WordCloud',
  }, {
    id: '6',
    type: 'PieChartMedias',
  }];
  item.layouts = {
    lg: [{
      w: 12, h: 2, x: 0, y: 0, i: '1', minW: 2, minH: 2, moved: false, static: true,
    }, {
      w: 5, h: 6, x: 0, y: 2, i: '2', minW: 2, minH: 3, moved: false, static: false,
    }, {
      w: 7, h: 5, x: 5, y: 2, i: '3', minW: 2, minH: 3, moved: false, static: false,
    }, {
      w: 5, h: 4, x: 0, y: 14, i: '4', minW: 2, minH: 3, moved: false, static: false,
    }, {
      w: 5, h: 6, x: 0, y: 8, i: '5', minW: 2, minH: 3, moved: false, static: false,
    }, {
      w: 5, h: 7, x: 5, y: 7, i: '6', minW: 2, minH: 3, moved: false, static: false,
    }],
  };
  return item;
}
