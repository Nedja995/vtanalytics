/* eslint-disable max-len */
import FeaturesImage from '../resources/img/seo/features.png';
import SkeletonLoading from '../resources/img/seo/skeleton-loading.png';
import skeleton from '../components/skeleton';
import keywords from './keywords';
import { getProjects, getProjectByName } from '../libs/firebase-rest';
import { fbFetchProjects, fbFetchProjectByName } from '../libs/firebase';
import Projects from '../components/Projects';

export default [
  {
    path: '/',
    exact: true,
    component: () => import('../components/home'),
    seo: {
      // title: 'Home | VEDashboard',
      // description: 'Elasticsearch Vega Dashboard',
      image: FeaturesImage,
    },
  },
  {
    path: '/projects',
    exact: true,
    component: () => import('../components/Projects'),
    skeleton: Projects,
    seo: {
      title: 'Projects | VEDashboard',
      description: 'Browse available projects.',
      // image: FeaturesImage,
    },

    loadData: async ({ match, updateSeo }) => {
      // const projects = await getProjects();
      const projectsDict = await fbFetchProjects();
      const projects = Object.keys(projectsDict).map(id => ({ ...projectsDict[id], id }));
      const names = projects.map(p => p.name);
      updateSeo({
        keywords: [
          ...keywords,
          ...names,
        ],
      });
      return projects;
    },
  },
  {
    path: '/projects/:name',
    exact: true,
    component: () => import('../components/Workspace'),
    skeleton,
    seo: {
      title: 'Project | VEDashboard',
      description: '',
      // image: SkeletonLoading,
    },
    loadData: async ({ match, updateSeo }) => {
      const { params } = match;
      const project = await getProjectByName(params.name);
      // const project = await fbFetchProjectByName(params.name);
      // console.log(project2);
      if (project) {
        project.description = project.description || '';
        updateSeo({
          title: project.name,
          description: `${project.layoutName}\n
                        ${project.description}`,
          keywords: [
            ...project.description.split(' '),
            ...keywords,
            project.name,
          ],
        });
        return project;
      }
    },
  },
  {
    path: '/startProject',
    exact: true,
    component: () => import('../components/StartProject'),
    seo: {
      title: 'Start Project | VEDashboard',
      description: 'Make new project and start scrapping',
    },
  },
  {
    path: '/editorVisual',
    exact: true,
    component: () => import('../components/EditorVisual'),
    seo: {
      title: 'Edit Visualization | VEDashboard',
      description: 'Edit or make new visualization',
    },
  },
  {
    path: '/project/new',
    exact: true,
    component: () => import('../containers/NewProject'),
    seo: {
      title: 'New Project | VEDashboard',
      description: 'Make new project in VEDDashbaord',
    },
  },
];
