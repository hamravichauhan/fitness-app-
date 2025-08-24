import { polygonToCells } from 'h3-js';

export type BBox = { north: number; south: number; east: number; west: number };

/**
 * Returns H3 cells within the bbox at resolution `res`.
 * NOTE: h3-js v4 expects [lat, lng] order.
 */
export function listCellsForBBox(b: BBox, res: number): string[] {
  const loop: [number, number][] = [
    [b.south, b.west], // [lat, lng]
    [b.north, b.west],
    [b.north, b.east],
    [b.south, b.east],
    [b.south, b.west], // close the loop
  ];
  return polygonToCells([loop], res);
}
