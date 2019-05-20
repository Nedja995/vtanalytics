/* eslint-disable camelcase */

import React from 'react';
import PropTypes from 'prop-types';
import lerpColor from '../../libs/lerp-colors';

import {
  fetchVisualizations,
} from '../../actions/metaData';
import {
  openProject,
  setActiveProject,
} from '../../actions/workspace';

const isIncomplete = progress => (progress !== undefined && progress !== 100);

const getColor = progress => lerpColor('#f96161', '#ffffff', progress / 100);

const gotoProject = (dispatch, history, item) => {
  dispatch(openProject(item.uuid))
    .then(() => dispatch(setActiveProject(item.uuid)))
    .then(() => dispatch(fetchVisualizations()))
    .then(() => {
      console.log('push history');
      history.push({
        pathname: '/project',
      });
    });
};

const Card = (props) => {
  const {
    item,
    history,
    dispatch,
    // onRemoveFunc,
    ...other
  } = props;
  const {
    name,
    description,
    progress,
    doc_count,
    users,
    min_date,
    max_date,
  } = item;
  return (
    <div className="card" {...other} style={{ backgroundColor: getColor(progress) }}>
      <header className="card-header">
        <p className="card-header-title">
          <button type="button" onClick={() => gotoProject(dispatch, history, item)}>
            {name}
          </button>
        </p>
        {isIncomplete(progress) ? `progress: ${progress}` : undefined}
        <button
          type="button"
          // onClick={() => onRemoveFunc(item)}
        >
        X
        </button>
      </header>
      <div className="card-content">
        {(doc_count) ? (
          <p>
            {`Tweets: ${doc_count}`}
            {(users) && ` Users: ${users}`}
          </p>
        ) : undefined}

        {(min_date) ? <p>{`${min_date} --> ${max_date}`}</p> : undefined}
        <div className="content">
          {description}
        </div>
      </div>
    </div>
  );
};
Card.defaultProps = {
  // eslint-disable-next-line no-unused-vars
  // onRemoveFunc: (item) => {},
};
Card.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  history: PropTypes.object.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  dispatch: PropTypes.func.isRequired,
  item: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  // onRemoveFunc: PropTypes.func,
};
export default Card;
