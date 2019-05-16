const AppInitialState = {
  counter: { count: 1 },
  dashboards: {
    isFetching: false,
    didInvalidate: false,
    projects: [],
  },
  projectview: {
    project: [],
    charts: [],
    isFetching: false,
    didInvalidate: false,
  },
  addvisual: {
    addChartModal: false,
  },
};
export default AppInitialState;
