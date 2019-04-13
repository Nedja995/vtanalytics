/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 300,
  "height": 300,
  "autosize": { "type": "fit", "contains": "padding", "resize": true },
  "padding": {
    "left": 20, "top": 5, "right": 10, "bottom": 20
  },
  "signals": [
    {
      "name": "click",
      "value": {},
      "on": [
        { "events": "arc:click", "update": "datum" }
      ]
    }
  ],
  "data": [
    {
      "name": "table",
      "transform": [
        {
          "type": "pie",
          "field": "doc_count",
          "sort": true
        }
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
      "encode": {
        "symbols": {
          "update": {
            "shape": {
              "value": "square"
            }
          }
        }
      }
    }
  ],
  "marks": [
    {
      "type": "arc",
      "from": { "data": "table" },
      "encode": {
        "update": {
          "fill": { "scale": "color", "field": "key" },
          "x": { "signal": "width / 2" },
          "y": { "signal": "height / 2" },
          "startAngle": { "field": "startAngle" },
          "endAngle": { "field": "endAngle" },
          "outerRadius": { "signal": "width / 2" }
        }
      }
    }
  ]
};
export default spec;
