/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';

export const INVALIDATE_PROJECTS = 'INVALIDATE_PROJECTS';
export const FETCH_PROJECTS = 'FETCH_PROJECTS'; // async
export const FETCH_PROJECTS_STARTED = 'FETCH_PROJECTS_STARTED';
export const FETCH_PROJECTS_SUCCEEDED = 'FETCH_PROJECTS_SUCCEEDED';
export const REMOVE_PROJECT = 'REMOVE_PROJECT';
export const REMOVE_PROJECT_SUCCEEDED = 'REMOVE_PROJECT_SUCCEEDED';

const emptyObject = {};

const initialState = {
  byId: emptyObject,
  isFetching: false,
  didInvalidate: false,
};

/*
 * SElECTORS
 */
export const selectProjects = state => state.projects;
export const selectProjectsList = createSelector(
  [selectProjects],
  projects => Object.keys(projects.byId).map(k => ({ ...projects.byId[k], id: k })),
);
export const selectProjectById = (state, id) => {
  const projects = selectProjects(state);
  return projects.byId[id];
};

export const selectProjectsIsFetching = createSelector(
  [selectProjects],
  projects => projects.isFetching,
);

/*
 * REDUCER
 */
export const projects = (state = initialState, action) => {
  switch (action.type) {
    case INVALIDATE_PROJECTS:
      return {
        ...state,
        didInvalidate: true,
      };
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
        byId: action.payload,
      };
    default:
      return state;
  }
};

// export const selectLayouts = state => state.byId;
