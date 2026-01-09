import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/hackathon-book/__docusaurus/debug',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug', '7d6'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/config',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/config', '91c'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/content',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/content', '5bc'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/globalData', 'a26'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/metadata', '613'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/registry',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/registry', '4ce'),
    exact: true
  },
  {
    path: '/hackathon-book/__docusaurus/debug/routes',
    component: ComponentCreator('/hackathon-book/__docusaurus/debug/routes', '388'),
    exact: true
  },
  {
    path: '/hackathon-book/blog',
    component: ComponentCreator('/hackathon-book/blog', '156'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/2025/01/01/welcome',
    component: ComponentCreator('/hackathon-book/blog/2025/01/01/welcome', '270'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/archive',
    component: ComponentCreator('/hackathon-book/blog/archive', 'a1d'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/tags',
    component: ComponentCreator('/hackathon-book/blog/tags', 'f4f'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/tags/physical-ai',
    component: ComponentCreator('/hackathon-book/blog/tags/physical-ai', 'e48'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/tags/robotics',
    component: ComponentCreator('/hackathon-book/blog/tags/robotics', '45e'),
    exact: true
  },
  {
    path: '/hackathon-book/blog/tags/textbook',
    component: ComponentCreator('/hackathon-book/blog/tags/textbook', '40f'),
    exact: true
  },
  {
    path: '/hackathon-book/chatbot',
    component: ComponentCreator('/hackathon-book/chatbot', 'bc8'),
    exact: true
  },
  {
    path: '/hackathon-book/docs',
    component: ComponentCreator('/hackathon-book/docs', 'b29'),
    routes: [
      {
        path: '/hackathon-book/docs',
        component: ComponentCreator('/hackathon-book/docs', 'b92'),
        routes: [
          {
            path: '/hackathon-book/docs',
            component: ComponentCreator('/hackathon-book/docs', '0da'),
            routes: [
              {
                path: '/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-01/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-01/intro', '1c6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-02/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-02/intro', 'd37'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-03/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-01-introduction-to-physical-ai/lesson-03/intro', '84a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-01/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-01/intro', '8cf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-02/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-02/intro', '49f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-03/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-02-embodied-intelligence/lesson-03/intro', '571'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-01/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-01/intro', '03f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-02/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-02/intro', '371'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-03/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-03-robotic-nervous-systems/lesson-03/intro', '226'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-01/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-01/intro', 'b88'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-02/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-02/intro', 'dc7'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-03/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-04-perception-and-control/lesson-03/intro', '2e4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-01/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-01/intro', '08a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-02/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-02/intro', '9eb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-03/intro',
                component: ComponentCreator('/hackathon-book/docs/chapters/modules/module-05-advanced-topics/lesson-03/intro', 'a4e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathon-book/docs/intro',
                component: ComponentCreator('/hackathon-book/docs/intro', '07d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/hackathon-book/',
    component: ComponentCreator('/hackathon-book/', '278'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
