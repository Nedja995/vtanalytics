/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import {
  FETCH_EDITOR_VISUALIZATION_DATA_SUCCEEDED,
  INVALIDATE_EDITOR_VISUALIZATION_DATA,
  OPEN_EDITOR_SAVE_MODAL,
  CLOSE_EDITOR_SAVE_MODAL,
} from '../constants/action-types';
import TemplateVisualization from '../components/EditorVisual/defaultSchema';

const initialState = {
  // uuid: '',
  json: TemplateVisualization,
  data: [],
  invalidateData: false,
  isActiveSaveModal: false,
};

export const editorVisual = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_EDITOR_VISUALIZATION_DATA_SUCCEEDED:
      return _.assignIn({}, state, {
        data: _.union([], action.payload.data),
        invalidateData: false,
      });
    case INVALIDATE_EDITOR_VISUALIZATION_DATA:
      return _.assignIn({}, state, {
        invalidateData: true,
        json: action.json,
      });
    case OPEN_EDITOR_SAVE_MODAL:
      return _.assign({}, state, {
        isActiveSaveModal: true,
      });
    case CLOSE_EDITOR_SAVE_MODAL:
      return _.assign({}, state, {
        isActiveSaveModal: false,
      });
    default:
      return state;
  }
};
