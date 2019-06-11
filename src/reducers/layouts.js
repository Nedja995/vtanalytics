/* eslint-disable import/prefer-default-export */
import {
  INVALIDATE_LAYOUTS,
  FETCH_LAYOUTS_STARTED,
  FETCH_LAYOUTS_SUCCEEDED,
} from '../constants/action-types';
import { createSelector } from 'reselect';

const emptyArray = [];
const emptyObject = {};

const initialState = {
  byId: emptyObject,
  isFetching: false,
  didInvalidate: false,
};

export const layouts = (state = initialState, action) => {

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
      console.log(action);
      return {
        ...state,
        byId: action.payload,
        isFetching: false,
      };
    default:
      return state;
  }
};

// export const selectLayouts = state => state.byId;
