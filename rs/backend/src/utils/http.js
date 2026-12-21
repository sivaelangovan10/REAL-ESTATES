export const ok = (res, data = null, message) => res.json({ success: true, data, ...(message ? { message } : {}) });
export const pageResult = (res, data, page, limit, total) => res.json({ success:true, data, pagination:{ page, limit, total, totalPages:Math.ceil(total/limit) } });
export function asyncHandler(fn) { return (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next); }
export function escapeRegex(value = '') { return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
