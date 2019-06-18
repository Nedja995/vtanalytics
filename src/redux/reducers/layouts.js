/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';

export const FETCH_LAYOUTS = 'FETCH_LAYOUTS';
export const FETCH_LAYOUTS_STARTED = 'FETCH_LAYOUTS_STARTED';
export const FETCH_LAYOUTS_SUCCEEDED = 'FETCH_LAYOUTS_SUCCEEDED';
export const INVALIDATE_LAYOUTS = 'INVALIDATE_LAYOUTS';
export const SAVE_NEW_LAYOUT_STARTED = 'SAVE_NEW_LAYOUT_STARTED';
export const SAVE_NEW_LAYOUT_SUCCEEDED = 'SAVE_NEW_LAYOUT_SUCCEEDED';
export const SAVE_NEW_LAYOUT_FAILED = 'SAVE_NEW_LAYOUT_FAILED';

// const emptyArray = [];
// const emptyObject = {};

const initialById = {};

const initialState = {
  byId: initialById,
  isFetching: false,
  didInvalidate: false,
};


const initialLayout = {
  id: '',
  name: 'unnamed',
  visualizations: [],
  layouts: [],
};

const layout = (state = initialLayout, action) => {
  switch (action.type) {
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case FETCH_LAYOUTS_SUCCEEDED:
      return {
        // ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case INVALIDATE_LAYOUTS:
      return {
        ...state,
        didInvalidate: true,
      };
    case FETCH_LAYOUTS_STARTED:
      return {
        ...state,
        didInvalidate: false,
        isFetching: true,
      };
    case FETCH_LAYOUTS_SUCCEEDED:
      return {
        ...state,
        isFetching: false,
        byId: byId(state.byId, action),
      };
    default:
      return state;
  }
};

/*
 * SELECTORS
 */
export const selectLayouts = state => state.layouts;

export const selectLayoutsList = createSelector(
  [selectLayouts],
  layouts => Object.keys(layouts.byId).map(k => Object.assign({}, layouts.byId[k], { id: k })),
);

export const selectLayoutsById = createSelector(
  [selectLayouts],
  layouts => layouts.isFetching,
);

export const selectLayoutById = createCachedSelector(
  selectLayouts,
  (state, id) => id,
  (layouts, id) => layouts.byId[id],
)(
  (state, id) => id,
);

export const selectLayoutsIsFetching = createSelector(
  [selectLayouts],
  layouts => layouts.isFetching,
);

export const selectLayoutsDidInvalidate = createSelector(
  [selectLayouts],
  layouts => layouts.didInvalidate,
);
