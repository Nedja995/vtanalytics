/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const DatetimeChart = {
  isVegaLite: true,
  queryBody: {
    "aggs": {
      "tweets": {
        "date_histogram": {
          "field": 'date',
          "interval": '1d',
          "time_zone": 'Europe/Berlin',
          "min_doc_count": 1
        }
      }
    }
  },
  getData: (response) => {
    console.log(`getData: ${response}`);
    const { buckets } = response.aggregations.tweets;
    return { data: buckets };
  },
  spec: {
    "$schema": "https://vega.github.io/schema/vega-lite/v3.json",
    "autosize": {
      "type": "fit",
      "contains": "padding"
    },
    "padding": 20,
    "width": 200,
    "height": 100,
    "mark": "area",
    "selection": { "brush": { "type": "interval", "encodings": ["x"] } },
    "encoding": {
      "x": { "field": "key_as_string", "type": "temporal", "timeUnit": "yearmonthdate" },
      "y": {
        "field": "doc_count",
        "type": "quantitative",
        "axis": { "tickCount": 3, "grid": true }
      }
    }
  }
};
export default DatetimeChart;
