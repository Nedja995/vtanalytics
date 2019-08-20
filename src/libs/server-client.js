/* eslint-disable camelcase */
/* eslint-disable import/prefer-default-export */

const server_url = process.env.SERVER_URL;

export async function serverRemoveProject(id, jwt) {
  const payload = {
    id,
  };
  console.log(`remove project ${id}`);
  const url = `${server_url}/removeProject/${jwt}`;
  try {
    const rawResponse = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const content = await rawResponse.json();

    console.log(content);
    console.log('end');
  } catch (err) {
    console.log('cannot remove project');
    console.warn(err);
  }
}

export async function serverNewTwintProject(
  name,
  query,
  isUser,
  since,
  until,
  elasticsearch,
  esindex,
  jwt,
) {
  const payload = {
    Name: name,
    Search: query,
    Since: since,
    Until: until,
    Elasticsearch: elasticsearch,
    Index_tweets: esindex,
    Custom_index_tweets: true,
  };
  console.log('start twint scrapping.');

  const url = `${server_url}/fetch/${jwt}`;
  try {
    const rawResponse = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
        'Access-Control-Allow-Headers': 'Origin, Content-Type, X-Auth-Token',
      },
      body: JSON.stringify(payload),
    });
    const content = await rawResponse.json();

    console.log(content);
    console.log('end');
  } catch (err) {
    console.log('cannot start scrapping');
    console.warn(err);
  }
}

// "search": "#1od5miliona",
// "since": "2019-3-1",
// "until": "2019-4-14",
// "elasticsearch": "localhost:9200",
// "index_tweets": "tweets_1od52"
