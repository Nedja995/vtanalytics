/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 400,
  "height": 200,
  "padding": 5,
  "autosize": {
    "type": "fit",
    "contains": "padding",
    "resize": true,
  },
  "signals": [

  ],
  "data": [
    {
      "name": "table",
    },
  ],
  "scales": [
    {
      "name": "xscale",
      "type": "linear",
      "domain": {
        "data": "table",
        "field": "amount",
      },
      "range": "width",
      "nice": true,
    },
    {
      "name": "yscale",
      "type": "band",
      "domain": {
        "data": "table",
        "field": "category",
        "sort": {
          "op": "max",
          "field": "amount",
          "order": "descending",
        },
      },
      "range": "height",
      "padding": 0.1,

    },
  ],
  "axes": [
    {
      "orient": "bottom",
      "scale": "xscale",
    },
    {
      "orient": "left",
      "scale": "yscale",
    },
  ],
  "marks": [
    {
      "type": "rect",
      "from": {
        "data": "table",
      },
      "encode": {
        "enter": {
          "x": {
            "scale": "xscale",
            "value": 0,
          },
          "x2": {
            "scale": "xscale",
            "field": "amount",
          },
          "y": {
            "scale": "yscale",
            "field": "category",
          },
          "height": {
            "scale": "yscale",
            "band": 1,
          },
        },
      },
    },
  ],
};
export default spec;
