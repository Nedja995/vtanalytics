/* eslint-disable react/destructuring-assignment */
import React from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { connect } from 'react-redux';
import GuestLayout from '../guest-layout';
import
ResponsiveReactGridLayout,
{
  // localLayouts,
  // saveToLS,
  defaultLayouts,
} from './layout-utils';
import FilterBar from '../FiltersBar';
import Toolbar from './Toolbar';
import Vizualization from '../Visualization';
import AddVisualModal from './AddVisualModal';
import SaveLayoutModal from './SaveLayoutModal';
import ChangeLayoutModal from './ChangeLayoutModal';
// import {
//   changeLayouts,
// } from '../../actions/workspace';
// import styles from './styles.css';
import { OpenedProject } from '../../types/OpenedProject';
import {
  selectActiveWorkspaceId,
  selectIsEditMode,
  selectIsDraggable,
  selectIsResizable,
} from '../../redux/reducers/ui-workspace';
import {
  // selectWorkspaceById,
  selectWorkspaceProjectId,
  selectWorkspaceLayoutName,
  selectWorkspaceLayouts,
  selectWorkspaceUiVisualizationsIds,
  selectWorkspaceVisualizationsList,
  selectWorkspaceFilters,
} from '../../redux/reducers/workspaces';
import {
  changeLayouts,
  loadDefaultProjectLayout,
  addFilter,
  removeFilter,
} from '../../redux/actions/workspaces';
import {
  selectProjectName,
  selectProjectElasticsearch,
  selectProjectESIndex,
} from '../../redux/reducers/projects';
import {
  invalidateVisualizationsDataByWorkspaceId,
} from '../../redux/actions/ui-visualizations';

const mapStateToProps = (state) => {
  // console.log(state);
  // const workspace = selectWorselectEditModekspace(state);
  const workspaceId = selectActiveWorkspaceId(state);
  const projectId = selectWorkspaceProjectId(state, workspaceId);
  const visualizationsList = selectWorkspaceVisualizationsList(state, workspaceId);
  const filters = selectWorkspaceFilters(state, workspaceId);
  // console.log('new');
  // console.log(filters);
  return ({
    // ...workspace,
    workspaceId,
    projectName: selectProjectName(state, projectId),
    esIndex: selectProjectESIndex(state, projectId),
    layoutName: selectWorkspaceLayoutName(state, workspaceId),
    layouts: selectWorkspaceLayouts(state, workspaceId),
    visualizations: visualizationsList,
    projectId,
    filters,
    // visualizations,
    editMode: selectIsEditMode(state),
    editIsDraggable: selectIsDraggable(state),
    editIsResizable: selectIsResizable(state),
  });
};

export default @connect(mapStateToProps)
class Workspace extends React.Component {
  static defaultProps = {
    dispatch: () => { },
    layouts: {},
    filters: [],
    esIndex: '',
    projectName: 'Unamed Project',
    editMode: false,
    editIsResizable: false,
    editIsDraggable: false,
  };

  static propTypes = {
    // eslint-disable-next-line react/no-unused-prop-types
    dispatch: PropTypes.func,
    projectId: PropTypes.string.isRequired,
    workspaceId: PropTypes.string.isRequired,
    projectName: PropTypes.string,
    esIndex: PropTypes.string,
    filters: PropTypes.arrayOf(PropTypes.object),
    // filters: PropTypes.arrayOf(PropTypes.shape({
    //   name: PropTypes.string.isRequired,
    //   value: PropTypes.oneOfType([
    //     PropTypes.string,
    //     PropTypes.array,
    //   ]),
    // })),
    // eslint-disable-next-line react/forbid-prop-types
    layouts: PropTypes.object,
    // eslint-disable-next-line react/forbid-prop-types
    history: PropTypes.object.isRequired,
    // eslint-disable-next-line react/forbid-prop-types
    // openedProject: PropTypes.shape({
    //   id: PropTypes.string.isRequired,
    //   meta: OpenedProject.isRequired,
    // }).isRequired,
    editMode: PropTypes.bool,
    editIsResizable: PropTypes.bool,
    editIsDraggable: PropTypes.bool,
    // eslint-disable-next-line react/forbid-prop-types
    // eslint-disable-next-line react/require-default-props
    visualizations: PropTypes.arrayOf(PropTypes.string),
    // visualizations: PropTypes.arrayOf(PropTypes.shape({
    //   id: PropTypes.string,
    //   // visualizationId: PropTypes.string,
    //   isFetching: PropTypes.bool,
    //   error: PropTypes.string,
    //   spec: PropTypes.object.isRequired,
    //   data: PropTypes.array,
    // })),
  };

