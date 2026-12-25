
import { stateData } from '../stateData';

// Type definition for heritage sites
export type HeritageSite = {
  name: string;
  location: string;
  description: string;
  stateName: string;
  stateId: string;
  image: string;
};

// Default image for heritage sites
const defaultHeritageSiteImage = "https://www.shutterstock.com/shutterstock/photos/330924773/display_1500/stock-photo-place-word-330924773.jpg";

// Transform heritage sites from state data and ensure each has an image property
export const heritageSites: HeritageSite[] = stateData.flatMap(state => 
  state.heritage?.sites?.map(site => ({
    ...site,
    stateName: state.name,
    stateId: state.id,
    // Add the image property with a default if it doesn't exist in the source data
    image: site.image || defaultHeritageSiteImage
  })) || []
);
