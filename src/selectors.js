/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

/*
 * WORKSPACE STATE
 */
export const selectWorkspace = state => state.workspace;

export const selectWorkspaceIsEditMode = (state) => {
  const workspace = selectWorkspace(state);
  return workspace.editMode;
};

export const selectWorkspaceIsDraggable = (state) => {
  const workspace = selectWorkspace(state);
  return workspace.editIsDraggable;
};

export const selectWorkspaceIsResizable = (state) => {
  const workspace = selectWorkspace(state);
  return workspace.editIsResizable;
};

export const selectOpenedProject = (state, uuid) => {
  let openedProject;
  if (uuid) {
    openedProject = state.workspace.opened.find(i => i.uuid === uuid);
  } else {
    openedProject = state.workspace.opened.find(i => i.uuid === state.workspace.uuid);
  }
  openedProject.meta.visualizations = openedProject.meta.visualizations || [];
  openedProject.meta.layouts = openedProject.meta.layouts || {};
  return openedProject;
};

export const selectVisualizationSpec = (state, uuid) => {
  const vis = state.metaData.visualizations.find(i => i.uuid === uuid);
  return vis;
};

export const selectWorkspaceVisualizations = (state) => {
  const openedProject = selectOpenedProject(state);
  return openedProject.meta.visualizations.map((vis) => {
    const spec = selectVisualizationSpec(state, vis.specUUID);
    return {
      ...vis,
      spec: { ...spec },
    };
  });
};

export const selectOpenedProjectVisualization = (state, id) => {
  const openedProject = selectOpenedProject(state);
  return openedProject.visualizations.find(i => i.id === id);
};

export const selectIsActiveAddVisualizationModal = (state) => {
  const isActiveAddVisualizationModal = _.get(state.workspace, 'showAddVisualizationModal', false);
  return isActiveAddVisualizationModal;
};

/*
 * MEDA DATA STATE
 */
export const selectProjectsMeta = (state) => {
  const projects = _.get(state.metaData, 'projects', []);
  return projects;
};

export const selectProjectMeta = (state, uuid) => {
  const { projects } = state.metaData;
  const project = projects.find(i => i.uuid === uuid);
  return project;
};

export const selectVisualizationsMeta = (state) => {
  const visualizations = _.get(state.metaData, 'visualizations', []);
  return visualizations;
};

export const selectIsFetchingMeta = (state) => {
  const isFetching = _.get(state.metaData, 'isFetching', false);
  return isFetching;
};

/*
 * DASHBOARDS
 */
export const selectIsActiveStartProjectModal = (state) => {
  const isActiveStartProjectModal = _.get(state.dashboards, 'isActiveNewProjectModal', false);
  return isActiveStartProjectModal;
};

/*
 * VISUALIZATION EDITOR
 */
export const selectVisualizationEditor = (state) => {
  const { editorVisual } = state;
  return editorVisual;
};
export const selectEditorVisualJson = (state) => {
  const json = _.get(state.editorVisual, 'json', '');
  return json;
};
export const selectEditorVisualIsActiveSaveModal = (state) => {
  const isActiveSaveModal = _.get(state.editorVisual, 'isActiveSaveModal', false);
  return isActiveSaveModal;
};
