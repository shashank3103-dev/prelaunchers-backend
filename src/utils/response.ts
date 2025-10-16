export const ok = (data: any = {}, meta: any = {}) => ({ success: true, data, meta });
export const err = (message: string, meta: any = {}) => ({ success: false, error: message, meta });
