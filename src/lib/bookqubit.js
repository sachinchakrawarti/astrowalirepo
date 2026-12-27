// The one BookQubit this site is connected to: the app menu, the footer, the other apps' logos and the "part of" line all
// read it from here. To connect to another one, change this address.
export const BQ_ORIGIN = "https://bookqubit-dev.sachinchakrawarti03.workers.dev";
export const BQ_HOST = new URL(BQ_ORIGIN).hostname;
export const BQ_HOME = `${BQ_ORIGIN}/en`;
