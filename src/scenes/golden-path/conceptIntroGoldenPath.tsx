// IntroStranglerFig.ts
import {createIntroScene} from '../introductionToX';

const topics = [
  'Kubernetes',
  'CI/CD',
  'Trunk-Based Development',
  'DORA Metrics',
  'Event-Driven Architecture',
  'The Strangler Fig Pattern',
  'Golden Path',
];

export default createIntroScene(topics, 'Golden Path');
