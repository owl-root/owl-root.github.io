// Where a reader reports a mistake on a page: the form of this repository, with the page already filled in.
export const mistake = (path: string) => 'https://github.com/owl-root/owl-root.github.io/issues/new?template=page.yml&page=' + encodeURIComponent(path);
