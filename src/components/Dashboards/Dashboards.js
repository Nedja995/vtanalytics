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
    this.fetchProjects();
    // this.connect();
  }

  // async getDocsCount() {
  //   const { client } = this.state;
  //   const { count } = await client.count({
  //     index: 'tweets_1od5',
  //   });
  //   await this.getDateRange();
  //   console.log(`ES Response count: ${count}`);
  //   this.setState({ count });
  // }

  // async getDateRange() {
  //   const { client } = this.state;
  //   await client.search({
  //     index: 'tweets_1od5',
  //     body: {
  //       aggs: {
  //         min_date: {
  //           min: {
  //             field: 'date',
  //             format: 'yyyy-MM-dd',
  //           },
  //         },
  //         max_date: {
  //           max: {
  //             field: 'date',
  //             format: 'yyyy-MM-dd',
  //           },
  //         },
  //       },
  //     },
  //   }).then((resp) => {
  //     console.log(`ES Response: ${resp}`);
  //     const { aggregations } = resp;
  //     const min_date = aggregations.min_date.value_as_string;
  //     const max_date = aggregations.max_date.value_as_string;
  //     this.setState({ min_date, max_date });
  //   }, (err) => {
  //     console.trace(err.message);
  //   });
  // }

  fetchProjects() {
    const { firebase } = this.props;

    const projectsRef = firebase.db.ref('Projects/');
    projectsRef.on('value', (snapshot) => {
      const projects = snapshot.val();
      projects.forEach((element) => { element.key = element.name; });
      // console.log(projects);
      this.setState({ projects });
    });
  }

  // connect() {
  //   const client = new Client({
  //     host: 'localhost:9200',
  //     log: 'trace',
  //   });
  //   client.ping({
  //     requestTimeout: 30000,
  //   }, (error) => {
  //     if (error) {
  //       console.error('elasticsearch cluster is down!');
  //     } else {
  //       console.log('Connected to Elasticsearch');
  //       // eslint-disable-next-line react/no-unused-state
  //       this.setState({ client }, this.getDocsCount.bind(this));
  //     }
  //   });
  // }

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
                  name={item.name}
                  description={item.description}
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
