// IntroStranglerFig.ts
import {createIntroScene} from './introductionToX';

const topics = [
  'Kubernetes',
  'CI/CD',
  'Trunk-Based Development',
  'DORA Metrics',
  'Event-Driven Architecture',
  'Golden Path',
  'The Strangler Fig Pattern',
];

export default createIntroScene(topics, 'The Strangler Fig Pattern');
