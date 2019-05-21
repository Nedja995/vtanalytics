/* eslint-disable import/prefer-default-export */
import app from 'firebase/app';
import 'firebase/database';
import 'firebase/auth';
import uuidv4 from 'uuid/v4';
import { dictToArray, replaceAllSubstrings } from './utils';

const config = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
};

app.initializeApp(config);
const databaseRef = app.database().ref();
const projectsRef = databaseRef.child('Projects');
const chartsRef = databaseRef.child('Visualizations/Twitter');

export const fbFetchProjects = async () => {
  const resp = await projectsRef.once('value');
  const val = resp.val();
  const projects = dictToArray(val);
  return projects;
};

export const fbFetchCharts = async () => {
  const resp = await chartsRef.once('value');
  const val = resp.val() || {};
  // WORKAROUND FIREBASE EMPTY VALUES NOT SAVING
  // on load from server
  // :{"empty":"empty"} ---> :{}
  // : "{}"  ----> : "{}"
  let json = JSON.stringify(val);
  json = replaceAllSubstrings(json, '"schema"', '"$schema"');
  json = replaceAllSubstrings(json, ':{"empty":"empty"}', ':{}');
  const keys = Object.keys(val);
  const charts = keys.map(v => Object.assign({}, val[v], { uuid: v }));
  return charts;
};

export const fbUpdateProject = async (project) => {
  const {
    uuid,
    visualizations,
    layouts,
  } = project;
  const newData = {
    uuid,
    visualizations,
    layouts: JSON.parse(JSON.stringify(layouts)),
  };
  const res = await projectsRef.child(uuid).update({
    ...newData,
  });
  return res;
};

export const fbSaveVisualization = (visualizationSpec) => {
  let jsonText = JSON.stringify(visualizationSpec);
  // WORKAROUND FIREBASE EMPTY VALUES NOT SAVING
  // before saving
  // :{}  --->  :{"empty":"empty"}
  jsonText = replaceAllSubstrings(jsonText, '"$schema"', '"schema"');
  jsonText = replaceAllSubstrings(jsonText, ':{}', ':{"empty":"empty"}');
  const json = JSON.parse(jsonText);
  const uuid = uuidv4();
  return chartsRef.child(uuid).set({
    ...json,
  });
};
