// Marks an element as editable in the CMS visual editor. Only used by the edit bridge; harmless otherwise.
export const ed = (collection: string, id?: string | number) => (id == null ? {} : { "data-cms": `${collection}:${id}` });
