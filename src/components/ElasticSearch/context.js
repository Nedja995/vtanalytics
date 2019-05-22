import React from 'react';
import ElasticSearch from './ElasticSearch';
// import Firebase, { FirebaseContext } from './Fireb

const ElasticSearchContext = React.createContext(null);

const instance = undefined;// new ElasticSearch();

export const withElasticSearch = Component => props => (
  <ElasticSearchContext.Consumer>
    {elasticsearch => <Component {...props} elasticsearch={instance} />}
  </ElasticSearchContext.Consumer>
);

export default ElasticSearchContext;
