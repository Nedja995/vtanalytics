/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';

export const INVALIDATE_VISUALIZATIONS = 'INVALIDATE_VISUALIZATIONS'; // async
export const FETCH_VISUALIZATIONS = 'FETCH_VISUALIZATIONS';
export const FETCH_VISUALIZATIONS_STARTED = 'FETCH_VISUALIZATIONS_STARTED'; // async
export const FETCH_VISUALIZATIONS_SUCCEEDED = 'FETCH_VISUALIZATIONS_SUCCEEDED';// async

const emptyObject = {};
const initialById = {};

const initialState = {
  byId: initialById,
  isFetching: false,
  didInvalidate: false,
};

const initialVisualization = {
  id: '',
  name: '',
  description: '',
  type: '',
};


const visualization = (state = initialVisualization, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

/*
 * REDUCER
 */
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
