/* eslint-disable max-len */
/* eslint-disable import/prefer-default-export */
import _ from 'lodash';
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';

/*
 * MEDA DATA STATE
 */
export const selectMetaData = state => state.metaData;

export const selectProjectsMeta = createSelector([selectMetaData], metaData => metaData.projects);

export const selectVisualizationSpec = createCachedSelector(
  selectMetaData,
  (state, uuid) => uuid,
  (metaData, uuid) => metaData.visualizations.find(i => i.uuid === uuid),
)(
  (state, uuid) => uuid,
);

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
 * WORKSPACE STATE
 */
export const selectWorkspace = state => state.workspace;

export const selectOpenedProjects = createSelector([selectWorkspace], workspace => workspace.opened);
export const selectOpenedProjectUUID = createSelector([selectWorkspace], workspace => workspace.uuid);
export const selectWorkspaceIsEditMode = createSelector([selectWorkspace], workspace => workspace.editMode);
export const selectWorkspaceIsDraggable = createSelector([selectWorkspace], workspace => workspace.editIsDraggable);
export const selectWorkspaceIsResizable = createSelector([selectWorkspace], workspace => workspace.editIsResizable);

export const selectOpenedProject = createSelector(
  [selectOpenedProjects, selectOpenedProjectUUID],
  (openedProjects, openedUUID) => {
    const openedProject = openedProjects.find(i => i.uuid === openedUUID);
    openedProject.meta.visualizations = openedProject.meta.visualizations || [];
    openedProject.meta.layouts = openedProject.meta.layouts || {};
    return openedProject;
  },
);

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
