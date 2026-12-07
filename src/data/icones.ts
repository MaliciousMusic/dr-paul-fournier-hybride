// which icon goes with which practice
export const ICONE_PRATIQUE: Record<string, string> = {
  implants: 'implant', 'regeneration-osseuse': 'os', 'reconstruction-complete': 'reconstruction', 'dents-de-sagesse': 'sagesse',
  'chirurgie-plastique-parodontale': 'gencive', 'repositionnement-levre-superieure': 'levres', 'anesthesie-generale': 'sommeil', 'impression-3d': 'cube',
};
// two temperatures: the technical treatments (cold, navy/lagoon) and those about comfort and appearance (warm side of the palette)
export const FAMILLE: Record<string, 'froid' | 'chaud'> = {
  implants: 'froid', 'regeneration-osseuse': 'froid', 'reconstruction-complete': 'froid', 'impression-3d': 'froid',
  'dents-de-sagesse': 'chaud', 'chirurgie-plastique-parodontale': 'chaud', 'repositionnement-levre-superieure': 'chaud', 'anesthesie-generale': 'chaud',
};
