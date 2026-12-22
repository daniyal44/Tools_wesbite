import { registerTools } from '@/lib/tools/registry';
import { screen_recording_toolsStarterDefinition } from './screen-recording-tools-starter.definition';

export const screen_recording_toolsTools = [
  screen_recording_toolsStarterDefinition,
];

registerTools(screen_recording_toolsTools);

export {
  screen_recording_toolsStarterDefinition,
};
