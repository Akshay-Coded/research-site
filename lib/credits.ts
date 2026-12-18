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
  perceptron: {
    src: "/images/plates/perceptron-mark-i.jpg",
    width: 1166,
    height: 930,
    alt: "The Mark I Perceptron: a wall of wired association units beside a camera on a tripod that fed it images.",
    credit: "The Mark I Perceptron, Rosenblatt's 1958 learning machine. Operator's manual, Cornell Aeronautical Laboratory. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png",
    licence: "Public domain",
  },
  eniac: {
    src: "/images/plates/eniac.jpg",
    width: 1920,
    height: 980,
    alt: "Two programmers setting switches and patch cables on the panels of ENIAC.",
    credit: "Programming ENIAC, c. 1946. U.S. Army photo. Public domain.",
    source: "https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC_(full_resolution).jpg",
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
