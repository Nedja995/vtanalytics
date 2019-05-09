## Make new visualization

### Required

```
{   
  "name": "",
  "type": "",
  "filterName": "username",

  "responseDataPath": "aggregations.users.buckets",
  "esQueryBody": {
    "aggs": {
      "users": {
        "terms": {
          "field": "username",
          "size": 50
        }
      }
    }
  },
  "vegaSpec": {
    "$schema": "https://vega.github.io/schema/vega/v5.json",
    ...
  }
}
```

### Optional

```
{
  "description": "",
  "thumbnail": "",

  "paddingHorizontal": 60,
  "paddingVerical": 60,

  "esFilterQuery": {
    "match_phrase": {
      "username": {
        "query": "value"
      }
    }
  },
  "filterValuesPath": [
    "match_phrase.username.query"
  ],
}
```
