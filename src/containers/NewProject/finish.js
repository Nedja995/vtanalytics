import React from 'react';

const emptyFunction = () => {};

export default ({
  onFinish,
}) => (
  <div className="step-content has-text-centered">
    <h1 className="title is-4">Make project</h1>
    <a
      className="button is-primary"
      onClick={onFinish}
      onKeyDown={emptyFunction}
    >
          Make project
    </a>
  </div>
);
