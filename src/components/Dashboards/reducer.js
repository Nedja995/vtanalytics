/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import {
  OPEN_NEW_PROJECT_MODAL,
  CLOSE_NEW_PROJECT_MODAL,
} from '../../constants/action-types';

const initialState = {
  showNewProjectModal: false,
};

export const dashboards = (state = initialState, action) => {
  switch (action.type) {
    case OPEN_NEW_PROJECT_MODAL:
      return _.assignIn({}, state, {
        newProjectModal: true,
      });
    case CLOSE_NEW_PROJECT_MODAL:
      return _.assignIn({}, state, {
        newProjectModal: false,
      });
    default:
      return state;
  }
};
