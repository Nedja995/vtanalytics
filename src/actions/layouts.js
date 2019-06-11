/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_LAYOUTS,
  INVALIDATE_LAYOUTS,

} from '../constants/action-types';
import {
  fbFetchLayouts,
} from '../libs/firebase';

export const fetchLayouts = createActionThunk(
  FETCH_LAYOUTS,
  async () => await fbFetchLayouts(),
);

export const invalidateLayouts = () => ({
  type: INVALIDATE_LAYOUTS,
});