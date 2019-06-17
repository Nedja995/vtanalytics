/* eslint-disable jsx-a11y/img-redundant-alt */

import React from 'react';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';
const emptyFunction = () => {};

const MakeVizButton = (props) => {
  const { onClick, history, ...other } = props;
  const goto = () => history.push({
    pathname: '/editorVisual',
  });
  return (
    <div className="card" {...other}>
      <div className="card-content">

        <div className="media is-pulled-right">
          <figure className="image is-128x128">
            <img src="https://firebasestorage.googleapis.com/v0/b/vtanalytics-2c894.appspot.com/o/code.png?alt=media&token=8f88644f-3b23-44c7-aafe-6a181fabaee8" alt="Thumbnail" />
          </figure>
        </div>
        <p className="title is-4">Make new Vizualization</p>
        <div className="content">
             Make new vizualization defined in json high-level specification
             which includes Vega spec and ElasticSearch queries.
        </div>
        {/* <Link className="button is-primary" to={{ pathname: '/editorVisual' }}>
        Make new visualization
        </Link> */}
        <a className="button is-primary"
          onClick={goto}
          onKeyDown={emptyFunction}
        >
          Make new visualization
        </a>
      </div>
    </div>
  );
};
MakeVizButton.defaultProps = {
};
MakeVizButton.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  onClick: PropTypes.func.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  history: PropTypes.object.isRequired,
};
export default MakeVizButton;
