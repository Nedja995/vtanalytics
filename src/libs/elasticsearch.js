/* eslint-disable import/prefer-default-export */
import esclient from './esclient';

export const getProjectStats = async (index) => {
  const query = {
    aggs: {
      users: {
        cardinality: {
          field: 'user_id_str',
        },
      },
      min_date: { min: { field: 'date', format: 'yyyy-MM-dd' } },
      max_date: { max: { field: 'date', format: 'yyyy-MM-dd' } },
    },
  };
  const resp = await esclient.search({
    index,
    body: query,
  });
  // console.log('resp');
  // console.log(resp);
  const { total } = resp.hits;
  const { aggregations } = resp;
  const { value } = aggregations.users;
  const min_date = aggregations.min_date.value_as_string;
  const max_date = aggregations.max_date.value_as_string;
  return {
    docs: total,
    users: value,
    min_date,
    max_date,
  };
};
