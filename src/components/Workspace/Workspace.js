/* eslint-disable react/destructuring-assignment */
import React from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { connect } from 'react-redux';
import queryString from 'query-string';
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
  selectWorkspaceVisualizationsList,
  selectWorkspaceFilters,
  selectWorkspaceById,
} from '../../redux/reducers/workspaces';
import {
  changeLayouts,
  loadDefaultProjectLayout,
  addFilter,
  removeFilter,
} from '../../redux/actions/workspaces';
import {
  selectProjectName,
  selectProjectESIndex,
} from '../../redux/reducers/projects';
import { loadProjectAndWorkspace } from '../../redux/actions/data';

const mapStateToProps = (state, ownProps) => {
  const values = queryString.parse(ownProps.location.search);
  let projectId;
  let projectName;
  let workspace;
  if (values.id) {
    projectId = values.id;
    // console.log(`project id: ${projectId}`);
    workspace = selectWorkspaceById(state, projectId);
  } else if (values.name) {
    projectName = values.name;
  }
  // console.log(values.id); // "top"
  // console.log(values.name); // "im"
  // console.log(workspace);
  // const workspace = selectWorselectEditModekspace(state);
  // workspaceId = selectActiveWorkspaceId(state);
  if (!workspace) {
    // PROJECT NOT LOADED
    // console.log('dont exists');
    return {
      loaded: false,
      values,
      projectId,
      projectName,
    };
  }
  // projectId = selectWorkspaceProjectId(state, workspaceId);
  const workspaceId = workspace.id;
  const visualizationsList = selectWorkspaceVisualizationsList(state, workspaceId);
  const filters = selectWorkspaceFilters(state, workspaceId);
  // console.log('new');
  // console.log(filters);
  return ({
    // ...workspace,
    loaded: true,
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
    loaded: false,
    layouts: {},
    visualizations: [],
    filters: [],
    esIndex: '',
    projectId: '',
    workspaceId: undefined,
    projectName: undefined,
    editMode: false,
    editIsResizable: false,
    editIsDraggable: false,
  };

  static propTypes = {
    // eslint-disable-next-line react/no-unused-prop-types
    dispatch: PropTypes.func,
    loaded: PropTypes.bool,
    projectId: PropTypes.string,
    workspaceId: PropTypes.string,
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
    editMode: PropTypes.bool,
    editIsResizable: PropTypes.bool,
    editIsDraggable: PropTypes.bool,
    // eslint-disable-next-line react/require-default-props
    visualizations: PropTypes.arrayOf(PropTypes.string),
  };

  constructor(props) {
    super(props);
    this.state = {
      showVisualizations: false,
    };
  }

  componentDidMount() {
    const {
      dispatch,
      visualizations,
      loaded,
      projectId,
    } = this.props;
    setTimeout(() => {
      this.setState({ showVisualizations: true });
    }, 0);
    // if (!loaded) {
    //   dispatch(loadProjectAndWorkspace(projectId));
    // }
    // if (visualizations.length === 0) {
    //   console.log('load default project layout');
    //   dispatch(loadDefaultProjectLayout());
    // }
  }

  shouldComponentUpdate(nextProps, nextState) {
    // console.log(nextProps);
    // console.log(nextState);
    const {
      // openedProject,
      loaded,
      filters,
      layouts,
      visualizations,
      editMode,
      editIsDraggable,
      editIsResizable,
      dispatch,
      workspaceId,
      projectId,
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
    // if (!loaded) {
    //   dispatch(loadProjectAndWorkspace(projectId));
    // }
    // console.log(nextProps.loaded);
    // console.log(loaded);
    // if (!loaded) {
    //   console.log('dispatch');
    //   dispatch(loadProjectAndWorkspace(projectId));
    // }
    // if (loaded && loaded !== nextProps.loaded) {
    //   if (visualizations.length === 0) {
    //     console.log('load default project layout');
    //     dispatch(loadDefaultProjectLayout());
    //   }
    // }
    if (
      // !_.isEqual(project, nextState.project)
      // || !_.isEqual(openedProject, nextProps.openedProject)
      !_.isEqual(layouts, nextProps.layouts)
      || workspaceId !== nextProps.workspaceId
      || loaded !== nextProps.loaded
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

  componentDidUpdate(prevProps) {
    const {
      dispatch,
      loaded,
      projectId,
      visualizations,
    } = this.props;
    // console.log(prevProps.loaded);
    // console.log(loaded);

    if (!loaded) {
      console.log('dispatch loadProjectAndWorkspace');
      dispatch(loadProjectAndWorkspace(projectId));
    }
    // if (loaded && visualizations.length === 0) {
    //   console.log('dispatch load default project layout');
    //   // dispatch(loadDefaultProjectLayout());
    // }
  }

  onLayoutChange = (layout, layouts) => {
    const { dispatch, workspaceId } = this.props;
    // console.log('layouts change');
    // console.log(layouts);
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
    // console.log('render');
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
                  </div>
                ))}
              </ResponsiveReactGridLayout>
            )
            }
          </div>
        </section>
      </GuestLayout>
    );
  }
}
