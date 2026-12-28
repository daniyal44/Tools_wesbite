# Conversion engine

`src/lib/conversion/engine.ts` is the shared, dependency-free conversion engine used by the unit converter and the temperature converter. It keeps unit definitions and arithmetic in one place so tools do not drift apart.

## Categories

| Category | ID | Base unit | Notes |
| --- | --- | --- | --- |
| Temperature | `temperature` | Celsius | Offset-based, not a linear factor |
| Length | `length` | metre | mm, cm, m, km, inch, foot, yard, mile, nautical mile |
| Weight | `weight` | kilogram | mg, g, kg, metric ton, oz, lb, stone, US ton |
| Area | `area` | square metre | mm², cm², m², km², inch², foot², yard², acre, hectare, mile² |
| Volume | `volume` | litre | mL, L, m³, tsp, tbsp, fl oz, cup, pint, quart, gallon (US/UK) |
| Speed | `speed` | m/s | m/s, km/h, mph, knots, ft/s |
| Time | `time` | second | ms, seconds, minutes, hours, days, weeks, months, years |
| Pressure | `pressure` | pascal | Pa, kPa, bar, psi, atm, mmHg, inHg |
| Energy | `energy` | joule | J, kJ, cal, kcal, Wh, kWh, BTU, eV |
| Data Size | `data-size` | byte | bit, byte, decimal KB/MB/GB/TB/PB, binary KiB/MiB/GiB/TiB |

Temperature is handled separately because its units are offsets, not multiplicative factors. All other categories are linear relative to a base unit.

## API

```ts
import {
  convertValue,
  convertTemperature,
  convertAll,
  getCategory,
  getUnitIds,
} from '@/lib/conversion/engine';

convertValue(1, 'length', 'mile', 'm'); // 1609.344
convertTemperature(100, 'Celsius', 'Fahrenheit'); // 212
convertAll(0, 'temperature'); // [{ unit: 'Celsius', value: 0 }, ...]
getUnitIds('length'); // ['mm', 'cm', 'm', ...]
```

- `convertValue` returns `null` for an unknown category/unit or a non-finite input.
- `convertTemperature` validates nothing itself; use it only with `Celsius`, `Fahrenheit` or `Kelvin`.
- `convertAll` converts a value into every unit of a category using the first unit as the source.
- The engine returns numbers and performs no rounding or formatting. Formatting belongs in the UI or the PDF/CSV layer.

## Behaviour and limits

- Time uses average units: month = 2629948.8 s, year = 31557600 s (365.25 days).
- Data size distinguishes decimal (KB = 1000 bytes) from binary (KiB = 1024 bytes) units.
- Compound units (speed, density, flow) are not supported; speed is a simple base conversion only.
- Currency and live rates are out of scope: conversions are fixed definitions, not market data.
- No rounding is applied, so very small values can show floating-point artifacts; the UI formats output.

## Tests

`tests/conversion.test.mts` covers exact factors, US/UK volume separation, temperature scales, decimal/binary data units, invalid inputs, and unit listings. Run with `npm test` (29 tests total including language and accounting suites).
