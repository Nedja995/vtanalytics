/* eslint-disable import/prefer-default-export */
import React, { Component } from 'react';
import BarChartUsers from '../viz/BarChartUsers';
import LineChartActivity from '../viz/LineChartActivity';
import WordCloud from '../viz/WordCloud';
import PieChartMedias from '../viz/PieChartMedias';
import DatetimeChart from '../viz/DatetimeChart';

export function createChart(item, esclient, esindex, addFilter, filters = [], refresh = false) {
  let filterUsername;
  let filterMedia;
  let filterHashtag;
  let filterDaterange;
  const foundFilterUname = filters.find(e => e.name === 'username');
  const foundFilterMedia = filters.find(e => e.name === 'media');
  const foundFilterHashtag = filters.find(e => e.name === 'hashtag');
  const foundFilterDaterange = filters.find(e => e.name === 'daterange');
  if (foundFilterUname !== undefined) { filterUsername = foundFilterUname.value; }
  if (foundFilterMedia !== undefined) { filterMedia = foundFilterMedia.value; }
  if (foundFilterHashtag !== undefined) { filterHashtag = foundFilterHashtag.value; }
  if (foundFilterDaterange !== undefined) { filterDaterange = foundFilterDaterange.value; }
  if (item.type === 'DatetimeChart') {
    return (
      <DatetimeChart
        elasticsearch={esclient}
        index={esindex}
        filterUsername={filterUsername}
        filterMedia={filterMedia}
        filterHashtag={filterHashtag}
        refresh={refresh}
            // filterDaterange={filterDaterange} this.addFilter({
        onFilter={(from, to) => {
          addFilter({
            name: 'daterange',
            value: [from, to],
          });
        }}
      />
    );
  }
  if (item.type === 'BarChartUsers') {
    return (
      <BarChartUsers
        elasticsearch={esclient}
        index={esindex}

        filterUsername={filterUsername}
        filterMedia={filterMedia}
        filterHashtag={filterHashtag}
        filterDaterange={filterDaterange}
        onFilter={(...args) => {
          if ('key' in args[1]) {
            // console.log(`Filter username ${args[1].key}`);
            addFilter({
              name: 'username',
              value: args[1].key,
            });
          }
        }}
      />
    );
  }
  if (item.type === 'LineChartActivity') {
    return (
      <LineChartActivity
        elasticsearch={esclient}
        index={esindex}
        filterUsername={filterUsername}
        filterMedia={filterMedia}
        filterHashtag={filterHashtag}
        filterDaterange={filterDaterange}
      />
    );
  }
  if (item.type === 'WordCloud') {
    return (
      <WordCloud
        elasticsearch={esclient}
        index={esindex}
        field={item.field}
        title={item.field}
        filterUsername={filterUsername}
        filterMedia={filterMedia}
        filterHashtag={filterHashtag}
        filterDaterange={filterDaterange}
        onFilter={(...args) => {
          if ('key' in args[1]) {
            // console.log(`Filter username ${args[1].key}`);
            addFilter({
              name: item.field,
              value: args[1].key,
            });
          }
        }}
      />
    );
  }
  if (item.type === 'PieChartMedias') {
    return (
      <PieChartMedias
        elasticsearch={esclient}
        index={esindex}
        filterUsername={filterUsername}
        filterHashtag={filterHashtag}
        filterDaterange={filterDaterange}
        onFilter={(...args) => {
          if ('key' in args[1]) {
            // console.log(`Filter username ${args[1].key}`);
            addFilter({
              name: 'media',
              value: args[1].key,
            });
          }
        }}
      />
    );
  }
}
