
import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const Card = (props) => {
  const {
    // key,
    name,
    index,
    description,
  } = props;

  return (
    <div className="card" {...props}>
      <header className="card-header">
        <p className="card-header-title">
          <Link to={{
            pathname: '/project',
            state: {
              name,
              description,
              index,
            },
          }}
          >
            {name}
          </Link>
        </p>
      </header>
      <div className="card-content">
        <div className="content">
          {description}
          {/* {!!link.length && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer noopener nofollow"
            >
                  Read more
            </a>
            )} */}
        </div>
      </div>
    </div>
  );
};
Card.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  // link: PropTypes.string.isRequired,
};
export default Card;
