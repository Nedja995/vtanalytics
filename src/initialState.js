/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const AppInitialState = {
  dashboards: {
    showNewProjectModal: false,
  },
  metaData: {
    projects: [],
    visualizations: [],
    isFetching: false,
    didInvalidate: false,
  },
  workspace: {
    uuid: 0,
    showAddVisualizationModal: false,
    errorMessage: '',
    opened: [
        uuid: 0,
        meta: {}, // proj specification
        visualizations: [
          {
            id: '',
            specUUID: '',
            isLoading: false,
            errorMessage: '',
            invalidateData: true,
            data: [],
          },
        ],
    ],
  },
  edtiorVisual: {
    // uuid: '',
    json: '',
    data: [],
    invalidateData: false,
    isActiveSaveModal: false,
  }
};
export default AppInitialState;
