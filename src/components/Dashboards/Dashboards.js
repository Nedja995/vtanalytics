/* eslint-disable camelcase */
import React from 'react';
// import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import { withElasticSearch } from '../ElasticSearch';
import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
// import BarChart from '../viz/BarChart';
import Card from './Card';
import StartProject from '../StartProject';

class Dashboards extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      client: undefined,
      projects: [],
      isActiveStartProjectModal: false,
    };
  }

  componentDidMount() {
    const { firebase, elasticsearch } = this.props;
    const { projectsRef } = firebase;
    projectsRef.on('value', this.onDataChange);
    // Ping es
    elasticsearch.client.ping({
      requestTimeout: 30000,
    }, (error) => {
      if (error) {
        console.error(error);
      } else {
        // console.log('Connected to Elasticsearch');
        this.setState({ client: elasticsearch.client });
      }
    });
  }

  componentWillUnmount() {
    const { firebase } = this.props;
    const { projectsRef } = firebase;
    projectsRef.off('value', this.onDataChange);
    // const docs = await this.getDocsCount('tweets_analytics');
    // console.log(`count: ${docs}`);
  }

  async getDocsCount(esindex) {
    const { client } = this.state;
    const { count } = await client.count({
      index: esindex,
    });
    console.log(`ES Response count: ${count}`);
    return count;
  }

  async getProjectStats(index) {
    const { client } = this.state;
    const query = {
      aggs: {
        users: {
          cardinality: {
            field: 'user_id_str',
          },
        },
        min_date: { min: { field: 'date', format: 'yyyy-MM-dd' } },
        max_date: { max: { field: 'date', format: 'yyyy-MM-dd' } },
      },
    };
    // console.log('es');
    // console.log(client);
    const resp = await client.search({
      index,
      body: query,
    });
    // console.log('resp');
    // console.log(resp);
    const { total } = resp.hits;
    const { aggregations } = resp;
    const { value } = aggregations.users;
    const min_date = aggregations.min_date.value_as_string;
    const max_date = aggregations.max_date.value_as_string;
    return {
      docs: total,
      users: value,
      min_date,
      max_date,
    };
  }

  onDataChange = (snapshot) => {
    const projects = snapshot.val();
    // console.log(projects);
    // projects.forEach((element) => { element.key = element.name; });
    this.setState({ projects }, this.updateDocsCount);
  }

  onRemoveProject = (project) => {
    console.log('remove');
    console.log(project);
  }

  onOpenStartProjectModal = () => {
    this.setState({ isActiveStartProjectModal: true });
  }

  onCloseStartProjectModal = () => {
    this.setState({ isActiveStartProjectModal: false });
  }

  async updateDocsCount() {
    console.log('update now');
    const { projects } = this.state;
    // console.log(projects);
    // eslint-disable-next-line no-restricted-syntax
    for (const key in projects) {
      // check if the property/key is defined in the object itself, not in parent
      if (key in projects) {
        // console.log(key, projects[key]);
        const esindex = projects[key].index;
        // console.log(`index: ${esindex}`);
        const stats = await this.getProjectStats(esindex);
        projects[key].doc_count = stats.docs;
        projects[key].users = stats.users;
        projects[key].min_date = stats.min_date;
        projects[key].max_date = stats.max_date;
        this.setState({ projects });
      }
    }
  }

  render() {
    const {
      projects,
      isActiveStartProjectModal,
    } = this.state;
    return (
      <GuestLayout>
        <StartProject
          isActive={isActiveStartProjectModal}
          onClose={this.onCloseStartProjectModal}
        />
        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <div className="columns">
              <h4 className="title is-4 column has-text-centered has-max-width-150">
          Projects
              </h4>

              <button
                className="button column has-max-width-150 has-text-centered is-primary"
                type="button"
                onClick={this.onOpenStartProjectModal}
              >
                {/* <a
                className="button is-primary"
                onClick={this.onOpenStartProjectModal}
                onKeyDown={() => {}}
              > */}
                Start new Project
                {/* </a> */}

              </button>


            </div>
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
Dashboards.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object.isRequired,
};
export default
withElasticSearch(
  withFirebase(
    Dashboards,
  ),
);
