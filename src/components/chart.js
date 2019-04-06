/* eslint-disable func-names */
/* eslint-disable no-unused-vars */
/* eslint-disable no-template-curly-in-string */
/* eslint-disable no-alert */
import React from 'react';
import { Graph } from 'react-d3-graph';
import GuestLayout from './guest-layout';
import BarChart from './viz/BarChart';

// graph payload (with minimalist structure)
const data = {
  nodes: [{ id: 'Harry' }, { id: 'Sally' }, { id: 'Alice' }],
  links: [{ source: 'Harry', target: 'Sally' }, { source: 'Harry', target: 'Alice' }],
};
const dataBar = [{
  label: 'somethingA',
  values: [{ x: 'SomethingA', y: 10 }, { x: 'SomethingB', y: 4 }, { x: 'SomethingC', y: 3 }],
}];
// the graph configuration, you only need to pass down properties
// that you want to override, otherwise default ones will be used
const myConfig = {
  nodeHighlightBehavior: true,
  node: {
    color: 'lightgreen',
    size: 120,
    highlightStrokeColor: 'blue',
  },
  link: {
    highlightColor: 'lightblue',
  },
};

// graph event callbacks
const onClickNode = function (nodeId) {
  window.alert('Clicked node ${nodeId}');
};

const onMouseOverNode = function (nodeId) {
  window.alert(`Mouse over node ${nodeId}`);
};

const onMouseOutNode = function (nodeId) {
  window.alert(`Mouse out node ${nodeId}`);
};

const onClickLink = function (source, target) {
  window.alert(`Clicked link between ${source} and ${target}`);
};

const onMouseOverLink = function (source, target) {
  window.alert(`Mouse over in link between ${source} and ${target}`);
};

const onMouseOutLink = function (source, target) {
  window.alert(`Mouse out link between ${source} and ${target}`);
};

export default () => (
  <GuestLayout>
    <div className="columns is-centered p-t-xl p-r-md p-l-md">
      <div className="column is-half">
        <div className="box">
          <h1 className="title">Chart</h1>
          <Graph
            id="graph-id" // id is mandatory, if no id is defined rd3g will throw an error
            data={data}
            config={myConfig}
            onClickNode={onClickNode}
            onClickLink={onClickLink}
            onMouseOverNode={onMouseOverNode}
            onMouseOutNode={onMouseOutNode}
            onMouseOverLink={onMouseOverLink}
            onMouseOutLink={onMouseOutLink}
          />
          <Graph
            id="graph-id2" // id is mandatory, if no id is defined rd3g will throw an error
            data={data}
            config={myConfig}
            onClickNode={onClickNode}
            onClickLink={onClickLink}
            onMouseOverNode={onMouseOverNode}
            onMouseOutNode={onMouseOutNode}
            onMouseOverLink={onMouseOverLink}
            onMouseOutLink={onMouseOutLink}
          />
          {/* <BarChart data={[12, 5, 6, 6, 9, 10]} width={500} height={300} /> */}
        </div>
      </div>
    </div>
  </GuestLayout>
);
