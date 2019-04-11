/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 400,
  "height": 400,
  "padding": 8,
  "autosize": { "type": "fit", "contains": "padding", "resize": true },
  "signals": [
    {
      "name": "count",
      "value": 20,
      "bind": {
        "input": "range", "min": 5, "max": 50, "step": 1
      }
    }
  ],
  "data": [
    {
      "name": "table",
      "transform": [
        {
          "type": "window",
          "sort": { "field": "doc_count", "order": "descending" },
          "ops": ["row_number"],
          "as": ["rank"]
        },
        { "type": "filter", "expr": "datum.rank <= count" }
      ]
    }
  ],
  "scales": [
    {
      "name": "xscale",
      "type": "linear",
      "domain": { "data": "table", "field": "doc_count" },
      "range": "width",
      "nice": true
    },
    {
      "name": "yscale",
      "type": "band",
      "domain": {
        "data": "table",
        "field": "key",
        "sort": { "op": "max", "field": "doc_count", "order": "descending" }
      },
      "range": "height",
      "padding": 0.1
    }
  ],
  "axes": [
    { "orient": "bottom", "scale": "xscale" },
    { "orient": "left", "scale": "yscale" }
  ],
  "marks": [
    {
      "type": "rect",
      "from": { "data": "table" },
      "encode": {
        "update": {
          "x": { "scale": "xscale", "value": 0 },
          "x2": { "scale": "xscale", "field": "doc_count" },
          "y": { "scale": "yscale", "field": "key" },
          "height": { "scale": "yscale", "band": 1 }
        }
      }
    }
  ]
};
export default spec;
