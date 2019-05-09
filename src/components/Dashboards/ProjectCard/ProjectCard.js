/* eslint-disable camelcase */
import React from 'react';
// import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import { Link } from 'react-router-dom';
// import { Client } from 'elasticsearch';
import { withElasticSearch } from '../../ElasticSearch';
// import { withFirebase } from '../../Firebase';
import GuestLayout from '../../guest-layout';

class ProjectCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      client: undefined,
      projects: [],
    };
  }

  componentDidMount() {

  }

  componentWillUnmount() {

  }

  async getDocsCount(esindex) {
    const { elasticsearch } = this.props;
    const { count } = await elasticsearch.client.count({
      index: esindex,
      log: 'trace',
    });
    console.log(`ES Response count: ${count}`);
    return count;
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
    this.setState({ projects }, this.updateDocsCount);
  }

  onRemoveProject = (project) => {
    console.log('remove');
    console.log(project);
  }

  async updateDocsCount() {
    console.log('update now');
    const { projects } = this.state;
    // console.log(projects);
    // for (const key in projects) {
    //   // check if the property/key is defined in the object itself, not in parent
    //   if (projects.hasOwnProperty(key)) {
    //     console.log(key, projects[key]);
    //   }
    // }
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
                    // onRemoveFunc={this.onRemoveProject}
                  />
                ))}
            </Grid>
          </div>
        </section>
      </GuestLayout>
    );
  }
}
ProjectCard.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object.isRequired,
};
export default withElasticSearch(ProjectCard);
