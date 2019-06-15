
// // eslint-disable-next-line max-len
// const selectOpenedProject = workspaceState => workspaceState.opened.find(i => i.id === workspaceState.id);

// // eslint-disable-next-line max-len
// const selectOpenedProjectById = (workspaceState, id) => workspaceState.opened.find(i => i.id === id);


// export const workspace = (state = initialState, action) => {
//   switch (action.type) {
//     // case OPEN_PROJECT:
//     //   return addOpenedProject(state, action);
//     case SET_ACTIVE_PROJECT:
//       return {
//         ...state,
//         id: action.id,
//         editMode: false,
//         editIsDraggable: false,
//         editIsResizable: false,
//       };
   
//     case OPEN_SAVE_LAYOUT_MODAL:
//       return {
//         ...state,
//         showSaveLayoutModal: true,
//       };
//     case CLOSE_SAVE_LAYOUT_MODAL:
//       return {
//         ...state,
//         showSaveLayoutModal: false,
//       };
//     case ADD_VISUALIZATIONS:
//       return {
//         ...state,
//         visualizations: [...state.visualizations, action.uuids],
//       };
//     case ADD_VISUALIZATION:
//       return addVisualization(state, action);
//     case SET_LAYOUT:
//       return {
//         ...state,
//         layouts: action.layouts,
//         visualizations: action.visualizations,
//         layoutName: action.name,
//         layoutId: action.id,
//       };
//     // case FETCH_VISUALIZATION_DATA_STARTED:
//     //   return fetchVisualizationDataStarted(state, action);
//     // case FETCH_VISUALIZATION_DATA_SUCCEEDED:
//     //   return fetchVisualizationDataSucceeded(state, action);
//     // case INVALIDATE_VISUALIZATIONS_DATA:
//     //   return invalidateVisualizationsData(state, action);
//     // case ENABLE_WORKSPACE_EDIT_MODE:
//     //   return {
//     //     ...state,
//     //     editMode: true,
//     //     editIsDraggable: true,
//     //     editIsResizable: true,
//     //   };
//     default:
//       return state;
//   }
// };


// const addOpenedProject = (state, action) => {
//   const openedProject = selectOpenedProjectById(state, action.id);
//   if (openedProject === undefined) {
//     // OPEN NEW PROJECT
//     const { project } = action;
//     const { opened } = state;
//     const visualizationsRefs = project.visualizations || emptyArray;
//     opened.push({
//       meta: project,
//       id: project.id,
//       visualizations: visualizationsRefs.map(vRef => ({
//         ...vRef,
//         isLoading: false,
//         errorMessage: '',
//         invalidateData: true,
//         data: emptyArray,
//       })),
//     });
//     const newState = {
//       ...state,
//       opened,
//     };
//     return newState;
//   }
//   // DONT OPEN
//   return state;
// };
// const addVisualization = (state, action) => {
//   const openedProject = selectOpenedProject(state);
//   const uiVisualizations = openedProject.meta.visualizations || emptyArray;
//   const id = uiVisualizations.length;
//   openedProject.visualizations.push({
//     id,
//     // specUUID: action.id,
//     isLoading: false,
//     errorMessage: '',
//   });
//   // ADD VIS
//   openedProject.meta.visualizations = [
//     ...openedProject.meta.visualizations || emptyArray,
//     {
//       id,
//       specUUID: action.id,
//     }];
//   // ADD LAYOUT
//   openedProject.meta.layouts = openedProject.meta.layouts
//     || {
//       lg: [],
//     };
//   openedProject.meta.layouts.lg = [
//     ...openedProject.meta.layouts.lg || emptyArray,
//     {
//       i: id.toString(), x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
//     }];
//   return {
//     ...state,
//     opened: state.opened || emptyArray,
//   };
// };

// const setLayoutInOpenedProject = (state, action) => {
//   const openedProject = selectOpenedProject(state);
//   const { layouts, visualizations, name } = action;
//   if (openedProject !== undefined) {
//     openedProject.visualizations = visualizations;
//     openedProject.layouts = layouts;
//     openedProject.layoutName = name;
//   }
//   // DONT OPEN
//   return state;
// };

// const invalidateVisualizationsData = (state) => {
//   const openedProject = selectOpenedProject(state);
//   const uiVisualizations = openedProject.visualizations || emptyArray;
//   openedProject.visualizations = uiVisualizations.map((uiVis) => {
//     const updatedVis = {
//       ...uiVis,
//       invalidateData: true,
//     };
//     return updatedVis;
//   });
//   return {
//     ...state,
//     opened: state.opened || emptyArray,
//   };
// };


// const fetchVisualizationDataStarted = (state, action) => {
//   const id = action.payload[0];
//   const openedProject = selectOpenedProject(state);
//   const uiVisualizations = openedProject.visualizations || emptyArray;
//   const visIndex = openedProject.visualizations.findIndex(x => x.id === id);
//   const visualization = uiVisualizations[visIndex];
//   const updatedVis = {
//     ...visualization,
//     isLoading: true,
//     invalidateData: false,
//   };
//   openedProject.visualizations[visIndex] = updatedVis;
//   return {
//     ...state,
//     opened: state.opened || emptyArray,
//   };
// };

// const fetchVisualizationDataSucceeded = (state, action) => {
//   const openedProject = selectOpenedProject(state);
//   const {
//     data,
//     id,
//   } = action.payload;
//   const uiVisualizations = openedProject.visualizations || emptyArray;
//   const visualization = uiVisualizations.find(i => i.id === id);
//   const updatedVis = {
//     ...visualization,
//     isLoading: false,
//     // invalidateData: false,
//     errorMessage: '',
//     data,
//   };
//   const foundIndex = openedProject.visualizations.findIndex(x => x.id === id);
//   openedProject.visualizations[foundIndex] = updatedVis;
//   return {
//     ...state,
//     opened: state.opened,
//   };
// };

// const changeLayouts = (state, action) => {
//   const openedProject = selectOpenedProject(state);
//   openedProject.meta.layouts = action.layouts;
//   return {
//     ...state,
//     opened: state.opened,
//   };
// };
