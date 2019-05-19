/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

import {
  OPEN_PROJECT,
  FETCH_PROJECTS_SUCCEEDED,
  FETCH_PROJECTS_STATS_SUCCEEDED,
  FETCH_VISUALIZATIONS_SUCCEEDED,
} from '../constants/action-types';

const initialState = {
  metas: [],
  opened: [],
  isFetching: false,
  didInvalidate: false,
};

const addOpenedProject = (state, action) => {
  // eslint-disable-next-line no-case-declarations
  const openedProject = state.opened.find(i => i.uuid === action.uuid);
  // eslint-disable-next-line no-case-declarations
  let project;
  if (openedProject === undefined) {
    project = state.metas.find(i => i.uuid === action.uuid);
    return _.assignIn({}, state, {
      opened: _.union([], state.opened, [
        {
          meta: openedProject ? openedProject.meta : project,
          data: [],
          uuid: action.uuid,
        },
      ]),
    });
  }
  return state;
};

export const data = (state = initialState, action) => {
  switch (action.type) {
    case OPEN_PROJECT:
      return addOpenedProject(state, action);
    case FETCH_PROJECTS_SUCCEEDED:
      return _.assignIn({}, state, {
        isFetching: false,
        didInvalidate: false,
        metas: _.unionWith(state.metas, action.payload, _.isEqual),
      });
    case FETCH_PROJECTS_STATS_SUCCEEDED:
      return _.assignIn({}, state, {
        metas: _.unionWith(state.metas, action.payload, _.isEqual),
      });
    case FETCH_VISUALIZATIONS_SUCCEEDED:
      return _.assignIn({}, state, {
        visualizations: _.unionWith(state.visualizations, action.payload, _.isEqual),
      });
    default:
      return state;
  }
};
