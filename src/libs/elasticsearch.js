/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import esclient from './esclient';
import { addFilters } from './es-utils';

export const esFetchProjectStats = async (projects) => {
  // console.log('fetchProjectsStats');
  // console.log(projects);
  // eslint-disable-next-line no-restricted-syntax
  for (const i in projects) {
    const esindex = projects[i].index_tweets;
    // console.log(esindex);
    // eslint-disable-next-line no-use-before-define
    const result = await getProjectStats(esindex);
    if (result.success) {
      projects[i].doc_count = result.data.docs;
      projects[i].users = result.data.users;
      projects[i].min_date = result.data.min_date;
      projects[i].max_date = result.data.max_date;
    } else {
      projects[i].error = result.error;
    }
  }
  return projects;
};

const getProjectStats = async (index) => {
  const query = {
    aggs: {
      users: {
        cardinality: {
          field: 'user_id_str',
        },
      },
      tweets: {
        cardinality: {
          field: 'id',
        },
      },
      min_date: { min: { field: 'date', format: 'yyyy-MM-dd' } },
      max_date: { max: { field: 'date', format: 'yyyy-MM-dd' } },
    },
  };
  try {
    const resp = await esclient.search({
      index,
      body: query,
    });
      // console.log('resp');
    // console.log(resp);
    // const { total } = resp.hits;
    const { aggregations } = resp;
    const { value } = aggregations.users;
    const tweetsTotal = aggregations.tweets.value;
    const min_date = aggregations.min_date.value_as_string;
    const max_date = aggregations.max_date.value_as_string;
    return {
      success: true,
      data: {
        docs: tweetsTotal,
        users: value,
        min_date,
        max_date,
      },
    };
  } catch (err) {
    return {
      success: false,
      error: `Elasticsearch error.\n
              Index: ${index}\n
              Message: ${err.message}`,
    };
  }
};

export const esFetchVisualizationData = async (index, visSpec, filters) => {
  // console.log('esFetchVisualizationData');
  const esQueryBody = Object.assign({}, visSpec.esQueryBody);
  let query = {
    index,
    body: esQueryBody,
  };
  try {
    if (!visSpec.ignoreFilters) {
      query = addFilters(
        query,
        filters,
      );
    }
    // console.debug(query);
    const resp = await esclient.search(query);
    const data = _.get(resp, visSpec.responseDataPath, []);
    return {
      success: true,
      data,
    };
  } catch (err) {
    return {
      success: false,
      error: `Elasticsearch error.\n
              Index: ${index}\n
              Message: ${err.message}`,
    };
  }
};
