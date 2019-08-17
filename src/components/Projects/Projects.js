/* eslint-disable camelcase */
import React from 'react';
import PropTypes from 'prop-types';
import Grid from 'react-css-grid';
import _ from 'lodash';
import { connect } from 'react-redux';
import GuestLayout from '../guest-layout';
import Card from './Card';
// import StartProject from '../StartProject';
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
  selectProjectsDidInvalidate,
} from '../../redux/reducers/projects';

const emptyFunction = () => { };

export default @connect((state, ownProp) => {
  // console.log(ownProp.loadedData);
  let projects = selectProjectsList(state);
  if (!projects || projects.length === 0) {
    projects = ownProp.loadedData;
  }
  // console.log(projects);
  return ({
    projects,
    isFetching: selectProjectsIsFetching(state),
    isActiveStartProjectModal: selectIsActiveStartProjectModal(state),
    didInvalidate: selectProjectsDidInvalidate(state),
  });
})
class Projects extends React.Component {
  static defaultProps = {
    dispatch: () => { },
    history: { push: () => { } },
    projects: [],
    isActiveStartProjectModal: false,
    isFetching: false,
    didInvalidate: false,
  };

  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    history: PropTypes.object,
    // eslint-disable-next-line react/forbid-prop-types
    projects: PropTypes.array,
    isActiveStartProjectModal: PropTypes.bool,
    isFetching: PropTypes.bool,
    didInvalidate: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {
    const { didInvalidate } = this.props;
    if (didInvalidate) {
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

  gotoNewProject = () => {
    const { history } = this.props;
    history.push({ pathname: '/project/new' });
  };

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
        {/* <StartProject
          isActive={isActiveStartProjectModal}
          onClose={this.onCloseStartProjectModal}
        /> */}

        <section className="m-t-lg">
          <div className="container p-l-md p-r-md">
            <div className="columns has-text-centered">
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
                  onClick={this.gotoNewProject}
                >
                  <i className="fas fa-folder-plus" />
                </button>
              </div>
            </div>
            {isFetching && <LoadingSpinner />}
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
