/* eslint-disable camelcase */
import React from 'react';
// import { Client } from 'elasticsearch';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import _ from 'lodash';
import { connect } from 'react-redux';
import classNames from 'classnames';
// import { withElasticSearch } from '../ElasticSearch';
// import { withFirebase } from '../Firebase';
import GuestLayout from '../guest-layout';
// import BarChart from '../viz/BarChart';
import Card from './Card';
import StartProject from '../StartProject';

import {
  updateProject, fetchProjects, fetchProjectsStats, invalidateProjects,
} from './actions';
// const sleep = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));


class Dashboards extends React.Component {
  static defaultProps = {
    dispatch: () => { },
    projects: [],
  };

  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    projects: PropTypes.array,
  };

  constructor(props) {
    super(props);
    this.state = {
      // projects: props.projects || [],
      isActiveStartProjectModal: false,
    };
  }

  componentDidMount() {
    const { dispatch } = this.props;
    // dispatch(fetchProjects())
    //   .then(projs => dispatch(fetchProjectsStats(projs)));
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

  onRefreshProjects = () => {
    const { dispatch } = this.props;
    // dispatch(invalidateProjects());
    dispatch(fetchProjects())
      .then(projs => dispatch(fetchProjectsStats(projs)));
  }

  render() {
    const {
      // projects,
      isActiveStartProjectModal,
    } = this.state;
    const { projects } = this.props;
    return (
      <GuestLayout>
        <StartProject
          isActive={isActiveStartProjectModal}
          onClose={this.onCloseStartProjectModal}
        />
        <button type="button" className="button" onClick={() => this.onRefreshProjects()}>
        Refresh
        </button>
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

// const mapStateToProps = ({ projects }) => {
//   return {
//     projects,
//   };
// };

// export default connect(mapStateToProps, actions)(ToDoList);

export default connect(state => ({
  projects: _.get(state.dashboards, 'projects', []),
}))(
  // withElasticSearch(
  // withFirebase(
  Dashboards,
  // ),
// )
);
