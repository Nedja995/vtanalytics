/* eslint-disable camelcase */
/* eslint-disable import/prefer-default-export */

export async function startScrapping(name, query, since, until, elasticsearch, esindex) {
  const payload = {
    name,
    search: query,
    since,
    until,
    elasticsearch,
    index_tweets: esindex,
  };
  console.log('start');


  try {
    const rawResponse = await fetch('http://localhost:5000/fetch', {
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
    console.log('cannot start scrapping');
    console.warn(err);
  }
}

// "search": "#1od5miliona",
// "since": "2019-3-1",
// "until": "2019-4-14",
// "elasticsearch": "localhost:9200",
// "index_tweets": "tweets_1od52"
