import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';
import Button from './Button';

const FiltersBar = ({ filters, onRemove }) => (
  <div
    className={`${styles.row}`}
  >
    {filters.map(item => (
      <Button
        key={item.name.concat(item.value)}
        onRemove={() => onRemove({ ...item })}
        filter={item}
      />
    ))}
  </div>
);
FiltersBar.defaultProps = {
  filters: [],
};
FiltersBar.propTypes = {
  filter: PropTypes.arrayOf(PropTypes.object),
  // filters: PropTypes.arrayOf(PropTypes.shape({
  //   name: PropTypes.string.isRequried,
  //   value: PropTypes.any.isRequired,
  // })),
  onRemove: PropTypes.func.isRequired,
};

export default FiltersBar;