  constructor(props) {
    super(props);
    // console.log(props);
    // const { openedProject } = props;
    // const project = openedProject.meta;
    // const { layouts } = project;
    // // if (layouts === undefined || layouts.length) {
    // //   console.log('use local layout');
    // //   layouts = localLayouts(id);
    // //   // project.layouts = layouts;
    // // }
    // project.layouts = JSON.parse(JSON.stringify(layouts || defaultLayouts));
    // console.log('layouts');
    // console.log(project.layouts);
    this.state = {
      filters: [],
      // project,
      // layouts: props.layouts,
      // visualizations: props.visualizations,
      showVisualizations: false,
    };
  }

  componentDidMount() {
    const { dispatch, visualizations } = this.props;
    setTimeout(() => {
      this.setState({ showVisualizations: true });
    }, 0);
    if (visualizations.length === 0) {
      dispatch(loadDefaultProjectLayout());
    }
  }

  shouldComponentUpdate(nextProps, nextState) {
    // console.log(nextProps);
    // console.log(nextState);
    const {
      // openedProject,
      filters,
      layouts,
      visualizations,
      editMode,
      editIsDraggable,
      editIsResizable,
      dispatch,
      workspaceId,
    } = this.props;
    const {
      // project,
      // layouts,
      showVisualizations,
    } = this.state;
    // console.log('props');
    // console.log(filters);
    // console.log(nextProps.filters);
    // if (!_.isEqual(filters, nextProps.filters)) {
    //   dispatch(invalidateVisualizationsDataByWorkspaceId(workspaceId));
    //   return true;
    // }
    if (
      // !_.isEqual(project, nextState.project)
      // || !_.isEqual(openedProject, nextProps.openedProject)
      !_.isEqual(layouts, nextProps.layouts)
      || !_.isEqual(filters, nextProps.filters)
      || !_.isEqual(visualizations, nextProps.visualizations)
      || editMode !== nextProps.editMode
      || editIsDraggable !== nextProps.editIsDraggable
      || editIsResizable !== nextProps.editIsResizable
      || showVisualizations !== nextState.showVisualizations
    ) {
      // console.log(nextProps);
      return true;
    }
    return false;
  }

  onLayoutChange = (layout, layouts) => {
    const { dispatch, workspaceId } = this.props;
    console.log('layouts change');
    console.log(layouts);
    // const { project } = this.state;
    // project.layouts = layouts;
    // this.setState({ layouts });
    dispatch(changeLayouts(workspaceId, layouts));
  }

  dispatchAddFilter = (filter) => {
    const { dispatch, workspaceId } = this.props;
    dispatch(addFilter(workspaceId, filter));
  };

  dispatchRemoveFilter = (filter) => {
    const { dispatch, workspaceId } = this.props;
    dispatch(removeFilter(workspaceId, filter));
  };

