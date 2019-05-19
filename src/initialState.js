const AppInitialState = {
  counter: { count: 1 },
  dashboards: {
    isFetching: false,
    didInvalidate: false,
  },
  projects: {
    metas: [],
    opened: [],
    charts: [],
    isFetching: false,
    didInvalidate: false,
  },
  projectview: {
    uuid: 0,
  },
  addvisual: {
    addChartModal: false,
  },
};
export default AppInitialState;
