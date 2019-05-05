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

const addFilter = (query, filterQuery) => {
  // eslint-disable-next-line no-param-reassign
  query = checkQuery(query);
  query.body.query.bool.must.push(filterQuery);
};

export default function getFiltersQuery(query, filters = []) {
  const retQuery = query;
  // eslint-disable-next-line no-plusplus
  for (let j = 0; j < filters.length; j++) {
    const filter = filters[j];
    // Find spec with this filter
    const spec = specs.find(i => i.filterName === filter.name);
    let targetQuery = {};
    if (spec.makeFilterQuery) {
      targetQuery = spec.makeFilterQuery(spec.filterQuery, filter.value);
      addFilter(retQuery, targetQuery);
    } else if (spec.filterQuery) {
      targetQuery = spec.filterQuery;
      addFilter(retQuery, targetQuery);
    } else {
      // No filter query defined
      console.log(`No filterQuery in spec ${spec.name}`);
    }
  }
  return retQuery;
}