  addFilter = (filter) => {
    let { filters } = this.state;
    filters = filters.slice();
    // console.log(`add filter ${name}`);
    if (name === 'daterange') {
      // console.log(`from: ${value[0]} - ${value[1]}`);
      filters = filters.filter(el => el.name !== 'daterange');
      if (value[0] !== undefined) {
        filters.push(filter);
        this.setState({ filters });
      } else {
        this.removeFilter(filter);
      }
    } else if (!filters.some(e => e.name === name && e.value === value)) {
      // filters.length = 0;
      // ALLOW ONE MEDIA IN FILTER
      if (name === 'media') {
        filters = filters.filter(el => el.name !== 'media');
      }
      // // ALLOW ONE HASHTAG IN FILTER
      // if (name === 'hashtag') {
      //   filters = filters.filter(el => el.name !== 'hashtag');
      // }
      filters.push(filter);
      this.setState({ filters });
    }
  }

  removeFilter = (filter) => {
    let { filters } = this.state;
    filters = filters.slice();
    // console.log(`remove filter ${name}`);
    filters = filters.filter(el => el.name !== name || el.value !== value);
    // dirty
    if (name === 'daterange') {
      filters = filters.filter(el => el.name !== 'daterange');
    }
    this.setState({ filters });
  }

  onFilterRemove = (name, value) => {
    // console.log(`Remove filter: ${name} - ${value}`);
    this.removeFilter(filter);
    // this.setState({ filters });
  }

  render() {
    const {
      // filters,
      // project,
      showVisualizations,
    } = this.state;
    const {
      filters,
      visualizations,
      // openedProject,
      workspaceId,
      editIsDraggable,
      editIsResizable,
      history,
      projectName,
      layouts,
      esIndex,
    } = this.props;
    // const {
    //   name,
    //   layouts,
    // } = openedProject.meta;
    // console.log('render');
    console.log(filters);
    return (
      <GuestLayout history={history}>
        <ChangeLayoutModal />
        <SaveLayoutModal />
        <AddVisualModal history={history} />
        {/* <div className="tabs">
          <ul>
            <li className="is-active"><a>Pictures</a></li>
            <li><a>Music</a></li>
            <li><a>Videos</a></li>
            <li><a>Documents</a></li>
            <li><a>Documents</a></li>
            <li><a>Documents</a></li>
            <li><a>Documents</a></li>
            <li><a>Documents</a></li>
            <li><a>Documents</a></li>
          </ul>
        </div> */}
        <Toolbar
          workspaceId={workspaceId}
          onSaveToServer={this.onLayoutSaveToServer}
            // onLoadDefault={(visualizations) ? undefined : this.onLoadDefault}
          onLoadDefault={this.onLoadDefault}
          onLoadServer={this.onLoadServer}
          onSaveToLocal={this.onLayoutSaveToLocal}
          onLoadLocal={this.onLoadLocal}
        />
        <section className="m-t-lg">
          {/* <h4 className="title is-4">
            Project:
            {' '}
            {projectName}
          </h4> */}
          <FilterBar filters={filters} onRemove={this.dispatchRemoveFilter} />
          <div className="full-container">
            {showVisualizations && visualizations && (
              <ResponsiveReactGridLayout
                className="layout"
                onLayoutChange={this.onLayoutChange}
                isDraggable={editIsDraggable}
                isResizable={editIsResizable}
                cols={{
                  lg: 12, md: 10, sm: 6, xs: 4, xxs: 2,
                }}
                rowHeight={80}
                layouts={layouts}
              >
                {visualizations.map(viz => (
                  <div
                    key={viz}
                  >
                    <Vizualization
                      id={viz}
                      filters={filters}
                      addFilter={this.addFilter}
                    />
                    {/* {viz} */}
                  </div>
                ))}
                {/* {visualizations.map((viz) => {
                  const { spec } = viz;// getSpec(viz.type);
                  if (spec !== undefined) {
                    return (
                      <div
                        key={viz.id.toString()}
                      >

                        <Vizualization
                          id={viz.id}
                          esindex={esIndex}
                          title={spec.type || 'title'}
                          visSpec={spec}
                          filters={filters}
                          addFilter={this.addFilter}
                        />

                      </div>
                    );
                  }
                  return <div />;
                })} */}
              </ResponsiveReactGridLayout>
            )
            }
          </div>
        </section>
      </GuestLayout>
    );
  }
}
