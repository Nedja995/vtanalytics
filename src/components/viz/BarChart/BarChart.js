/* eslint-disable quotes */
/* eslint-disable quote-props */
import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import styles from './styles.css';

const spec = {
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "width": 600,
  "height": 600,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        { "category": "A", "amount": 28 },
        { "category": "B", "amount": 55 },
        { "category": "C", "amount": 43 },
        { "category": "D", "amount": 91 },
        { "category": "E", "amount": 81 },
        { "category": "F", "amount": 53 },
        { "category": "G", "amount": 19 },
        { "category": "H", "amount": 87 },
      ],
    },
  ],
  "autosize": {
    "type": "fit",
    "contains": "padding",
    "resize": true,
  },
  "signals": [
    {
      "name": "tooltip",
      "value": {},
      "on": [
        { "events": "rect:mouseover", "update": "datum" },
        { "events": "rect:mouseout", "update": "{}" },
      ],
    },
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "band",
      "domain": { "data": "table", "field": "category" },
      "range": "width",
      "padding": 0.05,
      "round": true,
    },
    {
      "name": "yscale",
      "domain": { "data": "table", "field": "amount" },
      "nice": true,
      "range": "height",
    },
  ],

  "axes": [
    { "orient": "bottom", "scale": "xscale" },
    { "orient": "left", "scale": "yscale" },
  ],

  "marks": [
    {
      "type": "rect",
      "from": { "data": "table" },
      "encode": {
        "enter": {
          "x": { "scale": "xscale", "field": "category" },
          "width": { "scale": "xscale", "band": 1 },
          "y": { "scale": "yscale", "field": "amount" },
          "y2": { "scale": "yscale", "value": 0 },
        },
        "update": {
          "fill": { "value": "steelblue" },
        },
        "hover": {
          "fill": { "value": "red" },
        },
      },
    },
    {
      "type": "text",
      "encode": {
        "enter": {
          "align": { "value": "center" },
          "baseline": { "value": "bottom" },
          "fill": { "value": "#333" },
        },
        "update": {
          "x": { "scale": "xscale", "signal": "tooltip.category", "band": 0.5 },
          "y": { "scale": "yscale", "signal": "tooltip.amount", "offset": -2 },
          "text": { "signal": "tooltip.amount" },
          "fillOpacity": [
            { "test": "datum === tooltip", "value": 0 },
            { "value": 1 },
          ],
        },
      },
    },
  ],
};

class BarChart extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
  }

  constructor(props) {
    super(props);
    this.state = {
      width: props.width,
      height: props.height,
    };
  }

  // componentDidMount() {
  //   window.addEventListener('resize', this.onResize);
  // }

  // componentWillUnmount() {
  //   window.removeEventListener('resize', this.onResize);
  // }

  onResize = (width, height) => {
    // height = this.container.getBoundingClientRect().height;
    console.log(`On resize ${width}x${height}`);
    this.setState({
      width,
      height,
    });
    // this.width = width;
    // this.height = height;
  }

  // refCallback = (element) => {
  //   this.container = element;
  //   // this.onResize();
  // };

  render() {
    const {
      width,
      height,
    } = this.state;
    console.log(`barchart: ${width}x${height}`);
    // spec.height = height;
    return (
      <div
        id={`#${this.props.id}`}
        className={`${styles.max}`}
        // ref={c => (this.container = c)}
        // {...this.props}
      >
        <Vega
          spec={spec}
          width={width}
          height={height}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
BarChart.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  // eslint-disable-next-line react/forbid-prop-types
  data: PropTypes.array.isRequired,
};

export default BarChart;
