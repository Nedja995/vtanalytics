import React from 'react';
import PropTypes from 'prop-types';
import { Client } from 'elasticsearch';
import GuestLayout from '../guest-layout';
import VizPlaceholder from '../VizPlaceholder';
// import BarChart from '../viz/BarChart';
import BarChartUsers from '../viz/BarChartUsers';
import LineChartActivity from '../viz/LineChartActivity';
import WordCloud from '../viz/WordCloud';
import PieChartMedias from '../viz/PieChartMedias';
import ResponsiveReactGridLayout, { originalLayouts, saveToLS } from './layout-utils';
import FilterBar from '../FiltersBar';

class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    this.state = {
      layouts: JSON.parse(JSON.stringify(originalLayouts)),
      client: undefined,
      filters: [],
    };
    // console.log(this.props);
  }

  componentDidMount() {
    this.connect();
    // this.connect();
  }

  onLayoutChange(layout, layouts) {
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
    if (!filters.some(e => e.name === name && e.value === value)) {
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
    filters = filters.filter(el => el.name !== name || el.value !== value);
    this.setState({ filters });
  }

  onFilterUsername = (...args) => {
    // console.log(args);
    if ('key' in args[1]) {
      // console.log(`Filter username ${args[1].key}`);
      this.addFilter({ name: 'username', value: args[1].key });
    }
  };

  onFilterMedia = (...args) => {
    // console.log(args);
    if ('key' in args[1]) {
      // console.log(`Filter media ${args[1].key}`);
      this.addFilter({ name: 'media', value: args[1].key });
    }
  };

  onFilterHashtag = (...args) => {
    // console.log(args);
    if ('key' in args[1]) {
      // console.log(`Filter username ${args[1].key}`);
      this.addFilter({ name: 'hashtag', value: args[1].key });
    }
  };

  onFilterRemove = (name, value) => {
    // console.log(`Remove filter: ${name} - ${value}`);
    this.removeFilter({ name, value });
    // this.setState({ filters });
  }

  resetLayout() {
    this.setState({ layouts: {} });
  }


  connect() {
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

  render() {
    const {
      layouts,
      client,
      filters,
    } = this.state;
    const {
      name,
      index,
    // eslint-disable-next-line react/destructuring-assignment
    } = this.props.location.state;
    // console.log(`Project ${name}`);
    // console.log(this.props.location.state);
    // console.log(filters);
    let filterUsername;
    let filterMedia;
    let filterHashtag;
    const foundFilterUname = filters.find(e => e.name === 'username');
    const foundFilterMedia = filters.find(e => e.name === 'media');
    const foundFilterHashtag = filters.find(e => e.name === 'hashtag');
    if (foundFilterUname !== undefined) { filterUsername = foundFilterUname.value; }
    if (foundFilterMedia !== undefined) { filterMedia = foundFilterMedia.value; }
    if (foundFilterHashtag !== undefined) { filterHashtag = foundFilterHashtag.value; }

    return (
      <GuestLayout>
        <section className="m-t-lg">
          <h4 className="title is-4">
            Project:
            {' '}
            { name }
          </h4>
          <FilterBar filters={filters} onRemove={this.onFilterRemove} />
          <div className="full-container">
            <ResponsiveReactGridLayout
              className="layout"
              cols={{
                lg: 12, md: 10, sm: 6, xs: 4, xxs: 2,
              }}
              rowHeight={80}
              layouts={layouts}
              onLayoutChange={(layout, layoutss) => this.onLayoutChange(layout, layoutss)
          }
            >
              <VizPlaceholder
                key="1"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 0, minW: 2, minH: 3,
                }}
              >
                <BarChartUsers
                  elasticsearch={client}
                  index={index}
                  onFilter={this.onFilterUsername}
                  filterUsername={filterUsername}
                  filterMedia={filterMedia}
                  filterHashtag={filterHashtag}
                />
                {/* <BarChart onSignalHover={this.handleHover} width={200} height={200} /> */}
              </VizPlaceholder>
              <VizPlaceholder
                key="2"
                data-grid={{
                  w: 5, h: 4, x: 5, y: 0, minW: 2, minH: 3,
                }}
              >
                <LineChartActivity
                  elasticsearch={client}
                  index={index}
                  filterUsername={filterUsername}
                  filterMedia={filterMedia}
                  filterHashtag={filterHashtag}
                />
              </VizPlaceholder>
              <VizPlaceholder
                key="3"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 4, minW: 2, minH: 3,
                }}
              >
                <WordCloud
                  elasticsearch={client}
                  index={index}
                  filterUsername={filterUsername}
                  filterMedia={filterMedia}
                  filterHashtag={filterHashtag}
                  onFilter={this.onFilterHashtag}
                />
              </VizPlaceholder>
              <VizPlaceholder
                key="41"
                data-grid={{
                  w: 5, h: 4, x: 5, y: 4, minW: 2, minH: 3,
                }}
              >
                <WordCloud
                  elasticsearch={client}
                  index={index}
                  field="tweet"
                  title="Words"
                  filterUsername={filterUsername}
                  filterMedia={filterMedia}
                  filterHashtag={filterHashtag}
                  // onFilter={this.onFilterHashtag}
                />
              </VizPlaceholder>
              <VizPlaceholder
                key="5"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 8, minW: 2, minH: 3,
                }}
              >
                <PieChartMedias
                  elasticsearch={client}
                  index={index}
                  filterUsername={filterUsername}
                  filterHashtag={filterHashtag}
                  onFilter={this.onFilterMedia}
                />
              </VizPlaceholder>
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
};
export default ProjectView;
