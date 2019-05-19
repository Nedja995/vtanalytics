/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const AppInitialState = {
  dashboards: {
    showNewProjectModal: false,
  },
  data: {
    metas: [],
    opened: [
      {
        uuid: 0,
        meta: {}, // proj specification
        data: [], // store current snap of data
      },
    ],
    visualizationsSpecs: [],
    isFetching: false,
    didInvalidate: false,
  },
  projectview: {
    uuid: 0,
    showAddVisualizationModal: false,
    errorMessage: '',
    visualizations: [
      {
        uuid: 0,
        isLoading: false,
        errorMessage: '',
      },
    ],
  },

};
export default AppInitialState;
