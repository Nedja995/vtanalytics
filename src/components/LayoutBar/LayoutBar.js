import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';
import Button from './Button';

const LayoutBar = ({ onSaveToServer }) => (
  <div
    className={`${styles.row}`}
  >
    <b>Layout</b>
    <Button
      label="Save to server"
      onPress={onSaveToServer}
    />
  </div>
);
LayoutBar.defaultProps = {
  onSaveToServer: () => {},
};
LayoutBar.propTypes = {
  onSaveToServer: PropTypes.func,
};
export default LayoutBar;
