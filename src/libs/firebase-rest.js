/* eslint-disable import/prefer-default-export */
import fetch from 'universal-fetch';

const { FIREBASE_DATABASE_URL } = process.env;

export const getProjects = async () => {
  const url = `${FIREBASE_DATABASE_URL}/Projects.json`;
  const projects = await fetch(url).then(response => response.json());
  const projectsList = Object.keys(projects).map(id => ({
    ...projects[id],
    id,
  }));
  return projectsList;
};

export const getProjectByName = async (name) => {
  const urlByName = `${FIREBASE_DATABASE_URL}/Projects.json?orderBy="name"&equalTo="${name}"`;
  // const urlById = `https://vtanalytics-2c894.firebaseio.com/Projects/${params.id}.json`;
  try {
    const projects = await fetch(urlByName).then(response => response.json());
    const project = projects[Object.keys(projects)[0]];
    return project;
  } catch (err) {
    console.log(`Cannot get project by name ${name}`);
    return undefined;
  }
};
