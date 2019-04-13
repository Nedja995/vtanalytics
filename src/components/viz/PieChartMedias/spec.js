/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 400,
  "height": 400,
  "autosize": { "type": "fit", "contains": "content", "resize": true },
  "padding": {
    "left": 20, "top": 5, "right": 10, "bottom": 20
  },
  "signals": [
    {
      "name": "click",
      "value": {},
      "on": [{ "events": "arc:click", "update": "datum" }]
    }
  ],
  "data": [
    {
      "name": "table",
      "transform": [
        { "type": "pie", "field": "doc_count", "sort": true },
        { "type": "formula", "as": "tooltip", "expr": "datum.key + ' ' + datum.doc_count" }
      ]
    }
  ],
  "scales": [
    {
      "name": "color",
      "type": "ordinal",
      "domain": { "data": "table", "field": "key" },
      "range": { "scheme": "category20" }
    }
  ],
  "legends": [
    {
      "fill": "color",
      "title": "Legend",
      "encode": { "symbols": { "update": { "shape": { "value": "square" } } } }
    }
  ],
  "marks": [
    {
      "type": "arc",
      "from": { "data": "table" },
      "encode": {
        "enter": {
          "fill": { "scale": "color", "field": "key" },
          "tooltip": { "signal": "datum.tooltip" }
        },
        "update": {
          "x": { "signal": "width / 2" },
          "y": { "signal": "height / 2" },
          "startAngle": { "field": "startAngle" },
          "endAngle": { "field": "endAngle" },
          "outerRadius": { "signal": "width / 2" },
          "fillOpacity": [{ "value": 1 }]
        },
        "hover": { "fillOpacity": [{ "value": 0.8 }] }
      }
    }
  ]
};
export default spec;
