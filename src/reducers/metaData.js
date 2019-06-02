/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

import {
  FETCH_PROJECTS_STARTED,
  FETCH_PROJECTS_SUCCEEDED,
  FETCH_PROJECTS_STATS_SUCCEEDED,
  FETCH_VISUALIZATIONS_SUCCEEDED,
  SAVE_PROJECT_META_SUCCEEDED,
  SAVE_VISUALIZATION_SUCCEEDED,
} from '../constants/action-types';

const initialState = {
  projects: [],
  visualizations: [],
  isFetching: false,
  didInvalidate: false,
};

const saveProjectMetaSucceeded = (state, newProject) => ({
  ...state,
  projects: _.unionWith(
    state.projects,
    [newProject],
    (i, t) => i.uuid === t.uuid,
  ),
});

export const metaData = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_STARTED:
      return {
        ...state,
        isFetching: true,
        didInvalidate: false,
      };
    case FETCH_PROJECTS_SUCCEEDED:
      return {
        ...state,
        isFetching: false,
        projects: _.unionWith(
          state.projects,
          action.payload,
          _.isEqual,
        ),
      };
    case FETCH_PROJECTS_STATS_SUCCEEDED:
      return {
        ...state,
        projects: _.unionWith(
          state.projects,
          action.payload,
          _.isEqual,
        ),
      };
    case FETCH_VISUALIZATIONS_SUCCEEDED:
      return {
        ...state,
        visualizations: _.unionWith(
          state.visualizations,
          action.payload,
          _.isEqual,
        ),
      };
    case SAVE_PROJECT_META_SUCCEEDED:
      return saveProjectMetaSucceeded(state, action.project);
    case SAVE_VISUALIZATION_SUCCEEDED:
      return state;
    default:
      return state;
  }
};
