import {makeProject} from '@motion-canvas/core';
import {Code, LezerHighlighter} from '@motion-canvas/2d';
import {HighlightStyle} from '@codemirror/language';
import {tags} from '@lezer/highlight';
import {parser} from '@lezer/javascript';

// Catppuccin Mocha theme colors
const catppuccinMocha = HighlightStyle.define([
  {tag: tags.keyword, color: '#cba6f7'}, // Mauve
  {tag: tags.function(tags.variableName), color: '#89b4fa'}, // Blue
  {tag: tags.string, color: '#a6e3a1'}, // Green
  {tag: tags.comment, color: '#7f849c'}, // Overlay1
  {tag: tags.number, color: '#fab387'}, // Peach
  {tag: tags.operator, color: '#f5c2e7'}, // Pink
  {tag: tags.punctuation, color: '#cdd6f4'}, // Text
  {tag: tags.variableName, color: '#cdd6f4'}, // Text
  {tag: tags.typeName, color: '#f38ba8'}, // Red
  {tag: tags.bool, color: '#f9e2af'}, // Yellow
  {tag: tags.null, color: '#f38ba8'}, // Red
  {tag: tags.className, color: '#fab387'}, // Peach
  {tag: tags.propertyName, color: '#a6e3a1'}, // Green
  {tag: tags.attributeName, color: '#f9e2af'}, // Yellow
  {tag: tags.namespace, color: '#f5c2e7'}, // Pink
  {tag: tags.macroName, color: '#f2cdcd'}, // Flamingo
  {tag: tags.labelName, color: '#f38ba8'}, // Red
  {tag: tags.tagName, color: '#89b4fa'}, // Blue
  {tag: tags.attributeValue, color: '#a6e3a1'}, // Green
  {tag: tags.meta, color: '#f5c2e7'}, // Pink
  {tag: tags.strong, color: '#cdd6f4', fontWeight: 'bold'}, // Text
  {tag: tags.emphasis, color: '#cdd6f4', fontStyle: 'italic'}, // Text
  {tag: tags.heading, color: '#f9e2af', fontWeight: 'bold'}, // Yellow
  {tag: tags.special(tags.variableName), color: '#f5c2e7'}, // Pink
  {tag: tags.constant(tags.variableName), color: '#f38ba8'}, // Red
  {tag: tags.definition(tags.variableName), color: '#89b4fa'}, // Blue
  {tag: tags.local(tags.variableName), color: '#cdd6f4'}, // Text
  {tag: tags.self, color: '#f38ba8'}, // Red
  {tag: tags.atom, color: '#f38ba8'}, // Red
  {tag: tags.unit, color: '#fab387'}, // Peach
]);

// Configure Code component with Catppuccin theme
Code.defaultHighlighter = new LezerHighlighter(
  parser.configure({
    dialect: 'jsx ts',
  }),
  catppuccinMocha
);

// Test project - includes coolstuff animations for testing
import textTransitions from './scenes/coolstuff/textTransitions?scene';
import shapeTransitions from './scenes/coolstuff/shapeTransitions?scene';
import pathAnimations from './scenes/coolstuff/pathAnimations?scene';
import textChanges from './scenes/coolstuff/textChanges?scene';
import codeExtraction from './scenes/coolstuff/codeExtraction?scene';
import chatgpt from './scenes/coolstuff/chatgpt?scene';
import highlightandlift from './scenes/coolstuff/highlightandlift?scene';
import diffanim from './scenes/coolstuff/diffanim?scene';
import split from './scenes/coolstuff/split?scene';
import conceptIntroGoldenPath from './scenes/golden-path/conceptIntroGoldenPath?scene';
import goldenPathIntro from './scenes/golden-path/goldenPathIntro?scene';

export default makeProject({
  scenes: [
    conceptIntroGoldenPath,
    goldenPathIntro,
  ],
});

