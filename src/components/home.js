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

export default (props) => {
  const { history } = props;
  return (
    <GuestLayout history={history}>
      <section className="hero is-medium is-info is-bold">
        <div className="hero-body">
          <div className="container">
            <h1 className="title">
              VEDashboard
            </h1>
            <h2 className="subtitle">
              Vega-Elasticsearch Dashboard
            </h2>
          </div>
        </div>
      </section>

      <section className="m-t-lg">
        <div className="container p-l-md p-r-md">
          <h5 className="title is-5">
          Inspired by Kibana. Started as experimental project so should be refractored.
          </h5>
          <div className="columns">
            <Column
              title="Progressive Web Application"
              description="Based on ReactPWA(PawJS) boilerplate"
              link="https://github.com/Atyantik/react-pwa"
            />
            {/* <Column
              title="Projects"
              description="Explore dashboard for interesting projects/analysis."
              link="/dashboards"
            /> */}
            <Column
              title="Easy extensible"
              description="Define new Visualization as JSON specification
              containing Vega specification and Elasticsearch queries. Editor provided"
              link="/editorVisual"
            />
            <Column
              title="Data gathering"
              description="VEDServer using Twint to gather Twitter data"
              link="https://github.com/twintproject/twint"
            />
          </div>
          <div className="columns">
            <Column
              title="Stack overview"
              description="Elasticsearch, Firebase Realtime,
              VEDashboard(React PWA), VEDServer(flask,celery)"
              link=""
            />
            <Column
              title="Project View"
              description="Dynamically add visualizations and make new layout
              with simple drag&drop in the flexible grid layout"
              link=""
            />
            <Column
              title="User Roles"
              description="Only loged users can edit or start new projects.
              Currently no roles so only admin are allowed to register new users (they all will have full control)"
              link=""
            />
          </div>
          <h4 className="title is-4">
            More
          </h4>
          <div className="columns">
            <Column
              title="VEDashbaord technical overview"
              description="Dockerized. React, PawJS, Redux, Bulma, Vega."
              link=""
            />
            <Column
              title="VEDServer technical overview"
              description="Dockerized. Flask App, Celery, RabitMQ, Twint, Firebase and Firebase-Admin"
              link=""
            />
          </div>
        </div>
      </section>
    </GuestLayout>
  );
};
