/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  // SET_ACTIVE_PROJECT,
  // ADD_VISUALIZATIONS,
  // ADD_VISUALIZATION,
  // OPEN_PROJECT,
  // OPEN_ADD_VISUALIZATION_MODAL,
  // CLOSE_ADD_VISUALIZATION_MODAL,
  // OPEN_CHANGE_LAYOUT_MODAL,
  // CLOSE_CHANGE_LAYOUT_MODAL,
  // OPEN_SAVE_LAYOUT_MODAL,
  // CLOSE_SAVE_LAYOUT_MODAL,
  // FETCH_VISUALIZATION_DATA,
  // INVALIDATE_VISUALIZATIONS_DATA,
  SET_LAYOUT,
  //
  // ENABLE_WORKSPACE_EDIT_MODE,
  // DISABLE_WORKSPACE_EDIT_MODE,
  // ENABLE_WORKSPACE_EDIT_RESIZABLE,
  // DISABLE_WORKSPACE_EDIT_RESIZABLE,
  // ENABLE_WORKSPACE_EDIT_DRAGGABLE,
  // DISABLE_WORKSPACE_EDIT_DRAGGABLE,
} from '../constants/action-types';
import {
  esFetchVisualizationData,
} from '../libs/elasticsearch';
import {
  selectOpenedProject,
  // selectLayoutById,
} from '../selectors';
import {
  selectProjectById,
} from '../redux/reducers/projects';
import { selectLayoutById } from '../redux/reducers/layouts';

const emptyObject = {};
const emptyArray = [];

// export const openProject = id => async (dispatch, getState) => {
//   const state = getState();
//   const project = selectProjectById(state, id);
//   dispatch({
//     type: OPEN_PROJECT,
//     id,
//     project: project ? { ...project } : undefined,
//   });
// };

// export const setActiveProject = id => async dispatch => dispatch({
//   type: SET_ACTIVE_PROJECT,
//   id,
// });

// export const openSaveLayoutModal = () => ({
//   type: OPEN_SAVE_LAYOUT_MODAL,
// });

// export const closeSaveLayoutModal = () => ({
//   type: CLOSE_SAVE_LAYOUT_MODAL,
// });

// export const addVisualizations = ids => async dispatch => dispatch({
//   type: ADD_VISUALIZATIONS,
//   ids,
// });

// export const addVisualization = id => async dispatch => dispatch({
//   type: ADD_VISUALIZATION,
//   id,
// });

// export const invalidateVisualizationsData = () => ({
//   type: INVALIDATE_VISUALIZATIONS_DATA,
// });

// export const addVisualization = id => async (dispatch, getState) => {
//   const { projects } = getState().metaData;
//   dispatch({
//     type: ADD_VISUALIZATION,
//     id,
//   });
// };

export const setLayout = id => async (dispatch, getState) => {
  const state = getState();
  console.log(id);
  const project = selectOpenedProject(state);
  const layout = selectLayoutById(state, id);
  dispatch({
    type: SET_LAYOUT,
    id,
    layouts: layout.layouts || emptyObject,
    visualizations: layout.visualizations || emptyArray,
    name: layout.name,
  });
};

// export const fetchVisualizationData = createActionThunk(
//   FETCH_VISUALIZATION_DATA,
//   async (id, index, visSpec) => ({
//     data: await esFetchVisualizationData(index, visSpec),
//     id,
//   }),
// );


// export const refreshVisualizationsData = id => async (dispatch, getState) => {
//   const { projects } = getState().metaData;
//   const project = projects.find(i => i.id === id);
//   dispatch({
//     type: REFRESH_VISUALIZATIONS_DATA,
//     id,
//     project: project ? Object.assign({}, project) : undefined,
//   });
// };
