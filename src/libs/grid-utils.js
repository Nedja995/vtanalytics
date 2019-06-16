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
