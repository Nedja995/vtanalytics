/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v3.json",
  "autosize": {
    "type": "fit",
    "contains": "padding"
  },
  "padding": 20,
  "width": 200,
  "height": 50,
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
};
export default spec;
