import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import VegaLite from 'react-vega-lite';
// import { Handler } from 'vega-tooltip';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

class DatetimeChart extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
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
    } = this.props;

    if (data.length !== nextState.data.length
      || elasticsearch !== nextProps.elasticsearch
      || width !== nextState.width
      || height !== nextState.height) {
      return true;
    }
    return false;
  }

  componentDidUpdate(prevProps) {
    const {
      elasticsearch,
    } = this.props;

    if (elasticsearch !== prevProps.elasticsearch) {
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
          },
        },
      },
    };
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
    // console.log(data);
    return (
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div
        className={`${styles.max}`}
        onMouseUp={this.onMouseUp}
      >
        <div className={`${styles.title}`}>Tweets and Users per Day</div>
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
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default DatetimeChart;
