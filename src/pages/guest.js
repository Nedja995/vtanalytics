/* eslint-disable max-len */
// import fetch from 'universal-fetch';
// import skeleton from '../components/skeleton';
import FeaturesImage from '../resources/img/seo/features.png';
// import CSSGlobalLocalImage from '../resources/img/seo/css-global-local.png';
// import SkeletonImage from '../resources/img/seo/skeleton-loading.png';
// import ImageOptimizationImage from '../resources/img/seo/image-optimization.png';

export default [
  {
    path: '/',
    exact: true,
    component: () => import('../components/home'),
    seo: {
      title: 'Home | VTAnalytics',
      description: 'Feature set offered by ReactPWA with pluggable @pawjs plugins. ReactPWA is highly customizable and once can achieve anything as it is extendable',
      image: FeaturesImage,
    },
  },
  {
    path: '/dashboards',
    exact: true,
    component: () => import('../components/Dashboards'),
    seo: {
      title: 'Dashboards | VTAnalytics',
      description: 'Be a part of larger family. Get involved with us and support our project ReactPWA',
    },
  },
  {
    path: '/chart',
    exact: true,
    component: () => import('../components/chart'),
    seo: {
      title: 'Chart | VTAnalytics',
      description: 'Be a part of larger family. Get involved with us and support our project ReactPWA',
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
      description: '',
    },
  },
];
