import { createSelector } from 'reselect';
import TemplateVisualization from '../../libs/defaultVisualizationSchema';

export const FETCH_EDITOR_VISUALIZATION_DATA = 'FETCH_EDITOR_VISUALIZATION_DATA'; // async
export const FETCH_EDITOR_VISUALIZATION_DATA_STARTED = 'FETCH_EDITOR_VISUALIZATION_DATA_STARTED'; // async
export const FETCH_EDITOR_VISUALIZATION_DATA_SUCCEEDED = 'FETCH_EDITOR_VISUALIZATION_DATA_SUCCEEDED';// async
export const INVALIDATE_EDITOR_VISUALIZATION_DATA = 'INVALIDATE_EDITOR_VISUALIZATION_DATA';
export const OPEN_EDITOR_SAVE_MODAL = 'OPEN_EDITOR_SAVE_MODAL';
export const CLOSE_EDITOR_SAVE_MODAL = 'CLOSE_EDITOR_SAVE_MODAL';
export const OPEN_EDITOR_DATASOURCE_MODAL = 'OPEN_EDITOR_DATASOURCE_MODAL';
export const CLOSE_EDITOR_DATASOURCE_MODAL = 'CLOSE_EDITOR_DATASOURCE_MODAL';
export const EDITOR_ENABLE_ELASTICSEARCH = 'EDITOR_ENABLE_ELASTICSEARCH';
export const EDITOR_DISABLE_ELASTICSEARCH = 'EDITOR_DISABLE_ELASTICSEARCH';
export const SET_EDITOR_ELASTICSEARCH_DATA = 'SET_EDITOR_ELASTICSEARCH_DATA';
export const SET_EDITOR_ELASTICSEARCH = 'SET_EDITOR_ELASTICSEARCH';
export const SET_EDITOR_ELASTICSEARCH_INDEX = 'SET_EDITOR_ELASTICSEARCH_INDEX';

const initialState = {
  // uuid: '',
  json: TemplateVisualization,
  data: [],
  didInvalidateData: false,
  isFetching: false,
  isActiveSaveModal: false,
  isActiveDatasourceModal: false,
  elasticsearchEnabled: false,
  esIndex: '',
  elasticsearch: '',
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case INVALIDATE_EDITOR_VISUALIZATION_DATA:
      return {
        ...state,
        didInvalidateData: true,
        json: action.json,
      };
    case OPEN_EDITOR_SAVE_MODAL:
      return {
        ...state,
        isActiveSaveModal: true,
      };
    case CLOSE_EDITOR_SAVE_MODAL:
      return {
        ...state,
        isActiveSaveModal: false,
      };
    case OPEN_EDITOR_DATASOURCE_MODAL:
      return {
        ...state,
        isActiveDatasourceModal: true,
      };
    case CLOSE_EDITOR_DATASOURCE_MODAL:
      return {
        ...state,
        isActiveDatasourceModal: false,
      };
    case FETCH_EDITOR_VISUALIZATION_DATA_STARTED:
      return {
        ...state,
        didInvalidateData: false,
        isFetching: true,
      };
    case FETCH_EDITOR_VISUALIZATION_DATA_SUCCEEDED:
      return {
        ...state,
        data: action.payload.data,
        isFetching: false,
      };
    case EDITOR_ENABLE_ELASTICSEARCH:
      return {
        ...state,
        elasticsearchEnabled: true,
      };
    case EDITOR_DISABLE_ELASTICSEARCH:
      return {
        ...state,
        elasticsearchEnabled: false,
      };
    case SET_EDITOR_ELASTICSEARCH:
      return {
        ...state,
        elasticsearch: action.payload,
      };
    case SET_EDITOR_ELASTICSEARCH_INDEX:
      return {
        ...state,
        esIndex: action.payload,
      };
    case SET_EDITOR_ELASTICSEARCH_DATA:
      return {
        ...state,
        elasticsearch: action.payload.url,
        esIndex: action.payload.index,
      };
    default:
      return state;
  }
};

/*
 * SELECTORS
 */
export const selectEditorVisual = state => state.editorVisual;

export const selectEditorVisualJson = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.json,
);

export const selectEditorVisualIsActiveSaveModal = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.isActiveSaveModal,
);

export const selectEditorVisualIsActiveDatasourceModal = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.isActiveDatasourceModal,
);

export const selectEditorEnableElasticsearch = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.elasticsearchEnabled,
);


export const selectEditorVisualData = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.data,
);

export const selectEditorVisualDidInvalidateData = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.didInvalidateData,
);
export const selectEditorVisualIsFetching = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.isFetching,
);

export const selectEditorVisualEsIndex = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.esIndex,
);

export const selectEditorVisualElasticsearch = createSelector(
  [selectEditorVisual],
  editorVisual => editorVisual.elasticsearch,
);
