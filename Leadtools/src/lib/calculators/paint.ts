export interface PaintInput {
  wallLength: number;
  wallHeight: number;
  wallCount: number;
  openingsArea: number;
  coats: number;
  coveragePerLitre: number;
  wastagePercent: number;
}

export interface PaintResult {
  grossAreaSquareMetres: number;
  openingsAreaSquareMetres: number;
  netAreaSquareMetres: number;
  paintPerCoatLitres: number;
  totalLitres: number;
  formula: string;
}

export function calculatePaint(input: PaintInput): PaintResult | null {
  const values = [
    input.wallLength,
    input.wallHeight,
    input.wallCount,
    input.openingsArea,
    input.coats,
    input.coveragePerLitre,
    input.wastagePercent,
  ];
  if (!values.every((value) => Number.isFinite(value))) return null;
  if (input.wallLength <= 0 || input.wallHeight <= 0 || input.wallCount <= 0) return null;
  if (input.openingsArea < 0 || input.coats <= 0 || input.coveragePerLitre <= 0) return null;
  if (input.wastagePercent < 0 || input.wastagePercent > 100) return null;

  const grossArea = input.wallLength * input.wallHeight * input.wallCount;
  const netArea = Math.max(0, grossArea - input.openingsArea) * (1 + input.wastagePercent / 100);
  const paintPerCoat = netArea / input.coveragePerLitre;
  const totalLitres = paintPerCoat * input.coats;

  return {
    grossAreaSquareMetres: grossArea,
    openingsAreaSquareMetres: input.openingsArea,
    netAreaSquareMetres: netArea,
    paintPerCoatLitres: paintPerCoat,
    totalLitres,
    formula:
      'Net area = (wall length × height × walls − openings) × (1 + wastage); ' +
      'paint = net area ÷ coverage per litre × coats',
  };
}
