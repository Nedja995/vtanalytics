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
  FETCH_VISUALIZATION_DATA_STARTED,
  FETCH_VISUALIZATION_DATA_SUCCEEDED,
  INVALIDATE_VISUALIZATIONS_DATA,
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
    //     //   invalidateData: true,
    //     //   data: [],
    //     // },
    //   ],
    // },
  ],
};

const addOpenedProject = (state, action) => {
  const openedProject = state.opened.find(i => i.uuid === action.uuid);
  if (openedProject === undefined) {
    // OPEN NEW PROJECT
    const { project } = action;
    const { opened } = state;
    const visualizationsRefs = project.visualizations || [];
    opened.push({
      meta: project,
      uuid: project.uuid,
      visualizations: visualizationsRefs.map(vRef => ({
        ...vRef,
        isLoading: false,
        errorMessage: '',
        invalidateData: true,
        data: [],
      })),
    });
    const newState = _.assignIn({}, state, {
      opened,
    });
    return newState;
  }
  // DONT OPEN
  return state;
};


const addVisualization = (state, action) => {
  const projectIndex = state.opened.findIndex(i => i.uuid === state.uuid);
  const openedProject = state.opened[projectIndex];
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
  state.opened[projectIndex] = openedProject;
  return _.assignIn({}, state, {
    opened: _.union([], state.opened),
  });
};

const invalidateVisualizationsData = (state) => {
  const projectIndex = state.opened.findIndex(i => i.uuid === state.uuid);
  const openedProject = state.opened[projectIndex];
  const uiVisualizations = openedProject.visualizations || [];
  openedProject.visualizations = uiVisualizations.map((uiVis) => {
    const updatedVis = {
      ...uiVis,
      invalidateData: true,
    };
    // const foundIndex = openedProject.visualizations.findIndex(x => x.id === id);
    // openedProject.visualizations[foundIndex] = updatedVis;
    return updatedVis;
  });
  state.opened[projectIndex] = openedProject;
  return _.assignIn({}, state, {
    opened: _.union([], state.opened),
  });
};


const fetchVisualizationDataStarted = (state, action) => {
  const id = action.payload[0];
  const { uuid, opened } = state;
  const projectIndex = opened.findIndex(i => i.uuid === uuid);
  const openedProject = opened[projectIndex];
  const uiVisualizations = openedProject.visualizations || [];
  const visIndex = openedProject.visualizations.findIndex(x => x.id === id);
  const visualization = uiVisualizations[visIndex];
  const updatedVis = {
    ...visualization,
    isLoading: true,
    invalidateData: false,
  };
  openedProject.visualizations[visIndex] = updatedVis;
  state.opened[projectIndex] = openedProject;
  return _.assignIn({}, state, {
    opened: _.union([], state.opened),
  });
};

const fetchVisualizationDataSucceeded = (state, action) => {
  const projectIndex = state.opened.findIndex(i => i.uuid === state.uuid);
  const openedProject = state.opened[projectIndex];
  const {
    data,
    id,
  } = action.payload;
  const uiVisualizations = openedProject.visualizations || [];
  const visualization = uiVisualizations.find(i => i.id === id);
  const updatedVis = {
    ...visualization,
    isLoading: false,
    // invalidateData: false,
    errorMessage: '',
    data,
  };
  const foundIndex = openedProject.visualizations.findIndex(x => x.id === id);
  openedProject.visualizations[foundIndex] = updatedVis;
  state.opened[projectIndex] = openedProject;
  return _.assignIn({}, state, {
    opened: _.union([], state.opened),
  });
};

const changeLayouts = (state, action) => {
  const projectIndex = state.opened.findIndex(i => i.uuid === state.uuid);
  const openedProject = state.opened[projectIndex];
  openedProject.meta.layouts = action.layouts;
  state.opened[projectIndex] = openedProject;
  return _.assignIn({}, state, {
    opened: _.union([], state.opened),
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
    case FETCH_VISUALIZATION_DATA_STARTED:
      return fetchVisualizationDataStarted(state, action);
    case FETCH_VISUALIZATION_DATA_SUCCEEDED: {
      return fetchVisualizationDataSucceeded(state, action);
    }
    case INVALIDATE_VISUALIZATIONS_DATA: {
      return invalidateVisualizationsData(state, action);
    }
    default:
      return state;
  }
};
