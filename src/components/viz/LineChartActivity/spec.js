/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 500,
  "height": 200,
  "padding": {
    "left": 20, "top": 5, "right": 10, "bottom": 30
  },
  "autosize": {
    "type": "fit",
    "contains": "padding",
    "resize": true
  },
  "signals": [],
  "data": [
    {
      "name": "table",
      "format": {
        "type": "json",
        "parse": {
          "key": "date",
          "doc_count": "number"
        }
      }
    }
  ],
  "scales": [
    {
      "name": "x",
      "type": "time",
      "nice": true,
      "range": "width",
      "domain": {
        "data": "table",
        "field": "key"
      }
    },
    {
      "name": "y",
      "type": "linear",
      "range": "height",
      "nice": true,
      "zero": true,
      "domain": {
        "data": "table",
        "field": "doc_count"
      }
    },
    {
      "name": "color",
      "type": "ordinal",
      "range": ["#1f77b4", "#E41414"]
    }
  ],
  "legends": [
    {
      "fill": "color",
      "title": "Legend",
      "offset": 0,
      "values": ["Tweets", "Users"]
    }
  ],
  "axes": [
    {
      "orient": "bottom",
      "scale": "x",
      "labelAngle": 0,
      "format": "%Y-%m-%d",
      "encode": {
        "labels": {
          "update": {
            "angle": {
              "value": 90
            },
            "align": {
              "value": "left"
            },
            "baseline": {
              "value": "middle"
            }
          }
        }
      }
    },
    {
      "orient": "left",
      "scale": "y"
    }
  ],
  "marks": [
    {
      "type": "line",
      "from": {
        "data": "table"
      },
      "encode": {
        "enter": {
          "x": {
            "scale": "x",
            "field": "key"
          },
          "y": {
            "scale": "y",
            "field": "doc_count"
          },
          "strokeWidth": {
            "value": 2
          }
        }
      }
    },
    {
      "type": "line",
      "from": {
        "data": "table"
      },
      "encode": {
        "update": {
          "x": {
            "scale": "x",
            "field": "key"
          },
          "y": {
            "scale": "y",
            "field": "users.value"
          },
          "strokeWidth": {
            "value": 2
          },
          "stroke": { "value": "#E41414" }
        }
      }
    }
  ]
};
export default spec;
