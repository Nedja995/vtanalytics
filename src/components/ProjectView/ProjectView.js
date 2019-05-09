import React from 'react';
import PropTypes from 'prop-types';
// import { Client } from 'elasticsearch';
import { withElasticSearch } from '../ElasticSearch';
import { withFirebase } from '../Firebase';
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


class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    const { project } = props.location.state;
    let { layouts } = project;
    if (layouts === undefined || layouts.length) {
      console.log('use local layout');
      layouts = localLayouts(project.uuid);
      // project.layouts = layouts;
    }
    // project.layouts = JSON.parse(JSON.stringify(layouts || defaultLayouts));
    // console.log('project');
    // console.log(project);
    this.state = {
      // Store active layouts in state instead project object to prevent double rendered
      layouts: JSON.parse(JSON.stringify(layouts || defaultLayouts)),
      client: undefined,
      filters: [],
      project,
      isActiveAddVisual: false,
    };
    // console.log(this.props);
  }

  componentDidMount() {
    const { elasticsearch } = this.props;
    // ELASTICSEARCH
    elasticsearch.client.ping({
      requestTimeout: 30000,
    }, (error) => {
      if (error) {
        console.error(error);
      } else {
        // console.log('Connected to Elasticsearch');
        this.setState({ client: elasticsearch.client });
      }
    });
  }

  onLayoutChange = (layout, layouts) => {
    console.log('layout change');
    // const { project } = this.state;
    // project.layouts = layouts;
    this.setState({ layouts });
  }

  async getDocsCount() {
    const { client } = this.state;
    const { count } = await client.count({
      index: 'tweets_1od5',
      log: 'trace',
    });
    console.log(`ES Response count: ${count}`);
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
    const { firebase } = this.props;
    const { projectsRef } = firebase;
    const data = JSON.parse(JSON.stringify(project));
    projectsRef.child(project.uuid).set({
      ...data,
    }, (error) => {
      if (error) {
        // The write failed...
        console.warn('failed');
      } else {
        // Data saved successfully!
        console.log('success SAVE DATA');
      }
    });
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
    const { firebase } = this.props;
    const { project } = this.state;
    firebase.db.ref(`Projects/${project.uuid}/layouts`)
      .once('value', (snap) => {
        const layouts = snap.val();
        // project.layouts = layouts;
        this.setState({ layouts });
      });
  }

  onOpenAddVisual = () => {
    this.setState({ isActiveAddVisual: true });
  }

  onCloseAddVisual = () => {
    this.setState({ isActiveAddVisual: false });
  }

  onAddVisualization = (vis) => {
    console.log(`add this ${vis.type}`);
    const { project } = this.state;
    if (!project.visualizations) {
      project.visualizations = [];
    }
    const id = project.visualizations.length;
    if (!project.layouts) {
      project.layouts = {
        lg: [{
          i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        }],
        // md: [{
        //   i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        // }],
        // sm: [{
        //   i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        // }],
        // xs: [{
        //   i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        // }],
        // xxs: [{
        //   i: id, x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 3,
        // }],
      };
    }

    project.visualizations.push({
      id,
      type: vis.type,
    });

    this.setState({ project });
  }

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
      isActiveAddVisual,
      layouts,
    } = this.state;
    const {
      name,
      index,
      visualizations,
      // layouts,
    } = project;
    // console.log(filters);
    // console.log(layouts);
    // console.log(visualizations);
    return (
      <GuestLayout>
        <AddVisual
          isActive={isActiveAddVisual}
          onClose={this.onCloseAddVisual}
          onAdd={this.onAddVisualization}
        />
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
            onOpenAddVisual={this.onOpenAddVisual}
          />
          <FilterBar filters={filters} onRemove={this.onFilterRemove} />
          <div className="full-container">
            {(client && visualizations)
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
                const spec = getSpec(viz.type);
                if (spec !== undefined) {
                  return (
                    <div
                    // className={`${styles.max}`}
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
ProjectView.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  location: PropTypes.object,
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object.isRequired,
};
export default
withElasticSearch(
  withFirebase(
    ProjectView,
  ),
);
