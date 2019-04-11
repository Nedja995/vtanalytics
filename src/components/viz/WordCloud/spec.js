/* eslint-disable quotes */
/* eslint-disable quote-props */
const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 600,
  "height": 400,
  "padding": 2,
  "autosize": {
    "type": "fit",
    "contains": "padding",
    "resize": true,
  },
  "data": [
    {
      "name": "table",
      "transform": [
        {
          "type": "wordcloud",
          "size": [
            600,
            350,
          ],
          "text": {
            "field": "key",
          },
          "fontSize": {
            "field": "doc_count",
          },
          "fontSizeRange": [
            16,
            56,
          ],
          "padding": 4,
        },
      ],
    },
  ],
  "scales": [
    {
      "name": "color",
      "type": "ordinal",
      "domain": {
        "data": "table",
        "field": "key",
      },
      "range": [
        "#d5a928",
        "#652c90",
        "#939597",
      ],
    },
  ],
  "marks": [
    {
      "type": "text",
      "from": {
        "data": "table",
      },
      "encode": {
        "update": {
          "text": {
            "field": "key",
          },
          "align": {
            "value": "center",
          },
          "baseline": {
            "value": "alphabetic",
          },
          "x": {
            "field": "x",
          },
          "y": {
            "field": "y",
          },
          "fontSize": {
            "field": "fontSize",
          },
          "fill": {
            "scale": "color",
            "field": "key",
          },
        },
      },
    },
  ],
};
export default spec;
