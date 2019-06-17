/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_EDITOR_VISUALIZATION_DATA,
  INVALIDATE_EDITOR_VISUALIZATION_DATA,
  OPEN_EDITOR_SAVE_MODAL,
  CLOSE_EDITOR_SAVE_MODAL,
} from '../reducers/editor-visual';
import {
  esFetchVisualizationData,
} from '../../libs/elasticsearch';

export const fetchEditorVisualizationData = createActionThunk(
  FETCH_EDITOR_VISUALIZATION_DATA,
  async (index, visualizationSpec) => ({
    data: await esFetchVisualizationData(index, visualizationSpec),
  }),
);

export const invalidateEditorVisualizationData = json => async dispatch => dispatch({
  type: INVALIDATE_EDITOR_VISUALIZATION_DATA,
  json,
});

export const openEditorSaveModal = () => ({
  type: OPEN_EDITOR_SAVE_MODAL,
});

export const closeEditorSaveModal = () => ({
  type: CLOSE_EDITOR_SAVE_MODAL,
});
