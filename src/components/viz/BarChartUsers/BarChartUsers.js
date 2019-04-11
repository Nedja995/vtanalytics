import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

const buttomMargin = 30;

class BarChartUsers extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
    elasticsearch: undefined,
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

  // onSignalClick = (...args) => {
  //   console.log(args);
  // }

  async fetchData() {
    const {
      elasticsearch,
      index,
    } = this.props;
    await elasticsearch.search({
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
        <Vega
          spec={spec}
          width={width}
          height={height - buttomMargin}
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
  onFilter: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object,
};

export default BarChartUsers;
