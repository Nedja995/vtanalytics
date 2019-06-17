/* eslint-disable camelcase */
import React from 'react';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import _ from 'lodash';
import { connect } from 'react-redux';
import GuestLayout from '../guest-layout';
import Card from './Card';
import StartProject from '../StartProject';
import LoadingSpinner from '../LoadingSpinner';

import {
  openNewProjectModal,
  closeNewProjectModal,
} from '../../redux/actions/ui-projects';

import {
  fetchLayouts,
} from '../../redux/actions/layouts';
import {
  // selectProjectsList,
  // selectProjectsIsFetching,
  // selectProjectsMeta,
  // selectIsFetchingMeta,
  selectIsActiveStartProjectModal,
} from '../../redux/reducers/ui-projects';
import {
  fetchProjects,
  fetchProjectsStats,
} from '../../redux/actions/projects';
import {
  selectProjectsList,
  selectProjectsIsFetching,
} from '../../redux/reducers/projects';

const emptyFunction = () => {};

export default @connect(state => ({
  projects: selectProjectsList(state),
  isFetching: selectProjectsIsFetching(state),
  isActiveStartProjectModal: selectIsActiveStartProjectModal(state),
}))
class Dashboards extends React.Component {
  static defaultProps = {
    dispatch: () => { },
    projects: [],
    isActiveStartProjectModal: false,
    isFetching: false,
  };

  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    projects: PropTypes.array,
    isActiveStartProjectModal: PropTypes.bool,
    isFetching: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {
    const { projects } = this.props;
    if (projects.length === 0) {
      this.dispatchFetchProjects();
    }
    // this.dispatchFetchLayouts();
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

  dispatchFetchProjects = () => {
    const { dispatch } = this.props;
    dispatch(fetchProjects())
      .then(projs => dispatch(fetchProjectsStats(projs)));
  }

  dispatchFetchLayouts = () => {
    const { dispatch } = this.props;
    dispatch(fetchLayouts());
  }

  render() {
    const {
      projects,
      isActiveStartProjectModal,
      history,
      dispatch,
      isFetching,
    } = this.props;
    return (
      <GuestLayout history={history}>
        <StartProject
          isActive={isActiveStartProjectModal}
          onClose={this.onCloseStartProjectModal}
        />

        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <div className="columns has-text-centered">
              {isFetching && <LoadingSpinner />}
              <h4 className="title is-5 column has-max-width-150">
                Projects
              </h4>
              <div className="buttons">
                <button
                  type="button"
                  title="Refresh"
                  className="button has-text-centered"
                  onClick={this.dispatchFetchProjects}
                >
                  <i className="fas fa-sync" />
                </button>


                <button
                  type="button"
                  title="New Project"
                  className="button has-text-centered"
                  onClick={this.onOpenStartProjectModal}
                >
                  <i className="fas fa-folder-plus" />
                </button>
              </div>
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
