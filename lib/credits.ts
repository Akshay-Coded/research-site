// Every image on the site that is not the author's own, with its source and
// licence. Pages show `credit`; the rest is the record (DESIGN.md, Images).

export interface Plate {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  source: string;
  licence: string;
}

export const plates = {
  nerveCells: {
    src: "/images/plates/cajal-nerve-cells.jpg",
    width: 1440,
    height: 1180,
    alt: "Ink drawing of nerve cells: dark cell bodies trailing long fibres through a dense tangle of branches.",
    credit: "Santiago Ramón y Cajal, nerve cells of the cerebellum, c. 1900. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Santiago_Ramon_y_Cajal_nerve_cells_in_the_brain.jpg",
    licence: "Public domain",
  },
  diatoms: {
    src: "/images/plates/haeckel-diatoms.jpg",
    width: 1872,
    height: 976,
    alt: "Engraved plate of diatoms: lattice-patterned single cells in rings, ovals and chains on a black ground.",
    credit: "Ernst Haeckel, Diatomea, from Kunstformen der Natur, 1904. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Haeckel_Diatomea.jpg",
    licence: "Public domain",
  },
} satisfies Record<string, Plate>;
