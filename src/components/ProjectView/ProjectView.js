import React from 'react';
import PropTypes from 'prop-types';
import { WidthProvider, Responsive } from 'react-grid-layout';
import GuestLayout from '../guest-layout';
import VizPlaceholder from '../VizPlaceholder';
import BarChart from '../viz/BarChart';
import BarChartUsers from '../viz/BarChartUsers';

function getFromLS(key) {
  let ls = {};
  if (global.localStorage) {
    try {
      ls = JSON.parse(global.localStorage.getItem('rgl-8')) || {};
    } catch (e) {
      /* Ignore */
    }
  }
  return ls[key];
}

const ResponsiveReactGridLayout = WidthProvider(Responsive);
const originalLayouts = getFromLS('layouts') || {};

function saveToLS(key, value) {
  if (global.localStorage) {
    global.localStorage.setItem(
      'rgl-8',
      JSON.stringify({
        [key]: value,
      }),
    );
  }
}


class ProjectView extends React.Component {
  static defaultProps = {
    location: { state: undefined },
  };

  constructor(props) {
    super(props);
    this.state = {
      layouts: JSON.parse(JSON.stringify(originalLayouts)),
    };
    // console.log(this.props);
  }


  onLayoutChange(layout, layouts) {
    saveToLS('layouts', layouts);
    this.setState({ layouts });
  }

  handleHover = (...args) => {
    // console.log(args);
  };

  resetLayout() {
    this.setState({ layouts: {} });
  }


  render() {
    const {
      layouts,
    } = this.state;
    const { location } = this.props;
    const { state } = location;
    const {
      name,
      description,
    } = state;


    return (
      <GuestLayout>
        <section className="m-t-lg">
          <h4 className="title is-4">
            Project:
            {' '}
            { name }
          </h4>
          <div className="full-container">
            <ResponsiveReactGridLayout
              className="layout"
              cols={{
                lg: 12, md: 10, sm: 6, xs: 4, xxs: 2,
              }}
              rowHeight={80}
              layouts={layouts}
              onLayoutChange={(layout, layouts) => this.onLayoutChange(layout, layouts)
          }
            >
              <VizPlaceholder
                key="1"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 0, minW: 2, minH: 3,
                }}
              >
                <BarChartUsers />
                {/* <BarChart onSignalHover={this.handleHover} width={200} height={200} /> */}
              </VizPlaceholder>
              <VizPlaceholder
                key="2"
                data-grid={{
                  w: 5, h: 4, x: 5, y: 0, minW: 2, minH: 3,
                }}
              >
                <BarChart data={[12, 5, 6, 6, 9, 10]} />
              </VizPlaceholder>
              <VizPlaceholder
                key="3"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 4, minW: 2, minH: 3,
                }}
              >
                <BarChart data={[12, 5, 6, 6, 9, 10]} />
              </VizPlaceholder>
              <VizPlaceholder
                key="41"
                data-grid={{
                  w: 5, h: 4, x: 5, y: 4, minW: 2, minH: 3,
                }}
              >
                <BarChart data={[12, 5, 6, 6, 9, 10]} />
              </VizPlaceholder>
              <VizPlaceholder
                key="5"
                data-grid={{
                  w: 5, h: 4, x: 0, y: 8, minW: 2, minH: 3,
                }}
              >
                <BarChart data={[12, 5, 6, 6, 9, 10]} />
              </VizPlaceholder>
            </ResponsiveReactGridLayout>
          </div>
        </section>
      </GuestLayout>
    );
  }
}
ProjectView.propTypes = {
  // name: PropTypes.string.isRequired,
  // description: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  location: PropTypes.object,
};
export default ProjectView;
