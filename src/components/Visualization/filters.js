/* eslint-disable no-plusplus */
import _ from 'lodash';
import { getSpecs } from '../TwitterVizualization';

const specs = getSpecs();

const getNestedObject = (nestedObj, pathArr) => pathArr.reduce((obj, key) => ((obj && obj[key] !== 'undefined') ? obj[key] : undefined), nestedObj);

const checkQuery = (query) => {
  const must = getNestedObject(query, ['body', 'query', 'bool', 'must']);
  if (must === undefined) {
    // eslint-disable-next-line no-param-reassign
    query.body.query = { bool: { must: [] } };
  }
  return query;
};

const addFilter = (query, esFilterQuery) => {
  // eslint-disable-next-line no-param-reassign
  query = checkQuery(query);
  query.body.query.bool.must.push(esFilterQuery);
};

export default function getFiltersQuery(query, filters = []) {
  const retQuery = query;
  for (let j = 0; j < filters.length; j++) {
    const filter = filters[j];
    // Find spec with this filter
    const spec = specs.find(i => i.filterName === filter.name);
    if (spec.esFilterQuery && spec.filterValuesPath) {
      const filterQ = Object.assign({}, spec.esFilterQuery);
      if (Array.isArray(filter.value)) {
        for (let x = 0; x < filter.value.length; x++) {
          _.set(filterQ, spec.filterValuesPath[x], filter.value[x]);
        }
      } else {
        _.set(filterQ, spec.filterValuesPath[0], filter.value);
      }
      addFilter(retQuery, filterQ);
    } else {
      // No filter query defined
      console.log(`No esFilterQuery in spec ${spec.name}`);
    }
  }
  return retQuery;
}
