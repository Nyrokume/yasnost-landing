export const DOCS = "https://nyrokume.github.io/yasnost-docs/"
export const DEMO = DOCS + "console.html"
export const doc = (page: string) => DOCS + page
export const asset = (p: string) => import.meta.env.BASE_URL + p
