import { Client } from 'elasticsearch';

const config = {
  host: process.env.ELASTICSEARCH_URL,
};

class ElasticSearch {
  constructor() {
    this.client = new Client({
      host: config.host,
      log: 'info',
    });
  }
}

export default ElasticSearch;
