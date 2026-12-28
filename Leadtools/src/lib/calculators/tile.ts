export interface TileInput {
  roomLength: number;
  roomWidth: number;
  tileLength: number;
  tileWidth: number;
  wastagePercent: number;
}

export interface TileResult {
  roomAreaSquareMetres: number;
  tileAreaSquareMetres: number;
  exactTiles: number;
  tilesRequired: number;
  formula: string;
}

export function calculateTiles(input: TileInput): TileResult | null {
  const values = [
    input.roomLength,
    input.roomWidth,
    input.tileLength,
    input.tileWidth,
    input.wastagePercent,
  ];
  if (!values.every((value) => Number.isFinite(value))) return null;
  if (input.roomLength <= 0 || input.roomWidth <= 0) return null;
  if (input.tileLength <= 0 || input.tileWidth <= 0) return null;
  if (input.wastagePercent < 0 || input.wastagePercent > 100) return null;

  const roomArea = input.roomLength * input.roomWidth;
  const tileArea = input.tileLength * input.tileWidth;
  const exactTiles = roomArea / tileArea;
  const tilesRequired = Math.ceil(exactTiles * (1 + input.wastagePercent / 100));

  return {
    roomAreaSquareMetres: roomArea,
    tileAreaSquareMetres: tileArea,
    exactTiles,
    tilesRequired,
    formula:
      'Tiles = ceil((room length × room width) ÷ (tile length × tile width) × (1 + wastage))',
  };
}
