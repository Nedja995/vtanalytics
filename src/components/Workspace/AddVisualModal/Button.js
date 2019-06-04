/* eslint-disable jsx-a11y/img-redundant-alt */

import React from 'react';
import PropTypes from 'prop-types';
import { visualizationType } from '../../../types/VisualizationSpec';
// import styles from './styles.css';


const Button = (props) => {
  const { vis, onClick, ...other } = props;
  return (
    <div className="card" {...other}>
      <div className="card-content">
        {(vis.thumbnail !== undefined)
          ? (
            <div className="media is-pulled-right">
              <figure className="image is-128x128">
                <img src={vis.thumbnail} alt="Thumbnail" />
              </figure>
            </div>
          )
          : undefined}

        <p className="title is-4">{vis.name || vis.type}</p>

        {(vis.description) ? (
          <div className="content">
            {vis.description}
          </div>
        ) : undefined}

        <button
          type="button"
          className="navbar-item button is-primary"
          onClick={() => onClick(vis.uuid)}
        >
              Add
        </button>
      </div>
    </div>
  );
};
Button.defaultProps = {
};
Button.propTypes = {
  vis: visualizationType.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  onClick: PropTypes.func.isRequired,
};
export default Button;


// <div className="navbar-item" {...props}>
//       <div className="card column">
//         <header className="card-header">
//           <p className="card-header-title">
//             {vis.type}
//           </p>
//         </header>
//         <div className="card-content">
//           <div className="content">
//             Some description will be heree nibba lol
//             {' '}
//             <div className="card-image">
//               <figure className="image is-1by1">
//                 <img src="https://www.logolynx.com/images/logolynx/6e/6ecc77520ce3fd8ba0c1421211d2cc23.jpeg" alt="al" />
//               </figure>
//             </div>

//             <button
//               type="button"
//               className="navbar-item"
//               onClick={onClick}
//             >
//               Add
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
