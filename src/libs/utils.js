/* eslint-disable import/prefer-default-export */

export const dictToArray = (dict) => {
  const keys = Object.keys(dict);
  const arr = keys.map(v => Object.assign({}, dict[v], { key: v }));
  return arr;
};
