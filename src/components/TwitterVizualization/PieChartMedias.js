/* eslint-disable comma-dangle */
/* eslint-disable quotes */
/* eslint-disable quote-props */
const PieChartMedias = {
  "name": "Most shared Medias",
  "uuid": "5",
  "type": "PieChartMedias",
  "description": "Represents most shared medias url",
  "thumbnail": "https://firebasestorage.googleapis.com/v0/b/vtanalytics-2c894.appspot.com/o/pie.png?alt=media&token=de5652cf-52cb-476d-916c-bf0e4e8c5b84",
  "filterName": "media",
  "esQueryBody": {
    "aggs": {
      "medias": {
        "terms": {
          "script": {
            "source": "def st = doc['tweet.raw'].value;\ndef ret = '';\n\nint start = st.indexOf('http');\nif(start > -1) {\nret = st.substring(start);\n}\nelse {\nstart = st.indexOf('www');\nif(start > -1) {ret = st.substring(start);}\nelse {start = st.indexOf('://');if(start > -1) {ret = st.substring(start);}}\n}\n\nint end = ret.indexOf(' ');\nif(end > -1){ret = ret.substring(0, end - 2);}\n\ndef dStart = ret.indexOf('://');\nif(dStart > -1){ret = ret.substring(dStart + 3);}\n\ndStart = ret.indexOf('www.');\nif(dStart > -1){ret = ret.substring(dStart + 4);}\n\n\ndef dEnd = ret.indexOf('/');\nif(dEnd > -1){ret = ret.substring(0, dEnd);}\n\nreturn ret;",
            "lang": 'painless'
          },
          "size": 30,
          "order": {
            "_count": 'desc'
          },
          "valueType": 'string',
          "exclude": '""|"twitter.com"'
        }
      }
    }
  },
  "responseDataPath": "aggregations.medias.buckets",
  "filterValuesPath": [
    "script.script.params.value"
  ],
  "esFilterQuery": {
    "script": {
      "script": {
        "source": "boolean compare(Supplier s, def v) {return s.get() == v;}compare(() -> { def st = doc['tweet.raw'].value;\ndef ret = '';\n\nint start = st.indexOf('http');\nif(start > -1) {\nret = st.substring(start);\n}\nelse {\nstart = st.indexOf('www');\nif(start > -1) {ret = st.substring(start);}\nelse {start = st.indexOf('://');if(start > -1) {ret = st.substring(start);}}\n}\n\nint end = ret.indexOf(' ');\nif(end > -1){ret = ret.substring(0, end - 2);}\n\ndef dStart = ret.indexOf('://');\nif(dStart > -1){ret = ret.substring(dStart + 3);}\n\ndStart = ret.indexOf('www.');\nif(dStart > -1){ret = ret.substring(dStart + 4);}\n\n\ndef dEnd = ret.indexOf('/');\nif(dEnd > -1){ret = ret.substring(0, dEnd);}\n\nreturn ret; }, params.value);",
        "lang": 'painless',
        "params": {
          "value": "value"
        }
      }
    }
  },
  "vegaSpec": {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    "width": 350,
    "height": 350,
    "autosize": { "type": "fit", "contains": "padding", "resize": false },
    "padding": {
      "left": 20, "top": 10, "right": 20, "bottom": 20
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
          {
            "type": "formula",
            "as": "tooltip",
            "expr": "datum.key + ' ' + datum.doc_count"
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
        "labelFontSize": 16,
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
            "tooltip": { "signal": "datum.tooltip" },
            "stroke": { "value": "#f00" }
          },
          "update": {
            "x": { "signal": "width / 2" },
            "y": { "signal": "height / 2" },
            "startAngle": { "field": "startAngle" },
            "endAngle": { "field": "endAngle" },
            "outerRadius": { "signal": "width / 2" },
            "fillOpacity": [{ "value": 1 }],
            "strokeWidth": { "value": 0 }
          },
          "hover": {
            "fillOpacity": [{ "value": 0.8 }],
            "outerRadius": { "signal": "width / 1.9" },
            "strokeWidth": { "value": 1 }
          }
        }
      }
    ]
  }
};
export default PieChartMedias;
