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
  const { children, history } = props;
  return(
    <GuestLayout history={history}>
      <section className="hero is-medium is-info is-bold">
        <div className="hero-body">
          <div className="container">
            <h1 className="title">
              VT Analytics
            </h1>
            <h2 className="subtitle">
              OpenSource Vega-ElasticSearch Dashboard
            </h2>
          </div>
        </div>
      </section>

      <section className="m-t-lg">
        <div className="container p-l-md p-r-md">
          <h5 className="title is-5">
          Inspired by Kibana. Currently can be consider as twint dashboard.
          </h5>
          <div className="columns">
            <Column
              title="Progressive Web Application"
              description="Works on mobile devices without installing and offline when you already download data."
              link="/dashboards"
            />
            {/* <Column
              title="Dashboards"
              description="Explore dashboard for interesting projects/analysis."
              link="/dashboards"
            /> */}
            <Column
              title="Easy extensible"
              description="Define new visualization in JSON specification, embeding Kibana spec and ElasticSearch queries."
              link="/howto/visualization"
            />
            <Column
              title="Hosting public"
              description="This is maked for public host and use, not like Kibana which is more for in-house."
              link="/howto/host"
            />

          </div>
          <div className="columns">
            <Column
              title="Overview - Requirements"
              description="ElasticSearch.
              Firebase Realtime for storing projects metadata.
              VTAnalytics_server(flask,celery) for making new projects."
              link="/howto/overview"
            />
            <Column
              title="Project View"
              description="Dynamically add/remove visualizations or make new layout
              with simple drag&drop in the flexible grid layout."
              link="/howto/project"
            />
            <Column
              title="User Roles"
              description="Only loged users can edit or start new projects.
              Currently no roles so only admin are allowed to register new users (they all will have full control)."
              link="/howto/overview"
            />
          </div>
          <h4 className="title is-4">
            Features - Twitter
          </h4>
          <div className="columns">
            <Column
              title="Twint"
              description="Currently may be consider as dashboard only for twint."
              link="https://github.com/twintproject/twint"
            />
            <Column
              title="Easy twitter scrapping"
              description="Make new project with simple dialog and start scrapping."
              link="/startProject"
            />
            <Column
              title="Project types"
              description="Can do different analysis. eg. User, Hashtags/keywords."
              link="/howto/projecttypes"
            />
          </div>
          <div className="columns">
            <Column
              title="Detect Comunities and Micro-Comunities"
              description="Detect Target Comunity on Node Graph and export for further use."
              link="/howto/twitter/community"
            />
            <Column
              title="Detect automated profiles"
              description="There is visualization for showing automated profiles."
              link="/howto/twitter/automated"
            />
            <Column
              title="Brand metrics"
              description="Watch at trend impacts with usual visualizations."
              link="/howto/twitter/brand"
            />
          </div>
          <h4 className="title is-4">
            Features - Media Monitoring
          </h4>
          <div className="columns">
            <Column
              title="Data scrapping"
              description="Again twiter because every media have profiles there
              and publishing all their news so it is easy to scrap headlines and urls."
              link="/howto/media/scrapping"
            />
            <Column
              title="Headlines"
              description="Analyze most used words or phrases."
              link="/howto/media/headlines"
            />
          </div>
          <h4 className="title is-4">
            More
          </h4>
          <div className="columns">
            <Column
              title="ReactPWA & PawJS"
              description="Used ReactPWA boilerplate which is based on PawJS. Great things!"
              link="https://github.com/Atyantik/react-pwa"
            />

          </div>
        </div>
      </section>
    </GuestLayout>
  );
}
