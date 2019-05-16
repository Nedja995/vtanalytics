/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

const initialState = {
  addChartModal: false,
};

export const addvisual = (state = initialState, action) => {
  console.log(action);
  switch (action.type) {
    case 'OPEN_ADD_CHART_MODAL':
      return _.assignIn({}, state, {
        addChartModal: true,
      });
    case 'CLOSE_ADD_CHART_MODAL':
      return _.assignIn({}, state, {
        addChartModal: false,
      });
    default:
      return state;
  }
};
