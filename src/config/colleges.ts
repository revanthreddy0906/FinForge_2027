export interface College {
  /** Stable id stored with a solved case. Never change one that is in use. */
  id: string;
  name: string;
}

/**
 * Colleges on the vault's board, A to Z.
 * TODO: draft list of Telangana engineering colleges, for the preview only. Replace it with the
 * organizers' own list of the 50 colleges before this goes live.
 */
export const colleges: readonly College[] = [
  { id: "bits-hyderabad", name: "BITS Pilani, Hyderabad Campus" },
  { id: "bvrit", name: "BVRIT Narsapur" },
  { id: "bvrith", name: "BVRIT Hyderabad" },
  { id: "cbit", name: "CBIT" },
  { id: "cmrcet", name: "CMR College of Engineering & Technology" },
  { id: "cvr", name: "CVR College of Engineering" },
  { id: "griet", name: "GRIET" },
  { id: "iare", name: "Institute of Aeronautical Engineering" },
  { id: "iiit-hyderabad", name: "IIIT Hyderabad" },
  { id: "iit-hyderabad", name: "IIT Hyderabad" },
  { id: "jntuh", name: "JNTUH College of Engineering" },
  { id: "kmit", name: "KMIT" },
  { id: "mahindra", name: "Mahindra University" },
  { id: "mgit", name: "MGIT" },
  { id: "mlrit", name: "MLRIT" },
  { id: "mvsr", name: "MVSR Engineering College" },
  { id: "nit-warangal", name: "NIT Warangal" },
  { id: "ou", name: "Osmania University College of Engineering" },
  { id: "snist", name: "Sreenidhi Institute of Science & Technology" },
  { id: "vasavi", name: "Vasavi College of Engineering" },
  { id: "vnrvjiet", name: "VNR VJIET" },
  { id: "other", name: "Another college" },
];

const names = new Map(colleges.map((c) => [c.id, c.name]));

export function collegeName(id: string): string | undefined {
  return names.get(id);
}
