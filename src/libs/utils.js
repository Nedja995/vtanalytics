/* eslint-disable import/prefer-default-export */

export const dictToArray = (dict) => {
  if (!dict) {
    return [];
  }
  const keys = Object.keys(dict);
  const arr = keys.map(v => Object.assign({}, dict[v], { id: v }));
  return arr;
};

export const replaceAllSubstrings = (str, search, replacement) => {
  const target = str;
  return target.split(search).join(replacement);
};
