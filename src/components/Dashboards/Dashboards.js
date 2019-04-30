/* eslint-disable camelcase */
import React from 'react';
// import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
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
    projects.forEach((element) => { element.key = element.name; });
    this.setState({ projects });
  }

  render() {
    const {
      projects,
      data,
      width,
      height,
    } = this.state;
    return (
      <GuestLayout>
        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <h4 className="title is-4">
          Dashboards
            </h4>
            {/* <BarChart data={data} width={width} height={height} /> */}
            <Grid
              width={320}
              gap={24}
            >
              {projects.map(item => (
                <Card
                  key={item.key}
                  item={item}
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
