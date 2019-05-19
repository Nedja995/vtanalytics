/* eslint-disable camelcase */
import React from 'react';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import _ from 'lodash';
import { connect } from 'react-redux';
import classNames from 'classnames';
import GuestLayout from '../guest-layout';
import Card from './Card';
import StartProject from '../StartProject';

import {
  // updateProject,
  // fetchProjects,
  // fetchProjectsStats,
  // invalidateProjects,
  openNewProjectModal,
  closeNewProjectModal,
} from './actions';

import {
  fetchProjects,
  fetchProjectsStats,
} from '../../actions/data';
// const sleep = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

export default @connect(state => ({
  projects: _.get(state.data, 'metas', []),
  isActiveStartProjectModal: _.get(state.dashboards, 'newProjectModal', false),
}))
class Dashboards extends React.Component {
  static defaultProps = {
    dispatch: () => { },
    projects: [],
    isActiveStartProjectModal: false,
  };

  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    projects: PropTypes.array,
    isActiveStartProjectModal: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
      // projects: props.projects || [],

    };
  }

  componentDidMount() {
    const { projects } = this.props;
    if (projects.length === 0) {
      this.fetchProjects();
    }
  }


  onRemoveProject = (project) => {
    console.log('remove');
    console.log(project);
  }

  onOpenStartProjectModal = () => {
    const { dispatch } = this.props;
    dispatch(openNewProjectModal());
    // this.setState({ isActiveStartProjectModal: true });
  }

  onCloseStartProjectModal = () => {
    const { dispatch } = this.props;
    dispatch(closeNewProjectModal());
    // this.setState({ isActiveStartProjectModal: false });
  }

  fetchProjects = () => {
    const { dispatch } = this.props;
    dispatch(fetchProjects())
      // .then(projs => dispatch({ type: FETCH_PROJECTS_STATS, projects: projs }));
      .then(projs => dispatch(fetchProjectsStats(projs)));
  }

  render() {
    const {
      projects, isActiveStartProjectModal, history, dispatch,
    } = this.props;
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
                type="button"
                className="button has-text-centered is-primary"
                onClick={() => this.fetchProjects()}
              >
              Refresh
              </button>
              <div className="has-max-width-150" />
              <button
                className="button has-text-centered is-primary "
                type="button"
                onClick={this.onOpenStartProjectModal}
              >
                Start new Project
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
                    history={history}
                    dispatch={dispatch}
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
