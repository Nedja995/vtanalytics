/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const BarChartUsers = {
  type: "BarChartUsers",
  filterName: "username",
  paddingHorizontal: 60,
  queryBody: {
    "aggs": {
      "users": {
        "terms": {
          "field": 'username',
          "size": 50
        }
      }
    }
  },
  filterQuery: {
    "match_phrase": {
      "username": {
        "query": 'value'
      }
    }
  },
  makeFilterQuery: (query, value) => {
    const clone = Object.assign({}, query);
    clone.match_phrase.username.query = value;
    return clone;
  },
  getData: (response) => {
    const { buckets } = response.aggregations.users;
    return { data: buckets };
  },
  spec: {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "width": 400,
    "height": 400,
    "padding": {
      "left": 20, "top": 5, "right": 10, "bottom": 2
    },
    "autosize": { "type": "fit", "contains": "padding", "resize": false },
    "signals": [
      {
        "name": "k",
        "value": 20,
        "bind": {
          "input": "range", "min": 10, "max": 50, "step": 1
        }
      },
      {
        "name": "tooltip",
        "value": {},
        "on": [
          { "events": "rect:mouseover", "update": "datum" },
          { "events": "rect:mouseout", "update": "{}" }
        ]
      },
      {
        "name": "click",
        "value": {},
        "on": [{ "events": "rect:click", "update": "datum" }]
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
          { "type": "filter", "expr": "datum.rank <= k" }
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
      { "orient": "bottom", "scale": "xscale", "labelFontSize": 12 },
      { "orient": "left", "scale": "yscale", "labelFontSize": 12 }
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
            "height": { "scale": "yscale", "band": 1 },
            "fill": { "value": "steelblue" },
            "tooltip": {
              "signal": "{\"User\": datum.key, \"Tweets\": datum.doc_count}"
            }
          },
          "hover": { "fill": { "value": "red" } }
        }
      },
      {
        "type": "text",
        "encode": {
          "enter": { "fill": { "value": "#333" } },
          "update": {
            "x": { "scale": "xscale", "signal": "tooltip.doc_count", "band": 1 },
            "y": { "scale": "yscale", "signal": "tooltip.key", "offset": 8 },
            "text": { "signal": "tooltip.doc_count" },
            "fontSize": { "value": 16 },
            "fontWeight": { "value": "bold" },
            "baseline": { "value": "middle" },
            "fillOpacity": [
              { "test": "datum === tooltip", "value": 0 },
              { "value": 1 }
            ]
          }
        }
      }
    ]
  }
};
export default BarChartUsers;
// export default { spec, queryBody };
