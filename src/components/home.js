/* eslint-disable max-len */
import React from 'react';
import PropTypes from 'prop-types';
import GuestLayout from './guest-layout';

const Column = (props) => {
  const { title, description, link } = props;
  return (
    <div className="column">
      <div className="card">
        <header className="card-header">
          <p className="card-header-title">
            {title}
          </p>
        </header>
        <div className="card-content">
          <div className="content">
            {description}
            {' '}
            {!!link.length && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer noopener nofollow"
              >
                Read more
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
Column.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default () => (
  <GuestLayout>
    <section className="hero is-medium is-info is-bold">
      <div className="hero-body">
        <div className="container">
          <h1 className="title">
            VincaTec Analytics
          </h1>
          <h2 className="subtitle">
            Track & Analyze Twitter Trends
          </h2>
        </div>
      </div>
    </section>
    <section className="m-t-lg">
      <div className="container p-l-md p-r-md">
        <h4 className="title is-4">
          Watch on twitter trends with this Progressive Web Application. Works also offline and on mobile devices without installing.
        </h4>
        <div className="columns">
          <Column
            title="Dashboards"
            description="Explore DASHBOARDS for Interesting Projects/Analysis."
            link="/dashboards"
          />
          <Column
            title="Find Promoted Campaigns"
            description="Detect Anomalies with DETAIL AND CONFIGURABLE GRAPHS"
            link=""
          />
          <Column
            title="Detect Influencers and Media Sharing Trends"
            description="Detect most influent Profiles and look at most shared Media."
            link=""
          />
        </div>
        <div className="columns">
          <Column
            title="Detect Comunities and Micro-Comunities"
            description="Detect Target Comunity on Node Graph and export for further use."
            link=""
          />
          <Column
            title="Write Comments and Share"
            description="Discuss about Topics and share it."
            link=""
          />
        </div>
        <h4 className="title is-4">
          Guide
        </h4>
        <div className="columns">
          <Column
            title="Tut 1"
            description="Fan of SASS and PostCSS/CSSNext? well @pawjs/sass can help you
            add sass support very easily to your project."
            link="https://www.reactpwa.com/docs/en/plugin-sass.html"
          />
          <Column
            title="Tut 2"
            description="Oh yes it is very simple to deploy and we already have tutorials for Heroku, Amazon EC2 & Digital Ocean"
            link="https://www.reactpwa.com/docs/en/deploying-to-heroku.html"
          />
          <Column
            title="Tut 3"
            description=""
            link=""
          />
        </div>
      </div>
    </section>
  </GuestLayout>
);
