import React from 'react';
import styles from './styles.css';

const LoadingSpinner = () => (
  <div className={`${styles.loadingCenter}`}>
    <div className={`${styles.button} ${styles.isLoading}`}>Loading</div>
  </div>
);
export default LoadingSpinner;
