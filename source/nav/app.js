(() => {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'nav_theme',
    CLICKS: 'nav_clicks_v1',
    PINS: 'nav_pins_v1',
    DRAFT_MD: 'nav_draft_md_v1',
    ENGINE: 'nav_search_engine_v1',
    SORT: 'nav_sort_mode_v1',
  };

  const SEARCH_ENGINES = [
    { id: 'local', label: '站内', icon: 'ri-search-line', placeholder: '搜索站点、描述、标签或网址…' },
    { id: 'google', label: 'Google', icon: 'ri-google-fill', placeholder: '使用 Google 搜索网页…', url: 'https://www.google.com/search?q=' },
    { id: 'bing', label: 'Bing', icon: 'ri-microsoft-fill', placeholder: '使用 Bing 搜索网页…', url: 'https://www.bing.com/search?q=' },
    { id: 'github', label: 'GitHub', icon: 'ri-github-fill', placeholder: '搜索 GitHub 仓库与代码…', url: 'https://github.com/search?q=' },
    { id: 'bilibili', label: 'Bilibili', icon: 'ri-bilibili-fill', placeholder: '搜索 Bilibili 视频与教程…', url: 'https://search.bilibili.com/all?keyword=' },
  ];

  const CATEGORY_ICON_RULES = [
    [/不倒莓|博客|个人|主站|空间/, 'ri-planet-line'],
    [/AI|智能|模型|GPT|大模型/i, 'ri-sparkling-2-line'],
    [/开发|代码|编程|部署|技术|Git/i, 'ri-code-s-slash-line'],
    [/工具|效率|实用|在线/, 'ri-tools-line'],
    [/设计|图标|素材|灵感|配色|字体/, 'ri-palette-line'],
    [/影音|视频|影视|动漫|番剧/, 'ri-film-line'],
    [/阅读|书|周刊|资讯|文档|学习/, 'ri-book-open-line'],
    [/音乐|听歌|播客/, 'ri-headphone-line'],
    [/脚本|扩展|插件|油猴/, 'ri-puzzle-line'],
    [/镜像|CDN|服务|接口|网络|云/i, 'ri-server-line'],
    [/运维|维护|配置|规则|终端/, 'ri-terminal-box-line'],
    [/书签|收藏/, 'ri-bookmark-3-line'],
  ];

  const FALLBACK_MD = `# 不倒莓导航

<!-- site: 不倒莓导航 | title: 不倒莓的收藏夹 | subtitle: 个人常用站点与效率工具聚合 | since: 2024-11-13 | version: v1.0 -->
<!-- notice: 离线预览模式：启动本地服务器或部署到 GitHub Pages 后会自动读取 links.md -->

<!-- tab: 常用导航 | icon: ri-compass-3-line -->

## 不倒莓空间 {icon: ri-planet-line}
- [不倒莓博客](https://blog.wmlove.eu.org) | 星辰大海 · 赛博樱花 · 不倒莓的奇幻花园 | tag: 主站 | icon: /img/avatar.jpg
- [GitHub 主页](https://github.com/bu65) | 不倒莓的开源项目与博客源码仓库 | tag: 源码 | icon: /img/avatar.jpg
`;

  const state = {
    data: null,
    remoteMd: '',
    isDraft: false,
    activeTabId: '',
    searchQuery: '',
    searchEngine: localStorage.getItem(STORAGE_KEYS.ENGINE) || 'local',
    sortMode: localStorage.getItem(STORAGE_KEYS.SORT) || 'default',
    editMode: false,
    clicks: loadJson(STORAGE_KEYS.CLICKS, {}),
    pins: new Set(loadJson(STORAGE_KEYS.PINS, [])),
    noticeTimer: null,
    noticeIndex: 0,
    keyboardIndex: -1,
  };

  const dom = {
    mobileHeader: document.getElementById('mobileHeader'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileSiteName: document.getElementById('mobileSiteName'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebarSiteName: document.getElementById('sidebarSiteName'),
    navMenu: document.getElementById('navMenu'),
    uptimeDisplay: document.getElementById('uptimeDisplay'),
    versionBadge: document.getElementById('versionBadge'),
    currentYear: document.getElementById('currentYear'),
    footerYear: document.getElementById('footerYear'),
    sidebarManageBtn: document.getElementById('sidebarManageBtn'),
    mainViewport: document.getElementById('mainViewport'),
    bannerTitle: document.getElementById('bannerTitle'),
    bannerSubtitle: document.getElementById('bannerSubtitle'),
    engineBtn: document.getElementById('engineBtn'),
    engineIcon: document.getElementById('engineIcon'),
    engineLabel: document.getElementById('engineLabel'),
    engineDropdown: document.getElementById('engineDropdown'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    noticeBar: document.getElementById('noticeBar'),
    noticeTrack: document.getElementById('noticeTrack'),
    tabContainer: document.getElementById('tabContainer'),
    draftBanner: document.getElementById('draftBanner'),
    draftCopyBtn: document.getElementById('draftCopyBtn'),
    draftDownloadBtn: document.getElementById('draftDownloadBtn'),
    draftResetBtn: document.getElementById('draftResetBtn'),
    contentArea: document.getElementById('contentArea'),
    totalLinksCount: document.getElementById('totalLinksCount'),
    totalClicksCount: document.getElementById('totalClicksCount'),
    fabEditBtn: document.getElementById('fabEditBtn'),
    fabGuideBtn: document.getElementById('fabGuideBtn'),
    fabThemeBtn: document.getElementById('fabThemeBtn'),
    themeIcon: document.getElementById('themeIcon'),
    fabTopBtn: document.getElementById('fabTopBtn'),
    progressRingCircle: document.getElementById('progressRingCircle'),
    toastContainer: document.getElementById('toastContainer'),
    // Link modal
    linkModal: document.getElementById('linkModal'),
    linkModalTitle: document.getElementById('linkModalTitle'),
    linkForm: document.getElementById('linkForm'),
    editLinkId: document.getElementById('editLinkId'),
    fieldTab: document.getElementById('fieldTab'),
    fieldCategory: document.getElementById('fieldCategory'),
    categorySuggestions: document.getElementById('categorySuggestions'),
    fieldTitle: document.getElementById('fieldTitle'),
    fieldTag: document.getElementById('fieldTag'),
    fieldUrl: document.getElementById('fieldUrl'),
    fieldDesc: document.getElementById('fieldDesc'),
    fieldIcon: document.getElementById('fieldIcon'),
    fieldCopy: document.getElementById('fieldCopy'),
    // Data modal
    dataModal: document.getElementById('dataModal'),
    importBookmarksInput: document.getElementById('importBookmarksInput'),
    importMdInput: document.getElementById('importMdInput'),
    resetDataBtn: document.getElementById('resetDataBtn'),
    copyMdBtn: document.getElementById('copyMdBtn'),
    downloadMdBtn: document.getElementById('downloadMdBtn'),
    mdPreviewArea: document.getElementById('mdPreviewArea'),
    clearStatsBtn: document.getElementById('clearStatsBtn'),
    // Guide modal
    guideModal: document.getElementById('guideModal'),
    guidePaneSyntax: document.getElementById('guidePaneSyntax'),
    guidePaneChangelog: document.getElementById('guidePaneChangelog'),
  };

  /* ===== Utilities ===== */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeId(prefix, seed) {
    let hash = 0;
    const s = String(seed || Math.random());
    for (let i = 0; i < s.length; i += 1) {
      hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
    }
    return `${prefix}-${Math.abs(hash).toString(36)}`;
  }

  function getHost(url) {
    try {
      return new URL(url, window.location.origin).hostname;
    } catch {
      return '';
    }
  }

  function inferCategoryIcon(name) {
    for (const [pattern, icon] of CATEGORY_ICON_RULES) {
      if (pattern.test(name)) return icon;
    }
    return 'ri-folder-3-line';
  }

  function monogramColor(text) {
    let hash = 0;
    const s = String(text || 'A');
    for (let i = 0; i < s.length; i += 1) {
      hash = (hash * 31 + s.charCodeAt(i)) % 360;
    }
    const hues = [210, 195, 168, 224, 24, 340, 152, 200];
    const hue = hues[Math.abs(hash) % hues.length];
    return `linear-gradient(135deg, hsl(${hue}, 74%, 52%), hsl(${(hue + 18) % 360}, 68%, 42%))`;
  }

  function showToast(message, isError = false) {
    const el = document.createElement('div');
    el.className = `toast${isError ? ' toast-error' : ''}`;
    el.innerHTML = `<i class="${isError ? 'ri-error-warning-line' : 'ri-checkbox-circle-line'}"></i><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  async function copyText(text, successMsg = '已复制到剪贴板') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(successMsg);
      return true;
    } catch {
      showToast('复制失败，请手动选中复制', true);
      return false;
    }
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ===== Markdown Parser & Serializer ===== */
  function parseDirectiveParts(raw) {
    const parts = raw.split('|').map((s) => s.trim()).filter(Boolean);
    const map = {};
    parts.forEach((part, idx) => {
      const m = part.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.+)$/);
      if (m) {
        map[m[1].toLowerCase()] = m[2].trim();
      } else if (idx === 0) {
        map._first = part;
      }
    });
    return map;
  }

  function parseLinksMarkdown(mdText) {
    const result = {
      meta: {
        site: '不倒莓导航',
        title: '不倒莓的收藏夹',
        subtitle: '个人常用站点与效率工具聚合',
        since: '2024-11-13',
        version: 'v1.0',
      },
      notices: [],
      tabs: [],
    };

    let currentTab = null;
    let currentCat = null;
    let inMultiComment = false;
    let linkSeq = 0;

    const ensureTab = () => {
      if (!currentTab) {
        currentTab = {
          id: 'tab-default',
          name: '常用导航',
          icon: 'ri-compass-3-line',
          copyDefault: false,
          categories: [],
        };
        result.tabs.push(currentTab);
      }
      return currentTab;
    };

    const ensureCat = () => {
      const tab = ensureTab();
      if (!currentCat) {
        currentCat = {
          id: `${tab.id}-cat-0`,
          name: '未分类',
          icon: 'ri-folder-3-line',
          links: [],
        };
        tab.categories.push(currentCat);
      }
      return currentCat;
    };

    const lines = String(mdText || '').replace(/\r\n/g, '\n').split('\n');

    for (const rawLine of lines) {
      const line = rawLine.trim();

      if (inMultiComment) {
        if (line.includes('-->')) inMultiComment = false;
        continue;
      }

      if (!line) continue;

      // Single-line HTML comment directives
      const commentMatch = line.match(/^<!--\s*(.+?)\s*-->$/);
      if (commentMatch) {
        const body = commentMatch[1].trim();
        if (/^site\s*:/i.test(body)) {
          const kv = parseDirectiveParts(body);
          if (kv.site) result.meta.site = kv.site;
          if (kv.title) result.meta.title = kv.title;
          if (kv.subtitle) result.meta.subtitle = kv.subtitle;
          if (kv.since) result.meta.since = kv.since;
          if (kv.version) result.meta.version = kv.version;
        } else if (/^notice\s*:/i.test(body)) {
          const text = body.replace(/^notice\s*:/i, '').trim();
          if (text) result.notices.push(text);
        } else if (/^tab\s*:/i.test(body)) {
          const kv = parseDirectiveParts(body);
          const name = kv.tab || '常用导航';
          currentTab = {
            id: `tab-${result.tabs.length + 1}`,
            name,
            icon: kv.icon || 'ri-compass-3-line',
            copyDefault: kv.copy === 'true',
            categories: [],
          };
          result.tabs.push(currentTab);
          currentCat = null;
        }
        continue;
      }

      // Multi-line comment start
      if (line.startsWith('<!--')) {
        if (!line.includes('-->')) inMultiComment = true;
        continue;
      }

      // H1 site heading fallback
      if (/^#\s+/.test(line)) {
        const h1 = line.replace(/^#\s+/, '').trim();
        if (h1 && result.meta.site === '不倒莓导航') {
          result.meta.site = h1;
        }
        continue;
      }

      // H2 category heading
      const h2Match = line.match(/^##\s+(.+)$/);
      if (h2Match) {
        const tab = ensureTab();
        let catName = h2Match[1].trim();
        let icon = '';
        const metaBlock = catName.match(/\{([^}]+)\}\s*$/);
        if (metaBlock) {
          catName = catName.slice(0, metaBlock.index).trim();
          const iconMatch = metaBlock[1].match(/icon\s*:\s*([^\s,}]+)/i);
          if (iconMatch) icon = iconMatch[1].trim();
        }
        currentCat = {
          id: `${tab.id}-cat-${tab.categories.length + 1}`,
          name: catName || '未分类',
          icon: icon || inferCategoryIcon(catName),
          links: [],
        };
        tab.categories.push(currentCat);
        continue;
      }

      // Markdown link item: - [Title](URL) | desc | tag: xxx | icon: xxx | copy: true/false
      const itemMatch = line.match(/^[-*+]\s+\[([^\]]+)\]\(([^)]+)\)(.*)$/);
      if (itemMatch) {
        const cat = ensureCat();
        const tab = ensureTab();
        const title = itemMatch[1].trim();
        const url = itemMatch[2].trim();
        const rest = itemMatch[3].trim();

        let desc = '';
        let tag = '';
        let icon = '';
        let copyMode = tab.copyDefault;
        let explicitCopy = null;

        if (rest) {
          const segments = rest
            .replace(/^\|/, '')
            .split('|')
            .map((s) => s.trim())
            .filter(Boolean);

          for (const seg of segments) {
            const kv = seg.match(/^(tag|icon|copy|desc)\s*:\s*(.+)$/i);
            if (kv) {
              const key = kv[1].toLowerCase();
              const val = kv[2].trim();
              if (key === 'tag') tag = val;
              else if (key === 'icon') icon = val;
              else if (key === 'desc') desc = val;
              else if (key === 'copy') {
                explicitCopy = val.toLowerCase() === 'true';
                copyMode = explicitCopy;
              }
            } else if (!desc) {
              desc = seg;
            }
          }
        }

        linkSeq += 1;
        cat.links.push({
          id: makeId('link', `${tab.name}|${cat.name}|${title}|${url}|${linkSeq}`),
          key: `${url}`,
          title,
          url,
          desc,
          tag,
          icon,
          copy: copyMode,
          explicitCopy,
        });
      }
    }

    if (!result.tabs.length) {
      result.tabs.push({
        id: 'tab-1',
        name: '常用导航',
        icon: 'ri-compass-3-line',
        copyDefault: false,
        categories: [],
      });
    }

    return result;
  }

  function serializeLinksMarkdown(data) {
    const lines = [];
    const { meta, notices, tabs } = data;
    lines.push(`# ${meta.site || '不倒莓导航'}`);
    lines.push('');
    lines.push(
      `<!-- site: ${meta.site} | title: ${meta.title} | subtitle: ${meta.subtitle} | since: ${meta.since} | version: ${meta.version} -->`
    );
    (notices || []).forEach((n) => {
      lines.push(`<!-- notice: ${n} -->`);
    });
    lines.push('');

    tabs.forEach((tab, tIdx) => {
      const tabParts = [`tab: ${tab.name}`];
      if (tab.icon) tabParts.push(`icon: ${tab.icon}`);
      if (tab.copyDefault) tabParts.push('copy: true');
      lines.push(`<!-- ${tabParts.join(' | ')} -->`);
      lines.push('');

      tab.categories.forEach((cat) => {
        if (!cat.links.length) return;
        const iconSuffix = cat.icon ? ` {icon: ${cat.icon}}` : '';
        lines.push(`## ${cat.name}${iconSuffix}`);
        cat.links.forEach((item) => {
          const extras = [];
          if (item.desc) extras.push(item.desc);
          if (item.tag) extras.push(`tag: ${item.tag}`);
          if (item.icon) extras.push(`icon: ${item.icon}`);
          if (item.copy !== tab.copyDefault) {
            extras.push(`copy: ${item.copy ? 'true' : 'false'}`);
          }
          const suffix = extras.length ? ` | ${extras.join(' | ')}` : '';
          lines.push(`- [${item.title}](${item.url})${suffix}`);
        });
        lines.push('');
      });

      if (tIdx === tabs.length - 1) {
        lines.push('<!-- 由不倒莓导航页自动导出，提交至 source/nav/links.md 即可自动部署 -->');
      }
    });

    return lines.join('\n').trim() + '\n';
  }

  /* ===== Browser Bookmarks HTML Importer ===== */
  function importBrowserBookmarksHtml(htmlText) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');
    const folders = new Map();

    const addEntry = (folderName, title, url) => {
      if (!url || !/^https?:\/\//i.test(url)) return;
      const cleanFolder = (folderName || '导入的书签').trim();
      if (!folders.has(cleanFolder)) folders.set(cleanFolder, []);
      folders.get(cleanFolder).push({
        title: (title || getHost(url) || url).trim(),
        url: url.trim(),
      });
    };

    const walkDl = (dl, currentFolder) => {
      if (!dl) return;
      const children = Array.from(dl.children);
      for (let i = 0; i < children.length; i += 1) {
        const el = children[i];
        if (el.tagName === 'DT') {
          const h3 = el.querySelector(':scope > h3, :scope > H3');
          const a = el.querySelector(':scope > a, :scope > A');
          const nestedDl = el.querySelector(':scope > dl, :scope > DL');
          if (h3) {
            const folderTitle = h3.textContent.trim();
            const nextDl = nestedDl || (children[i + 1] && children[i + 1].tagName === 'DL' ? children[i + 1] : null);
            walkDl(nextDl, folderTitle || currentFolder);
          } else if (a) {
            addEntry(currentFolder, a.textContent, a.getAttribute('href'));
          }
        } else if (el.tagName === 'DL') {
          walkDl(el, currentFolder);
        }
      }
    };

    const rootDl = doc.querySelector('dl');
    if (rootDl) {
      walkDl(rootDl, '导入的书签');
    } else {
      doc.querySelectorAll('a[href]').forEach((a) => {
        addEntry('导入的书签', a.textContent, a.getAttribute('href'));
      });
    }

    let importedCount = 0;
    const activeTab = getActiveTab();
    const existingUrls = new Set();
    activeTab.categories.forEach((c) => c.links.forEach((l) => existingUrls.add(l.url)));

    folders.forEach((items, folderName) => {
      const freshItems = items.filter((it) => !existingUrls.has(it.url));
      if (!freshItems.length) return;
      let targetCat = activeTab.categories.find((c) => c.name === folderName);
      if (!targetCat) {
        targetCat = {
          id: makeId('cat', `${activeTab.id}-${folderName}-${Date.now()}`),
          name: folderName,
          icon: inferCategoryIcon(folderName),
          links: [],
        };
        activeTab.categories.push(targetCat);
      }
      freshItems.forEach((it) => {
        existingUrls.add(it.url);
        targetCat.links.push({
          id: makeId('link', `${it.url}-${Math.random()}`),
          key: it.url,
          title: it.title,
          url: it.url,
          desc: getHost(it.url),
          tag: '导入',
          icon: '',
          copy: activeTab.copyDefault,
        });
        importedCount += 1;
      });
    });

    return importedCount;
  }

  /* ===== State Helpers ===== */
  function getActiveTab() {
    return state.data.tabs.find((t) => t.id === state.activeTabId) || state.data.tabs[0];
  }

  function getClickCount(link) {
    return Number(state.clicks[link.url] || 0);
  }

  function recordClick(link) {
    state.clicks[link.url] = getClickCount(link) + 1;
    saveJson(STORAGE_KEYS.CLICKS, state.clicks);
    updateFooterStats();
  }

  function togglePin(link) {
    if (state.pins.has(link.url)) {
      state.pins.delete(link.url);
      showToast(`已取消置顶「${link.title}」`);
    } else {
      state.pins.add(link.url);
      showToast(`已置顶「${link.title}」`);
    }
    saveJson(STORAGE_KEYS.PINS, Array.from(state.pins));
    renderAll();
  }

  function persistDraft() {
    const md = serializeLinksMarkdown(state.data);
    localStorage.setItem(STORAGE_KEYS.DRAFT_MD, md);
    state.isDraft = true;
    dom.draftBanner.hidden = false;
  }

  /* ===== Rendering ===== */
  function renderHeaderAndMeta() {
    const { meta, notices } = state.data;
    document.title = `${meta.site} · ${meta.title}`;
    dom.sidebarSiteName.textContent = meta.site;
    dom.mobileSiteName.textContent = meta.site;
    dom.bannerTitle.textContent = meta.title;
    dom.bannerSubtitle.textContent = meta.subtitle || '';
    dom.bannerSubtitle.hidden = !meta.subtitle;
    dom.versionBadge.textContent = meta.version || 'v1.0';

    const year = new Date().getFullYear();
    dom.currentYear.textContent = String(year);
    dom.footerYear.textContent = String(year);

    // Notices
    if (state.noticeTimer) clearInterval(state.noticeTimer);
    if (notices && notices.length) {
      dom.noticeBar.hidden = false;
      dom.noticeTrack.innerHTML = notices
        .map((n) => `<div class="notice-item" title="${escapeHtml(n)}">${escapeHtml(n)}</div>`)
        .join('');
      state.noticeIndex = 0;
      dom.noticeTrack.style.transform = 'translateY(0)';
      if (notices.length > 1) {
        state.noticeTimer = setInterval(() => {
          if (dom.noticeBar.matches(':hover')) return;
          state.noticeIndex = (state.noticeIndex + 1) % notices.length;
          dom.noticeTrack.style.transform = `translateY(-${state.noticeIndex * 28}px)`;
        }, 4200);
      }
    } else {
      dom.noticeBar.hidden = true;
    }

    startUptimeTicker(meta.since || '2024-11-13');
  }

  let uptimeInterval = null;
  function startUptimeTicker(sinceStr) {
    if (uptimeInterval) clearInterval(uptimeInterval);
    const startTs = Date.parse(sinceStr) || Date.parse('2024-11-13T00:00:00+08:00');
    const update = () => {
      const diff = Math.max(0, Math.floor((Date.now() - startTs) / 1000));
      const days = Math.floor(diff / 86400);
      const hours = Math.floor((diff % 86400) / 3600);
      const mins = Math.floor((diff % 3600) / 60);
      const secs = diff % 60;
      dom.uptimeDisplay.querySelector('span').textContent = `已稳定运行 ${days}天 ${hours}时 ${mins}分 ${secs}秒`;
    };
    update();
    uptimeInterval = setInterval(update, 1000);
  }

  function renderTabs() {
    dom.tabContainer.innerHTML = state.data.tabs
      .map((tab) => {
        const active = tab.id === state.activeTabId;
        return `<button class="tab-btn${active ? ' active' : ''}" type="button" role="tab" aria-selected="${active}" data-tab-id="${escapeHtml(tab.id)}">
          <i class="${escapeHtml(tab.icon)}"></i>
          <span>${escapeHtml(tab.name)}</span>
        </button>`;
      })
      .join('');
  }

  function renderSearchEngines() {
    const active = SEARCH_ENGINES.find((e) => e.id === state.searchEngine) || SEARCH_ENGINES[0];
    dom.engineIcon.className = active.icon;
    dom.engineLabel.textContent = active.label;
    dom.searchInput.placeholder = active.placeholder;

    dom.engineDropdown.innerHTML = SEARCH_ENGINES.map(
      (eng) => `<button class="engine-option${eng.id === active.id ? ' active' : ''}" type="button" role="menuitem" data-engine-id="${eng.id}">
        <i class="${eng.icon}"></i>
        <span>${escapeHtml(eng.label)}</span>
      </button>`
    ).join('');
  }

  function matchesQuery(link, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      link.title.toLowerCase().includes(q) ||
      (link.desc && link.desc.toLowerCase().includes(q)) ||
      (link.tag && link.tag.toLowerCase().includes(q)) ||
      link.url.toLowerCase().includes(q)
    );
  }

  function sortLinks(links) {
    if (state.sortMode !== 'heat') return links;
    return [...links].sort((a, b) => getClickCount(b) - getClickCount(a));
  }

  function buildCardHtml(link, rankIndex, catId) {
    const clicks = getClickCount(link);
    const isPinned = state.pins.has(link.url);
    const host = getHost(link.url);
    const initial = (link.title || host || '?').trim().charAt(0).toUpperCase();
    const fallbackGrad = monogramColor(link.title || host);

    const primarySrc = link.icon
      ? link.icon
      : host
        ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`
        : '';
    const backupSrc = host ? `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico` : '';

    const rankHtml =
      state.sortMode === 'heat' && rankIndex < 3 && clicks > 0
        ? `<span class="card-rank rank-${rankIndex + 1}">#${rankIndex + 1}</span>`
        : '';

    const viewsHtml =
      clicks > 0 || state.sortMode === 'heat'
        ? `<div class="card-corner"><span class="card-views" title="本机累计点击 ${clicks} 次"><i class="ri-fire-line"></i>${clicks}</span></div>`
        : '';

    const mediaHtml = primarySrc
      ? `<img class="card-img" src="${escapeHtml(primarySrc)}" data-backup="${escapeHtml(backupSrc)}" data-initial="${escapeHtml(initial)}" data-grad="${escapeHtml(fallbackGrad)}" alt="" loading="lazy" />`
      : `<div class="card-monogram" style="background:${fallbackGrad}">${escapeHtml(initial)}</div>`;

    const descText = link.desc || host || link.url;
    const tagHtml = link.tag ? `<span class="card-tag">${escapeHtml(link.tag)}</span>` : '';
    const copyCueHtml = link.copy ? `<i class="ri-file-copy-line card-copy-cue" title="点击卡片复制链接"></i>` : '';

    const openDirectBtn = link.copy
      ? `<button class="card-mini-btn" type="button" data-action="open-direct" data-url="${escapeHtml(link.url)}" title="直接在新标签页打开"><i class="ri-external-link-line"></i></button>`
      : '';

    const editBtns = state.editMode
      ? `<button class="card-mini-btn" type="button" data-action="edit-link" data-link-id="${escapeHtml(link.id)}" data-cat-id="${escapeHtml(catId)}" title="编辑卡片"><i class="ri-edit-line"></i></button>
         <button class="card-mini-btn danger" type="button" data-action="delete-link" data-link-id="${escapeHtml(link.id)}" data-cat-id="${escapeHtml(catId)}" title="删除卡片"><i class="ri-delete-bin-line"></i></button>`
      : '';

    return `<a class="card" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" data-link-id="${escapeHtml(link.id)}" data-copy="${link.copy ? 'true' : 'false'}" title="${escapeHtml(link.title)} — ${escapeHtml(descText)}">
      <div class="card-media">
        ${mediaHtml}
        ${rankHtml}
      </div>
      <div class="card-info">
        <div class="card-title-row">
          <span class="card-title">${escapeHtml(link.title)}</span>
          ${tagHtml}
          ${copyCueHtml}
        </div>
        <div class="card-desc">${escapeHtml(descText)}</div>
      </div>
      ${viewsHtml}
      <div class="card-hover-actions${isPinned ? ' has-pinned' : ''}">
        ${openDirectBtn}
        <button class="card-mini-btn${isPinned ? ' pinned' : ''}" type="button" data-action="toggle-pin" data-link-id="${escapeHtml(link.id)}" title="${isPinned ? '取消置顶' : '置顶到常用收藏'}">
          <i class="${isPinned ? 'ri-star-fill' : 'ri-star-line'}"></i>
        </button>
        ${editBtns}
      </div>
    </a>`;
  }

  function renderMainAndSidebar() {
    const activeTab = getActiveTab();
    const query = state.searchEngine === 'local' ? state.searchQuery.trim() : '';

    // Collect pinned cards across active tab
    const pinnedLinks = [];
    const seenPinned = new Set();
    if (state.pins.size > 0) {
      activeTab.categories.forEach((cat) => {
        cat.links.forEach((link) => {
          if (state.pins.has(link.url) && !seenPinned.has(link.url) && matchesQuery(link, query)) {
            seenPinned.add(link.url);
            pinnedLinks.push({ link, catId: cat.id });
          }
        });
      });
    }

    const visibleCategories = activeTab.categories
      .map((cat) => ({
        ...cat,
        filteredLinks: sortLinks(cat.links.filter((l) => matchesQuery(l, query))),
      }))
      .filter((cat) => cat.filteredLinks.length > 0 || (state.editMode && !query));

    // Sidebar navigation
    const sidebarItems = [];
    if (pinnedLinks.length > 0) {
      sidebarItems.push(
        `<button class="nav-item nav-pinned" type="button" data-target="sec-pinned">
          <i class="ri-star-fill"></i>
          <span class="nav-item-label">置顶收藏</span>
          <span class="nav-item-count">${pinnedLinks.length}</span>
        </button>`
      );
    }
    visibleCategories.forEach((cat) => {
      sidebarItems.push(
        `<button class="nav-item" type="button" data-target="sec-${escapeHtml(cat.id)}">
          <i class="${escapeHtml(cat.icon)}"></i>
          <span class="nav-item-label">${escapeHtml(cat.name)}</span>
          <span class="nav-item-count">${cat.filteredLinks.length}</span>
        </button>`
      );
    });
    dom.navMenu.innerHTML = sidebarItems.join('');

    // Cross-tab search matches
    let crossTabHtml = '';
    if (query) {
      const otherMatches = state.data.tabs
        .filter((t) => t.id !== activeTab.id)
        .map((t) => {
          let count = 0;
          t.categories.forEach((c) => {
            count += c.links.filter((l) => matchesQuery(l, query)).length;
          });
          return { tab: t, count };
        })
        .filter((x) => x.count > 0);

      if (otherMatches.length > 0) {
        crossTabHtml = `<div class="cross-tab-hint">
          <span><i class="ri-sparkling-line"></i> 其他标签页中也找到了相关站点：</span>
          <div class="cross-tab-links">
            ${otherMatches
              .map(
                ({ tab, count }) =>
                  `<button class="btn btn-sm btn-ghost" type="button" data-switch-tab="${escapeHtml(tab.id)}">${escapeHtml(tab.name)} (${count}) →</button>`
              )
              .join('')}
          </div>
        </div>`;
      }
    }

    // Build sections
    const sectionsHtml = [];
    const controlsHtml = `<div class="section-controls">
      <div class="sort-pill" role="group" aria-label="排序方式">
        <button class="sort-btn${state.sortMode === 'default' ? ' active' : ''}" type="button" data-sort="default">
          <i class="ri-layout-grid-line"></i> 默认
        </button>
        <button class="sort-btn${state.sortMode === 'heat' ? ' active' : ''}" type="button" data-sort="heat">
          <i class="ri-fire-line"></i> 热度
        </button>
      </div>
      <button class="edit-toggle-btn${state.editMode ? ' active' : ''}" type="button" data-action="toggle-edit">
        <i class="${state.editMode ? 'ri-check-line' : 'ri-edit-box-line'}"></i>
        <span>${state.editMode ? '完成管理' : '管理'}</span>
      </button>
      ${
        state.editMode
          ? `<button class="btn btn-sm btn-primary" type="button" data-action="open-add-link"><i class="ri-add-line"></i> 新增链接</button>`
          : ''
      }
    </div>`;

    let controlsRendered = false;

    if (pinnedLinks.length > 0) {
      sectionsHtml.push(`<section class="nav-section" id="sec-pinned">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">置顶收藏</h2>
            <span class="section-count">${pinnedLinks.length}</span>
          </div>
          ${controlsHtml}
        </div>
        <div class="grid-box">
          ${pinnedLinks.map(({ link, catId }, idx) => buildCardHtml(link, idx, catId)).join('')}
        </div>
      </section>`);
      controlsRendered = true;
    }

    visibleCategories.forEach((cat) => {
      const headerRight = !controlsRendered ? controlsHtml : '';
      controlsRendered = true;
      const addCardHtml = state.editMode
        ? `<button class="card card-add-placeholder" type="button" data-action="open-add-link" data-preset-cat="${escapeHtml(cat.name)}">
            <i class="ri-add-circle-line"></i> 添加到「${escapeHtml(cat.name)}」
          </button>`
        : '';

      sectionsHtml.push(`<section class="nav-section" id="sec-${escapeHtml(cat.id)}">
        <div class="section-header">
          <div class="section-title-group">
            <h2 class="section-title">${escapeHtml(cat.name)}</h2>
            <span class="section-count">${cat.filteredLinks.length}</span>
          </div>
          ${headerRight}
        </div>
        <div class="grid-box">
          ${cat.filteredLinks.map((link, idx) => buildCardHtml(link, idx, cat.id)).join('')}
          ${addCardHtml}
        </div>
      </section>`);
    });

    if (!sectionsHtml.length) {
      const encoded = encodeURIComponent(query);
      dom.contentArea.innerHTML = `${crossTabHtml}
        <div class="empty-state">
          <i class="ri-search-eye-line" style="font-size:2.4rem;opacity:.5;"></i>
          <p>${query ? `当前标签页没有找到与「<strong>${escapeHtml(query)}</strong>」匹配的站点` : '当前分类暂无链接'}</p>
          ${
            query
              ? `<div class="data-actions-row">
                  <a class="btn btn-primary" href="https://www.google.com/search?q=${encoded}" target="_blank" rel="noopener noreferrer"><i class="ri-google-fill"></i> 用 Google 搜索</a>
                  <a class="btn btn-ghost" href="https://www.bing.com/search?q=${encoded}" target="_blank" rel="noopener noreferrer"><i class="ri-microsoft-fill"></i> 用 Bing 搜索</a>
                  <button class="btn btn-ghost" type="button" data-action="clear-search">清空关键词</button>
                </div>`
              : `<button class="btn btn-primary" type="button" data-action="open-add-link"><i class="ri-add-line"></i> 添加第一个链接</button>`
          }
        </div>`;
    } else {
      dom.contentArea.innerHTML = crossTabHtml + sectionsHtml.join('');
    }

    attachImageFallbacks();
    updateFooterStats();
    updateActiveSidebarOnScroll();
    state.keyboardIndex = -1;
  }

  function attachImageFallbacks() {
    dom.contentArea.querySelectorAll('img.card-img').forEach((img) => {
      img.addEventListener('error', function onErr() {
        const backup = img.getAttribute('data-backup');
        if (backup && img.dataset.triedBackup !== '1') {
          img.dataset.triedBackup = '1';
          img.src = backup;
          return;
        }
        const mono = document.createElement('div');
        mono.className = 'card-monogram';
        mono.style.background = img.getAttribute('data-grad') || 'var(--primary)';
        mono.textContent = img.getAttribute('data-initial') || '?';
        img.replaceWith(mono);
      });
    });
  }

  function updateFooterStats() {
    let totalLinks = 0;
    state.data.tabs.forEach((t) => t.categories.forEach((c) => { totalLinks += c.links.length; }));
    const totalClicks = Object.values(state.clicks).reduce((sum, v) => sum + Number(v || 0), 0);
    dom.totalLinksCount.textContent = String(totalLinks);
    dom.totalClicksCount.textContent = String(totalClicks);
  }

  function renderAll() {
    document.body.classList.toggle('edit-mode', state.editMode);
    dom.fabEditBtn.classList.toggle('active', state.editMode);
    dom.draftBanner.hidden = !state.isDraft;
    renderHeaderAndMeta();
    renderTabs();
    renderSearchEngines();
    renderMainAndSidebar();
  }

  /* ===== Scrollspy, Progress Ring & Mobile Header ===== */
  const RING_CIRCUMFERENCE = 2 * Math.PI * 20;

  function getScrollMetrics() {
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    if (isMobile) {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return { scrollTop, maxScroll, isMobile };
    }
    const scrollTop = dom.mainViewport.scrollTop;
    const maxScroll = Math.max(1, dom.mainViewport.scrollHeight - dom.mainViewport.clientHeight);
    return { scrollTop, maxScroll, isMobile };
  }

  function updateScrollProgress() {
    const { scrollTop, maxScroll, isMobile } = getScrollMetrics();
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    dom.progressRingCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

    if (isMobile) {
      dom.mobileHeader.classList.toggle('scrolled', scrollTop > 40);
    } else {
      dom.mobileHeader.classList.remove('scrolled');
    }
  }

  function updateActiveSidebarOnScroll() {
    const sections = Array.from(dom.contentArea.querySelectorAll('.nav-section'));
    if (!sections.length) return;
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const threshold = isMobile ? 90 : 120;
    let activeId = sections[0].id;

    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= threshold) {
        activeId = sec.id;
      }
    }

    dom.navMenu.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === activeId);
    });
  }

  /* ===== Theme Toggle ===== */
  function syncThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    dom.themeIcon.className = isDark ? 'ri-sun-line' : 'ri-moon-line';
    const meta = document.getElementById('themeColorMeta');
    if (meta) meta.setAttribute('content', isDark ? '#0b1120' : '#f4f6fa');
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem(STORAGE_KEYS.THEME, next);
    syncThemeIcon();
    showToast(next === 'dark' ? '已切换至深色模式' : '已切换至浅色模式');
  }

  /* ===== Modals ===== */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    if (id === 'dataModal') {
      dom.mdPreviewArea.value = serializeLinksMarkdown(state.data);
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function openLinkModal({ link = null, presetCat = '' } = {}) {
    const activeTab = getActiveTab();
    dom.fieldTab.innerHTML = state.data.tabs
      .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`)
      .join('');
    dom.fieldTab.value = activeTab.id;

    const refreshCatSuggestions = () => {
      const tab = state.data.tabs.find((t) => t.id === dom.fieldTab.value) || activeTab;
      dom.categorySuggestions.innerHTML = tab.categories
        .map((c) => `<option value="${escapeHtml(c.name)}"></option>`)
        .join('');
    };
    refreshCatSuggestions();
    dom.fieldTab.onchange = refreshCatSuggestions;

    if (link) {
      dom.linkModalTitle.textContent = '编辑导航卡片';
      dom.editLinkId.value = link.id;
      dom.fieldCategory.value = presetCat;
      dom.fieldTitle.value = link.title;
      dom.fieldTag.value = link.tag || '';
      dom.fieldUrl.value = link.url;
      dom.fieldDesc.value = link.desc || '';
      dom.fieldIcon.value = link.icon || '';
      dom.fieldCopy.checked = Boolean(link.copy);
    } else {
      dom.linkModalTitle.textContent = '新增导航卡片';
      dom.editLinkId.value = '';
      dom.fieldCategory.value = presetCat || (activeTab.categories[0] ? activeTab.categories[0].name : '常用网站');
      dom.fieldTitle.value = '';
      dom.fieldTag.value = '';
      dom.fieldUrl.value = '';
      dom.fieldDesc.value = '';
      dom.fieldIcon.value = '';
      dom.fieldCopy.checked = Boolean(activeTab.copyDefault);
    }

    openModal('linkModal');
    setTimeout(() => dom.fieldTitle.focus(), 50);
  }

  function findLinkById(linkId) {
    for (const tab of state.data.tabs) {
      for (const cat of tab.categories) {
        const idx = cat.links.findIndex((l) => l.id === linkId);
        if (idx !== -1) return { tab, cat, idx, link: cat.links[idx] };
      }
    }
    return null;
  }

  /* ===== Mobile Drawer ===== */
  function setMobileSidebar(open) {
    dom.sidebar.classList.toggle('open', open);
    dom.sidebarOverlay.classList.toggle('open', open);
    dom.mobileMenuBtn.setAttribute('aria-expanded', String(open));
  }

  /* ===== Event Bindings ===== */
  function bindEvents() {
    // Scroll listeners
    let scrollRaf = false;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = true;
      requestAnimationFrame(() => {
        updateScrollProgress();
        updateActiveSidebarOnScroll();
        scrollRaf = false;
      });
    };
    dom.mainViewport.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile drawer
    dom.mobileMenuBtn.addEventListener('click', () => {
      setMobileSidebar(!dom.sidebar.classList.contains('open'));
    });
    dom.sidebarOverlay.addEventListener('click', () => setMobileSidebar(false));

    // Sidebar category jump
    dom.navMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-item');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setMobileSidebar(false);
    });

    // Tab switching
    dom.tabContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      state.activeTabId = btn.dataset.tabId;
      renderTabs();
      renderMainAndSidebar();
      dom.mainViewport.scrollTo({ top: 0, behavior: 'smooth' });
      const tab = getActiveTab();
      showToast(`已切换至「${tab.name}」`);
    });

    // Search engine dropdown
    dom.engineBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dom.engineDropdown.classList.toggle('open');
      dom.engineDropdown.setAttribute('aria-hidden', String(!open));
    });

    dom.engineDropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.engine-option');
      if (!opt) return;
      state.searchEngine = opt.dataset.engineId;
      localStorage.setItem(STORAGE_KEYS.ENGINE, state.searchEngine);
      dom.engineDropdown.classList.remove('open');
      renderSearchEngines();
      renderMainAndSidebar();
      dom.searchInput.focus();
    });

    document.addEventListener('click', () => {
      dom.engineDropdown.classList.remove('open');
    });

    // Search input
    dom.searchInput.addEventListener('input', () => {
      state.searchQuery = dom.searchInput.value;
      dom.searchClearBtn.hidden = !state.searchQuery;
      if (state.searchEngine === 'local') {
        renderMainAndSidebar();
      }
    });

    dom.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dom.searchInput.value = '';
        state.searchQuery = '';
        dom.searchClearBtn.hidden = true;
        renderMainAndSidebar();
        dom.searchInput.blur();
        return;
      }

      if (e.key === 'Enter') {
        const q = dom.searchInput.value.trim();
        if (!q) return;
        const engine = SEARCH_ENGINES.find((en) => en.id === state.searchEngine);
        if (engine && engine.url) {
          window.open(engine.url + encodeURIComponent(q), '_blank', 'noopener,noreferrer');
          return;
        }
        const cards = Array.from(dom.contentArea.querySelectorAll('a.card'));
        const targetCard = cards[state.keyboardIndex >= 0 ? state.keyboardIndex : 0];
        if (targetCard) {
          e.preventDefault();
          targetCard.click();
        } else {
          window.open(`https://www.google.com/search?q=${encodeURIComponent(q)}`, '_blank', 'noopener,noreferrer');
        }
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const cards = Array.from(dom.contentArea.querySelectorAll('a.card'));
        if (!cards.length) return;
        e.preventDefault();
        cards.forEach((c) => c.classList.remove('keyboard-focus'));
        if (e.key === 'ArrowDown') {
          state.keyboardIndex = (state.keyboardIndex + 1) % cards.length;
        } else {
          state.keyboardIndex = (state.keyboardIndex - 1 + cards.length) % cards.length;
        }
        cards[state.keyboardIndex].classList.add('keyboard-focus');
        cards[state.keyboardIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    dom.searchClearBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      state.searchQuery = '';
      dom.searchClearBtn.hidden = true;
      renderMainAndSidebar();
      dom.searchInput.focus();
    });

    // Global keyboard shortcuts (/ or Ctrl/Cmd+K)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['linkModal', 'dataModal', 'guideModal'].forEach(closeModal);
        setMobileSidebar(false);
        return;
      }
      const tag = (e.target && e.target.tagName) || '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if ((e.key === '/' && !inInput) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        dom.searchInput.focus();
        dom.searchInput.select();
      }
    });

    // Content Area Delegation
    dom.contentArea.addEventListener('click', (e) => {
      const sortBtn = e.target.closest('[data-sort]');
      if (sortBtn) {
        state.sortMode = sortBtn.dataset.sort;
        localStorage.setItem(STORAGE_KEYS.SORT, state.sortMode);
        renderMainAndSidebar();
        showToast(state.sortMode === 'heat' ? '已按本机访问热度排序' : '已切换为默认排序');
        return;
      }

      const switchTabBtn = e.target.closest('[data-switch-tab]');
      if (switchTabBtn) {
        state.activeTabId = switchTabBtn.dataset.switchTab;
        renderTabs();
        renderMainAndSidebar();
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.preventDefault();
        e.stopPropagation();
        const action = actionBtn.dataset.action;

        if (action === 'toggle-edit') {
          state.editMode = !state.editMode;
          renderAll();
          showToast(state.editMode ? '已进入管理模式，可增删改卡片' : '已退出管理模式');
        } else if (action === 'open-add-link') {
          openLinkModal({ presetCat: actionBtn.dataset.presetCat || '' });
        } else if (action === 'clear-search') {
          dom.searchInput.value = '';
          state.searchQuery = '';
          dom.searchClearBtn.hidden = true;
          renderMainAndSidebar();
        } else if (action === 'toggle-pin') {
          const found = findLinkById(actionBtn.dataset.linkId);
          if (found) togglePin(found.link);
        } else if (action === 'open-direct') {
          window.open(actionBtn.dataset.url, '_blank', 'noopener,noreferrer');
        } else if (action === 'edit-link') {
          const found = findLinkById(actionBtn.dataset.linkId);
          if (found) openLinkModal({ link: found.link, presetCat: found.cat.name });
        } else if (action === 'delete-link') {
          const found = findLinkById(actionBtn.dataset.linkId);
          if (found && window.confirm(`确定删除「${found.link.title}」吗？`)) {
            found.cat.links.splice(found.idx, 1);
            persistDraft();
            renderAll();
            showToast(`已删除「${found.link.title}」`);
          }
        }
        return;
      }

      // Card click
      const card = e.target.closest('a.card');
      if (card) {
        const found = findLinkById(card.dataset.linkId);
        if (!found) return;
        recordClick(found.link);
        if (card.dataset.copy === 'true') {
          e.preventDefault();
          copyText(found.link.url, `已复制链接：${found.link.title}`);
        }
        // Update badge count live without full re-render flicker
        const badge = card.querySelector('.card-views');
        if (badge) {
          badge.innerHTML = `<i class="ri-fire-line"></i>${getClickCount(found.link)}`;
        }
      }
    });

    // FABs
    dom.fabEditBtn.addEventListener('click', () => {
      state.editMode = !state.editMode;
      renderAll();
      showToast(state.editMode ? '管理模式已开启，可直接新增或编辑卡片' : '已退出管理模式');
    });

    dom.fabGuideBtn.addEventListener('click', () => openModal('guideModal'));
    dom.fabThemeBtn.addEventListener('click', toggleTheme);
    dom.fabTopBtn.addEventListener('click', () => {
      const isMobile = window.matchMedia('(max-width: 820px)').matches;
      if (isMobile) window.scrollTo({ top: 0, behavior: 'smooth' });
      else dom.mainViewport.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dom.sidebarManageBtn.addEventListener('click', () => {
      setMobileSidebar(false);
      openModal('dataModal');
    });

    // Draft Banner Buttons
    dom.draftCopyBtn.addEventListener('click', () => copyText(serializeLinksMarkdown(state.data), '已复制最新 links.md 内容'));
    dom.draftDownloadBtn.addEventListener('click', () => {
      downloadFile('links.md', serializeLinksMarkdown(state.data));
      showToast('已开始下载 links.md');
    });
    dom.draftResetBtn.addEventListener('click', resetToRemote);

    // Modal close buttons & backdrop clicks
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    [dom.linkModal, dom.dataModal, dom.guideModal].forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.hidden = true;
      });
    });

    // Add / Edit Link Form Submit
    dom.linkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const targetTabId = dom.fieldTab.value;
      const catName = dom.fieldCategory.value.trim() || '未分类';
      const title = dom.fieldTitle.value.trim();
      const url = dom.fieldUrl.value.trim();
      const desc = dom.fieldDesc.value.trim();
      const tag = dom.fieldTag.value.trim();
      const icon = dom.fieldIcon.value.trim();
      const copy = dom.fieldCopy.checked;

      if (!title || !url) return;

      const editId = dom.editLinkId.value;
      if (editId) {
        const existing = findLinkById(editId);
        if (existing) {
          existing.cat.links.splice(existing.idx, 1);
        }
      }

      const targetTab = state.data.tabs.find((t) => t.id === targetTabId) || getActiveTab();
      let targetCat = targetTab.categories.find((c) => c.name === catName);
      if (!targetCat) {
        targetCat = {
          id: makeId('cat', `${targetTab.id}-${catName}-${Date.now()}`),
          name: catName,
          icon: inferCategoryIcon(catName),
          links: [],
        };
        targetTab.categories.push(targetCat);
      }

      targetCat.links.push({
        id: editId || makeId('link', `${url}-${Date.now()}`),
        key: url,
        title,
        url,
        desc,
        tag,
        icon,
        copy,
      });

      state.activeTabId = targetTab.id;
      persistDraft();
      closeModal('linkModal');
      renderAll();
      showToast(editId ? `已更新「${title}」` : `已添加「${title}」`);
    });

    // Data Modal Actions
    dom.importBookmarksInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const text = await file.text();
      const count = importBrowserBookmarksHtml(text);
      e.target.value = '';
      if (count > 0) {
        persistDraft();
        renderAll();
        dom.mdPreviewArea.value = serializeLinksMarkdown(state.data);
        showToast(`成功导入 ${count} 个新书签！`);
      } else {
        showToast('未发现可导入的新增书签链接', true);
      }
    });

    dom.importMdInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const text = await file.text();
      e.target.value = '';
      state.data = parseLinksMarkdown(text);
      state.activeTabId = state.data.tabs[0].id;
      persistDraft();
      renderAll();
      dom.mdPreviewArea.value = serializeLinksMarkdown(state.data);
      showToast('已成功导入 Markdown 导航配置');
    });

    dom.copyMdBtn.addEventListener('click', () => copyText(dom.mdPreviewArea.value, '已复制 links.md 内容'));
    dom.downloadMdBtn.addEventListener('click', () => {
      downloadFile('links.md', dom.mdPreviewArea.value);
      showToast('已开始下载 links.md');
    });
    dom.resetDataBtn.addEventListener('click', () => {
      resetToRemote();
      dom.mdPreviewArea.value = serializeLinksMarkdown(state.data);
    });
    dom.clearStatsBtn.addEventListener('click', () => {
      if (!window.confirm('确定清空本机记录的所有点击热度和置顶收藏吗？')) return;
      state.clicks = {};
      state.pins = new Set();
      localStorage.removeItem(STORAGE_KEYS.CLICKS);
      localStorage.removeItem(STORAGE_KEYS.PINS);
      renderAll();
      showToast('已清空本机热度与置顶记录');
    });

    // Guide modal sub-tabs
    document.querySelectorAll('[data-guide-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.guideTab;
        document.querySelectorAll('[data-guide-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        dom.guidePaneSyntax.hidden = target !== 'syntax';
        dom.guidePaneChangelog.hidden = target !== 'changelog';
      });
    });
  }

  function resetToRemote() {
    localStorage.removeItem(STORAGE_KEYS.DRAFT_MD);
    state.isDraft = false;
    state.data = parseLinksMarkdown(state.remoteMd || FALLBACK_MD);
    state.activeTabId = state.data.tabs[0].id;
    renderAll();
    showToast('已还原为线上 links.md');
  }

  /* ===== Boot ===== */
  async function init() {
    syncThemeIcon();
    bindEvents();

    let fetchedMd = '';
    try {
      const res = await fetch(`./links.md?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      fetchedMd = await res.text();
    } catch {
      fetchedMd = FALLBACK_MD;
    }

    state.remoteMd = fetchedMd;
    const savedDraft = localStorage.getItem(STORAGE_KEYS.DRAFT_MD);
    if (savedDraft) {
      state.isDraft = true;
      state.data = parseLinksMarkdown(savedDraft);
    } else {
      state.isDraft = false;
      state.data = parseLinksMarkdown(fetchedMd);
    }

    state.activeTabId = state.data.tabs[0].id;
    renderAll();
    updateScrollProgress();
  }

  init();
})();
