export const es = {
  index: async (_index: string, _doc: any) => true,
  search: async (_index: string, _query: any) => ({ hits: [] })
};
