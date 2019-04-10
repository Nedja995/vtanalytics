import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

// const sampleData = {
//   table: [
//     { category: 'User neki', amount: 28 },
//     { category: 'blabla', amount: 55 },
//     { category: 'hahahah', amount: 43 },
//     { category: 'dfdsdfds', amount: 91 },
//     { category: '43fscdcs', amount: 81 },
//     { category: 'hyjt', amount: 53 },
//     { category: 'nedjaa', amount: 19 },
//     { category: 'lolololo', amount: 87 },
//   ],
// };

class BarChartUsers extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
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
    const { elasticsearch } = this.props;
    // Typical usage (don't forget to compare props):
    // eslint-disable-next-line react/prop-types
    // eslint-disable-next-line react/destructuring-assignment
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

  async fetchData() {
    const { elasticsearch } = this.props;
    await elasticsearch.search({
      index: 'tweets_1od5',
      body: {
        aggs: {
          users: {
            terms: {
              field: 'username',
              size: 30,
            },
          },
        },
      },
    }).then((resp) => {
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
BarChartUsers.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default BarChartUsers;
