/* eslint-disable import/prefer-default-export */
import { Client } from 'elasticsearch';

const config = {
  host: process.env.ELASTICSEARCH_URL,
};

const esclient = new Client({
  host: config.host,
  log: 'info',
});
// console.log('init es');
// console.log(esclient);
export default esclient;
