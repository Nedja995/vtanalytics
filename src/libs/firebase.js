/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
import app from 'firebase/app';
import 'firebase/database';
import 'firebase/auth';
import uuidv4 from 'uuid/v4';
import { replaceAllSubstrings } from './utils';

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
const layoutsRef = databaseRef.child('Layouts');

export const fbFetchProjects = async () => {
  const resp = await projectsRef.once('value');
  const val = resp.val();
  // const projects = dictToArray(val);
  return val;
};

export const fbFetchLayouts = async () => {
  const resp = await layoutsRef.once('value');
  // console.log(resp);
  const val = resp.val();
  // console.log(val);
  // const layouts = dictToArray(val);
  return val;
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
  const charts = keys.map(v => Object.assign({}, val[v], { id: v }));
  return val;
};

export const fbUpdateProject = async (project) => {
  const {
    id,
    visualizations,
    layouts,
  } = project;
  const newData = {
    id,
    visualizations,
    layouts: JSON.parse(JSON.stringify(layouts)),
  };
  const res = await projectsRef.child(id).update({
    ...newData,
  });
  return res;
};


export const fbSaveProjectLayout = async (
  projectId,
  visualizations,
  layouts,
  layoutName,
) => {
  const newData = {
    id: projectId,
    visualizations,
    layouts: JSON.parse(JSON.stringify(layouts)),
    // layouts,
    layoutName,
  };
  await projectsRef.child(projectId).update({
    ...newData,
  });
  if (true) {
    return {
      success: true,
    };
  }
  return {
    success: false,
    error: `Saving projet layout failed!\n
            Firebase error`,
  };
};

export const fbSaveNewLayout = async (name, visualizations, layouts) => {
  const id = uuidv4();
  const obj = {
    name,
    visualizations,
    layouts,
  };
  const json = JSON.stringify(obj);
  console.log(json);
  // json = replaceAllSubstrings(json, ':0,', ':{"empty":"empty"},');
  console.log(json);
  const obj2 = JSON.parse(json);
  // json = replaceAllSubstrings(json, ':{"empty":"empty"}', ':{}');
  const res = await layoutsRef.child(id).set({
    ...obj2,
  });
  return res;
};

export const fbSaveVisualization = (id, visualizationSpec) => {
  visualizationSpec = {
    ...visualizationSpec,
    id,
  };
  let jsonText = JSON.stringify(visualizationSpec);
  // WORKAROUND FIREBASE EMPTY VALUES NOT SAVING
  // before saving
  // :{}  --->  :{"empty":"empty"}
  jsonText = replaceAllSubstrings(jsonText, '"$schema"', '"schema"');
  jsonText = replaceAllSubstrings(jsonText, ':{}', ':{"empty":"empty"}');
  const json = JSON.parse(jsonText);
  return chartsRef.child(id).set({
    ...json,
  });
};
