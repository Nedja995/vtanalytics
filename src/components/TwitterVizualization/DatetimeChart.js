/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
export default {
  "type": "DatetimeChart",
  "isVegaLite": true,
  "filterName": "daterange",
  "ignoreFilters": true,
  "queryBody": {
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
  "responseDataPath": "aggregations.tweets.buckets",
  "filterValuesPath": [
    "range.date.gte",
    "range.date.lt"
  ],
  "filterQuery": {
    "range": {
      "date": {
        "gte": "fromvalue",
        "lt": "tovalue",
        "format": 'epoch_millis'
      }
    }
  },
  makeFilterQuery: (query, value) => {
    const clone = Object.assign({}, query);
    const from = value[0];
    const to = value[1];
    clone.range.date.gte = from;
    clone.range.date.lt = to;
    return clone;
  },
  "spec": {
    "$schema": "https://vega.github.io/schema/vega-lite/v3.json",
    "width": 500,
    "height": 300,
    "autosize": {
      "type": "fit",
      "contains": "padding"
    },
    "padding": 20,
    "data": {
      "name": "table",
      "values": [
        { "key_as_string": "2019-01-01", "doc_count": 123 },
        { "key_as_string": "2019-01-02", "doc_count": 50 },
        { "key_as_string": "2019-01-03", "doc_count": 89 }
      ]
    },
    "mark": "area",
    "selection": { "click": { "type": "interval", "encodings": ["x"] } },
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
