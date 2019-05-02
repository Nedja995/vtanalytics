/* eslint-disable camelcase */
import React from 'react';
// import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import { Link } from 'react-router-dom';
import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
// import BarChart from '../viz/BarChart';
import Card from './Card';

class Dashboards extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      // client: null,
      projects: [],
    };
  }

  componentDidMount() {
    const { firebase } = this.props;
    const { projectsRef } = firebase;
    projectsRef.on('value', this.onDataChange);
  }

  componentWillUnmount() {
    const { firebase } = this.props;
    const { projectsRef } = firebase;
    projectsRef.off('value', this.onDataChange);
  }

  onDataChange = (snapshot) => {
    const projects = snapshot.val();
    console.log(projects);
    // eslint-disable-next-line no-param-reassign
    // projects.forEach((element) => { element.key = element.name; });
    // Object.keys(projects).forEach((key) => {
    //   console.log(projects[key]);
    //   projects[key] = projects[key].name;
    // });
    this.setState({ projects });
  }

  render() {
    const {
      projects,
    } = this.state;
    return (
      <GuestLayout>
        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <h4 className="title is-4">
          Dashboards
              <Link to={{
                pathname: '/startProject',
              }}
              >
                Add new project
              </Link>
            </h4>
            <Grid
              width={320}
              gap={24}
            >
              {Object.entries(projects)
                .map(([key, value]) => (
                  <Card
                    key={key}
                    item={value}
                  />
                ))}
            </Grid>
          </div>
        </section>
      </GuestLayout>
    );
  }
}
Dashboards.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
};
export default withFirebase(Dashboards);
