import React from 'react';
import PropTypes from 'prop-types';
import { Client } from 'elasticsearch';
import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
import VizPlaceholder from '../VizPlaceholder';
// import BarChart from '../viz/BarChart';

import ResponsiveReactGridLayout, { originalLayouts, saveToLS } from './layout-utils';
import FilterBar from '../FiltersBar';
import LayoutBar from '../LayoutBar';
import { createChart } from './create-charts';

class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    const { item } = props.location.state;
    const { layouts } = item;
    console.log(layouts);
    this.state = {
      layouts: layouts ? JSON.parse(JSON.stringify(layouts)) : {},
      client: undefined,
      filters: [],
      item,
    };
    // console.log(this.props);
  }

  componentDidMount() {
    const client = new Client({
      host: 'localhost:9200',
      log: 'info',
    });
    client.ping({
      requestTimeout: 30000,
    }, (error) => {
      if (error) {
        console.error(error);
      } else {
        // console.log('Connected to Elasticsearch');
        this.setState({ client });
      }
    });
  }

  onLayoutChange(layout, layouts) {
    console.log('layout change');
    //  console.log(layout);
    // console.log(layouts);
    saveToLS('layouts', layouts);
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
      item,
      layouts,
    } = this.state;
    item.layouts = layouts;
    const { firebase } = this.props;
    const { projectsRef } = firebase;
    const data = JSON.parse(JSON.stringify(item));
    projectsRef.child(item.uuid).set({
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

  onLoadDefault = () => {
    const {
      item,
    } = this.state;
    item.visualizations = [{
      id: '1',
      type: 'DatetimeChart',
    }, {
      id: '2',
      type: 'BarChartUsers',
    }, {
      id: '3',
      type: 'LineChartActivity',
    }, {
      field: 'hashtags',
      id: '4',
      type: 'WordCloud',
    }, {
      field: 'tweet',
      id: '5',
      type: 'WordCloud',
    }, {
      id: '6',
      type: 'PieChartMedias',
    }];
    this.setState({ item });
  }

  resetLayout() {
    this.setState({ layouts: {} });
  }

  render() {
    const {
      layouts,
      client,
      filters,
      item,
    } = this.state;
    // console.log('layouts');
    // console.log(layouts);
    // eslint-disable-next-line react/destructuring-assignment
    const {
      name,
      index,
      visualizations,
    } = item;
    // console.log('visualizations');
    console.log(visualizations);
    // console.log(`Project ${name}`);
    // console.log(this.props.location.state);
    // console.log(filters);

    return (
      <GuestLayout>
        <section className="m-t-lg">
          <h4 className="title is-4">
            Project:
            {' '}
            { name }
          </h4>
          <LayoutBar
            onSaveToServer={this.onLayoutSaveToServer}
            onLoadDefault={(visualizations) ? undefined : this.onLoadDefault}
          />
          <FilterBar filters={filters} onRemove={this.onFilterRemove} />
          <div className="full-container">
            <ResponsiveReactGridLayout
              className="layout"
              // isDraggable={false}
              cols={{
                lg: 12, md: 10, sm: 6, xs: 4, xxs: 2,
              }}
              rowHeight={80}
              layouts={layouts}
              onLayoutChange={(layout, layoutss) => this.onLayoutChange(layout, layoutss)
          }
            >
              {(visualizations) ? visualizations.map(viz => (
                <VizPlaceholder
                  key={viz.id}
                  data-grid={{
                    w: 5, h: 4, x: 0, y: 2, minW: 2, minH: 3, // Load from saved layout
                  }}
                >
                  {createChart(viz, client, index, this.addFilter, filters)}
                </VizPlaceholder>
              )) : undefined}
            </ResponsiveReactGridLayout>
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
};
export default withFirebase(ProjectView);
