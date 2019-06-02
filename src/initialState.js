/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
const AppInitialState = {
  dashboards: {
    showNewProjectModal: false,//ui
  },
  metaData: {
    projects: [], // projects specifications - projects metas
    visualizations: [], // visualization specification
    isFetching: false,
    didInvalidate: false,
  },
  workspace: {
    uuid: 0, // current project specification unique id
    showAddVisualizationModal: false,
    errorMessage: '',
    editMode: false,
    editIsDraggable: false,
    editIsResizable: false,
    opened: [ 
    // Store loaded projects.
    // For fast reopen, store unsaved changes on multiple projs.
        uuid: 0, // project specification unique id
        meta: {}, // proj specification
        visualizations: [
          {
            id: '', // related to meta.visualizations
            specUUID: '', // visualization specification uuid
            isLoading: false, //ui
            errorMessage: '', //ui
            invalidateData: true, //logic
            data: [], // current data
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
