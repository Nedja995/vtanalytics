/* eslint-disable max-len */
import FeaturesImage from '../resources/img/seo/features.png';

export default [
  {
    path: '/',
    exact: true,
    component: () => import('../components/home'),
    seo: {
      title: 'Home | VTAnalytics',
      description: 'OpenSource Analytics dashboard. Currently supports Twint to scrap tweets',
      image: FeaturesImage,
    },
  },
  {
    path: '/dashboards',
    exact: true,
    component: () => import('../components/Dashboards'),
    seo: {
      title: 'Dashboards | VTAnalytics',
      description: 'Browse available projects',
    },
  },
  {
    path: '/project',
    exact: true,
    component: () => import('../components/ProjectView'),
    seo: {
      title: 'Project | VTAnalytics',
      description: '',
    },
  },
  {
    path: '/startProject',
    exact: true,
    component: () => import('../components/StartProject'),
    seo: {
      title: 'StartProject | VTAnalytics',
      description: 'Make new project and start scrapping',
    },
  },
  {
    path: '/counter',
    exact: true,
    component: () => import('../components/Counter'),
    seo: {
      title: 'Counter | VTAnalytics',
      description: 'test redux',
    },
  },
  {
    path: '/editorVisual',
    exact: true,
    component: () => import('../components/EditorVisual'),
    seo: {
      title: 'Edit Visualization | VTAnalytics',
      description: 'Edit or make new visualization',
    },
  },
];
