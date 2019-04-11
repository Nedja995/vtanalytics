import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

// const buttomMargin = 30;

class PieChartMedias extends Component {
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
      data: [{ key: 'sample', doc_count: 28 }],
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
    console.log(`filter username: ${filterUsername}`);
    const query = {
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
      console.log('add filter');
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

    return (
      <div
        // id={`#${this.props.id}`}
        className={`${styles.max}`}
        // ref={c => (this.container = c)}
        // {...this.props}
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
PieChartMedias.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  index: PropTypes.string.isRequired,
  filterUsername: PropTypes.string,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default PieChartMedias;
