export const pageSize = 12
export const projectSlug = (page: number) => page > 1 ? `projects/page/${page}` : 'projects'
export const projectPages = (count: number) =>
  Array.from({ length: Math.ceil(count / pageSize) }, (_, i) => i + 1)
