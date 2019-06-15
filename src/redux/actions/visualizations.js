/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  INVALIDATE_VISUALIZATIONS,
  FETCH_VISUALIZATIONS,
} from '../reducers/visualizations';
import { fbFetchCharts } from '../../libs/firebase';

export const invalidateVisualizationsData = () => ({
  type: INVALIDATE_VISUALIZATIONS,
});


export const fetchVisualizations = createActionThunk(
  FETCH_VISUALIZATIONS,
  // Only from server
  () => fbFetchCharts(),
  // Only from local
  // () => loadLocalVisualizationsSpec(),
  // Mixed local and server
  // async () => {
  //   const fromServer = await fbFetchCharts();
  //   const local = await loadLocalVisualizationsSpec();
  //   return [...fromServer, ...local];
  // },
);
