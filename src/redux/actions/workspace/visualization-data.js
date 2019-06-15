/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_VISUALIZATION_DATA,
  INVALIDATE_VISUALIZATION_DATA,
} from '../../reducers/workspace/visualization-data';
import { esFetchVisualizationData } from '../../../libs/elasticsearch';

export const fetchVisualizationData = createActionThunk(
  FETCH_VISUALIZATION_DATA,
  async (id, index, visSpec) => ({
    data: await esFetchVisualizationData(index, visSpec),
    id,
  }),
);

export const invalidateVisualizationData = () => ({
  type: INVALIDATE_VISUALIZATION_DATA,
});
