// IntroStranglerFig.ts
import {createIntroScene} from '../introductionToX';

const topics = [
  'OpenShift',
  'CI/CD',
  'Trunk-Based Development',
  'Tekton',
  'Event-Driven Architecture',
  'Golden Path',
  'Choreography',
];

export default createIntroScene(topics, 'Choreography');
