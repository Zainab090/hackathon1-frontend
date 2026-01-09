import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './HomepageFeatures.module.css';

const FeatureList = [
  {
    title: 'Physical AI Concepts',
    description: (
      <>
        Learn the fundamentals of Physical AI, where digital intelligence meets physical embodiment.
        Understand how robots can interact with the real world through sensing, cognition, and actuation.
      </>
    ),
  },
  {
    title: 'Simulation-First Approach',
    description: (
      <>
        Master the simulation-to-real pipeline methodology. Develop and test algorithms in high-fidelity 
        simulators before deploying to physical hardware.
      </>
    ),
  },
  {
    title: 'Modern Robotics Stack',
    description: (
      <>
        Work with cutting-edge tools including ROS 2, NVIDIA Isaac, Gazebo, and Large Language Models 
        for robotic task planning and execution.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}