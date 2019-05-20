import { WidthProvider, Responsive } from 'react-grid-layout';

function getFromLS(id, key) {
  console.log('get');
  console.log(global.localStorage);
  let ls = {};
  if (global.localStorage) {
    try {
      // ls = JSON.parse(global.localStorage.getItem('rgl-8')) || {};
      ls = JSON.parse(global.localStorage.getItem(id)) || {};
    } catch (e) {
      /* Ignore */
    }
  }
  return ls[key];
}

const ResponsiveReactGridLayout = WidthProvider(Responsive);
const localLayouts = id => getFromLS(id, 'layouts') || {};
const defaultLayouts = {
  lg: [{
    w: 12, h: 2, x: 0, y: 0, i: '0', minW: 2, minH: 2, moved: false, static: true,
  }, {
    w: 5, h: 6, x: 0, y: 2, i: '1', minW: 2, minH: 2, moved: false, static: false,
  }, {
    w: 7, h: 5, x: 5, y: 2, i: '2', minW: 2, minH: 2, moved: false, static: false,
  }, {
    w: 4, h: 5, x: 0, y: 14, i: '3', minW: 2, minH: 2, moved: false, static: false,
  }, {
    w: 4, h: 5, x: 0, y: 8, i: '4', minW: 2, minH: 2, moved: false, static: false,
  }, {
    w: 5, h: 7, x: 5, y: 7, i: '5', minW: 2, minH: 2, moved: false, static: false,
  }],
};

function saveToLS(id, key, value) {
  console.log('save');
  console.log(global.localStorage);
  if (global.localStorage) {
    global.localStorage.setItem(
      // 'rgl-8',
      id,
      JSON.stringify({
        [key]: value,
      }),
    );
  }
}
export default ResponsiveReactGridLayout;
export {
  localLayouts,
  saveToLS,
  defaultLayouts,
};
