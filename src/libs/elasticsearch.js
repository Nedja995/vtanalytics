/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import esclient from './esclient';

export const esFetchProjectStats = async (projects) => {
  // console.log('fetchProjectsStats');
  //console.log(projects);
  // eslint-disable-next-line no-restricted-syntax
  for (const i in projects) {
    const esindex = projects[i].index_tweets;
    //console.log(esindex);
    const stats = await getProjectStats(esindex);
    if('error' in stats){
      projects[i].error = stats.error;
      continue;
    }
    projects[i].doc_count = stats.docs;
    projects[i].users = stats.users;
    projects[i].min_date = stats.min_date;
    projects[i].max_date = stats.max_date;
  }
  return projects;
};

export const getProjectStats = async (index) => {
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
  try{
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
      docs: tweetsTotal,
      users: value,
      min_date,
      max_date,
    };          
  } catch(err) {
    console.log(err);
    return {
      error: "No index"
    }
  }

};

export const esFetchVisualizationData = async (index, visSpec) => {
  // console.log('esFetchVisualizationData');
  const esQueryBody = Object.assign({}, visSpec.esQueryBody);
  const query = {
    index,
    body: esQueryBody,
  };
  const resp = await esclient.search(query);
  // console.log(resp);
  const data = _.get(resp, visSpec.responseDataPath, []);
  // console.log(data);
  return data;
};
