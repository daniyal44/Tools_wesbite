import { registerTools } from '@/lib/tools/registry';
import { music_toolsStarterDefinition } from './music-tools-starter.definition';
import { playlistDurationCalculatorDefinition } from './playlist-duration-calculator.definition';

export const music_toolsTools = [
  music_toolsStarterDefinition,
  playlistDurationCalculatorDefinition,
];

registerTools(music_toolsTools);

export {
  music_toolsStarterDefinition,
  playlistDurationCalculatorDefinition,
};