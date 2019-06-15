

/* eslint-disable import/prefer-default-export */
// import { createSelector } from 'reselect';

export const FETCH_VISUALIZATION_DATA = 'FETCH_VISUALIZATION_DATA';
export const FETCH_VISUALIZATION_DATA_STARTED = 'FETCH_VISUALIZATION_DATA_STARTED';
export const FETCH_VISUALIZATION_DATA_SUCCEEDED = 'FETCH_VISUALIZATION_DATA_SUCCEEDED';
export const INVALIDATE_VISUALIZATION_DATA = 'INVALIDATE_VISUALIZATION_DATA';


// const emptyArray = [];
// const emptyObject = {};

const initialState = {
  visualizationId: '',
  data: [],
  didInvalidate: false,
  isFetching: false,
  error: '',
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case INVALIDATE_VISUALIZATION_DATA:
      return {
        ...state,
        didInvalidate: true,
      };
    case FETCH_VISUALIZATION_DATA_STARTED:
      return {
        ...state,
        didInvalidate: false,
        isFetching: true,
      };
    case FETCH_VISUALIZATION_DATA_SUCCEEDED:
      return {
        ...state,
        data: action.payload,
      };
    default:
      return state;
  }
};

/*
 * SELECTORS
 */
export const select = state => state.uiProjects;

export const selectIsActiveStartProjectModal = (state) => {
  const uiProjects = selectUiProjects(state);
  const isActiveStartProjectModal = uiProjects.isActiveNewProjectModal;
  return isActiveStartProjectModal;
};
