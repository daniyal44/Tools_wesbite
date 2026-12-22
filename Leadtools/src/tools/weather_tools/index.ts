import { registerTools } from '@/lib/tools/registry';
import { weather_toolsStarterDefinition } from './weather-tools-starter.definition';
import { temperatureConverterDefinition } from './temperature-converter.definition';

export const weather_toolsTools = [
  weather_toolsStarterDefinition,
  temperatureConverterDefinition,
];

registerTools(weather_toolsTools);

export {
  weather_toolsStarterDefinition,
  temperatureConverterDefinition,
};