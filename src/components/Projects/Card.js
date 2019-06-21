/* eslint-disable camelcase */

import React from 'react';
import PropTypes from 'prop-types';
import lerpColor from '../../libs/lerp-colors';

import styles from './styles.css';
import {
  fetchVisualizations,
} from '../../redux/actions/visualizations';
import {
  removeProject,
} from '../../redux/actions/projects';
import {
  setActiveWorkspace,
} from '../../redux/actions/ui-workspace';
import {
  openWorkspace,
} from '../../redux/actions/workspaces';
import { fetchLayouts } from '../../redux/actions/layouts';

const emptyFunction = () => { };
const isIncomplete = progress => (progress !== undefined && progress !== 100);

const getColor = progress => lerpColor('#f96161', '#ffffff', progress / 100);

const gotoProject = (dispatch, history, item) => {
  history.push({
    // pathname: '/projects',
    pathname: `/projects/${item.name}`,
    // search: `?id=${item.id}`,
  });
  // dispatch(openWorkspace(item.id))
  //   .then(() => dispatch(setActiveWorkspace(item.id)))
  //   .then(() => dispatch(fetchVisualizations()))
  //   .then(() => dispatch(fetchLayouts()))
  //   .then(() => {
  //     history.push({
  //       pathname: '/projects',
  //       search: `?id=${item.id}`,
  //     });
  //   });
};

const dispatchRemoveProject = (dispatch, id) => {
  console.log(`remove ${id}`);
  dispatch(removeProject(id));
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
    id,
    description,
    progress,
    doc_count,
    users,
    min_date,
    max_date,
    error,
  } = item;
  return (
    <div className="card" {...other} style={{ backgroundColor: getColor(progress) }}>
      <div
        // id="cardButton"
        className={`${styles.cardButton}`}
        tabIndex="0"
        onClick={() => gotoProject(dispatch, history, item)}
        onKeyDown={emptyFunction}
      >
        <header className="card-header">
          <p className="card-header-title">
            {name}
          </p>
          {isIncomplete(progress) ? `progress: ${progress}` : undefined}
          <a
            className="delete is-large"
            onClick={() => dispatchRemoveProject(dispatch, id)}
            onKeyDown={emptyFunction}
          />
        </header>
        <div className="card-content">
          {error}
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
    </div>
  );
};
Card.defaultProps = {
  // eslint-disable-next-line no-unused-vars
  // onRemoveFunc: (item) => {},
  history: { push: item => { } },
  dispatch: () => { },
};
Card.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  history: PropTypes.object,
  // eslint-disable-next-line react/forbid-prop-types
  dispatch: PropTypes.func,
  item: PropTypes.shape({
    name: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  // onRemoveFunc: PropTypes.func,
};
export default Card;
