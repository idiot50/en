// Renders the shared sidebar + topbar.
function renderShell({ active, state }) {
  const au = (typeof window !== 'undefined') ? window.__authUser : null;
  const accountHtml = au
    ? `<a class="nav-link ${active==='profile'?'active':''}" id="nav-account" href="/profile"><span class="icon">👤</span><span>${au.name || 'Tài khoản'}</span></a>`
    : `<a class="nav-link ${active==='login'?'active':''}" id="nav-account" href="/login"><span class="icon">🔐</span><span>Đăng nhập</span></a>`;
  const sidebar = `
    <header class="m-head">
      <button type="button" class="m-burger" data-nav-toggle aria-label="Mở menu">☰</button>
      <a class="m-brand" href="/"><img src="/favicon.svg?v=8" alt=""/><span>TOEIC QUEST</span></a>
      <span class="m-stats"><span>🔥 ${state.streak}</span><span>⚡ ${state.xp}</span></span>
    </header>
    <div class="nav-backdrop" data-nav-close></div>
    <aside class="sidebar">
      <div class="brand-row">
        <a class="brand" href="/">
          <img src="/favicon.svg?v=8" alt="logo"/>
          <div>
            <h1>TOEIC QUEST</h1>
            <small>Learn &amp; Level Up</small>
          </div>
        </a>
        <button type="button" class="nav-collapse" data-nav-toggle title="Ẩn menu (mở rộng màn hình)" aria-label="Ẩn menu">«</button>
      </div>
      <a class="nav-link ${active==='home'?'active':''}" href="/">
        <span class="icon">🏠</span><span>Trang chủ</span>
      </a>
      <a class="nav-link ${active==='tests'?'active':''}" href="/tests">
        <span class="icon">🎯</span><span>Bài thi</span>
      </a>
      <a class="nav-link ${active==='exam'?'active':''}" href="/exam">
        <span class="icon">🏁</span><span>Thi thử như thật</span>
      </a>
      <a class="nav-link ${active==='quick'?'active':''}" href="/quick">
        <span class="icon">⚡</span><span>Kiểm tra nhanh</span>
      </a>
      <a class="nav-link ${active==='drill'?'active':''}" href="/drill">
        <span class="icon">🔁</span><span>Ôn theo Part</span>
      </a>
      <a class="nav-link ${active==='part2'?'active':''}" href="/part2">
        <span class="icon">🎧</span><span>100 câu Part 2</span>
      </a>
      <a class="nav-link ${active==='listen'?'active':''}" href="/listen">
        <span class="icon">🔊</span><span>Luyện nghe + Script</span>
      </a>
      <a class="nav-link ${active==='dictation'?'active':''}" href="/dictation">
        <span class="icon">✍️</span><span>Chép chính tả</span>
      </a>
      <a class="nav-link ${active==='mistakes'?'active':''}" href="/mistakes">
        <span class="icon">🩹</span><span>Sổ lỗi sai</span>
      </a>
      <a class="nav-link ${active==='history'?'active':''}" href="/history">
        <span class="icon">📅</span><span>Lịch sử luyện tập</span>
      </a>
      <a class="nav-link ${active==='roadmap'?'active':''}" href="/roadmap">
        <span class="icon">📈</span><span>Lộ trình 650</span>
      </a>
      <a class="nav-link ${active==='grammar10'?'active':''}" href="/grammar10">
        <span class="icon">🗓️</span><span>Ngữ pháp 10 ngày</span>
      </a>
      <a class="nav-link ${active==='p56'?'active':''}" href="/p56">
        <span class="icon">📝</span><span>Luyện Part 5 &amp; 6</span>
      </a>
      <a class="nav-link ${active==='study'?'active':''}" href="/study">
        <span class="icon">🧠</span><span>Học &amp; Ôn</span>
      </a>
      <a class="nav-link ${active==='notes'?'active':''}" href="/notes">
        <span class="icon">📒</span><span>Sổ từ vựng</span>
      </a>
      <a class="nav-link ${active==='vocab'?'active':''}" href="/vocabulary">
        <span class="icon">📚</span><span>Từ vựng</span>
      </a>
      <a class="nav-link ${active==='wordbook'?'active':''}" href="/wordbook">
        <span class="icon">🎧</span><span>Từ vựng ETS · YBM</span>
      </a>
      <a class="nav-link ${active==='verbs'?'active':''}" href="/verbs">
        <span class="icon">🧩</span><span>Cụm động từ</span>
      </a>
      <a class="nav-link ${active==='grammar'?'active':''}" href="/grammar">
        <span class="icon">📖</span><span>Ngữ pháp</span>
      </a>
      <a class="nav-link ${active==='blog'?'active':''}" href="/blog">
        <span class="icon">📰</span><span>Blog</span>
      </a>
      ${accountHtml}
      <a class="nav-link" href="#" onclick="if(confirm('Reset toàn bộ tiến trình trên máy này?')){localStorage.clear();location.reload();} return false;">
        <span class="icon">⚙️</span><span>Tùy chọn</span>
      </a>
    </aside>`;

  const topbar = `
    <div class="topbar">
      <div class="stat-pill streak"><span class="emoji">🔥</span>${state.streak}</div>
      <div class="stat-pill xp"><span class="emoji">⚡</span>${state.xp}</div>
      <div class="stat-pill hearts"><span class="emoji">❤️</span>5</div>
    </div>`;

  return { sidebar, topbar };
}

// Menu toggle. Desktop: hide/show the sidebar (remembered). Phone/tablet: slide-in drawer.
// State lives on <html> so it survives pages re-rendering their innerHTML.
(function () {
  if (typeof document === 'undefined' || window.__navToggleBound) return;
  window.__navToggleBound = true;
  const html = document.documentElement;
  try { if (localStorage.getItem('toeic_nav_collapsed') === '1') html.classList.add('nav-collapsed'); } catch (e) {}
  const mobile = () => window.matchMedia('(max-width: 900px)').matches;
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-nav-toggle], [data-nav-close], .sidebar a');
    if (!t) return;
    if (t.matches('[data-nav-toggle]')) {
      e.preventDefault();
      if (mobile()) html.classList.toggle('nav-open');
      else {
        const c = html.classList.toggle('nav-collapsed');
        try { localStorage.setItem('toeic_nav_collapsed', c ? '1' : '0'); } catch (er) {}
      }
    } else html.classList.remove('nav-open');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') html.classList.remove('nav-open'); });
  // The menu is taller than most screens: whenever a page (re)renders its sidebar, scroll the
  // current page's link into view so it never sits hidden below the fold.
  function revealActive() {
    document.querySelectorAll('.sidebar:not([data-revealed])').forEach(sb => {
      sb.setAttribute('data-revealed', '');
      const a = sb.querySelector('.nav-link.active');
      if (!a || sb.scrollHeight <= sb.clientHeight) return;
      const top = a.offsetTop, bottom = top + a.offsetHeight;
      if (top < sb.scrollTop || bottom > sb.scrollTop + sb.clientHeight) sb.scrollTop = Math.max(0, top - sb.clientHeight / 2 + a.offsetHeight / 2);
    });
  }
  if (typeof MutationObserver !== 'undefined') {
    let queued = false;
    new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; revealActive(); }); })
      .observe(html, { childList: true, subtree: true });
  }
  document.addEventListener('DOMContentLoaded', revealActive);
  window.addEventListener('resize', () => { if (!mobile()) html.classList.remove('nav-open'); });
})();
