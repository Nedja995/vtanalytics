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
import LayoutBar from './LayoutBar';
import Vizualization from '../Visualization';
import AddVisualModal from './AddVisualModal';
import {
  changeLayouts,
} from '../../actions/workspace';
// import styles from './styles.css';
import { OpenedProject } from '../../types/OpenedProject';

const mapStateToProps = (state) => {
  // console.log(state);
  const {
    workspace,
    metaData,
  } = state;
  const {
    editMode,
    editIsDraggable,
    editIsResizable,
  } = workspace;
  const openedProject = workspace.opened.find(i => i.uuid === workspace.uuid);
  const visualizationsSpecs = metaData.visualizations || [];
  openedProject.meta.visualizations = openedProject.meta.visualizations || [];
  openedProject.meta.layouts = openedProject.meta.layouts || {};
  const visualizations = openedProject.meta.visualizations.map((vis) => {
    const spec = visualizationsSpecs.find(s => s.uuid === vis.specUUID);
    return Object.assign(
      {},
      vis,
      {
        spec,
      },
    );
  });
  return ({
    openedProject,
    visualizations,
    editMode,
    editIsDraggable,
    editIsResizable,
  });
};

export default @connect(mapStateToProps)
class Workspace extends React.Component {
  static defaultProps = {
    dispatch: () => {},
    // layouts: {},
    editMode: false,
    editIsResizable: false,
    editIsDraggable: false,
  };

  static propTypes = {
    // eslint-disable-next-line react/no-unused-prop-types
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    openedProject: PropTypes.shape({
      uuid: PropTypes.string.isRequired,
      meta: OpenedProject.isRequired,
    }).isRequired,
    editMode: PropTypes.bool,
    editIsResizable: PropTypes.bool,
    editIsDraggable: PropTypes.bool,
    // eslint-disable-next-line react/forbid-prop-types
    visualizations: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.number.isRequired,
      isLoading: PropTypes.bool,
      errorMessage: PropTypes.string,
      spec: PropTypes.object.isRequired,
      data: PropTypes.array,
    })).isRequired,
  };

  constructor(props) {
    super(props);
    const { openedProject } = props;
    const project = openedProject.meta;
    const { layouts } = project;
    // if (layouts === undefined || layouts.length) {
    //   console.log('use local layout');
    //   layouts = localLayouts(uuid);
    //   // project.layouts = layouts;
    // }
    project.layouts = JSON.parse(JSON.stringify(layouts || defaultLayouts));
    // console.log('layouts');
    // console.log(project.layouts);
    this.state = {
      filters: [],
      project,
    };
  }


  componentDidMount() {
  }

  shouldComponentUpdate(nextProps, nextState) {
    // console.log(nextProps);
    // console.log(nextState);
    const {
      openedProject,
      visualizations,
      editMode,
      editIsDraggable,
      editIsResizable,
    } = this.props;
    const { project } = this.state;
    if (
      !_.isEqual(project, nextState.project)
      // || !_.isEqual(openedProject, nextProps.openedProject)
      || !_.isEqual(visualizations, nextProps.visualizations)
      || editMode !== nextProps.editMode
      || editIsDraggable !== nextProps.editIsDraggable
      || editIsResizable !== nextProps.editIsResizable
    ) {
      // console.log(nextProps);
      return true;
    }
    return false;
  }

  onLayoutChange = (layout, layouts) => {
    const { dispatch } = this.props;
    console.log('layout change');
    // const { project } = this.state;
    // project.layouts = layouts;
    // this.setState({ layouts });
    dispatch(changeLayouts(layouts));
  }

  addFilter = ({ name, value }) => {
    let { filters } = this.state;
    filters = filters.slice();
    // console.log(`add filter ${name}`);
    if (name === 'daterange') {
      // console.log(`from: ${value[0]} - ${value[1]}`);
      filters = filters.filter(el => el.name !== 'daterange');
      if (value[0] !== undefined) {
        filters.push({ name, value });
        this.setState({ filters });
      } else {
        this.removeFilter({ name, value });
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
      filters.push({ name, value });
      this.setState({ filters });
    }
  }

  removeFilter = ({ name, value }) => {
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
    this.removeFilter({ name, value });
    // this.setState({ filters });
  }

  render() {
    const {
      filters,
      project,
    } = this.state;
    const {
      visualizations,
      openedProject,
      editIsDraggable,
      editIsResizable,
    } = this.props;
    const {
      name,
      layouts,
    } = openedProject.meta;
    // console.log('render');
    return (
      <GuestLayout>
        <AddVisualModal />
        <section className="m-t-lg">
          <h4 className="title is-4">
            Project:
            {' '}
            { name }
          </h4>
          <LayoutBar
            onSaveToServer={this.onLayoutSaveToServer}
            // onLoadDefault={(visualizations) ? undefined : this.onLoadDefault}
            onLoadDefault={this.onLoadDefault}
            onLoadServer={this.onLoadServer}
            onSaveToLocal={this.onLayoutSaveToLocal}
            onLoadLocal={this.onLoadLocal}
            // onOpenAddVisual={this.onOpenAddVisual}
          />
          <FilterBar filters={filters} onRemove={this.onFilterRemove} />
          <div className="full-container">
            {visualizations && (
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
                {visualizations.map((viz) => {
                  const { spec } = viz;// getSpec(viz.type);
                  if (spec !== undefined) {
                    return (
                      <div
                        key={viz.id.toString()}
                      >
                        <Vizualization
                          id={viz.id}
                          esindex={project.index}
                          title={spec.type || 'title'}
                          visSpec={spec}
                          filters={filters}
                          addFilter={this.addFilter}
                        />
                      </div>
                    );
                  }
                  return <div />;
                })}
              </ResponsiveReactGridLayout>
            )
            }
          </div>
        </section>
      </GuestLayout>
    );
  }
}
