/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  SET_ACTIVE_PROJECT,
  ADD_VISUALIZATIONS,
  ADD_VISUALIZATION,
  OPEN_PROJECT,
  OPEN_ADD_VISUALIZATION_MODAL,
  CLOSE_ADD_VISUALIZATION_MODAL,
  CHANGE_LAYOUTS,
  FETCH_VISUALIZATION_DATA,
  INVALIDATE_VISUALIZATIONS_DATA,
} from '../constants/action-types';
import {
  esFetchVisualizationData,
} from '../libs/elasticsearch';

export const openProject = uuid => async (dispatch, getState) => {
  const { projects } = getState().metaData;
  const project = projects.find(i => i.uuid === uuid);
  console.log(project);
  dispatch({
    type: OPEN_PROJECT,
    uuid,
    project: project ? Object.assign({}, project) : undefined,
  });
};

export const setActiveProject = uuid => async dispatch => dispatch({
  type: SET_ACTIVE_PROJECT,
  uuid,
});

export const openAddVisualizationModal = () => ({
  type: OPEN_ADD_VISUALIZATION_MODAL,
});

export const closeAddVisualizationModal = () => ({
  type: CLOSE_ADD_VISUALIZATION_MODAL,
});

export const addVisualizations = uuids => async dispatch => dispatch({
  type: ADD_VISUALIZATIONS,
  uuids,
});

export const addVisualization = uuid => async dispatch => dispatch({
  type: ADD_VISUALIZATION,
  uuid,
});

export const invalidateVisualizationsData = () => ({
  type: INVALIDATE_VISUALIZATIONS_DATA,
});

// export const addVisualization = uuid => async (dispatch, getState) => {
//   const { projects } = getState().metaData;
//   dispatch({
//     type: ADD_VISUALIZATION,
//     uuid,
//   });
// };
export const changeLayouts = layouts => ({
  type: CHANGE_LAYOUTS,
  layouts,
});


export const fetchVisualizationData = createActionThunk(
  FETCH_VISUALIZATION_DATA,
  async (id, index, visSpec) => ({
    data: await esFetchVisualizationData(index, visSpec),
    id,
  }),
);

// export const refreshVisualizationsData = uuid => async (dispatch, getState) => {
//   const { projects } = getState().metaData;
//   const project = projects.find(i => i.uuid === uuid);
//   dispatch({
//     type: REFRESH_VISUALIZATIONS_DATA,
//     uuid,
//     project: project ? Object.assign({}, project) : undefined,
//   });
// };
