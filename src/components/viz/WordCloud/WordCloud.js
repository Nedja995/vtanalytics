import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';
import {
  addFilterUsername,
  addFilterMedia,
  addFilterHashtag,
  addFilterDateRange,
} from '../../../libs/data/elasticsearch';

class WordCloud extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    // field: 'hashtags',
    // title: 'Hashtags',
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
        { key: '1548975600000', doc_count: 28 },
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
      field,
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
          words: {
            terms: {
              field,
              size: 30,
              order: {
                _count: 'desc',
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
      const { buckets } = resp.aggregations.words;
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
      field,
    } = this.props;
    // const specFinal = Object.create(spec);
    // specFinal.title = title;
    return (
      <div
        className={`${styles.max}`}
      >
        <div className={`${styles.title}`}>{field}</div>
        <Vega
          spec={spec}
          width={width}
          height={height}
          title={field}
          data={{ table: data }}
          onSignalClick={onFilter}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
WordCloud.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  // title: PropTypes.string,
  field: PropTypes.string.isRequired,
  index: PropTypes.string.isRequired,
  filterUsername: PropTypes.string,
  filterMedia: PropTypes.string,
  filterHashtag: PropTypes.string,
  filterDaterange: PropTypes.arrayOf(PropTypes.number),
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default WordCloud;
