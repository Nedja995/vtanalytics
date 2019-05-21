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

const getOpenedProject = (state, uuid) => state.opened
  .find(i => i.uuid === uuid);

const addOpenedProject = (state, action) => {
  const openedProject = getOpenedProject(state, action.uuid);
  if (openedProject === undefined) {
    // OPEN NEW PROJECT
    console.log('openNewProject reducer');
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
    console.log('newState');
    console.log(newState);
    return newState;
  }
  // DONT OPEN
  return state;
};


const addVisualization = (state, action) => {
  const openedProject = getOpenedProject(state, state.uuid);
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

const invalidateVisualizationsData = (state) => {
  const openedProject = getOpenedProject(state, state.uuid);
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
  return _.assignIn({}, state, {
    opened: _.assignIn([], state.opened, [openedProject]),
  });
};

const fetchVisualizationDataSucceeded = (state, action) => {
  const openedProject = getOpenedProject(state, state.uuid);
  const {
    data,
    id,
  } = action.payload;
  const uiVisualizations = openedProject.visualizations || [];
  const visualization = uiVisualizations.find(i => i.id === id);
  const updatedVis = {
    ...visualization,
    isLoading: false,
    invalidateData: false,
    errorMessage: '',
    data,
  };
  const foundIndex = openedProject.visualizations.findIndex(x => x.id === id);
  openedProject.visualizations[foundIndex] = updatedVis;
  return _.assignIn({}, state, {
    opened: _.assignIn([], state.opened, [openedProject]),
  });
};

const changeLayouts = (state, action) => {
  const openedProject = getOpenedProject(state, state.uuid);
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
    case INVALIDATE_VISUALIZATIONS_DATA: {
      return invalidateVisualizationsData(state, action);
    }
    default:
      return state;
  }
};
