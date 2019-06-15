/* eslint-disable import/prefer-default-export */
// import { createSelector } from 'reselect';

export const OPEN_NEW_PROJECT_MODAL = 'OPEN_NEW_PROJECT_MODAL';
export const CLOSE_NEW_PROJECT_MODAL = 'CLOSE_NEW_PROJECT_MODAL';

// const emptyArray = [];
// const emptyObject = {};

const initialState = {
  isActiveNewProjectModal: false,
  // filters: []
};

export const reducer = (state = initialState, action) => {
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

/*
 * SELECTORS
 */
export const selectUiProjects = state => state.uiProjects;

export const selectIsActiveStartProjectModal = (state) => {
  const uiProjects = selectUiProjects(state);
  const isActiveStartProjectModal = uiProjects.isActiveNewProjectModal;
  return isActiveStartProjectModal;
};
