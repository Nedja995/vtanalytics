const state = {
  uiProjects: {
    showNewProjectModal: false,

  },
  uiWorkspace: {
    activeWorkspaceId: '',
    showAddVisualizationModal: false,
    showSaveLayoutModal: false,
    showChangeLayoutModal: false,
    errorMessage: '',
    editMode: false,
    editIsDraggable: false,
    editIsResizable: false,
  },
  workspaces: {
    
  },
  // 
  projects: {
    byid: {
      id: project
    },
    isFetching: false,
    isFetchingStats: false,
    didInvalidate: false,
  },
  visualizations: {
    byId: {},
    isFetching: false,
    didInvalidate: false,
  },
  layouts: {
    byId: {},
    isFetching: false,
    didInvalidate: false,
  },
};
