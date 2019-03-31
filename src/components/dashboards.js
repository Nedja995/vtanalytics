/* eslint-disable camelcase */
import React from 'react';
import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
// import { EXDEV } from 'constants';
import { withFirebase } from './Firebase';
// import firebase from 'firebase/firebase';
import GuestLayout from './guest-layout';


// const config = {
//   apiKey: process.env.FIREBASE_API_KEY,
//   authDomain: process.env.FIREBASE_AUTH_DOMAIN,
//   databaseURL: process.env.FIREBASE_DATABASE_URL,
//   projectId: process.env.FIREBASE_PROJECT_ID,
//   storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
// };

const Card = (props) => {
  const { title, description, link } = props;
  return (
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
  );
};
Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

class Dashboards extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      client: null,
      projects: [],
    };
  }

  componentDidMount() {
    this.fetchProjects();
    // this.connect();
  }

  async getDocsCount() {
    const { client } = this.state;
    const { count } = await client.count({
      index: 'tweets_1od5',
    });
    await this.getDateRange();
    this.setState({ count });
  }

  async getDateRange() {
    const { client } = this.state;
    await client.search({
      index: 'tweets_1od5',
      body: {
        aggs: {
          min_date: {
            min: {
              field: 'date',
              format: 'yyyy-MM-dd',
            },
          },
          max_date: {
            max: {
              field: 'date',
              format: 'yyyy-MM-dd',
            },
          },
        },
      },
    }).then((resp) => {
      console.log(resp);
      const { aggregations } = resp;
      const min_date = aggregations.min_date.value_as_string;
      const max_date = aggregations.max_date.value_as_string;
      this.setState({ min_date, max_date });
    }, (err) => {
      console.trace(err.message);
    });
  }

  fetchProjects() {
    console.log(this.props);
    // const fb = firebase.initializeApp(config);
    // const projectsRef = fb.db.ref('Projects/');
    // projectsRef.on('value', (snapshot) => {
    //   const projs = snapshot.val();
    //   console.log(projs);
    // });
  }

  connect() {
    const client = new Client({
      host: 'localhost:9200',
      log: 'trace',
    });
    client.ping({
      requestTimeout: 30000,
    }, (error) => {
      if (error) {
        console.error('elasticsearch cluster is down!');
      } else {
        console.log('All is well');
        // eslint-disable-next-line react/no-unused-state
        this.setState({ client }, this.getDocsCount.bind(this));
      }
    });
  }

  render() {
    const {
      count,
      min_date,
      max_date,
      projects,
    } = this.state;
    return (
      <GuestLayout>
        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <h4 className="title is-4">
          Dashboards
            </h4>
            <Grid
              width={320}
              gap={24}
            >
              {projects.map(item => Card(item))}
            </Grid>
          </div>
        </section>
      </GuestLayout>
    );
  }
}
export default withFirebase(Dashboards);
