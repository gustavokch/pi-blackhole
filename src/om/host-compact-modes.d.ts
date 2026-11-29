/**
 * omp's compaction-mode table. omp maps the `@earendil-works` scope onto its
 * own `@oh-my-pi/pi-coding-agent`, whose internal paths extensions may import;
 * Pi exports no such subpath, so this resolves only on omp.
 */
declare module "@earendil-works/pi-coding-agent/session/compact-modes" {
  export const COMPACT_MODES: unknown;
}
