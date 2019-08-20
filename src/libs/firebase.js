/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
import app from 'firebase/app';
import 'firebase/database';
import 'firebase/auth';
import uuidv4 from 'uuid/v4';
import { async } from 'q';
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


export const fbLogin = async (email, password) => {
  try {
    const result = await app.auth().signInWithEmailAndPassword(email, password);
    // console.log(result);
    const jwt = await app.auth().currentUser.getIdToken();
    // console.log(result2);
    // .then(function(idToken) {
    //   // Send token to your backend via HTTPS
    //   // ...
    // }).catch(function(error) {
    //   // Handle error
    // });
    return {
      success: true,
      user: {
        email: result.user.email,
        isVerified: result.user.emailVerified,
        displayName: result.user.displayName,
        refreshToken: result.user.refreshToken,
        jwt,
      },
    };
  } catch (err) {
    let ret = {
      success: false,
      error: `Login error.\n
      Code: ${err.code}\n
      Message: ${err.message}`,
    };
    console.log(err.message);
    if (err.code === 'auth/user-not-found') {
      ret = {
        ...ret,
        errorEmail: 'User not found.',
      };
    } else if (err.code === 'auth/wrong-password') {
      ret = {
        ...ret,
        errorPassword: 'Wrong password.',
      };
    }
    return ret;
  }
};

export const fbLogout = async () => {
  try {
    await app.auth().signOut();
  } catch (err) {
    return {
      success: false,
      error: `Logout error.\n
      Code: ${err.code}\n
      Message: ${err.message}`,
    };
  }
  return {
    success: true,
  };
};

export const fbFetchProjects = async () => {
  const resp = await projectsRef.once('value');
  const val = resp.val();
  // console.log(val);
  return val;
};

export const fbFetchProjectByName = async (name) => {
  console.log(`fbFetchProjectByName: ${name}`);
  const projects = await fbFetchProjects();
  const project = projects.find(p => p.name === name);
  // const resp = await projectsRef.orderByChild('name').equalTo(name).once('value');
  // console.log(resp);
  // const val = resp.val();
  // console.log(val);
  // const id = Object.keys(val)[0];
  // const project = {
  //   ...val[id],
  //   id,
  // };
  // console.log(project);
  return project;
};


export const fbFetchLayouts = async () => {
  const resp = await layoutsRef.once('value');
  const val = resp.val();
  return val;
};

export const fbFetchCharts = async () => {
  const resp = await chartsRef.once('value');
  const val = resp.val() || {};
  // WORKAROUND FIREBASE EMPTY VALUES NOT SAVING
  // on load from server
  // :{"empty":"empty"} ---> :{}
  // : "{}"  ----> : "{}"
  // let json = JSON.stringify(val);
  // json = replaceAllSubstrings(json, '"schema"', '"$schema"');
  // json = replaceAllSubstrings(json, ':{"empty":"empty"}', ':{}');
  // const keys = Object.keys(val);
  // const charts = keys.map(v => Object.assign({}, val[v], { id: v }));
  return val;
};

export const fbSaveProjectLayout = async (
  projectId,
  visualizations,
  layouts,
  layoutName,
) => {
  try {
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
    return {
      success: true,
    };
  } catch (err) {
    return {
      success: false,
      error: `Saving projet layout failed!\n
              Code: ${err.code}\n
              Message: ${err.message}`,
    };
  }
};

export const fbSaveNewProject = async ({
  name,
  description,
  elasticsearch,
  index_tweets,
  visualizations,
  layout,
  layoutName,
  progress,
}) => {
  try {
    const id = uuidv4();
    const obj = {
      id,
      name,
      description,
      elasticsearch,
      index_tweets,
      visualizations,
      layout,
      layoutName,
      progress,
    };
    // clean json
    const obj2 = JSON.parse(JSON.stringify(obj));
    await projectsRef.child(id).set({
      ...obj2,
    });
    return {
      success: true,
      project: obj,
    };
  } catch (err) {
    return {
      success: false,
      error: `Saving new project failed!\n
              Code: ${err.code}\n
              Message: ${err.message}`,
    };
  }
};

export const fbSaveNewLayout = async (name, visualizations, layouts) => {
  try {
    const id = uuidv4();
    const obj = {
      name,
      visualizations,
      layouts,
    };
    const json = JSON.stringify(obj);
    const obj2 = JSON.parse(json);
    await layoutsRef.child(id).set({
      ...obj2,
    });
    return {
      success: true,
    };
  } catch (err) {
    return {
      success: false,
      error: `Saving new layout failed!\n
              Code: ${err.code}\n
              Message: ${err.message}`,
    };
  }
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
