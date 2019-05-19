/* eslint-disable react/destructuring-assignment */
import React from 'react';
import PropTypes from 'prop-types';
// import { Client } from 'elasticsearch';
import _ from 'lodash';
// import odiff from 'odiff';
import { connect } from 'react-redux';
// import { withElasticSearch } from '../ElasticSearch';
// import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
import
ResponsiveReactGridLayout,
{ localLayouts, saveToLS, defaultLayouts }
  from './layout-utils';
import FilterBar from '../FiltersBar';
import LayoutBar from '../LayoutBar';
import { getSpec } from '../TwitterVizualization';
// import styles from './styles.css';
import Vizualization from '../Visualization';
import AddVisual from '../AddVisual';
import { dictToArray } from '../../libs/utils';
import { openProject } from '../../actions/projects';

export default @connect(state => ({
  openedProject: state.projects.opened.find(i => i.uuid === state.projectview.uuid),
}))
class ProjectView extends React.Component {
  static defaultProps = {
    // newProjectModal: false,
    dispatch: () => {},
    // location: {
    //   state: {
    //     project: undefined,
    //     uuid: undefined,
    //   },
    // },
  };

  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    openedProject: PropTypes.object.isRequired,
    // eslint-disable-next-line react/forbid-prop-types
    // newProjectModal: PropTypes.bool,
    // location: PropTypes.shape({
    //   state: PropTypes.object.isRequired,
    // }),
  };

  constructor(props) {
    super(props);
    console.log(props);
    // const { uuid } = props.location.state;
    const { openedProject } = props;
    const { uuid } = openedProject;
    const project = openedProject.meta;
    let { layouts } = project;

    if (layouts === undefined || layouts.length) {
      console.log('use local layout');
      layouts = localLayouts(uuid);
      // project.layouts = layouts;
    }
    project.layouts = JSON.parse(JSON.stringify(layouts || defaultLayouts));
    console.log('layouts');
    console.log(project.layouts);
    this.state = {
      // Store active layouts in state instead project object to prevent double rendered
      layouts: project.layouts,
      client: undefined,
      filters: [],
      project,
      // isActiveAddVisual: false,
      charts: [],
    };
    // console.log(this.props);
  }


  componentDidMount() {
    const { dispatch } = this.props;
    // dispatch({ type: 'OPEN_PROJECT', uuid: project.uuid })
    // dispatch(openProject(uuid))
    //   .then(() => dispatch({ type: 'SET_ACTIVE_PROJECT', uuid }));

    // let { layouts } = project;
    // if (layouts === undefined || layouts.length) {
    //   console.log('use local layout');
    //   layouts = localLayouts(uuid);
    //   // project.layouts = layouts;
    // }
    // // project.layouts = JSON.parse(JSON.stringify(layouts || defaultLayouts));
    // this.state = {
    //   // Store active layouts in state instead project object to prevent double rendered
    //   layouts: JSON.parse(JSON.stringify(layouts || defaultLayouts)),
    //   client: undefined,
    //   filters: [],
    //   project,
    //   // isActiveAddVisual: false,
    //   charts: [],
    // };
    // const { elasticsearch } = this.props;
    // // ELASTICSEARCH
    // elasticsearch.client.ping({
    //   requestTimeout: 30000,
    // }, (error) => {
    //   if (error) {
    //     console.error(error);
    //   } else {
    //     // console.log('Connected to Elasticsearch');
    //     this.setState({ client: elasticsearch.client });
    //   }
    // });
    // this.downloadCharts();
  }

  getSpec = type => this.state.charts.find(i => i.type === type);

  onLayoutChange = (layout, layouts) => {
    console.log('layout change');
    // const { project } = this.state;
    // project.layouts = layouts;
    this.setState({ layouts });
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

  onLayoutSaveToServer = () => {
    const {
      project,
      layouts,
    } = this.state;
    project.layouts = layouts;
    project.visualizations = project.visualizations.map(i =>
    // delete i.spec;
      i);
    // const { firebase } = this.props;
    // const { projectsRef } = firebase;
    // const data = JSON.parse(JSON.stringify(project));
    // projectsRef.child(project.uuid).set({
    //   ...data,
    // }, (error) => {
    //   if (error) {
    //     // The write failed...
    //     console.warn('failed');
    //   } else {
    //     // Data saved successfully!
    //     console.log('success SAVE DATA');
    //   }
    // });
  }

  onLayoutSaveToLocal = () => {
    console.log('Save local');
    const { layouts, project } = this.state;
    // console.log(layouts);
    saveToLS(project.uuid, 'layouts', layouts);
  }

  onLoadLocal = () => {
    console.log('Load local');
    const { project } = this.state;
    const layouts = localLayouts(project.uuid);
    this.setState({ layouts });
  }

  onLoadServer = () => {
    console.log('Load server');
    // const { firebase } = this.props;
    // const { projectsRef } = firebase;
    // const { project } = this.state;
    // projectsRef.child(project.uuid).child('layouts')
    //   .once('value', (snap) => {
    //     const layouts = snap.val();
    //     // project.layouts = layouts;
    //     this.setState({ layouts }, this.downloadCharts);
    //   });
  }

  // onOpenAddVisual = () => {
  //   const { dispatch } = this.props;
  //   dispatch(openAddChartModal());
  // }

  // onCloseAddVisual = () => {
  //   const { dispatch } = this.props;
  //   dispatch(closeAddChartModal());
  // }

  onAddVisualization = (vis) => {
    console.log(`add this ${vis.type} id: ${vis.uuid}`);
    const { project } = this.state;
    const { firebase } = this.props;
    const { charts } = firebase;
    charts.child(vis.uuid).once('value', (snap) => {
      console.log('resp');
      const val = snap.val();
      // console.log(val);
      // TODO: first check response
      const spec = val;// prepaireResponseVis(val);
      // console.log(val);
      if (!project.visualizations) {
        project.visualizations = [];
      }
      const id = project.visualizations.length;
      if (!project.layouts) {
        project.layouts = {
          lg: [{
            i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
          }],
        };
      } else {
        project.layouts.lg.push({
          i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        });
      }

      project.visualizations.push({
        id,
        type: vis.type,
        spec,
      });
      // console.log(project.visualizations);
      this.setState({ project });
    });
    // GET SPEC
  }

  // downloadCharts = () => {
  //   console.log('download charts');
  //   const { project } = this.state;
  //   const { firebase } = this.props;
  //   const { charts } = firebase;

  //   charts.once('value', (snap) => {
  //     const val = snap.val();
  //     // TODO: first check response
  //     const results = dictToArray(val);
  //     if (!project.visualizations) {
  //       project.visualizations = [];
  //     }

  //     project.visualizations = project.visualizations.map((vis) => {
  //       if (!vis.spec) {
  //         const spec = results.find(i => i.type === vis.type);
  //         const objClone = { ...vis };

  //         // objClone.spec = spec;
  //         return vis;
  //       }
  //       return vis;
  //     });

  //     // console.log(project.visualizations);
  //     this.setState({ project, charts: results });
  //   });
  // }

  onLoadDefault = () => {
    console.log('load default');
    const {
      project,
    } = this.state;
    project.visualizations = [{
      id: '0',
      type: 'DatetimeChart',
    }, {
      id: '1',
      type: 'BarChartUsers',
    }, {
      id: '2',
      type: 'LineChartActivity',
    }, {
      id: '3',
      type: 'Hashtags WordCloud',
    }, {
      id: '4',
      type: 'Tweets WordCloud',
    }, {
      id: '5',
      type: 'PieChartMedias',
    }];
    // project.layouts = defaultLayouts;
    this.setState({ layouts: defaultLayouts });
  }

  render() {
    const {
      client,
      filters,
      project,
      layouts,
      charts,
    } = this.state;
    // if (project === undefined) {
    //   return <div />;
    // }

    const {
      name,
      index,
      visualizations,
      // layouts,
    } = project;
    return (
      <GuestLayout>
        <AddVisual />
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
            {(visualizations && charts
            && visualizations.find(i => i.spec !== undefined))
            && (
            <ResponsiveReactGridLayout
              className="layout"
              onLayoutChange={this.onLayoutChange}
              // isDraggable={false}
              cols={{
                lg: 12, md: 10, sm: 6, xs: 4, xxs: 2,
              }}
              rowHeight={80}
              layouts={layouts}
            >
              {visualizations.map((viz) => {
                const spec1 = charts.find(i => i.type === viz.type);
                const spec = getSpec(viz.type);
                // spec = JSON.parse(JSON.stringify(spec1));
                // console.log(odiff(spec, spec1))

                // const spec = spec1;
                if (spec !== undefined) {
                  console.log(viz.id.toString());
                  return (
                    <div
                      key={viz.id.toString()}
                    >
                      <Vizualization
                        title={spec.type || 'title'}
                        visSpec={spec}
                        elasticsearch={client}
                        index={index}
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
// ProjectView.propTypes = {
//   location: PropTypes.shape({
//     state: PropTypes.object.isRequired,
//   }),
//   // eslint-disable-next-line react/forbid-prop-types
//   // firebase: PropTypes.object.isRequired,
//   // eslint-disable-next-line react/forbid-prop-types
//   // elasticsearch: PropTypes.object.isRequired,
// };
// export default
// // withElasticSearch(
// //   withFirebase(
//     ProjectView,
//   // ),
// );
