/* ============================================================
   LỚP dataLayer CHO GTM (đặc tả chung theo Palm River — palm-river-mkt/src/utils/gtm.js)
   Code site CHỈ window.dataLayer.push; GTM chuyển sang GA4 / Google Ads. Xem deploy/TRACKING-SETUP.md.
   Đồng thời gửi dashboard CMS qua src/cms/tracker.js (gom về MỘT chỗ ở đây, tracker không tự nghe click/section).

   Sự kiện:
     virtual_page_view  lần đầu vào trang + mỗi lần đổi route  { page_location, page_path, page_title, content_group }
     section_view       section hiện ≥ 40% (hoặc ≥ 40% chiều cao màn hình) trong ≥ 1 giây, 1 lần/section/trang { section_id }
     click_call         bấm a[href^="tel:"]                    { cta_location }
     click_zalo         bấm link zalo.me / zalo.vn             { cta_location }
     click_cta          bấm nút / link khác (trừ nút submit)   { cta_location, cta_text, link_url, outbound }
     popup_open         mở popup đăng ký / bảng giá            { form_type, cta_location }
     form_start         lần đầu focus vào ô của 1 form         { form_type }
     generate_lead      CHỈ khi endpoint lead trả thành công   { form_type, apartment_type, lead_source, transaction_id, user_data }
     web_vitals         LCP / INP / CLS người dùng thật        { metric_name, metric_value, metric_rating, metric_id }
   Giữ thêm (tương thích): scroll_depth { percent }, view_floorplan, select_floorplan_tower, select_payment_method.
   ?no_track=1 → localStorage no_track=1 → push { traffic_type: 'internal' } trước mọi sự kiện; ?no_track=0 gỡ.
   KHÔNG đẩy tên / email / SĐT thô; SĐT chỉ ở user_data.phone_number (E.164) cho Enhanced Conversions, xoá ngay sau.
   ============================================================ */
import { cmsPageView, cmsTrack } from '../cms/tracker'
import { getFirstTouch } from './utm'

const GTM_ID = import.meta.env?.VITE_GTM_ID || ''
// Mã GA4 riêng từng domain: VITE_GA4_ID trong sites/<domain>/site.env (trống = không gửi GA4).
export const GA4_ID = import.meta.env?.VITE_GA4_ID || ''
// gtag.js đã được nhúng trực tiếp trong <head> lúc build (vite.config.js) → không nạp lại lần 2.
const gtagInHead = () => typeof document !== 'undefined' && Boolean(GA4_ID) && Boolean(document.querySelector(`script[src*="gtag/js?id=${GA4_ID}"]`))

const NO_TRACK_KEY = 'no_track'
const SECTION_DWELL_MS = 1000

function dl() {
  window.dataLayer = window.dataLayer || []
  return window.dataLayer
}

/* Máy nội bộ: đánh dấu traffic_type=internal (GA4 lọc qua Data filter) — chạy 1 lần, trước sự kiện đầu tiên */
let internalChecked = false
function markInternalTraffic() {
  if (internalChecked) return
  internalChecked = true
  try {
    const q = new URLSearchParams(window.location.search).get(NO_TRACK_KEY)
    if (q === '1') localStorage.setItem(NO_TRACK_KEY, '1')
    if (q === '0') localStorage.removeItem(NO_TRACK_KEY)
    if (localStorage.getItem(NO_TRACK_KEY) === '1') dl().push({ traffic_type: 'internal' })
  } catch {
    /* storage bị chặn */
  }
}

/** Đẩy 1 sự kiện vào dataLayer. Không bao giờ ném lỗi. */
export function track(event, params = {}) {
  if (typeof window === 'undefined') return
  try {
    markInternalTraffic()
    // Domain không có GTM mà có gtag (GA4 gắn thẳng): gửi qua gtag (gtag cũng chỉ push vào dataLayer)
    if (!GTM_ID && window.gtag) window.gtag('event', event, params)
    else dl().push({ event, ...params })
  } catch {
    /* noop */
  }
}

const safeCms = (type, label) => {
  try {
    cmsTrack(type, label)
  } catch {
    /* tracker lỗi không ảnh hưởng trang */
  }
}

