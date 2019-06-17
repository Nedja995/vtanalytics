/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import uuidv4 from 'uuid/v4';
import {
  INVALIDATE_VISUALIZATIONS,
  FETCH_VISUALIZATIONS,
  SAVE_VISUALIZATION_STARTED,
  SAVE_VISUALIZATION_SUCCEEDED,
} from '../reducers/visualizations';
import {
  fbFetchCharts,
  fbSaveVisualization,
} from '../../libs/firebase';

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

export const saveVisualization = visualizationSpec => async (dispatch) => {
  const id = uuidv4();
  dispatch({
    type: SAVE_VISUALIZATION_STARTED,
    id,
    visualizationSpec,
  });
  await fbSaveVisualization(id, visualizationSpec);
  dispatch({
    type: SAVE_VISUALIZATION_SUCCEEDED,
    id,
    visualizationSpec,
  });
};
