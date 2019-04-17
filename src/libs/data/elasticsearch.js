/* eslint-disable import/prefer-default-export */
/* eslint-disable no-param-reassign */

const getNestedObject = (nestedObj, pathArr) => pathArr.reduce((obj, key) => ((obj && obj[key] !== 'undefined') ? obj[key] : undefined), nestedObj);

const checkQuery = (query) => {
  const must = getNestedObject(query, ['body', 'query', 'bool', 'must']);
  if (must === undefined) {
    query.body.query = { bool: { must: [] } };
  }
  return query;
};

export function addFilterUsername(query, username) {
  // Target query to add
  const targetQuery = {
    match_phrase: {
      username: {
        query: username,
      },
    },
  };
  query = checkQuery(query);
  // Add
  query.body.query.bool.must.push(targetQuery);
  return query;
}

export function addFilterMedia(query, name) {
  const targetQuery = {
    script: {
      script: {
        source: "boolean compare(Supplier s, def v) {return s.get() == v;}compare(() -> { def st = doc['tweet.raw'].value;\ndef ret = '';\n\nint start = st.indexOf('http');\nif(start > -1) {\nret = st.substring(start);\n}\nelse {\nstart = st.indexOf('www');\nif(start > -1) {ret = st.substring(start);}\nelse {start = st.indexOf('://');if(start > -1) {ret = st.substring(start);}}\n}\n\nint end = ret.indexOf(' ');\nif(end > -1){ret = ret.substring(0, end - 2);}\n\ndef dStart = ret.indexOf('://');\nif(dStart > -1){ret = ret.substring(dStart + 3);}\n\ndStart = ret.indexOf('www.');\nif(dStart > -1){ret = ret.substring(dStart + 4);}\n\n\ndef dEnd = ret.indexOf('/');\nif(dEnd > -1){ret = ret.substring(0, dEnd);}\n\nreturn ret; }, params.value);",
        lang: 'painless',
        params: {
          value: name,
        },
      },
    },
  };
  query = checkQuery(query);
  query.body.query.bool.must.push(targetQuery);
  return query;
}


export function addFilterHashtag(query, value) {
  // Target query to add
  const targetQuery = {
    match_phrase: {
      hashtags: {
        query: value,
      },
    },
  };
  query = checkQuery(query);
  // Add
  query.body.query.bool.must.push(targetQuery);
  return query;
}

export function addFilterDateRange(query, from, to) {
  const targetQuery = {
    range: {
      date: {
        gte: from,
        lt: to,
        format: 'epoch_millis',
      },
    },
  };
  query = checkQuery(query);
  // Add
  query.body.query.bool.must.push(targetQuery);
  return query;
}
