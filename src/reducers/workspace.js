/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
// import uuidv4 from 'uuid';
import {
  OPEN_PROJECT,
  SET_ACTIVE_PROJECT,
  OPEN_ADD_VISUALIZATION_MODAL,
  CLOSE_ADD_VISUALIZATION_MODAL,
  ADD_VISUALIZATIONS,
  ADD_VISUALIZATION,
  CHANGE_LAYOUTS,
  FETCH_VISUALIZATION_DATA_SUCCEEDED,
  REFRESH_VISUALIZATIONS_DATA_SUCCEEDED,
} from '../constants/action-types';

const initialState = {
  uuid: 0,
  showAddVisualizationModal: false,
  errorMessage: '',
  opened: [
    // {
    //   uuid: 0,
    //   meta: {}, // proj specification
    // },
    // {
    //   visualizations: [
    //     // {
    //     //   id: 0,
    //     //   specUUID: '',
    //     //   isLoading: false,
    //     //   errorMessage: '',
    //     //   data: [],
    //     // },
    //   ],
    // },
  ],
};

const getOpenedProject = state => state.opened
  .find(i => i.meta.uuid === state.uuid);

const addVisualization = (state, action) => {
  const openedProject = getOpenedProject(state);
  const uiVisualizations = openedProject.meta.visualizations || [];
  const id = uiVisualizations.length;
  openedProject.visualizations.push({
    id,
    // specUUID: action.uuid,
    isLoading: false,
    errorMessage: '',
  });
  openedProject.meta.visualizations = _.union([],
    openedProject.meta.visualizations,
    [{
      id,
      specUUID: action.uuid,
    }]);
  openedProject.meta.layouts = openedProject.meta.layouts
  || {
    lg: [],
  };
  openedProject.meta.layouts.lg = _.union([],
    openedProject.meta.layouts.lg,
    [{
      i: id.toString(), x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
    }]);
  return _.assignIn({}, state, {
    opened: _.assignIn([], state.opened, [openedProject]),
  });
};

const fetchVisualizationDataSucceeded = (state, action) => {
  const openedProject = getOpenedProject(state);
  const {
    data,
    id,
  } = action.payload;
  const uiVisualizations = openedProject.visualizations || [];
  const visualization = uiVisualizations.find(i => i.id === id);
  const updatedVis = {
    ...visualization,
    isLoading: false,
    errorMessage: '',
    data,
  };
  const foundIndex = openedProject.visualizations.findIndex(x => x.id === id);
  openedProject.visualizations[foundIndex] = updatedVis;
  return _.assignIn({}, state, {
    opened: _.assignIn([], state.opened, [openedProject]),
  });
};

const addOpenedProject = (state, action) => {
  const openedProject = getOpenedProject(state);
  if (openedProject === undefined) {
    // OPEN NEW PROJECT
    const { project } = action;
    return _.assignIn({}, state, {
      opened: _.union([], state.opened, [
        {
          meta: project,
          uuid: action.uuid,
          visualizations: [],
        },
      ]),
    });
  }
  // DONT OPEN
  return state;
};

const changeLayouts = (state, action) => {
  const openedProject = getOpenedProject(state);
  openedProject.meta.layouts = action.layouts;
  return _.assignIn({}, state, {
    opened: _.assignIn([], state.opened, [openedProject]),
  });
};

export const workspace = (state = initialState, action) => {
  switch (action.type) {
    case OPEN_PROJECT:
      return addOpenedProject(state, action);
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
    case ADD_VISUALIZATIONS:
      return _.assignIn({}, state, {
        visualizations: _.union([], state.visualizations, action.uuids),
      });
    case ADD_VISUALIZATION:
      return addVisualization(state, action);
    case CHANGE_LAYOUTS:
      return changeLayouts(state, action);
    case FETCH_VISUALIZATION_DATA_SUCCEEDED: {
      return fetchVisualizationDataSucceeded(state, action);
    }
    case REFRESH_VISUALIZATIONS_DATA_SUCCEEDED: {
      return state;
    }
    default:
      return state;
  }
};
