// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Modules',
      items: [
        {
          type: 'category',
          label: 'Module 1: Introduction to Physical AI',
          items: [
            'chapters/modules/module-01-introduction-to-physical-ai/lesson-01/intro',
            'chapters/modules/module-01-introduction-to-physical-ai/lesson-02/intro',
            'chapters/modules/module-01-introduction-to-physical-ai/lesson-03/intro'
          ],
        },
        {
          type: 'category',
          label: 'Module 2: Embodied Intelligence',
          items: [
            'chapters/modules/module-02-embodied-intelligence/lesson-01/intro',
            'chapters/modules/module-02-embodied-intelligence/lesson-02/intro',
            'chapters/modules/module-02-embodied-intelligence/lesson-03/intro'
          ],
        },
        {
          type: 'category',
          label: 'Module 3: Robotic Nervous Systems',
          items: [
            'chapters/modules/module-03-robotic-nervous-systems/lesson-01/intro',
            'chapters/modules/module-03-robotic-nervous-systems/lesson-02/intro',
            'chapters/modules/module-03-robotic-nervous-systems/lesson-03/intro'
          ],
        },
        {
          type: 'category',
          label: 'Module 4: Perception and Control',
          items: [
            'chapters/modules/module-04-perception-and-control/lesson-01/intro',
            'chapters/modules/module-04-perception-and-control/lesson-02/intro',
            'chapters/modules/module-04-perception-and-control/lesson-03/intro'
          ],
        },
        {
          type: 'category',
          label: 'Module 5: Advanced Topics',
          items: [
            'chapters/modules/module-05-advanced-topics/lesson-01/intro',
            'chapters/modules/module-05-advanced-topics/lesson-02/intro',
            'chapters/modules/module-05-advanced-topics/lesson-03/intro'
          ],
        },
      ],
    },
  ],
};

module.exports = sidebars;