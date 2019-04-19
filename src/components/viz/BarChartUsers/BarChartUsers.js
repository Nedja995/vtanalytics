import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import { Handler } from 'vega-tooltip';
import spec from './spec';
import styles from './styles.css';
import {
  addFilterUsername,
  addFilterMedia,
  addFilterHashtag,
  addFilterDateRange,
} from '../../../libs/data/elasticsearch';

const heightMargin = 70;
const widthMargin = 20;

const tooltipOptions = {
  theme: 'custom',
};

class BarChartUsers extends Component {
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
      data: [{ key: 'User neki', doc_count: 28 }],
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

  // onSignalClick = (...args) => {
  //   console.log(args);
  // }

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
          users: {
            terms: {
              field: 'username',
              size: 50,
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
      const { buckets } = resp.aggregations.users;
      // console.log(buckets);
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
    const {
      onFilter,
    } = this.props;

    return (
      <div
        // id={`#${this.props.id}`}
        className={`${styles.max}`}
        // ref={c => (this.container = c)}
        // {...this.props}
      >
        <div className={`${styles.title}`}>Tweets per User</div>
        <Vega
          spec={spec}
          width={width - widthMargin}
          height={height - heightMargin}
          tooltip={new Handler(tooltipOptions).call}
          data={{ table: data }}
          onSignalClick={onFilter}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
BarChartUsers.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  index: PropTypes.string.isRequired,
  filterUsername: PropTypes.string,
  filterMedia: PropTypes.string,
  filterHashtag: PropTypes.string,
  filterDaterange: PropTypes.arrayOf(PropTypes.number),
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default BarChartUsers;
