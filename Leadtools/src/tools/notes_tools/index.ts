import { registerTools } from '@/lib/tools/registry';
import { notes_toolsStarterDefinition } from './notes-tools-starter.definition';
import { onlineNotepadDefinition } from './online-notepad.definition';

export const notes_toolsTools = [
  notes_toolsStarterDefinition,
  onlineNotepadDefinition,
];

registerTools(notes_toolsTools);

export {
  notes_toolsStarterDefinition,
  onlineNotepadDefinition,
};