/* Nạp GTM sau khi trang rảnh để không chặn render (checklist 13: tải GTM không chặn render) */
export function loadGtm() {
  if (typeof window === 'undefined' || window.__qtopiaAnalytics) return
  window.__qtopiaAnalytics = true
  markInternalTraffic()
  if (!GTM_ID && gtagInHead()) return // gtag trong <head> đã tự cấu hình GA4 và gửi page_view đầu tiên
  if (!GTM_ID && !GA4_ID) return // domain chưa có mã GA4 → không nạp gì (sự kiện vẫn nằm trong dataLayer)
  // snippet GTM đã nằm sẵn trong <head> (chèn lúc build) → không nạp lần 2
  if (GTM_ID && [...document.scripts].some((x) => x.textContent.includes(`'${GTM_ID}'`))) return
  window.dataLayer = window.dataLayer || []
  if (!GTM_ID) {
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', GA4_ID, { send_page_view: false })
  }
  let loaded = false
  const run = () => {
    if (loaded) return
    loaded = true
    for (const event of ['pointerdown', 'keydown', 'scroll']) window.removeEventListener(event, run)
    const s = document.createElement('script')
    s.id = 'gtm-loader'
    s.async = true
    if (GTM_ID) window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    s.src = GTM_ID
      ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`
      : `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`
    document.head.appendChild(s)
  }
  for (const event of ['pointerdown', 'keydown', 'scroll']) window.addEventListener(event, run, { once: true, passive: true })
  // Sự kiện xếp hàng ngay trong dataLayer; script GA/GTM (~180 KB) chỉ tải khi người dùng tương tác
  // hoặc sau 10 giây kể từ khi trang tải xong — không tranh băng thông/main thread với LCP và TBT.
  const schedule = () => window.setTimeout(run, 10000)
  if (document.readyState === 'complete') schedule()
  else window.addEventListener('load', schedule, { once: true })
}

/** Nhóm nội dung GA4 theo route thực tế của site */
export function contentGroupOf(path) {
  const p = path.replace(/\/+$/, '') || '/'
  if (p === '/') return 'Trang chủ'
  if (p === '/tin-tuc') return 'Tin tức - danh sách'
  if (p.startsWith('/tin-tuc/')) return 'Tin tức - bài viết'
  if (p === '/cam-on') return 'Cảm ơn'
  return 'Khác'
}

/* virtual_page_view cho SPA (GTM gửi GA4 page_view). Domain dùng gtag trong <head> (không GTM) đã gửi page_view
   lần tải đầu → bỏ qua lần đầu để không đếm trùng. */
let firstPageView = true
export function trackPageView(path) {
  const skip = firstPageView && !GTM_ID && gtagInHead()
  firstPageView = false
  try {
    cmsPageView(path)
  } catch {
    /* noop */
  }
  if (skip) return
  // đợi <Seo> cập nhật document.title của route mới
  window.setTimeout(() => {
    track('virtual_page_view', {
      page_location: window.location.href,
      page_path: path,
      page_title: document.title,
      content_group: contentGroupOf(path),
    })
  }, 0)
}

export function trackWebVitals() {
  let active = true
  let timer = 0
  let idleId = 0
  let stopMetrics = () => {}

  const start = async () => {
    try {
      const { onCLS, onINP, onLCP } = await import('web-vitals')
      if (!active) return
      const report = ({ name, value, rating, id }) => {
        track('web_vitals', {
          metric_name: name,
          metric_value: Math.round(name === 'CLS' ? value * 1000 : value),
          metric_rating: rating,
          metric_id: id,
        })
      }
      const unsubscribe = [onCLS(report), onINP(report), onLCP(report)]
      stopMetrics = () => unsubscribe.forEach((stop) => typeof stop === 'function' && stop())
    } catch (error) {
      console.error('Failed to initialize Core Web Vitals reporting.', error)
    }
  }

  const schedule = () => {
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(start, { timeout: 5000 })
    } else {
      timer = window.setTimeout(start, 1000)
    }
  }

  if (document.readyState === 'complete') schedule()
  else window.addEventListener('load', schedule, { once: true })

  return () => {
    active = false
    window.removeEventListener('load', schedule)
    window.clearTimeout(timer)
    if (idleId) window.cancelIdleCallback(idleId)
    stopMetrics()
  }
}

/* ───────────── Vị trí CTA ───────────── */
/** [data-cta-location] gần nhất → form → header → footer → id section → other */
export function ctaLocationOf(el) {
  const tagged = el.closest?.('[data-cta-location]')
  if (tagged) return tagged.getAttribute('data-cta-location')
  if (el.closest?.('form')) return 'form'
  if (el.closest?.('header')) return 'header'
  if (el.closest?.('footer')) return 'footer'
  const section = el.closest?.('section[id]')
  return section ? section.id : 'other'
}

let lastCtaLocation = 'other'
let popupFormType = 'popup'

/** Gọi khi popup đăng ký được mở. from: nguồn mở (ContactPopup). Nút "Bảng giá" nổi / thanh dưới → bang-gia. */
export function trackPopupOpen(from = 'popup') {
  popupFormType = from === 'floating' || from === 'sticky_bar' ? 'bang-gia' : 'popup'
  const loc = from === 'popup_auto' ? 'auto' : lastCtaLocation
  track('popup_open', { form_type: popupFormType, cta_location: loc })
  safeCms('cta_click', `popup_open:${loc}`)
}

/** form_type chuẩn hoá: form trong popup → popup | bang-gia; form trên trang → vị trí form (vd. lien-he) */
export function formTypeOf(form) {
  if (form?.closest?.('dialog')) return popupFormType
  return form?.getAttribute?.('data-form-type') || 'section'
}

function onClick(ev) {
  try {
    const el = ev.target?.closest?.('a, button, [role="button"]')
    if (!el) return
    lastCtaLocation = ctaLocationOf(el)
    const href = el.getAttribute('href') || ''
    let event = ''
    if (/^tel:/i.test(href)) {
      event = 'click_call'
      track(event, { cta_location: lastCtaLocation })
    } else if (/zalo\.(me|vn)/i.test(href)) {
      event = 'click_zalo'
      track(event, { cta_location: lastCtaLocation })
    } else if (!(el.type === 'submit' && el.form)) {
      // nút submit form không tính — đã có form_start / generate_lead
      const text = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 100)
      let linkUrl = ''
      let outbound = false
      if (href && !href.startsWith('#') && !/^javascript:/i.test(href)) {
        try {
          const url = new URL(href, window.location.href)
          linkUrl = url.href.split('?')[0]
          outbound = url.hostname !== window.location.hostname
        } catch {
          /* noop */
        }
      }
      event = 'click_cta'
      track(event, { cta_location: lastCtaLocation, cta_text: text || '(không có chữ)', link_url: linkUrl, outbound: outbound ? 'yes' : 'no' })
    }
    if (event) safeCms('cta_click', `${event}:${lastCtaLocation}`)
  } catch {
    /* noop */
  }
}

const startedForms = new WeakSet()
function onFocusIn(ev) {
  try {
    const field = ev.target
    if (!field?.closest || !/^(INPUT|SELECT|TEXTAREA)$/.test(field.tagName)) return
    const form = field.closest('form')
    if (!form || startedForms.has(form)) return
    startedForms.add(form)
    const formType = formTypeOf(form)
    track('form_start', { form_type: formType })
    safeCms('form_start', formType)
  } catch {
    /* noop */
  }
}

/* Một listener cho mọi click + focus form (capture: chạy cả khi component dừng lan truyền) */
export function initDelegatedTracking() {
  markInternalTraffic()
  document.addEventListener('click', onClick, { capture: true, passive: true })
  document.addEventListener('focusin', onFocusIn, { capture: true, passive: true })
  return () => {
    document.removeEventListener('click', onClick, { capture: true })
    document.removeEventListener('focusin', onFocusIn, { capture: true })
  }
}

/* scroll_depth 25/50/75/90% — mỗi mốc một lần cho mỗi lần xem trang (giữ tương thích; GA4 dùng trigger Scroll Depth của GTM) */
export function trackScrollDepth() {
  const marks = [25, 50, 75, 90]
  const fired = new Set()
  let frame = 0
  const check = () => {
    frame = 0
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    if (max <= 0) return
    const pct = (window.scrollY / max) * 100
    marks.forEach((m) => {
      if (pct >= m && !fired.has(m)) {
        fired.add(m)
        track('scroll_depth', { percent: m })
      }
    })
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(check)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(frame)
  }
}

/* section_view: hiện ≥ 40% diện tích (section cao hơn màn hình: ≥ 40% chiều cao viewport) trong ≥ 1 giây.
   Mỗi section 1 lần / trang; section tải muộn (deferredSection) được quét lại bằng MutationObserver. */
export function trackSectionViews() {
  if (!('IntersectionObserver' in window)) return () => {}
  const path = window.location.pathname
  const seen = new Set()
  const timers = new Map()
  const observed = new WeakSet()
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id
        if (!id || seen.has(id)) return
        const visible = entry.isIntersecting && (entry.intersectionRatio >= 0.4 || entry.intersectionRect.height >= window.innerHeight * 0.4)
        if (visible && !timers.has(id)) {
          timers.set(
            id,
            window.setTimeout(() => {
              timers.delete(id)
              if (seen.has(id) || window.location.pathname !== path) return
              seen.add(id)
              track('section_view', { section_id: id })
              safeCms('section_view', id)
            }, SECTION_DWELL_MS),
          )
        } else if (!visible && timers.has(id)) {
          window.clearTimeout(timers.get(id))
          timers.delete(id)
        }
      })
    },
    { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
  )
  const observe = () =>
    document.querySelectorAll('main section[id]').forEach((s) => {
      if (observed.has(s)) return
      observed.add(s)
      io.observe(s)
    })
  observe()
  const mo = new MutationObserver(observe)
  mo.observe(document.getElementById('main') || document.body, { childList: true, subtree: true })
  return () => {
    io.disconnect()
    mo.disconnect()
    timers.forEach((t) => window.clearTimeout(t))
  }
}

/* ───────────── generate_lead ───────────── */

/** Số VN → E.164 (+84…). Trả "" nếu không hợp lệ. */
export function toE164(phone) {
  let d = String(phone || '').replace(/\D/g, '')
  if (!d) return ''
  if (d.startsWith('84')) d = d.slice(2)
  else if (d.startsWith('0')) d = d.slice(1)
  if (d.length < 8 || d.length > 10) return ''
  return `+84${d}`
}

function uuid() {
  try {
    if (crypto.randomUUID) return crypto.randomUUID()
  } catch {
    /* noop */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/** Nguồn lead: utm_source lần đầu → kênh của phiên (tracker CMS) → (direct) */
function leadSource() {
  const ft = getFirstTouch()
  if (ft.utm_source) return ft.utm_source
  try {
    const src = JSON.parse(sessionStorage.getItem('cms_src') || 'null')
    if (src?.channel) return src.channel
  } catch {
    /* noop */
  }
  return ft.referrer || '(direct)'
}

/**
 * Gọi SAU KHI endpoint lead trả thành công (src/components/LeadFormFields.jsx). Trang /cam-on KHÔNG bắn conversion.
 * transaction_id giúp Google Ads loại trùng; SĐT E.164 chỉ nằm trong user_data rồi bị xoá ngay.
 */
export function pushGenerateLead({ form, formLocation, apartmentType, phone, leadId }) {
  const formType = form ? formTypeOf(form) : formLocation || 'section'
  const phoneE164 = toE164(phone)
  track('generate_lead', {
    form_type: formType,
    form_location: formLocation, // tương thích sự kiện cũ
    apartment_type: apartmentType || '',
    lead_source: leadSource(),
    transaction_id: leadId ? String(leadId) : uuid(),
    user_data: phoneE164 ? { phone_number: phoneE164 } : undefined,
  })
  try {
    dl().push({ user_data: undefined })
  } catch {
    /* noop */
  }
  safeCms('lead', formType)
}
