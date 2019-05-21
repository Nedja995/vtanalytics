/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const LineChartActivity = {
  "name": "Activity Line Chart",
  "uuid": "3",
  "type": "LineChartActivity",
  "description": "Show active profiles and tweets counts by date",
  "thumbnail": "https://firebasestorage.googleapis.com/v0/b/vtanalytics-2c894.appspot.com/o/linechart.png?alt=media&token=d90739bf-b47a-4f74-982f-5c6c87f3f2f9",
  "esQueryBody": {
    "aggs": {
      "tweets": {
        "date_histogram": {
          "field": 'date',
          "interval": '1d',
          "time_zone": 'Europe/Berlin',
          "min_doc_count": 1,
        },
        "aggs": {
          "users": {
            "cardinality": {
              "field": 'username'
            }
          }
        }
      }
    }
  },
  "responseDataPath": "aggregations.tweets.buckets",
  "vegaSpec": {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "width": 500,
    "height": 300,
    "padding": {
      "left": 5, "top": 10, "right": 5, "bottom": 30
    },
    "autosize": {
      "type": "fit",
      "contains": "padding",
      "resize": true
    },
    "signals": [
      {
        "name": "indexDate",
        "update": "{}",
        "on": [
          { "events": "mousemove", "update": "invert('x', clamp(x(), 0, width))" }
        ]
      }
    ],
    "data": [
      {
        "name": "table",
        "format": {
          "type": "json",
          "parse": { "key": "date", "doc_count": "number" }
        },
        "transform": []
      }
    ],
    "scales": [
      {
        "name": "x",
        "type": "time",
        "nice": true,
        "range": "width",
        "domain": { "data": "table", "field": "key" }
      },
      {
        "name": "y",
        "type": "linear",
        "range": "height",
        "nice": true,
        "zero": true,
        "domain": { "data": "table", "field": "doc_count" }
      },
      { "name": "color", "type": "ordinal", "range": ["#1f77b4", "#E41414"] }
    ],
    "legends": [
      {
        "fill": "color",
        "title": "Legend",
        "offset": 0,
        "labelFontSize": 16,
        "values": ["Tweets", "Users"]
      }
    ],
    "axes": [
      {
        "orient": "bottom",
        "scale": "x",
        "labelAngle": 0,
        "labelFontSize": 16,
        "format": "%d-%m-%Y",
        "encode": {
          "labels": {
            "update": {
              "angle": { "value": 90 },
              "align": { "value": "left" },
              "baseline": { "value": "middle" }
            }
          }
        }
      },
      {
        "orient": "left",
        "scale": "y",
        "labelFontSize": 14
      }
    ],
    "marks": [
      {
        "type": "line",
        "from": { "data": "table" },
        "encode": {
          "update": {
            "x": { "scale": "x", "field": "key" },
            "y": { "scale": "y", "field": "doc_count" },
            "strokeWidth": { "value": 2 }
          }
        }
      },
      {
        "type": "line",
        "from": { "data": "table" },
        "encode": {
          "update": {
            "x": { "scale": "x", "field": "key" },
            "y": { "scale": "y", "field": "users.value" },
            "strokeWidth": { "value": 2 },
            "stroke": { "value": "#E41414" }
          }
        }
      },
      {
        "type": "rule",
        "from": { "data": "table" },
        "encode": {
          "enter": { "stroke": { "value": "red" }, "strokeWidth": { "value": 1 } },
          "update": {
            "x": { "scale": "x", "signal": "indexDate", "offset": 0 },
            "y": { "value": 0 },
            "y2": { "field": { "group": "height" } }
          },
          "exit": { "stroke": { "value": "white" }, "strokeWidth": { "value": 0 } }
        }
      },
      {
        "type": "text",
        "encode": {
          "update": {
            "x": { "scale": "x", "signal": "indexDate" },
            "y2": { "scale": "y", "signal": "" },
            "align": { "value": "center" },
            "text": { "signal": "timeFormat(indexDate, '%b %Y %d')" },
            "fill": { "value": "red" },
            "fontSize": { "value": 16 }

          }
        }
      },
      {
        "type": "symbol",
        "from": { "data": "table" },
        "encode": {
          "enter": { "fill": { "value": "#1f77b4" }, "stroke": { "value": "#652c90" } },
          "update": {
            "x": { "scale": "x", "field": "key" },
            "y": { "scale": "y", "field": "doc_count" },
            "opacity": { "value": 1 },
            "tooltip": {
              "fontSize": { "value": 16 },
              "signal": "{\"Date\": timeFormat(indexDate, '%b %Y %d'), \"Tweets\": datum.doc_count, \"Users\": datum.users.value, \"Ratio\": format(datum.users.value / datum.doc_count, '0.1%')}"
            }
          },
          "hover": { "opacity": { "value": 0.5 } }
        }
      },
      {
        "type": "symbol",
        "from": { "data": "table" },
        "encode": {
          "enter": { "fill": { "value": "#E41414" }, "stroke": { "value": "#652c90" } },
          "update": {
            "x": { "scale": "x", "field": "key" },
            "y": { "scale": "y", "field": "users.value" },
            "opacity": { "value": 1 },
            "tooltip": {
              "signal": "{\"Date\": timeFormat(indexDate, '%b %Y %d'), \"Tweets\": datum.doc_count, \"Users\": datum.users.value, \"Ratio\": format(datum.users.value / datum.doc_count, '0.1%')}"
            }
          },
          "hover": { "opacity": { "value": 0.5 } }
        }
      }
    ]
  }
};
export default LineChartActivity;
