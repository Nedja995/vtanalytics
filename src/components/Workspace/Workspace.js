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
import LoadingSpinner from '../LoadingSpinner';
import ChangeLayoutModal from './ChangeLayoutModal';
import Quickview from './quickview';
import {
  selectActiveWorkspaceId,
  selectIsEditMode,
  selectIsDraggable,
  selectIsResizable,
} from '../../redux/reducers/ui-workspace';
import {
  disableEditMode,
  enableEditMode,
} from '../../redux/actions/ui-workspace';

import {
  // selectWorkspaceById,
  selectWorkspaceProjectId,
  selectWorkspaceLayoutName,
  selectWorkspaceLayouts,
  selectWorkspaceVisualizationsList,
  selectWorkspaceFilters,
  selectWorkspaceById,
  selectWorkspaceByProjectName,
} from '../../redux/reducers/workspaces';
import {
  changeLayouts,
  loadDefaultProjectLayout,
  setWorkspaceByProjectId,
  setWorkspaceByProjectName,
  addFilter,
  removeFilter,
} from '../../redux/actions/workspaces';
import {
  selectProjectName,
  selectProjectESIndex,
} from '../../redux/reducers/projects';

const mapStateToProps = (state, ownProps) => {
  const values = queryString.parse(ownProps.location.search);
  // console.log(ownProps);
  let projectId;
  let projectName;
  let workspace;
  let workspaceId;
  if (values.name) {
    projectName = values.name;
    // console.log(`|Workspace| Open with project name from query ${projectName}`);
    workspace = selectWorkspaceByProjectName(state, projectName);
  } else if (values.id) {
    projectId = values.id;
    // console.log(`|Workspace| Open with project id from query ${projectId}`);
    workspace = selectWorkspaceById(state, projectId);
  } else if (_.get(ownProps, 'match.params.name', undefined) !== undefined) {
    projectName = _.get(ownProps, 'match.params.name', undefined);
    // console.log(`|Workspace| Open with project name from arguments ${projectName}`);
    workspace = selectWorkspaceByProjectName(state, projectName);
  } else {
    // console.log('|Workspace| Open active workspace');
    workspaceId = selectActiveWorkspaceId(state);
  }

  // console.log(values.id); // "top"
  // console.log(values.name); // "im"
  // const workspace = selectWorselectEditModekspace(state);
  // workspaceId = selectActiveWorkspaceId(state);
  if (!workspace) {
    // PROJECT NOT LOADED
    return {
      loaded: false,
      projectId,
      projectName,
    };
  }
  if (workspace) {
    workspaceId = workspace.id;
  }
  if (!projectId) {
    projectId = selectWorkspaceProjectId(state, workspaceId);
  }
  const visualizationsList = selectWorkspaceVisualizationsList(state, workspaceId);
  const filters = selectWorkspaceFilters(state, workspaceId);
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
    layoutName: undefined,
    filters: [],
    esIndex: undefined,
    projectId: undefined,
    workspaceId: undefined,
    projectName: undefined,
    editMode: true,
    editIsResizable: true,
    editIsDraggable: true,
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
    visualizations: PropTypes.arrayOf(PropTypes.string),
    layoutName: PropTypes.string,
    // eslint-disable-next-line react/forbid-prop-types
    layouts: PropTypes.object,
    // eslint-disable-next-line react/forbid-prop-types
    history: PropTypes.object.isRequired,
    editMode: PropTypes.bool,
    editIsResizable: PropTypes.bool,
    editIsDraggable: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
      showVisualizations: true,
      showQuickView: false,
    };
  }

  componentDidMount() {
    const {
      dispatch,
      loaded,
      projectName,
      projectId,
    } = this.props;
    // console.log(this.props);
    // setTimeout(() => {
    //   this.setState({ showVisualizations: true });
    // }, 0);
    // setTimeout(() => {
    //   dispatch(enableEditMode());
    //   setTimeout(() => {
    //     dispatch(disableEditMode());
    //   }, 1);
    // }, 0);

    if (!loaded) {
      if (projectId) {
        dispatch(setWorkspaceByProjectId(projectId));
      } else if (projectName) {
        dispatch(setWorkspaceByProjectName(projectName));
      }
    }
  }

  shouldComponentUpdate(nextProps, nextState) {
    const {
      // openedProject,
      loaded,
      filters,
      layouts,
      visualizations,
      layoutName,
      editMode,
      editIsDraggable,
      editIsResizable,
      esIndex,
      projectName,
      dispatch,
      workspaceId,
      projectId,
    } = this.props;
    const {
      showVisualizations,
      showQuickView,
    } = this.state;
    // if (!_.isEqual(filters, nextProps.filters)) {
    //   dispatch(invalidateVisualizationsDataByWorkspaceId(workspaceId));
    //   return true;
    // }
    // console.log(showVisualizations);
    // console.log(nextState.showVisualizations);
    // console.log(loaded);
    // console.log(nextProps.loaded);
    if (
      // !_.isEqual(project, nextState.project)
      // || !_.isEqual(openedProject, nextProps.openedProject)
      !_.isEqual(layouts, nextProps.layouts)
      || showQuickView !== nextState.showQuickView
      || layoutName !== nextProps.layoutName
      || projectName !== nextProps.projectName
      || esIndex !== nextProps.esIndex
      || projectId !== nextProps.projectId
      || workspaceId !== nextProps.workspaceId
      || loaded !== nextProps.loaded
      || !_.isEqual(filters, nextProps.filters)
      || !_.isEqual(visualizations, nextProps.visualizations)
      || editMode !== nextProps.editMode
      || editIsDraggable !== nextProps.editIsDraggable
      || editIsResizable !== nextProps.editIsResizable
      || showVisualizations !== nextState.showVisualizations
    ) {
      // console.log('update');
      return true;
    }
    return false;
  }

  async componentDidUpdate(prevProps) {
    const {
      dispatch,
      loaded,
      projectId,
      visualizations,
      projectName,
    } = this.props;
    // console.log(loaded);
    // if (!loaded) {
    //   if (projectId) {
    //     dispatch(setWorkspaceByProjectId(projectId));
    //   } else if (projectName) {
    //     dispatch(setWorkspaceByProjectName(projectName));
    //   }
    // }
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
    // setTimeout(() => {
    //   console.log('set showVisualizations false');
    //   this.setState({ showVisualizations: false });
    //   setTimeout(() => {
    //     console.log('set showVisualizations true');
    //     this.setState({ showVisualizations: true });
    //   }, 3000);
    // }, 3000);
  }

  dispatchAddFilter = (filter) => {
    const { dispatch, workspaceId } = this.props;
    dispatch(addFilter(workspaceId, filter));
  };

  dispatchRemoveFilter = (filter) => {
    const { dispatch, workspaceId } = this.props;
    dispatch(removeFilter(workspaceId, filter));
  };

  toggleQuickView = () => {
    const { showQuickView } = this.state;
    this.setState({ showQuickView: !showQuickView });
  };

  render() {
    const {
      showQuickView,
      // filters,
      // project,
      showVisualizations,
    } = this.state;
    // const showVisualizations = true;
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
      loaded,
    } = this.props;
    // console.log('render');
    return (
      <GuestLayout history={history}>
        <Quickview isActive={showQuickView} onClose={this.toggleQuickView} />
        <ChangeLayoutModal />
        <SaveLayoutModal />
        <AddVisualModal history={history} />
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
          <h4 className="title is-4">
            {projectName}
          </h4>
          <FilterBar filters={filters} onRemove={this.dispatchRemoveFilter} />
          <div className="full-container">
            {(!loaded || !showVisualizations) && (<LoadingSpinner styles={{ position: 'relative' }} />)}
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
                margin={[10, 10]}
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
                      openQickview={this.toggleQuickView}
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
