// Addresses outside the site that more than one part uses.
export const releases = 'https://github.com/amor1r00/night-root-releases';
/** The team's official account, never those of its members. */
export const instagram = 'https://www.instagram.com/nightroot.team/';
/** Where a reader reports a mistake on a page: the form of this repository, with the page already filled in. */
export const mistake = (path: string) => 'https://github.com/owl-root/owl-root.github.io/issues/new?template=page.yml&page=' + encodeURIComponent(path);
