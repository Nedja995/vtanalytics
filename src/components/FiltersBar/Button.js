
import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';

const Button = (props) => {
  const {
    // key,
    filter,
    onRemove,
  } = props;
  const {
    name,
    value,
  } = filter;

  return (
    <div className={`${styles.button}`}>
      <b>{name}</b>
      {':  '}
      {(name === 'daterange')
        ? `${new Date(value[0]).toDateString()} - ${new Date(value[1]).toDateString()}`
        : value}
      {' '}
      <button
        type="button"
        onClick={() => onRemove(filter)}
      >
        X
      </button>
    </div>
  );
};
Button.defaultProps = {
};
Button.propTypes = {
  filter: PropTypes.object.isRequired,
  onRemove: PropTypes.func.isRequired,
};
export default Button;
