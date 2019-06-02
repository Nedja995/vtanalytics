/* eslint-disable import/prefer-default-export */
import {
  OPEN_NEW_PROJECT_MODAL,
  CLOSE_NEW_PROJECT_MODAL,
} from '../constants/action-types';

const initialState = {
  isActiveNewProjectModal: false,
};

export const dashboards = (state = initialState, action) => {
  switch (action.type) {
    case OPEN_NEW_PROJECT_MODAL:
      return {
        ...state,
        isActiveNewProjectModal: true,
      };
    case CLOSE_NEW_PROJECT_MODAL:
      return {
        ...state,
        isActiveNewProjectModal: false,
      };
    default:
      return state;
  }
};
