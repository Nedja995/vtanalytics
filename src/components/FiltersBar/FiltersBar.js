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
        onRemove={onRemove}
        {...item}
      />
    ))}
  </div>
);
FiltersBar.defaultProps = {
  filters: [],
};
FiltersBar.propTypes = {
  filters: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequried,
    value: PropTypes.string.isRequired,
  })),
  onRemove: PropTypes.func.isRequired,
};

export default FiltersBar;
