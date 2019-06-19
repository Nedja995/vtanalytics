/* eslint-disable import/prefer-default-export */
/* eslint-disable no-plusplus */
import _ from 'lodash';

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
  query = checkQuery(query);
  query.body.query.bool.must.push(esFilterQuery);
};

export const addFilters = (
  query,
  filters = [],
) => {
  const retQuery = query;
  for (let j = 0; j < filters.length; j++) {
    const filter = filters[j];

    if (filter.esFilterQuery && filter.filterValuesPath) {
      const filterQ = Object.assign({}, filter.esFilterQuery);
      if (!Array.isArray(filter.value)) {
        _.set(filterQ, filter.filterValuesPath[0], filter.value);
      } else {
        for (let x = 0; x < filter.value.length; x++) {
          _.set(filterQ, filter.filterValuesPath[x], filter.value[x]);
        }
      }
      addFilter(retQuery, filterQ);
    } else {
      // No filter query defined
      console.log(`Bad query ${filter.esFilterQuery} ${filter.filterValuesPath}`);
    }
  }
  return retQuery;
};

// export default function getFiltersQuery(query, filters = []) {
//   const retQuery = query;
//   for (let j = 0; j < filters.length; j++) {
//     const filter = filters[j];
//     // Find spec with this filter
//     const spec = specs.find(i => i.filterName === filter.name);
//     if (spec.esFilterQuery && spec.filterValuesPath) {
//       const filterQ = Object.assign({}, spec.esFilterQuery);
//       if (Array.isArray(filter.value)) {
//         for (let x = 0; x < filter.value.length; x++) {
//           _.set(filterQ, spec.filterValuesPath[x], filter.value[x]);
//         }
//       } else {
//         _.set(filterQ, spec.filterValuesPath[0], filter.value);
//       }
//       addFilter(retQuery, filterQ);
//     } else {
//       // No filter query defined
//       console.log(`No esFilterQuery in spec ${spec.name}`);
//     }
//   }
//   return retQuery;
// }

// fetchDataEs = async () => {
//   const {
//     elasticsearch,
//     index,
//     filters,
//   } = this.props;
//   let { visualization } = this.props;
//   const esQueryBody = Object.assign({}, visualization.esQueryBody);
//   if (visualization.prepaireBody) {
//     visualization = visualization.prepaireBody(visualization);
//   }
//   const query = {
//     index,
//     body: esQueryBody,
//   };
//   let filtered = query;
//   if (!visualization.ignoreFilters) {
//     filtered = getFiltersQuery(filtered, filters);
//   }
//   const resp = await elasticsearch.search(filtered);
//   const data = _.get(resp, visualization.responseDataPath, []);
//   return data;
// }
