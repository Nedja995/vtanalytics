import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import VegaLite from 'react-vega-lite';
// import { Handler } from 'vega-tooltip';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';
import {
  addFilterUsername,
  addFilterMedia,
  addFilterHashtag,
  // addFilterDateRange,
} from '../../../libs/data/elasticsearch';

class DatetimeChart extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
    filterUsername: undefined,
    filterMedia: undefined,
    filterHashtag: undefined,
    refresh: false,
    // filterDaterange: undefined,
    // eslint-disable-next-line no-unused-vars
    onFilter: (...args) => { },
  }

  constructor(props) {
    super(props);
    this.state = {
      width: props.width,
      height: props.height,
      data: [
        { key: '2019-01-01', doc_count: 28 },
        { key: '2019-01-02', doc_count: 55 },
        { key: '2019-01-03', doc_count: 42 },
      ],
    };
  }

  shouldComponentUpdate(nextProps, nextState) {
    const {
      data,
      width,
      height,
    } = this.state;
    const {
      elasticsearch,
      filterUsername,
      filterMedia,
      filterHashtag,
      // filterDaterange,
    } = this.props;

    if (data.length !== nextState.data.length
      || elasticsearch !== nextProps.elasticsearch
      || width !== nextState.width
      || height !== nextState.height
      || filterUsername !== nextProps.filterUsername
      || filterMedia !== nextProps.filterMedia
      || filterHashtag !== nextProps.filterHashtag) {
      // || filterDaterange !== nextProps.filterDaterange) {
      return true;
    }
    return false;
  }

  componentDidUpdate(prevProps) {
    const {
      elasticsearch,
      filterUsername,
      filterMedia,
      filterHashtag,
      // filterDaterange,
    } = this.props;

    if (elasticsearch !== prevProps.elasticsearch
      || filterUsername !== prevProps.filterUsername
      || filterMedia !== prevProps.filterMedia
      || filterHashtag !== prevProps.filterHashtag) {
      // || filterDaterange !== prevProps.filterDaterange) {
      this.fetchData();
    }
  }

  onResize = (width, height) => {
    this.setState({
      width,
      height,
    });
  }

  onDateRange = (...args) => {
    if ('yearmonthdate_key_as_string' in args[1]) {
      const from = args[1].yearmonthdate_key_as_string[0];
      const to = args[1].yearmonthdate_key_as_string[1];
      this.from = from;
      this.to = to;
    } else {
      this.from = undefined;
      this.to = undefined;
    }
  }

  onMouseUp = () => {
    const { onFilter } = this.props;
    // console.log(e);
    // console.log(`now filter ${this.from} to ${this.to}`);
    onFilter(this.from, this.to);
  }

  async fetchData() {
    const {
      elasticsearch,
      index,
      filterUsername,
      filterMedia,
      filterHashtag,
      // filterDaterange,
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
    // if (filterDaterange !== undefined) {
    //   query = addFilterDateRange(query, filterDaterange[0], filterDaterange[1]);
    // }
    await elasticsearch.search(query).then((resp) => {
      // console.log(resp);
      const { buckets } = resp.aggregations.tweets;
      this.setState({ data: buckets });
    }, (err) => {
      console.trace(err.message);
    });
  }

  render() {
    const { refresh } = this.props;
    const {
      width,
      height,
      data,
    } = this.state;
    // console.log(data);
    return (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div
        className={`${styles.max}`}
        onMouseUp={this.onMouseUp}
      >
        <div className={`${styles.title}`}>Date filter</div>
        <VegaLite
          spec={spec}
          width={width}
          height={height}
          data={{ values: data }}
          onSignalBrush={this.onDateRange}
          // onNewView={(ref) => { this.ref = ref; }}

        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
DatetimeChart.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  index: PropTypes.string.isRequired,
  filterUsername: PropTypes.string,
  filterMedia: PropTypes.string,
  filterHashtag: PropTypes.string,
  refresh: PropTypes.bool,
  // filterDaterange: PropTypes.arrayOf(PropTypes.number),
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default DatetimeChart;
