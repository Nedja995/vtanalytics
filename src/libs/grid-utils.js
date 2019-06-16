/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */

const defaultItemProps = {
  w: 4, h: 4, x: 0, y: 0, i: '0', minW: 2, minH: 2, moved: false, static: false,
};
export const addItemToLayouts = (layouts, itemProps) => {
  console.log(layouts);
  const lg = layouts.lg || [];
  const md = layouts.md || [];
  const sm = layouts.sm || [];
  const xs = layouts.xs || [];
  const newItem = {
    ...defaultItemProps,
    ...itemProps,
  };
  lg.push(newItem);
  md.push(newItem);
  sm.push(newItem);
  xs.push(newItem);
  layouts = {
    lg, md, sm, xs,
  };
  return layouts;
};

export const replaceItemsIds = (layouts, newIdsList) => {
  if ('lg' in layouts) {
    Object.keys(layouts.lg).map((id, i) => {
      if (i >= newIdsList.length) {
        console.warn('Not enough newIdsList for lg layout');
      } else {
        layouts.lg[id].i = newIdsList[i];
      }
    });
  }
  if ('md' in layouts) {
    Object.keys(layouts.md).map((id, i) => {
      if (i >= newIdsList.length) {
        console.warn('Not enough newIdsList for md layout');
      } else {
        layouts.md[id].i = newIdsList[i];
      }
    });
  }
  if ('sm' in layouts) {
    Object.keys(layouts.sm).map((id, i) => {
      if (i >= newIdsList.length) {
        console.warn('Not enough newIdsList for sm layout');
      } else {
        layouts.sm[id].i = newIdsList[i];
      }
    });
  }
  if ('xs' in layouts) {
    Object.keys(layouts.xs).map((id, i) => {
      if (i >= newIdsList.length) {
        console.warn('Not enough newIdsList for xs layout');
      } else {
        layouts.xs[id].i = newIdsList[i];
      }
    });
  }
};
