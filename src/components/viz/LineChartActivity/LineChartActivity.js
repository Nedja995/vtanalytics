import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import { Handler } from 'vega-tooltip';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';
import {
  addFilterUsername,
  addFilterMedia,
  addFilterHashtag,
  addFilterDateRange,
} from '../../../libs/data/elasticsearch';

const tooltipOptions = {
  theme: 'custom',
};

class LineChartActivity extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
    filterUsername: undefined,
    filterMedia: undefined,
    filterHashtag: undefined,
    filterDaterange: undefined,
    // eslint-disable-next-line no-unused-vars
    onFilter: (...args) => {},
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
      filterMedia,
      filterHashtag,
      filterDaterange,
    } = this.props;

    if (elasticsearch !== prevProps.elasticsearch
      || filterUsername !== prevProps.filterUsername
      || filterMedia !== prevProps.filterMedia
      || filterHashtag !== prevProps.filterHashtag
      || filterDaterange !== prevProps.filterDaterange) {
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
      filterMedia,
      filterHashtag,
      filterDaterange,
    } = this.props;
    let query = {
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
      query = addFilterUsername(query, filterUsername);
    }
    if (filterMedia !== undefined) {
      query = addFilterMedia(query, filterMedia);
    }
    if (filterHashtag !== undefined) {
      query = addFilterHashtag(query, filterHashtag);
    }
    if (filterDaterange !== undefined) {
      query = addFilterDateRange(query, filterDaterange[0], filterDaterange[1]);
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
        <div className={`${styles.title}`}>Tweets and Users per Day</div>
        <Vega
          spec={spec}
          width={width}
          height={height}
          data={{ table: data }}
          tooltip={new Handler(tooltipOptions).call}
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
  filterMedia: PropTypes.string,
  filterHashtag: PropTypes.string,
  filterDaterange: PropTypes.arrayOf(PropTypes.number),
  // eslint-disable-next-line react/no-unused-prop-types
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default LineChartActivity;
