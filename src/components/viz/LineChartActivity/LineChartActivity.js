import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

class LineChartActivity extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
    filterUsername: undefined,
  }

  constructor(props) {
    super(props);
    this.state = {
      width: props.width,
      height: props.height,
      data: [
        { key: '1548975600000', doc_count: 28, users: { value: 45 } },
      ],
    };
  }

  componentDidUpdate(prevProps) {
    const {
      elasticsearch,
      filterUsername,
    } = this.props;
    // Typical usage (don't forget to compare props):
    // eslint-disable-next-line react/prop-types
    // eslint-disable-next-line react/destructuring-assignment
    if (elasticsearch !== prevProps.elasticsearch
      || filterUsername !== prevProps.filterUsername) {
      this.fetchData();
    }
  }

  onResize = (width, height) => {
    this.setState({
      width,
      height,
    });
  }

  async fetchData() {
    const {
      elasticsearch,
      index,
      filterUsername,
    } = this.props;
    const query = {
      index,
      body: {
        aggs: {
          tweets: {
            date_histogram: {
              field: 'date',
              interval: '1d',
              time_zone: 'Europe/Berlin',
              min_doc_count: 1,
            },
            aggs: {
              users: {
                cardinality: {
                  field: 'username',
                },
              },
            },
          },
        },
      },
    };
    if (filterUsername !== undefined) {
      query.body.query = {
        bool: {
          must: [
            {
              match_phrase: {
                username: {
                  query: filterUsername,
                },
              },
            },
          ],
        },
      };
    }
    await elasticsearch.search(query).then((resp) => {
      // console.log(resp);
      const { buckets } = resp.aggregations.tweets;
      this.setState({ data: buckets });
    }, (err) => {
      console.trace(err.message);
    });
  }

  render() {
    const {
      width,
      height,
      data,
    } = this.state;

    return (
      <div
        className={`${styles.max}`}
      >
        <Vega
          spec={spec}
          width={width}
          height={height}
          data={{ table: data }}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
LineChartActivity.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  index: PropTypes.string.isRequired,
  filterUsername: PropTypes.string,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default LineChartActivity;
