/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';

export const INVALIDATE_VISUALIZATIONS = 'INVALIDATE_VISUALIZATIONS';
export const FETCH_VISUALIZATIONS = 'FETCH_VISUALIZATIONS';
export const FETCH_VISUALIZATIONS_STARTED = 'FETCH_VISUALIZATIONS_STARTED';
export const FETCH_VISUALIZATIONS_SUCCEEDED = 'FETCH_VISUALIZATIONS_SUCCEEDED';
export const ADD_VISUALIZATION = 'ADD_VISUALIZATION';
export const SAVE_VISUALIZATION = 'SAVE_VISUALIZATION';
export const SAVE_VISUALIZATION_STARTED = 'SAVE_VISUALIZATION_STARTED';
export const SAVE_VISUALIZATION_SUCCEEDED = 'SAVE_VISUALIZATION_SUCCEEDED';


const emptyObject = {};
const emptyString = '';
const emptyArray = [];

const initialById = {};

const initialState = {
  byId: initialById,
  isFetching: false,
  isSaving: false,
  didInvalidate: false,
};

const initialVisualization = {
  id: emptyString,
  name: emptyString,
  type: emptyString,
  description: emptyString,
  thumbnail: emptyString,
  vegaSpec: emptyObject,
  esQueryBody: emptyObject,
  responseDataPath: emptyString,
  filterName: emptyString,
  esFilterQuery: emptyObject,
  filterValuesPath: emptyArray,
};


const visualization = (state = initialVisualization, action) => {
  switch (action.type) {
    case SAVE_VISUALIZATION_SUCCEEDED:
    case ADD_VISUALIZATION:
      return {
        ...state,
        ...action.visualizationSpec,
      };
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case SAVE_VISUALIZATION_SUCCEEDED:
    case ADD_VISUALIZATION:
      return {
        ...state,
        [action.id]: visualization(state[action.id], action),
      };
    default:
      return state;
  }
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case INVALIDATE_VISUALIZATIONS:
      return {
        ...state,
        didInvalidate: true,
      };
    case FETCH_VISUALIZATIONS_STARTED:
      return {
        ...state,
        isFetching: true,
        didInvalidate: false,
      };
    case FETCH_VISUALIZATIONS_SUCCEEDED:
      return {
        ...state,
        isFetching: false,
        byId: action.payload,
      };
    case SAVE_VISUALIZATION_SUCCEEDED:
    case ADD_VISUALIZATION:
      return {
        ...state,
        byId: byId(state.byId, action),
      };
    default:
      return state;
  }
};

/*
 * SElECTORS
 */
export const selectVisualizations = state => state.visualizations;
export const selectVisualizationsList = createSelector(
  [selectVisualizations],
  visuals => Object.keys(visuals.byId).map(k => ({ ...visuals.byId[k], id: k })),
);

export const selectVisualizationById = createCachedSelector(
  selectVisualizations,
  (state, id) => id,
  (visualizations, id) => visualizations.byId[id],
)(
  (state, id) => id,
);

export const selectVisualizationsIsFetching = createSelector(
  [selectVisualizations],
  visualizations => visualizations.isFetching,
);
