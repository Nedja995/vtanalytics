/* eslint-disable import/prefer-default-export */
import {
  SET_ACTIVE_PROJECT,
  ADD_VISUALIZATION,
} from '../../constants/action-types';

export const setActiveProject = uuid => async dispatch => dispatch({
  type: SET_ACTIVE_PROJECT,
  uuid,
});

export const addVisualization = visualization => async dispatch => dispatch({
  type: ADD_VISUALIZATION,
  visualization,
});
