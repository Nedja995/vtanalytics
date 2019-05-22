/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
export default {
  "name": "Filter for date",
  "uuid": "1",
  "description": "Use this chart for filtering date. It will not respond to filters. Should be static item in layout to prevend drop&drag.",
  "type": "DatetimeChart",
  "thumbnail": "https://firebasestorage.googleapis.com/v0/b/vtanalytics-2c894.appspot.com/o/datefilter.png?alt=media&token=45851d45-ed95-4f44-ba8d-4402877b4545",
  "isVegaLite": true,
  "filterName": "daterange",
  "ignoreFilters": true,
  "responseDataPath": "aggregations.tweets.buckets",
  "esQueryBody": {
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
  "filterValuesPath": [
    "range.date.gte",
    "range.date.lt"
  ],
  "esFilterQuery": {
    "range": {
      "date": {
        "gte": "fromvalue",
        "lt": "tovalue",
        "format": 'epoch_millis'
      }
    }
  },
  "vegaSpec": {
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
