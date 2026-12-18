import type { InterestKey } from "./site";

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
  noteG: {
    src: "/images/plates/lovelace-note-g.jpg",
    width: 1920,
    height: 780,
    alt: "Ada Lovelace's table of operations for computing Bernoulli numbers on the Analytical Engine: columns of variables, operations and results.",
    credit: "Ada Lovelace, Note G: the first published program, for computing Bernoulli numbers, 1843. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Diagram_for_the_computation_of_Bernoulli_numbers.jpg",
    licence: "Public domain",
  },
  vortex: {
    src: "/images/plates/vortex-street.jpg",
    width: 800,
    height: 800,
    alt: "Satellite view of clouds curling into a chain of alternating vortices downwind of an island.",
    credit: "Von Kármán vortex street in clouds. NASA Landsat 7. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Vortex-street-1.jpg",
    licence: "Public domain",
  },
  quincunx: {
    src: "/images/plates/galton-quincunx.jpg",
    width: 640,
    height: 640,
    alt: "Engraving of Galton's quincunx: shot falling through rows of pins piles into a bell-shaped histogram.",
    credit: "Galton's quincunx, from Natural Inheritance, 1889. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Quincunx_(Galton_Box)_-_Galton_1889_diagram.png",
    licence: "Public domain",
  },
  neurons: {
    src: "/images/plates/cajal-neurons-square.jpg",
    width: 800,
    height: 800,
    alt: "Ink drawing of nerve cells: dark cell bodies trailing long fibres.",
    credit: "Santiago Ramón y Cajal, nerve cells of the cerebellum, c. 1900. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Santiago_Ramon_y_Cajal_nerve_cells_in_the_brain.jpg",
    licence: "Public domain",
  },
} satisfies Record<string, Plate>;

// One small square image per research field.
export const fieldPlates: Record<InterestKey, Plate> = {
  compbio: plates.neurons,
  sciml: plates.vortex,
  reliable: plates.quincunx,
};
