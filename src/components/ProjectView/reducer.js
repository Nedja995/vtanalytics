/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import {
  SET_ACTIVE_PROJECT,
  OPEN_ADD_VISUALIZATION_MODAL,
  CLOSE_ADD_VISUALIZATION_MODAL,
  ADD_VISUALIZATION,
} from '../../constants/action-types';

const initialState = {
  uuid: 0,
  showAddVisualizationModal: false,
  errorMessage: '',
  // visualizations: [
  //   // {
  //   //   uuid: 0,
  //   //   isLoading: false,
  //   //   errorMessage: '',
  //   // },
  // ],
};

export const projectview = (state = initialState, action) => {
  // console.log(action);
  switch (action.type) {
    case SET_ACTIVE_PROJECT:
      return _.assignIn({}, state, {
        uuid: action.uuid,
      });
    case OPEN_ADD_VISUALIZATION_MODAL:
      return _.assignIn({}, state, {
        showAddVisualizationModal: true,
      });
    case CLOSE_ADD_VISUALIZATION_MODAL:
      return _.assignIn({}, state, {
        showAddVisualizationModal: false,
      });
    case ADD_VISUALIZATION:
      return _.assignIn({}, state, {
        visualizations: _.union([], state.visualizations, action.visualization),
      });
    default:
      return state;
  }
};
