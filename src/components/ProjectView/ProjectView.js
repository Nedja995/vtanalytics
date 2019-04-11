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


class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    this.state = {
      layouts: JSON.parse(JSON.stringify(originalLayouts)),
      client: undefined,
      filterUsername: undefined,
      filterMedia: undefined,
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
    });
    console.log(`ES Response count: ${count}`);
  }

  onFilterUsername = (...args) => {
    // console.log(args);
    if ('key' in args[1]) {
      console.log(`Filter username ${args[1].key}`);
      this.setState({ filterUsername: args[1].key });
    }
  };

  onFilterMedia = (...args) => {
    // console.log(args);
    if ('key' in args[1]) {
      // console.log(`Filter media ${args[1].key}`);
      this.setState({ filterMedia: args[1].key });
    }
  };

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
      filterUsername,
      filterMedia,
    } = this.state;
    const {
      name,
      index,
    // eslint-disable-next-line react/destructuring-assignment
    } = this.props.location.state;
    // console.log(`Project ${name}`);
    // console.log(this.props.location.state);
    return (
      <GuestLayout>
        <section className="m-t-lg">
          <h4 className="title is-4">
            Project:
            {' '}
            { name }
          </h4>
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
                  filterUsername={filterUsername}
                  filterMedia={filterMedia}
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
