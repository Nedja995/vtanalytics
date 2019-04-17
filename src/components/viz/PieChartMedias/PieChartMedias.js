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

// const buttomMargin = 30;
const horizontalMargin = 0;

class PieChartMedias extends Component {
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
      data: [{ key: 'sample', doc_count: 28 }],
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
    // console.log(`filter username: ${filterUsername}`);
    let query = {
      index,
      body: {
        aggs: {
          medias: {
            terms: {
              script: {
                source: "def st = doc['tweet.raw'].value;\ndef ret = '';\n\nint start = st.indexOf('http');\nif(start > -1) {\nret = st.substring(start);\n}\nelse {\nstart = st.indexOf('www');\nif(start > -1) {ret = st.substring(start);}\nelse {start = st.indexOf('://');if(start > -1) {ret = st.substring(start);}}\n}\n\nint end = ret.indexOf(' ');\nif(end > -1){ret = ret.substring(0, end - 2);}\n\ndef dStart = ret.indexOf('://');\nif(dStart > -1){ret = ret.substring(dStart + 3);}\n\ndStart = ret.indexOf('www.');\nif(dStart > -1){ret = ret.substring(dStart + 4);}\n\n\ndef dEnd = ret.indexOf('/');\nif(dEnd > -1){ret = ret.substring(0, dEnd);}\n\nreturn ret;",
                lang: 'painless',
              },
              size: 30,
              order: {
                _count: 'desc',
              },
              valueType: 'string',
              exclude: '""|"twitter.com"',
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
      const { buckets } = resp.aggregations.medias;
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
        <div className={`${styles.title}`}>Shared Medias</div>
        <Vega
          spec={spec}
          width={width - horizontalMargin}
          height={height}
          data={{ table: data }}
          onSignalClick={onFilter}
          tooltip={new Handler().call}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
PieChartMedias.propTypes = {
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

export default PieChartMedias;
