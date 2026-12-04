/* ============================================================
   NỘI DUNG RIÊNG THEO DOMAIN (versioned trong git) — sites/<domain>/content.json
   Domain vệ tinh có title / description / H1 / H2 / H3 / tagline riêng; domain chính không có file → giữ nguyên.

   File được nạp lúc build qua module ảo `virtual:qtopia-site-content` (vite.config.js chọn đúng file theo
   VITE_SITE_URL) → chỉ nội dung của domain đang build nằm trong bundle, chạy được cả bản client lẫn SSR/prerender.

   Shape:
     {
       "seo":      { "/vi-tri": { "title", "description", "h1"?, "ogTitle"?, "ogDescription"? } },
       "headings": { "<chuỗi tiêu đề gốc trong code>": "<chuỗi của domain này>" }
     }
   Thứ tự ưu tiên: sites/<domain>/content.json > CMS chung > mặc định trong code.
   - seo: đè sau cmsSeo trong src/seo/site-meta.js.
   - headings: khoá là chuỗi MẶC ĐỊNH trong code (so khớp sau khi gộp khoảng trắng). Với object đã đăng ký CMS
     (registerCms), so theo giá trị mặc định của đúng trường đó nên vẫn thắng khi CMS chung đã sửa chữ.
     Chỉ áp cho các trường tiêu đề (HEADING_KEYS; `text` chỉ khi khối là h2/h3) → không đụng đoạn văn.
   Tiêu đề viết thẳng trong JSX đi qua st('chuỗi gốc').
   ============================================================ */
import siteFile from 'virtual:qtopia-site-content'

export const siteContent = siteFile && typeof siteFile === 'object' ? siteFile : {}

const norm = (s) => String(s).replace(/[⁠ ]/g, ' ').replace(/\s+/g, ' ').trim()
const map = new Map(Object.entries(siteContent.headings || {}).map(([k, v]) => [norm(k), v]))

/** Tiêu đề theo domain: chuỗi gốc → chuỗi riêng (không có thì trả nguyên) */
export function st(s) {
  if (!map.size || typeof s !== 'string') return s
  const v = map.get(norm(s))
  return typeof v === 'string' && v ? v : s
}

/** SEO riêng của trang theo domain ({} nếu không có) */
export const siteSeo = (path) => siteContent.seo?.[path] || {}

const HEADING_KEYS = new Set(['label', 'lead', 'title', 'q', 'h1', 'slogan', 'heading', 'text'])

/**
 * Thay tiêu đề trong object dữ liệu (sửa tại chỗ). defaults: bản sao mặc định cùng cấu trúc (object đăng ký CMS)
 * — khi có, so khớp theo giá trị mặc định để nội dung domain thắng chữ CMS chung.
 */
export function applyHeadings(obj, defaults = obj, seen = new Set()) {
  if (!map.size || !obj || typeof obj !== 'object' || seen.has(obj)) return obj
  seen.add(obj)
  for (const key of Object.keys(obj)) {
    const cur = obj[key]
    const def = defaults && typeof defaults === 'object' ? defaults[key] : undefined
    if (typeof cur === 'string') {
      if (Array.isArray(obj) || !HEADING_KEYS.has(key)) continue
      if (key === 'text' && obj.t !== 'h2' && obj.t !== 'h3') continue
      const source = typeof def === 'string' ? def : cur
      const v = map.get(norm(source))
      if (typeof v === 'string' && v) obj[key] = v
    } else if (cur && typeof cur === 'object') {
      applyHeadings(cur, def && typeof def === 'object' ? def : cur, seen)
    }
  }
  return obj
}
