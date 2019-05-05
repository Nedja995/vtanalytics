/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
export default {
  "type": "Tweets WordCloud",
  "field": "hashtags",
  "filterName": "word",
  "esQueryBody": {
    "aggs": {
      "words": {
        "terms": {
          "field": "tweet",
          "size": 30,
          "order": {
            "_count": 'desc'
          }
        }
      }
    }
  },
  "responseDataPath": "aggregations.words.buckets",
  "filterValuesPath": [
    "match_phrase.tweet.query"
  ],
  "esFilterQuery": {
    "match_phrase": {
      "tweet": {
        "query": "value"
      }
    }
  },
  "vegaSpec": {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "width": 600,
    "height": 400,
    "autosize": { "type": "fit", "contains": "padding", "resize": true },
    "padding": {
      "left": 20, "top": 10, "right": 20, "bottom": 20
    },
    "signals": [
      {
        "name": "click",
        "value": {},
        "on": [{ "events": "text:click", "update": "datum" }]
      },
      {
        "name": "tooltip",
        "value": {},
        "on": [
          { "events": "text:mouseover", "update": "datum" },
          { "events": "text:mouseout", "update": "{}" }
        ]
      }
    ],
    "data": [
      {
        "name": "table",
        "transform": [
          {
            "type": "wordcloud",
            "size": [600, 350],
            "text": { "field": "key" },
            "fontSize": { "field": "doc_count" },
            "fontSizeRange": [16, 56],
            "padding": 4
          }
        ]
      }
    ],
    "scales": [
      {
        "name": "color",
        "type": "ordinal",
        "domain": { "data": "table", "field": "key" },
        "range": ["#d5a928", "#652c90", "#939597"]
      }
    ],
    "marks": [
      {
        "type": "text",
        "from": { "data": "table" },
        "encode": {
          "update": {
            "text": { "field": "key" },
            "align": { "value": "center" },
            "baseline": { "value": "alphabetic" },
            "x": { "field": "x" },
            "y": { "field": "y" },
            "fontSize": { "field": "fontSize" },
            "fill": { "scale": "color", "field": "key" },
            "fontWeight": { "value": "normal" }
          },
          "hover": {
            "fontWeight": { "value": "bold" }
          }
        }
      }
    ]
  }
};
