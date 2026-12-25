
import { getArtFormDetails } from './artformdata';

// Create a more structured format for art forms
export type ArtForm = {
  id: string;
  name: string;
  stateIds: string[];
  stateNames: string[];
  regionId: string;
  image: string;
  description: string;
  history: {
    started?: string;
    goldenPeriod?: string;
    currentStatus?: string;
  };
  additionalImages?: string[];
};

// Create unique art forms with associated states
export const artForms: ArtForm[] = [
  {
    ...getArtFormDetails("Kathputli"),
    stateIds: ["rajasthan", "delhi"],
    stateNames: ["Rajasthan", "Delhi"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Ghoomar"),
    stateIds: ["rajasthan"],
    stateNames: ["Rajasthan"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Kalbeliya"),
    stateIds: ["rajasthan"],
    stateNames: ["Rajasthan"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Kathakali"),
    stateIds: ["kerala"],
    stateNames: ["Kerala"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Mohiniyattam"),
    stateIds: ["kerala"],
    stateNames: ["Kerala"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Kalaripayattu"),
    stateIds: ["kerala"],
    stateNames: ["Kerala"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Bharatanatyam"),
    stateIds: ["tamil-nadu", "karnataka"],
    stateNames: ["Tamil Nadu", "Karnataka"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Carnatic Music"),
    stateIds: ["tamil-nadu", "karnataka", "kerala", "andhra-pradesh"],
    stateNames: ["Tamil Nadu", "Karnataka", "Kerala", "Andhra Pradesh"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Tanjore Paintings"),
    stateIds: ["tamil-nadu"],
    stateNames: ["Tamil Nadu"],
    regionId: "south-india"
  },
  {
    ...getArtFormDetails("Nati Dance"),
    stateIds: ["himachal-pradesh"],
    stateNames: ["Himachal Pradesh"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Thangka Paintings"),
    stateIds: ["himachal-pradesh", "ladakh", "sikkim"],
    stateNames: ["Himachal Pradesh", "Ladakh", "Sikkim"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Chamba Rumal"),
    stateIds: ["himachal-pradesh"],
    stateNames: ["Himachal Pradesh"],
    regionId: "north-india"
  },
  {
    ...getArtFormDetails("Fado Music"),
    stateIds: ["goa"],
    stateNames: ["Goa"],
    regionId: "west-india"
  },
  {
    ...getArtFormDetails("Goan Carnival"),
    stateIds: ["goa"],
    stateNames: ["Goa"],
    regionId: "west-india"
  },
  {
    ...getArtFormDetails("Traditional Pottery"),
    stateIds: ["gujarat", "rajasthan", "uttar-pradesh", "west-bengal", "tamil-nadu"],
    stateNames: ["Gujarat", "Rajasthan", "Uttar Pradesh", "West Bengal", "Tamil Nadu"],
    regionId: "all-india"
  }
];

// Function to get artforms by state
export const getArtFormsByState = (stateId: string): ArtForm[] => {
  return artForms.filter(art => art.stateIds.includes(stateId));
};
