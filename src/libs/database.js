/* eslint-disable import/prefer-default-export */
import uuidv4 from 'uuid/v4';

// const replaceAll = (str, search, replacement) => {
//   const target = str;
//   return target.replace(new RegExp(search, 'g'), replacement);
// };


export function replaceSchemaSymbol(jsonObject) {
  let json = JSON.stringify(jsonObject);
  // console.log(json);
  // json = replaceAll(json, '"CONVERT_TO_OBJECT"', {});
  json = replaceAll(json, '"schema"', '"$schema"');
  const visualizations = JSON.parse(json);
  return visualizations;
}

export function dictToArray(dict) {
  const keys = Object.keys(dict);
  return keys.map((v) => {
    let vis = dict[v];
    // const js = JSON.stringify(vis);
    vis = Object.assign({}, vis);
    // const jsn = js.replace('","type"', `","uuid":"${v}","type"`);
    // vis = JSON.parse(jsn);
    // vis.uuid = v;
    return vis;
  });
}
