/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

import {
  FETCH_PROJECTS_SUCCEEDED,
  FETCH_PROJECTS_STATS_SUCCEEDED,
  FETCH_VISUALIZATIONS_SUCCEEDED,
} from '../constants/action-types';

const initialState = {
  projects: [],
  visualizations: [],
  isFetching: false,
  didInvalidate: false,
};


export const metaData = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_SUCCEEDED:
      return _.assignIn({}, state, {
        isFetching: false,
        didInvalidate: false,
        projects: _.unionWith(state.projects, action.payload, _.isEqual),
      });
    case FETCH_PROJECTS_STATS_SUCCEEDED:
      return _.assignIn({}, state, {
        projects: _.unionWith(state.projects, action.payload, _.isEqual),
      });
    case FETCH_VISUALIZATIONS_SUCCEEDED:
      return _.assignIn({}, state, {
        visualizations: _.unionWith(state.visualizations, action.payload, _.isEqual),
      });
    default:
      return state;
  }
};
