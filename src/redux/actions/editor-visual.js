/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_EDITOR_VISUALIZATION_DATA,
  INVALIDATE_EDITOR_VISUALIZATION_DATA,
  OPEN_EDITOR_SAVE_MODAL,
  CLOSE_EDITOR_SAVE_MODAL,
  OPEN_EDITOR_DATASOURCE_MODAL,
  CLOSE_EDITOR_DATASOURCE_MODAL,
  EDITOR_ENABLE_ELASTICSEARCH,
  EDITOR_DISABLE_ELASTICSEARCH,
  SET_EDITOR_ELASTICSEARCH,
  SET_EDITOR_ELASTICSEARCH_INDEX,
  SET_EDITOR_ELASTICSEARCH_DATA,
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

export const openEditorDatasourceModal = () => ({
  type: OPEN_EDITOR_DATASOURCE_MODAL,
});

export const closeEditorDatasourceModal = () => ({
  type: CLOSE_EDITOR_DATASOURCE_MODAL,
});

export const editorEnableElasticsearch = () => ({
  type: EDITOR_ENABLE_ELASTICSEARCH,
});

export const editorDisableElasticsearch = () => ({
  type: EDITOR_DISABLE_ELASTICSEARCH,
});

export const setEditorElasticsearchIndex = () => ({
  type: SET_EDITOR_ELASTICSEARCH_INDEX,
});

export const setEditorElasticsearchUrl = () => ({
  type: SET_EDITOR_ELASTICSEARCH,
});

export const setEditorElasticsearchData = (url, index) => ({
  type: SET_EDITOR_ELASTICSEARCH_DATA,
  payload: {
    url,
    index,
  },
});
