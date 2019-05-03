import React from 'react';
import PropTypes from 'prop-types';
import { Client } from 'elasticsearch';
import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
import VizPlaceholder from '../VizPlaceholder';
// import BarChart from '../viz/BarChart';

import ResponsiveReactGridLayout, { localLayouts, saveToLS, defaultLayouts } from './layout-utils';
import FilterBar from '../FiltersBar';
import LayoutBar from '../LayoutBar';
import { createChart } from './create-charts';
import { TwitterVizualization } from '../TwitterVizualization';
// import { create } from './default-layout';
import styles from './styles.css';

class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    const { item } = props.location.state;
    let { layouts } = item;
    // if (!layouts) {
    //   // eslint-disable-next-line prefer-destructuring
    //   layouts = props.layouts;
    // }
    if (layouts === undefined || layouts.length) {
      console.log('use local layout');
      layouts = localLayouts(item.uuid);
      // item.layouts = layouts;
    }
    // item.layouts = layouts;
    console.log('item');
    console.log(item);
    this.state = {
      layouts: JSON.parse(JSON.stringify(layouts || defaultLayouts)),
      client: undefined,
      filters: [],
      item,
    };
    // console.log(this.props);
  }

  componentDidMount() {
    // ELASTICSEARCH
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

  onLayoutChange = (layout, layouts) => {
    console.log('layout change');
    // console.log(layout);
    // console.log(JSON.stringify(layouts));
    // if (layouts.length > 0) {
    // const { item } = this.state;

    // console.log(layouts);
    // saveToLS('layouts', layouts);
    // item.layouts = layouts;
    this.setState({ layouts });
    // }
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

  onLayoutSaveToLocal = () => {
    console.log('Save local');
    const { layouts, item } = this.state;
    console.log(layouts);
    saveToLS(item.uuid, 'layouts', layouts);
  }

  onLoadLocal = () => {
    console.log('Load local');
    const { item } = this.state;
    // item.layouts = localLayouts;
    this.setState({ layouts: localLayouts(item.uuid) });
  }

  onLoadServer = () => {
    console.log('Load server');
    const { firebase } = this.props;
    const { item } = this.state;
    firebase.db.ref(`Projects/${item.uuid}/layouts`)
      .once('value', (snap) => {
        const layouts = snap.val();
        this.setState({ layouts });
      });
  }

  onLoadDefault = () => {
    console.log('load default');
    const {
      item,
    } = this.state;
    item.visualizations = [{
      id: '0',
      type: 'DatetimeChart',
    }, {
      id: '1',
      type: 'BarChartUsers',
    }, {
      id: '2',
      type: 'LineChartActivity',
    }, {
      field: 'hashtags',
      id: '3',
      type: 'WordCloud',
    }, {
      field: 'tweet',
      id: '4',
      type: 'WordCloud',
    }, {
      id: '5',
      type: 'PieChartMedias',
    }];
    item.layouts = defaultLayouts;
    this.setState({
      item,
      layouts: defaultLayouts,
    });
  }

  render() {
    const {
      client,
      filters,
      layouts,
      item,
    } = this.state;
    const {
      name,
      index,
      visualizations,
    } = item;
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
            // onLoadDefault={(visualizations) ? undefined : this.onLoadDefault}
            onLoadDefault={this.onLoadDefault}
            onLoadServer={this.onLoadServer}
            onSaveToLocal={this.onLayoutSaveToLocal}
            onLoadLocal={this.onLoadLocal}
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
              {visualizations.map(viz => (
                <div
                  // className={`${styles.max}`}
                  key={viz.id.toString()}
                >
                  {TwitterVizualization(
                    client,
                    index,
                    viz.type,
                    {},
                    filters,
                  )}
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
ProjectView.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  location: PropTypes.object,
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
};
export default withFirebase(ProjectView);
