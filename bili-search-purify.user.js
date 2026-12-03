// ==UserScript==
// @name         BiliSearchPurify - B站搜索去个性化、旧版召回与自定义瀑布流
// @namespace    https://github.com/KotoriInSky/BiliSearchPurify
// @version      0.4.3
// @description  零页面侵入：绕过B站综合排序热门灌水、匿名去个性化搜索、旧版相关度重排、自适应分辨率无缝补位与丝滑无限瀑布流，点击油猴菜单弹出可视化设置面板
// @author       KotoriInSky
// @license      MIT
// @homepageURL  https://github.com/KotoriInSky/BiliSearchPurify
// @supportURL   https://github.com/KotoriInSky/BiliSearchPurify/issues
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9InR2UGluayIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRjk0QjgiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI1MCUiIHN0b3AtY29sb3I9IiNGQjcyOTkiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRTU0RDdCIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJzY3JlZW5CZyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRUVGOUZGIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwdXJpZnlDeWFuIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzM4RDNGRiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwMEFFRUMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8ZmlsdGVyIGlkPSJ0dlNoYWRvdyIgeD0iLTEyJSIgeT0iLTEyJSIgd2lkdGg9IjEyNCUiIGhlaWdodD0iMTI4JSI+CiAgICAgIDxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSI1IiBzdGREZXZpYXRpb249IjQuNSIgZmxvb2QtY29sb3I9IiNCODJENUIiIGZsb29kLW9wYWNpdHk9IjAuMjQiLz4KICAgIDwvZmlsdGVyPgogICAgPGNsaXBQYXRoIGlkPSJzY3JlZW5DbGlwIj4KICAgICAgPHJlY3QgeD0iMjQiIHk9IjQ2IiB3aWR0aD0iODAiIGhlaWdodD0iNTQiIHJ4PSIxNCIvPgogICAgPC9jbGlwUGF0aD4KICA8L2RlZnM+CgogIDwhLS0gVFYgQW50ZW5uYXMgLS0+CiAgPGcgc3Ryb2tlPSJ1cmwoI3R2UGluaykiIHN0cm9rZS13aWR0aD0iNy41IiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogICAgPGxpbmUgeDE9IjQxIiB5MT0iMTYiIHgyPSI1NSIgeTI9IjM2Ii8+CiAgICA8bGluZSB4MT0iODciIHkxPSIxNiIgeDI9IjczIiB5Mj0iMzYiLz4KICA8L2c+CgogIDwhLS0gVFYgRmVldCAtLT4KICA8ZyBmaWxsPSIjRTU0RDdCIj4KICAgIDxyZWN0IHg9IjMxIiB5PSIxMDYiIHdpZHRoPSIxNCIgaGVpZ2h0PSI5IiByeD0iNC41Ii8+CiAgICA8cmVjdCB4PSI4MyIgeT0iMTA2IiB3aWR0aD0iMTQiIGhlaWdodD0iOSIgcng9IjQuNSIvPgogIDwvZz4KCiAgPCEtLSBQaW5rIFRWIEJvZHkgLS0+CiAgPHJlY3QgeD0iMTIiIHk9IjM0IiB3aWR0aD0iMTA0IiBoZWlnaHQ9Ijc4IiByeD0iMjMiIGZpbGw9InVybCgjdHZQaW5rKSIgZmlsdGVyPSJ1cmwoI3R2U2hhZG93KSIvPgoKICA8IS0tIFN1YnRsZSBUb3AgUmltIEhpZ2hsaWdodCAtLT4KICA8cGF0aCBkPSJNMzUgMzcgSDkzIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMzUiLz4KCiAgPCEtLSBDcnlzdGFsLUNsZWFyIFB1cmlmaWVkIFNjcmVlbiAtLT4KICA8cmVjdCB4PSIyNCIgeT0iNDYiIHdpZHRoPSI4MCIgaGVpZ2h0PSI1NCIgcng9IjE0IiBmaWxsPSJ1cmwoI3NjcmVlbkJnKSIvPgoKICA8IS0tIERpYWdvbmFsIENsZWFuIEdsYXNzIFNoZWVuIGluc2lkZSBTY3JlZW4gLS0+CiAgPGcgY2xpcC1wYXRoPSJ1cmwoI3NjcmVlbkNsaXApIj4KICAgIDxwb2x5Z29uIHBvaW50cz0iMTgsMTA0IDU0LDQyIDcwLDQyIDM0LDEwNCIgZmlsbD0iI0ZGRkZGRiIgb3BhY2l0eT0iMC43MiIvPgogICAgPHBvbHlnb24gcG9pbnRzPSI0NCwxMDQgODAsNDIgODcsNDIgNTEsMTA0IiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjQiLz4KICA8L2c+CgogIDwhLS0gUHVyaWZ5IFNwYXJrbGVzIGluc2lkZSBTY3JlZW4gKE1haW4gQ3lhbiBTcGFya2xlICsgTWluaSBQaW5rIFNwYXJrbGUpIC0tPgogIDxwYXRoIGQ9Ik01OCA1MyBDNjAgNjQuNSA2NS41IDcwIDc3IDcyIEM2NS41IDc0IDYwIDc5LjUgNTggOTEgQzU2IDc5LjUgNTAuNSA3NCAzOSA3MiBDNTAuNSA3MCA1NiA2NC41IDU4IDUzIFoiIGZpbGw9InVybCgjcHVyaWZ5Q3lhbikiLz4KICA8cGF0aCBkPSJNODQgNTYgQzg1LjEgNjEuNSA4Ny41IDYzLjkgOTMgNjUgQzg3LjUgNjYuMSA4NS4xIDY4LjUgODQgNzQgQzgyLjkgNjguNSA4MC41IDY2LjEgNzUgNjUgQzgwLjUgNjMuOSA4Mi45IDYxLjUgODQgNTYgWiIgZmlsbD0iI0ZCNzI5OSIvPgogIDxjaXJjbGUgY3g9IjgwIiBjeT0iODQiIHI9IjMiIGZpbGw9IiMzOEQzRkYiIG9wYWNpdHk9IjAuODUiLz4KCiAgPCEtLSBPdXRlciBGbG9hdGluZyBQdXJpZnkgU3BhcmtsZSAtLT4KICA8cGF0aCBkPSJNMTA4IDE2IEMxMDkuMiAyMi4yIDExMS44IDI0LjggMTE4IDI2IEMxMTEuOCAyNy4yIDEwOS4yIDI5LjggMTA4IDM2IEMxMDYuOCAyOS44IDEwNC4yIDI3LjIgOTggMjYgQzEwNC4yIDI0LjggMTA2LjggMjIuMiAxMDggMTYgWiIgZmlsbD0idXJsKCNwdXJpZnlDeWFuKSIvPgogIDxjaXJjbGUgY3g9IjIwIiBjeT0iMjQiIHI9IjMuNSIgZmlsbD0iI0ZGOTRCOCIgb3BhY2l0eT0iMC44NSIvPgo8L3N2Zz4K
// @match        https://search.bilibili.com/*
// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_addStyle
// @grant        unsafeWindow
// @connect      api.bilibili.com
// ==/UserScript==

(function () {
  'use strict';

  const LOG_PREFIX = '[BiliSearchPurify]';
  const STORAGE_KEY = 'bsp_config_v3';
  const GUEST_KEY = 'bsp_guest_buvid_v1';
  const WBI_KEY = 'bsp_wbi_keys_v1';

  const MIXIN_KEY_ENC_TAB = [
    46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35,
    27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13,
    37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4,
    22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11, 36, 20, 34, 44, 52,
  ];

  const DEFAULT_CONFIG = {
    anonymousMode: true,      // 匿名游客态搜索（剥离登录 Cookie 画像）
    classicRank: true,        // 综合排序绕过灌水：改用真实召回(pubdate+click) + 旧版相关度重排
    removeRecBackfill: true,  // 剔除 B站灌水的无关热门推荐（hit_columns=[] 且无关键词高亮）
    pageSize: 30,             // 自定义每页条数（推荐 30 或 36）
    infiniteScroll: true,     // 丝滑无限瀑布流（自动跟随分辨率补位并提前预加载）
    removeAd: true,           // 去除广告推广卡
    removeCheese: true,       // 去除课堂/付费课程卡
    removeLive: true,         // 去除直播间混排
    removeMedia: true,        // 去除顶部短剧/影视/番剧大卡（仅 /all）
    removeUser: false,        // 去除顶部 UP主推荐卡（默认保留）
    cleanSearchBox: true,     // 去除搜索框默认推荐词与热搜榜
    strictMatch: false,       // 严格关键词匹配（标题/标签/UP主包含完整搜索词，支持 -排除词）
    debug: false,
  };

  const config = Object.assign({}, DEFAULT_CONFIG, loadJSON(STORAGE_KEY, {}));
  if (typeof config.pageSize !== 'number' || config.pageSize < 12 || config.pageSize > 50) {
    config.pageSize = 30;
  }

  const state = {
    modeStatus: 'idle',
    apiStartedCount: 0,
    apiInterceptedCount: 0,
    ssrRefreshAttempted: false,
    guestPromise: null,
    wbiPromise: null,
    menuIds: [],
    panelOpen: false,
    refetchTimer: null,
    toastTimer: null,
  };

  const wfState = {
    sessionId: 0,
    queryKey: '',
    nextPage: 2,
    maxPages: 50,
    loading: false,
    done: false,
    errorMsg: '',
    seenIds: new Set(),
    appendedCount: 0,
    observer: null,
    scrollBound: false,
    scrollRaf: 0,
    nativeItemClass: '',
    prefetch: null,
    spinnerTimer: null,
    showSpinner: false,
  };

  function log(...args) {
    if (config.debug) {
      console.log(LOG_PREFIX, ...args);
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = GM_getValue(key, null);
      if (!raw) return fallback;
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch {
      return fallback;
    }
  }

  function saveConfig() {
    GM_setValue(STORAGE_KEY, JSON.stringify(config));
  }

  function isLoggedIn() {
    return /(?:^|;\s*)(?:DedeUserID|SESSDATA)=/.test(document.cookie);
  }

  function isVideoListRoute() {
    const p = location.pathname;
    return p === '/' || p.startsWith('/all') || p.startsWith('/video');
  }

  function getCurrentKeyword() {
    const params = new URLSearchParams(location.search);
    const kw = params.get('keyword');
    if (kw) return kw.trim();
    const input = document.querySelector('.search-input-el, input.search-input-el, .search-input-wrap input');
    return input && input.value ? input.value.trim() : '';
  }

  function getCurrentQueryKey() {
    const p = new URLSearchParams(location.search);
    return [
      location.pathname,
      p.get('keyword') || getCurrentKeyword(),
      p.get('order') || '',
      p.get('duration') || '',
      p.get('pubtime_begin_s') || '',
      p.get('pubtime_end_s') || '',
      config.classicRank ? '1' : '0',
      config.anonymousMode ? '1' : '0',
      config.strictMatch ? '1' : '0',
      config.removeRecBackfill ? '1' : '0',
    ].join('|');
  }

  function isSearchApiUrl(url) {
    if (!url || typeof url !== 'string') return false;
    return /api\.bilibili\.com\/x\/web-interface\/(?:wbi\/)?search\/(?:all\/v2|type)(?:\?|$)/.test(url);
  }

  function isDefaultSearchApiUrl(url) {
    if (!url || typeof url !== 'string') return false;
    return /api\.bilibili\.com\/x\/web-interface\/(?:wbi\/)?search\/default(?:\?|$)/.test(url);
  }

  function isSquareSearchApiUrl(url) {
    if (!url || typeof url !== 'string') return false;
    return /api\.bilibili\.com\/x\/web-interface\/(?:wbi\/)?search\/square(?:\?|$)/.test(url);
  }

  function normalizeUrl(url) {
    if (!url) return '';
    if (url.startsWith('//')) return `${location.protocol}${url}`;
    if (url.startsWith('/')) return `${location.origin}${url}`;
    return url;
  }

  // =========================================================================
  // 0. 轻量纯 JS MD5 + WBI 签名
  // =========================================================================
  function md5(str) {
    function rotateLeft(lValue, iShiftBits) {
      return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
    }
    function addUnsigned(lX, lY) {
      const lX8 = lX & 0x80000000;
      const lY8 = lY & 0x80000000;
      const lX4 = lX & 0x40000000;
      const lY4 = lY & 0x40000000;
      const lResult = (lX & 0x3fffffff) + (lY & 0x3fffffff);
      if (lX4 & lY4) return lResult ^ 0x80000000 ^ lX8 ^ lY8;
      if (lX4 | lY4) {
        if (lResult & 0x40000000) return lResult ^ 0xc0000000 ^ lX8 ^ lY8;
        return lResult ^ 0x40000000 ^ lX8 ^ lY8;
      }
      return lResult ^ lX8 ^ lY8;
    }
    function F(x, y, z) { return (x & y) | (~x & z); }
    function G(x, y, z) { return (x & z) | (y & ~z); }
    function H(x, y, z) { return x ^ y ^ z; }
    function I(x, y, z) { return y ^ (x | ~z); }
    function FF(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function GG(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function HH(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function II(a, b, c, d, x, s, ac) {
      a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
      return addUnsigned(rotateLeft(a, s), b);
    }
    function utf8Encode(s) {
      return unescape(encodeURIComponent(s));
    }
    function convertToWordArray(s) {
      const lMessageLength = s.length;
      const lNumberOfWordsTemp1 = lMessageLength + 8;
      const lNumberOfWordsTemp2 = (lNumberOfWordsTemp1 - (lNumberOfWordsTemp1 % 64)) / 64;
      const lNumberOfWords = (lNumberOfWordsTemp2 + 1) * 16;
      const lWordArray = new Array(lNumberOfWords - 1).fill(0);
      let lBytePosition = 0;
      let lByteCount = 0;
      while (lByteCount < lMessageLength) {
        const lWordCount = (lByteCount - (lByteCount % 4)) / 4;
        lBytePosition = (lByteCount % 4) * 8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (s.charCodeAt(lByteCount) << lBytePosition);
        lByteCount++;
      }
      const lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
      lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
      lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
      return lWordArray;
    }
    function wordToHex(lValue) {
      let hex = '';
      for (let lCount = 0; lCount <= 3; lCount++) {
        const lByte = (lValue >>> (lCount * 8)) & 255;
        hex += ('0' + lByte.toString(16)).slice(-2);
      }
      return hex;
    }

    const x = convertToWordArray(utf8Encode(str));
    let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;
    const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
    const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
    const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
    const S41 = 6, S42 = 10, S43 = 15, S44 = 21;

    for (let k = 0; k < x.length; k += 16) {
      const AA = a, BB = b, CC = c, DD = d;
      a = FF(a, b, c, d, x[k + 0], S11, 0xd76aa478); d = FF(d, a, b, c, x[k + 1], S12, 0xe8c7b756);
      c = FF(c, d, a, b, x[k + 2], S13, 0x242070db); b = FF(b, c, d, a, x[k + 3], S14, 0xc1bdceee);
      a = FF(a, b, c, d, x[k + 4], S11, 0xf57c0faf); d = FF(d, a, b, c, x[k + 5], S12, 0x4787c62a);
      c = FF(c, d, a, b, x[k + 6], S13, 0xa8304613); b = FF(b, c, d, a, x[k + 7], S14, 0xfd469501);
      a = FF(a, b, c, d, x[k + 8], S11, 0x698098d8); d = FF(d, a, b, c, x[k + 9], S12, 0x8b44f7af);
      c = FF(c, d, a, b, x[k + 10], S13, 0xffff5bb1); b = FF(b, c, d, a, x[k + 11], S14, 0x895cd7be);
      a = FF(a, b, c, d, x[k + 12], S11, 0x6b901122); d = FF(d, a, b, c, x[k + 13], S12, 0xfd987193);
      c = FF(c, d, a, b, x[k + 14], S13, 0xa679438e); b = FF(b, c, d, a, x[k + 15], S14, 0x49b40821);

      a = GG(a, b, c, d, x[k + 1], S21, 0xf61e2562); d = GG(d, a, b, c, x[k + 6], S22, 0xc040b340);
      c = GG(c, d, a, b, x[k + 11], S23, 0x265e5a51); b = GG(b, c, d, a, x[k + 0], S24, 0xe9b6c7aa);
      a = GG(a, b, c, d, x[k + 5], S21, 0xd62f105d); d = GG(d, a, b, c, x[k + 10], S22, 0x02441453);
      c = GG(c, d, a, b, x[k + 15], S23, 0xd8a1e681); b = GG(b, c, d, a, x[k + 4], S24, 0xe7d3fbc8);
      a = GG(a, b, c, d, x[k + 9], S21, 0x21e1cde6); d = GG(d, a, b, c, x[k + 14], S22, 0xc33707d6);
      c = GG(c, d, a, b, x[k + 3], S23, 0xf4d50d87); b = GG(b, c, d, a, x[k + 8], S24, 0x455a14ed);
      a = GG(a, b, c, d, x[k + 13], S21, 0xa9e3e905); d = GG(d, a, b, c, x[k + 2], S22, 0xfcefa3f8);
      c = GG(c, d, a, b, x[k + 7], S23, 0x676f02d9); b = GG(b, c, d, a, x[k + 12], S24, 0x8d2a4c8a);

      a = HH(a, b, c, d, x[k + 5], S31, 0xfffa3942); d = HH(d, a, b, c, x[k + 8], S32, 0x8771f681);
      c = HH(c, d, a, b, x[k + 11], S33, 0x6d9d6122); b = HH(b, c, d, a, x[k + 14], S34, 0xfde5380c);
      a = HH(a, b, c, d, x[k + 1], S31, 0xa4beea44); d = HH(d, a, b, c, x[k + 4], S32, 0x4bdecfa9);
      c = HH(c, d, a, b, x[k + 7], S33, 0xf6bb4b60); b = HH(b, c, d, a, x[k + 10], S34, 0xbebfbc70);
      a = HH(a, b, c, d, x[k + 13], S31, 0x289b7ec6); d = HH(d, a, b, c, x[k + 0], S32, 0xeaa127fa);
      c = HH(c, d, a, b, x[k + 3], S33, 0xd4ef3085); b = HH(b, c, d, a, x[k + 6], S34, 0x04881d05);
      a = HH(a, b, c, d, x[k + 9], S31, 0xd9d4d039); d = HH(d, a, b, c, x[k + 12], S32, 0xe6db99e5);
      c = HH(c, d, a, b, x[k + 15], S33, 0x1fa27cf8); b = HH(b, c, d, a, x[k + 2], S34, 0xc4ac5665);

      a = II(a, b, c, d, x[k + 0], S41, 0xf4292244); d = II(d, a, b, c, x[k + 7], S42, 0x432aff97);
      c = II(c, d, a, b, x[k + 14], S43, 0xab9423a7); b = II(b, c, d, a, x[k + 5], S44, 0xfc93a039);
      a = II(a, b, c, d, x[k + 12], S41, 0x655b59c3); d = II(d, a, b, c, x[k + 3], S42, 0x8f0ccc92);
      c = II(c, d, a, b, x[k + 10], S43, 0xffeff47d); b = II(b, c, d, a, x[k + 1], S44, 0x85845dd1);
      a = II(a, b, c, d, x[k + 8], S41, 0x6fa87e4f); d = II(d, a, b, c, x[k + 15], S42, 0xfe2ce6e0);
      c = II(c, d, a, b, x[k + 6], S43, 0xa3014314); b = II(b, c, d, a, x[k + 13], S44, 0x4e0811a1);
      a = II(a, b, c, d, x[k + 4], S41, 0xf7537e82); d = II(d, a, b, c, x[k + 11], S42, 0xbd3af235);
      c = II(c, d, a, b, x[k + 2], S43, 0x2ad7d2bb); b = II(b, c, d, a, x[k + 9], S44, 0xeb86d391);

      a = addUnsigned(a, AA); b = addUnsigned(b, BB); c = addUnsigned(c, CC); d = addUnsigned(d, DD);
    }
    return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase();
  }

  function getWbiKeys() {
    const cached = loadJSON(WBI_KEY, null);
    if (cached && cached.mixin && Date.now() - (cached.ts || 0) < 3 * 3600 * 1000) {
      return Promise.resolve(cached.mixin);
    }
    if (state.wbiPromise) return state.wbiPromise;

    state.wbiPromise = new Promise((resolve) => {
      GM_xmlhttpRequest({
        method: 'GET',
        url: 'https://api.bilibili.com/x/web-interface/nav',
        anonymous: true,
        headers: { Referer: 'https://search.bilibili.com/' },
        timeout: 8000,
        onload(res) {
          state.wbiPromise = null;
          try {
            const json = JSON.parse(res.responseText);
            const wbi = json && json.data && json.data.wbi_img;
            if (wbi && wbi.img_url && wbi.sub_url) {
              const imgKey = wbi.img_url.split('/').pop().split('.')[0];
              const subKey = wbi.sub_url.split('/').pop().split('.')[0];
              const raw = imgKey + subKey;
              const mixin = MIXIN_KEY_ENC_TAB.map((i) => raw[i]).join('').slice(0, 32);
              GM_setValue(WBI_KEY, JSON.stringify({ mixin, ts: Date.now() }));
              resolve(mixin);
              return;
            }
          } catch (e) {
            log('获取 WBI key 失败:', e);
          }
          resolve(null);
        },
        onerror() { state.wbiPromise = null; resolve(null); },
        ontimeout() { state.wbiPromise = null; resolve(null); },
      });
    });

    return state.wbiPromise;
  }

  async function buildSignedSearchTypeUrl(baseParams) {
    const mixin = await getWbiKeys();
    if (!mixin) return null;
    const params = Object.assign({}, baseParams, {
      wts: String(Math.floor(Date.now() / 1000)),
    });
    const filterRe = /[!'()*]/g;
    const qs = Object.keys(params)
      .sort()
      .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(String(params[k]).replace(filterRe, ''))}`)
      .join('&');
    const w_rid = md5(qs + mixin);
    return `https://api.bilibili.com/x/web-interface/wbi/search/type?${qs}&w_rid=${w_rid}`;
  }

  // =========================================================================
  // 1. 游客身份管理
  // =========================================================================
  function getGuestIdentity(forceRefresh = false) {
    if (!forceRefresh) {
      const cached = loadJSON(GUEST_KEY, null);
      if (cached && cached.b_3 && Date.now() - (cached.ts || 0) < 6 * 3600 * 1000) {
        return Promise.resolve(cached);
      }
      if (state.guestPromise) return state.guestPromise;
    }

    state.guestPromise = new Promise((resolve) => {
      GM_xmlhttpRequest({
        method: 'GET',
        url: 'https://api.bilibili.com/x/frontend/finger/spi',
        anonymous: true,
        headers: {
          Referer: 'https://search.bilibili.com/',
          Accept: 'application/json, text/plain, */*',
        },
        timeout: 8000,
        onload(res) {
          state.guestPromise = null;
          try {
            const json = JSON.parse(res.responseText);
            if (json && json.code === 0 && json.data && json.data.b_3) {
              const identity = {
                b_3: json.data.b_3,
                b_4: json.data.b_4 || '',
                ts: Date.now(),
              };
              GM_setValue(GUEST_KEY, JSON.stringify(identity));
              log('已获取全新游客身份:', identity.b_3);
              resolve(identity);
              return;
            }
          } catch (e) {
            log('解析 spi 失败:', e);
          }
          resolve(null);
        },
        onerror() { state.guestPromise = null; resolve(null); },
        ontimeout() { state.guestPromise = null; resolve(null); },
      });
    });

    return state.guestPromise;
  }

  async function fetchWithGM(url, useAnonymous) {
    const headers = {
      Referer: 'https://search.bilibili.com/',
      Origin: 'https://search.bilibili.com',
      Accept: 'application/json, text/plain, */*',
    };

    if (useAnonymous) {
      const guest = await getGuestIdentity(false);
      const cookieParts = [];
      if (guest && guest.b_3) cookieParts.push(`buvid3=${guest.b_3}`);
      if (guest && guest.b_4) cookieParts.push(`buvid4=${guest.b_4}`);
      if (cookieParts.length > 0) {
        headers.Cookie = cookieParts.join('; ');
      }
    }

    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: 'GET',
        url,
        anonymous: !!useAnonymous,
        headers,
        timeout: 12000,
        onload(res) {
          if (res.status >= 200 && res.status < 300 && res.responseText) {
            resolve({
              status: res.status,
              statusText: res.statusText || 'OK',
              responseText: res.responseText,
              responseHeaders: res.responseHeaders || 'content-type: application/json; charset=utf-8\r\n',
            });
          } else {
            reject(new Error(`HTTP ${res.status}`));
          }
        },
        onerror(err) { reject(err || new Error('Network error')); },
        ontimeout() { reject(new Error('Timeout')); },
      });
    });
  }

  // =========================================================================
  // 2 & 3. 灌水识别、旧版相关度重排与关键词严格匹配
  // =========================================================================
  function stripHtml(str) {
    if (!str || typeof str !== 'string') return '';
    return str
      .replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'");
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function sanitizeTitleHtml(str) {
    if (!str || typeof str !== 'string') return '';
    const tokens = [];
    const safe = str.replace(/<em class="keyword">([\s\S]*?)<\/em>/g, (_, inner) => {
      const idx = tokens.length;
      tokens.push(`<em class="keyword">${escapeAttr(inner)}</em>`);
      return `__BSP_EM_${idx}__`;
    });
    return escapeAttr(stripHtml(safe)).replace(/__BSP_EM_(\d+)__/g, (_, i) => tokens[Number(i)] || '');
  }

  function parseKeywordTokens(rawKeyword) {
    if (!rawKeyword) return { full: '', positive: [], negative: [] };
    const cleaned = rawKeyword.trim().replace(/^["'“”]+|["'“”]+$/g, '');
    const parts = cleaned.split(/\s+/).filter(Boolean);
    const positive = [];
    const negative = [];

    for (const part of parts) {
      if (part.startsWith('-') && part.length > 1) {
        negative.push(part.slice(1).toLowerCase());
      } else {
        positive.push(part.replace(/^["'“”]+|["'“”]+$/g, '').toLowerCase());
      }
    }
    return {
      full: positive.join(' '),
      positive: positive.filter(Boolean),
      negative: negative.filter(Boolean),
    };
  }

  function matchesStrictKeyword(textFields, rawKeyword) {
    const { positive, negative } = parseKeywordTokens(rawKeyword);
    if (positive.length === 0 && negative.length === 0) return true;

    const haystack = textFields
      .filter(Boolean)
      .map((s) => stripHtml(String(s)).toLowerCase())
      .join(' ');

    for (const neg of negative) {
      if (haystack.includes(neg)) return false;
    }
    for (const pos of positive) {
      if (!haystack.includes(pos)) return false;
    }
    return true;
  }

  function isRecBackfillItem(item) {
    if (!item || typeof item !== 'object') return false;
    const hasHitColumns = Array.isArray(item.hit_columns) && item.hit_columns.length > 0;
    const hasEmHighlight = typeof item.title === 'string' && item.title.includes('<em');
    return !hasHitColumns && !hasEmHighlight;
  }

  function classifyItem(item) {
    if (!item || typeof item !== 'object') return 'video';
    const type = String(item.type || item.result_type || '').toLowerCase();
    const url = String(item.arcurl || item.url || '').toLowerCase();
    const badge = String(item.badge || '').toLowerCase();

    if (
      item.is_ad ||
      item.ad_info ||
      item.is_ad_loc ||
      type.includes('ad') ||
      url.includes('cm.bilibili.com')
    ) {
      return 'ad';
    }
    if (type === 'ketang' || type === 'cheese' || url.includes('/cheese/') || badge.includes('课堂')) {
      return 'cheese';
    }
    if (type === 'live_room' || type === 'live_user' || type === 'live' || url.includes('live.bilibili.com')) {
      return 'live';
    }
    if (type === 'media_bangumi' || type === 'media_ft' || type === 'pgc') {
      return 'media';
    }
    return 'video';
  }

  function scoreClassicRelevance(item, rawKeyword) {
    const { full, positive } = parseKeywordTokens(rawKeyword);
    const titlePlain = stripHtml(item.title || '').toLowerCase();
    const authorPlain = stripHtml(item.author || item.uname || '').toLowerCase();
    const tagPlain = stripHtml(item.tag || '').toLowerCase();
    const hits = Array.isArray(item.hit_columns) ? item.hit_columns : [];

    let score = 0;
    if (full && titlePlain.includes(full)) {
      score += 1000;
    } else if (positive.length > 0 && positive.every((t) => titlePlain.includes(t))) {
      score += 700;
    } else if (hits.includes('title')) {
      score += 450;
    } else if (typeof item.title === 'string' && item.title.includes('<em')) {
      score += 300;
    }

    if (full && authorPlain.includes(full)) {
      score += 350;
    } else if (hits.includes('author')) {
      score += 180;
    }

    if (full && tagPlain.includes(full)) {
      score += 220;
    } else if (hits.includes('tag')) {
      score += 120;
    }

    if (hits.includes('description')) {
      score += 60;
    }

    const play = Number(item.play) || 0;
    score += Math.min(90, Math.log10(play + 10) * 15);
    return score;
  }

  function filterItemList(list, keyword) {
    if (!Array.isArray(list)) return list;
    return list.filter((item) => {
      const kind = classifyItem(item);
      if (kind === 'ad' && config.removeAd) return false;
      if (kind === 'cheese' && config.removeCheese) return false;
      if (kind === 'live' && config.removeLive) return false;
      if (kind === 'media' && config.removeMedia) return false;

      if (kind === 'video') {
        if (config.removeRecBackfill && isRecBackfillItem(item)) return false;
        if (config.strictMatch && keyword) {
          const matched = matchesStrictKeyword(
            [item.title, item.author, item.tag, item.uname],
            keyword
          );
          if (!matched) return false;
        }
      }
      return true;
    });
  }

  async function fetchClassicRecallVideos(urlObj) {
    const keyword = urlObj.searchParams.get('keyword') || '';
    if (!keyword) return null;

    const page = urlObj.searchParams.get('page') || '1';
    const duration = urlObj.searchParams.get('duration') || '0';
    const pubBegin = urlObj.searchParams.get('pubtime_begin_s') || '0';
    const pubEnd = urlObj.searchParams.get('pubtime_end_s') || '0';

    const pageSize = config.pageSize || 30;
    const common = {
      search_type: 'video',
      keyword,
      page,
      page_size: String(pageSize),
      duration,
      pubtime_begin_s: pubBegin,
      pubtime_end_s: pubEnd,
      platform: 'pc',
      highlight: '1',
    };

    const ordersToFetch = page === '1' ? ['pubdate', 'click'] : ['click'];
    const urls = await Promise.all(
      ordersToFetch.map((order) => buildSignedSearchTypeUrl(Object.assign({}, common, { order })))
    );

    const validUrls = urls.filter(Boolean);
    if (validUrls.length === 0) return null;

    const responses = await Promise.all(
      validUrls.map((u) =>
        fetchWithGM(u, config.anonymousMode)
          .then((r) => JSON.parse(r.responseText))
          .catch(() => null)
      )
    );

    const merged = [];
    const seen = new Set();
    let realNumResults = 0;

    for (const json of responses) {
      if (!json || json.code !== 0 || !json.data) continue;
      if (json.data.numResults > realNumResults) {
        realNumResults = json.data.numResults;
      }
      const list = Array.isArray(json.data.result) ? json.data.result : [];
      for (const item of list) {
        const id = item.bvid || item.aid || item.id || item.arcurl;
        if (id && seen.has(id)) continue;
        if (id) seen.add(id);
        merged.push(item);
      }
    }

    if (merged.length === 0) return null;

    merged.sort((a, b) => scoreClassicRelevance(b, keyword) - scoreClassicRelevance(a, keyword));
    return {
      videos: merged.slice(0, pageSize),
      numResults: realNumResults,
    };
  }

  function isTotalRankRequest(urlObj) {
    const order = (urlObj.searchParams.get('order') || '').toLowerCase();
    const isAllV2 = urlObj.pathname.includes('/search/all/v2');
    const isVideoType = urlObj.pathname.includes('/search/type') &&
      (urlObj.searchParams.get('search_type') || 'video') === 'video';
    if (!isAllV2 && !isVideoType) return false;
    return order === '' || order === 'totalrank';
  }

  async function processSearchResponse(rawText, url, isFromAnonymous) {
    let json;
    try {
      json = JSON.parse(rawText);
    } catch {
      return rawText;
    }

    if (!json || json.code !== 0 || !json.data) {
      return rawText;
    }

    const urlObj = new URL(url);
    const keyword = urlObj.searchParams.get('keyword') || getCurrentKeyword();

    let classicData = null;
    if (config.classicRank && isTotalRankRequest(urlObj) && keyword) {
      try {
        classicData = await fetchClassicRecallVideos(urlObj);
      } catch (e) {
        log('旧版经典召回失败，回退常规过滤:', e);
      }
    }

    const result = json.data.result;
    let totalPages = Number(json.data.numPages) || 50;

    if (Array.isArray(result)) {
      const isGrouped = result.length > 0 && result.some((r) => r && typeof r.result_type === 'string' && Array.isArray(r.data));

      if (isGrouped) {
        json.data.result = result.map((bucket) => {
          const rType = String(bucket.result_type || '').toLowerCase();
          if (config.removeMedia && (rType === 'media_bangumi' || rType === 'media_ft' || rType === 'pgc')) {
            return Object.assign({}, bucket, { data: [] });
          }
          if (config.removeUser && rType === 'bili_user') {
            return Object.assign({}, bucket, { data: [] });
          }
          if (config.removeLive && (rType === 'live' || rType === 'live_room' || rType === 'live_user')) {
            return Object.assign({}, bucket, { data: [] });
          }
          if (config.removeCheese && (rType === 'ketang' || rType === 'cheese')) {
            return Object.assign({}, bucket, { data: [] });
          }
          if (config.removeAd && rType.includes('ad')) {
            return Object.assign({}, bucket, { data: [] });
          }
          if (rType === 'video') {
            if (classicData) {
              const cleaned = filterItemList(classicData.videos, keyword);
              if (classicData.numResults > 0 && json.data.pageinfo && json.data.pageinfo.video) {
                totalPages = Math.max(1, Math.ceil(classicData.numResults / (config.pageSize || 30)));
                json.data.pageinfo.video.numResults = classicData.numResults;
                json.data.pageinfo.video.total = classicData.numResults;
                json.data.pageinfo.video.pages = totalPages;
              }
              return Object.assign({}, bucket, { data: cleaned });
            }
            return Object.assign({}, bucket, {
              data: filterItemList(bucket.data, keyword),
            });
          }
          return bucket;
        });
      } else {
        const searchType = urlObj.searchParams.get('search_type') || 'video';
        if (searchType === 'video') {
          if (classicData) {
            json.data.result = filterItemList(classicData.videos, keyword);
            if (classicData.numResults > 0) {
              totalPages = Math.max(1, Math.ceil(classicData.numResults / (config.pageSize || 30)));
              json.data.numResults = classicData.numResults;
              json.data.numPages = totalPages;
            }
          } else {
            json.data.result = filterItemList(result, keyword);
          }
        }
      }
    }

    if (classicData) {
      state.modeStatus = 'classic';
    } else if (isFromAnonymous) {
      state.modeStatus = 'anonymous';
    }

    state.apiInterceptedCount++;

    const currentPage = Number(urlObj.searchParams.get('page')) || 1;
    resetWaterfall(currentPage + 1, totalPages);

    setTimeout(() => {
      if (config.infiniteScroll) {
        ensureWaterfallMounted();
        maybeAutoFillWaterfall();
      }
    }, 350);

    return JSON.stringify(json);
  }

  function purifySyncFallbackJson(rawText, url) {
    let json;
    try {
      json = JSON.parse(rawText);
    } catch {
      return rawText;
    }
    if (!json || json.code !== 0 || !json.data) return rawText;

    const urlObj = new URL(url);
    const keyword = urlObj.searchParams.get('keyword') || getCurrentKeyword();
    const result = json.data.result;

    if (Array.isArray(result)) {
      const isGrouped = result.length > 0 && result.some((r) => r && typeof r.result_type === 'string' && Array.isArray(r.data));
      if (isGrouped) {
        json.data.result = result.map((bucket) => {
          const rType = String(bucket.result_type || '').toLowerCase();
          if (config.removeMedia && (rType === 'media_bangumi' || rType === 'media_ft' || rType === 'pgc')) return Object.assign({}, bucket, { data: [] });
          if (config.removeUser && rType === 'bili_user') return Object.assign({}, bucket, { data: [] });
          if (config.removeLive && (rType === 'live' || rType === 'live_room' || rType === 'live_user')) return Object.assign({}, bucket, { data: [] });
          if (config.removeCheese && (rType === 'ketang' || rType === 'cheese')) return Object.assign({}, bucket, { data: [] });
          if (config.removeAd && rType.includes('ad')) return Object.assign({}, bucket, { data: [] });
          if (rType === 'video') return Object.assign({}, bucket, { data: filterItemList(bucket.data, keyword) });
          return bucket;
        });
      } else {
        const searchType = urlObj.searchParams.get('search_type') || 'video';
        if (searchType === 'video') {
          json.data.result = filterItemList(result, keyword);
        }
      }
    }

    state.apiInterceptedCount++;
    resetWaterfall((Number(urlObj.searchParams.get('page')) || 1) + 1, Number(json.data.numPages) || 50);
    return JSON.stringify(json);
  }

  function purifyAuxSearchJson(rawText, url) {
    if (!config.cleanSearchBox) return rawText;
    try {
      const json = JSON.parse(rawText);
      if (!json || json.code !== 0 || !json.data) return rawText;
      if (isDefaultSearchApiUrl(url)) {
        json.data.show_name = '';
        json.data.name = '';
        return JSON.stringify(json);
      }
      if (isSquareSearchApiUrl(url)) {
        if (json.data.trending && Array.isArray(json.data.trending.list)) {
          json.data.trending.list = [];
        }
        return JSON.stringify(json);
      }
    } catch {
      // ignore
    }
    return rawText;
  }

  // =========================================================================
  // 4. 拦截 window.fetch 与 XMLHttpRequest
  // =========================================================================
  function hookFetch() {
    const origFetch = unsafeWindow.fetch;
    if (!origFetch) return;

    unsafeWindow.fetch = async function (input, init) {
      const rawUrl = typeof input === 'string' ? input : (input && input.url) || '';
      const fullUrl = normalizeUrl(rawUrl);

      if (isSearchApiUrl(fullUrl)) {
        state.apiStartedCount++;
        if (config.anonymousMode) {
          try {
            const anonRes = await fetchWithGM(fullUrl, true);
            const parsedCheck = JSON.parse(anonRes.responseText);
            if (parsedCheck && parsedCheck.code === 0) {
              const purified = await processSearchResponse(anonRes.responseText, fullUrl, true);
              return new Response(purified, {
                status: 200,
                statusText: 'OK',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
              });
            }
          } catch (e) {
            log('fetch 匿名请求失败，降级原请求:', e);
          }
          state.modeStatus = 'fallback';
        } else {
          state.modeStatus = isLoggedIn() ? 'logged-in' : 'anonymous';
        }

        const origRes = await origFetch.apply(this, arguments);
        try {
          const text = await origRes.clone().text();
          const purified = await processSearchResponse(text, fullUrl, false);
          return new Response(purified, {
            status: origRes.status,
            statusText: origRes.statusText,
            headers: origRes.headers,
          });
        } catch {
          return origRes;
        }
      }

      if (config.cleanSearchBox && (isDefaultSearchApiUrl(fullUrl) || isSquareSearchApiUrl(fullUrl))) {
        const origRes = await origFetch.apply(this, arguments);
        try {
          const text = await origRes.clone().text();
          const purified = purifyAuxSearchJson(text, fullUrl);
          return new Response(purified, {
            status: origRes.status,
            statusText: origRes.statusText,
            headers: origRes.headers,
          });
        } catch {
          return origRes;
        }
      }

      return origFetch.apply(this, arguments);
    };
  }

  function hookXHR() {
    const XHR = unsafeWindow.XMLHttpRequest;
    if (!XHR) return;

    const origOpen = XHR.prototype.open;
    const origSend = XHR.prototype.send;

    XHR.prototype.open = function (method, url) {
      this._bspMethod = method;
      this._bspUrl = normalizeUrl(typeof url === 'string' ? url : String(url || ''));
      return origOpen.apply(this, arguments);
    };

    XHR.prototype.send = function (body) {
      const xhr = this;
      const url = xhr._bspUrl || '';

      if (isSearchApiUrl(url)) {
        state.apiStartedCount++;
        const useAnon = !!config.anonymousMode;
        fetchWithGM(url, useAnon)
          .then(async (gmRes) => {
            const check = JSON.parse(gmRes.responseText);
            if (!check || check.code !== 0) {
              throw new Error(`Bili API code=${check && check.code}`);
            }
            if (!useAnon) {
              state.modeStatus = isLoggedIn() ? 'logged-in' : 'anonymous';
            }
            const purified = await processSearchResponse(gmRes.responseText, url, useAnon);
            respondMockXHR(xhr, url, purified, gmRes.responseHeaders);
          })
          .catch((err) => {
            log('XHR GM 请求失败，降级原请求并执行同步净化:', err);
            state.modeStatus = 'fallback';
            attachNativeXHRPurifier(xhr, url, purifySyncFallbackJson);
            origSend.call(xhr, body);
          });
        return;
      }

      if (config.cleanSearchBox && (isDefaultSearchApiUrl(url) || isSquareSearchApiUrl(url))) {
        attachNativeXHRPurifier(xhr, url, purifyAuxSearchJson);
      }

      return origSend.call(xhr, body);
    };
  }

  function respondMockXHR(xhr, url, responseText, responseHeaders) {
    const parsedResponse = xhr.responseType === 'json' ? JSON.parse(responseText) : responseText;

    Object.defineProperties(xhr, {
      readyState: { value: 4, configurable: true },
      status: { value: 200, configurable: true },
      statusText: { value: 'OK', configurable: true },
      responseURL: { value: url, configurable: true },
      responseText: { value: responseText, configurable: true },
      response: { value: parsedResponse, configurable: true },
      getAllResponseHeaders: {
        value: () => responseHeaders || 'content-type: application/json; charset=utf-8\r\n',
        configurable: true,
      },
      getResponseHeader: {
        value: (name) => {
          if (!name) return null;
          if (name.toLowerCase() === 'content-type') return 'application/json; charset=utf-8';
          return null;
        },
        configurable: true,
      },
    });

    xhr.dispatchEvent(new Event('readystatechange'));
    xhr.dispatchEvent(new ProgressEvent('load'));
    xhr.dispatchEvent(new ProgressEvent('loadend'));
  }

  function attachNativeXHRPurifier(xhr, url, purifierFn) {
    const descText = Object.getOwnPropertyDescriptor(unsafeWindow.XMLHttpRequest.prototype, 'responseText');
    const descResp = Object.getOwnPropertyDescriptor(unsafeWindow.XMLHttpRequest.prototype, 'response');
    let cachedPurified = null;

    function getPurifiedText() {
      if (xhr.readyState !== 4) {
        return descText ? descText.get.call(xhr) : '';
      }
      if (cachedPurified === null) {
        const raw = descText ? descText.get.call(xhr) : '';
        cachedPurified = purifierFn(raw, url);
      }
      return cachedPurified;
    }

    Object.defineProperty(xhr, 'responseText', {
      configurable: true,
      get: getPurifiedText,
    });

    Object.defineProperty(xhr, 'response', {
      configurable: true,
      get() {
        if (xhr.readyState !== 4) {
          return descResp ? descResp.get.call(xhr) : '';
        }
        const text = getPurifiedText();
        if (xhr.responseType === 'json') {
          try {
            return JSON.parse(text);
          } catch {
            return descResp ? descResp.get.call(xhr) : null;
          }
        }
        return text;
      },
    });
  }

  // =========================================================================
  // 5. 无限瀑布流引擎（直接融入原生 .video-list 网格，100% 原生卡片外观）
  // =========================================================================
  const ICON_PLAY = '<svg class="bsp-svg" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3H4.5C3.11929 3 2 4.11929 2 5.5V12.5C2 13.8807 3.11929 15 4.5 15H13.5C14.8807 15 16 13.8807 16 12.5V5.5C16 4.11929 14.8807 3 13.5 3Z" stroke="currentColor" stroke-width="1.3"/><path d="M7.5 6.8L11.2 9L7.5 11.2V6.8Z" fill="currentColor"/></svg>';
  const ICON_DM = '<svg class="bsp-svg" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3H4.5C3.11929 3 2 4.11929 2 5.5V12.5C2 13.8807 3.11929 15 4.5 15H13.5C14.8807 15 16 13.8807 16 12.5V5.5C16 4.11929 14.8807 3 13.5 3Z" stroke="currentColor" stroke-width="1.3"/><path d="M5.5 7.5H12.5M5.5 10.5H10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  const ICON_UP = '<svg class="bsp-svg-up" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="3.5" width="14" height="11" rx="2" stroke="currentColor" stroke-width="1.3"/><text x="9" y="11.5" text-anchor="middle" fill="currentColor" font-size="7.2" font-weight="600" font-family="sans-serif">UP</text></svg>';

  function formatCount(num) {
    const n = Number(num) || 0;
    if (n >= 100000000) return `${(n / 100000000).toFixed(1)}亿`;
    if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
    return String(n);
  }

  function formatPubdate(ts) {
    const t = Number(ts);
    if (!t) return '';
    const d = new Date(t * 1000);
    const now = new Date();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    if (d.getFullYear() === now.getFullYear()) {
      return `${m}月${day}日`;
    }
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function formatDuration(dur) {
    if (!dur) return '';
    const parts = String(dur).split(':');
    if (parts.length === 2) {
      return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}`;
    }
    return String(dur);
  }

  const EXCLUDED_SUBLIST_SELECTOR = '.user-list, .user-item, .bili-user-card, .user-info, .media-list, .media-item, .up-list, .search-user-card, .bili-user-profile';

  function getMainVideoList() {
    const candidates = Array.from(
      document.querySelectorAll('.video-list.row, .search-page-video .video-list, .search-all-list .video-list')
    ).filter((el) => !el.closest(EXCLUDED_SUBLIST_SELECTOR));

    if (candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];

    // 优先选择带 .row 且直接包含视频卡片最多的主视频列表，彻底避开顶部 UP 推荐等子列表
    const rowCandidates = candidates.filter((el) => el.classList.contains('row'));
    const pool = rowCandidates.length > 0 ? rowCandidates : candidates;
    return pool.reduce((best, cur) => (cur.children.length >= best.children.length ? cur : best), pool[0]);
  }

  function collectExistingCardIds() {
    const mainList = getMainVideoList();
    if (!mainList) return;
    mainList.querySelectorAll('a[href*="/video/"]').forEach((a) => {
      const m = a.href.match(/\/video\/(BV[0-9A-Za-z]+|av\d+)/i);
      if (m) wfState.seenIds.add(m[1]);
    });
  }

  function getNativeItemClass() {
    const mainList = getMainVideoList();
    if (!mainList) return wfState.nativeItemClass || '';
    const sample = mainList.querySelector(':scope > .video-list-item:not(.bsp-wf-item)')
      || mainList.querySelector(':scope > div:not(.bsp-wf-item)');
    if (sample && sample.className) {
      const cleaned = sample.className
        .split(/\s+/)
        .filter((c) => c && c !== 'bsp-hidden' && c !== 'bsp-wf-item' && c !== 'bsp-wf-fallback')
        .join(' ');
      if (cleaned) {
        wfState.nativeItemClass = cleaned;
        return cleaned;
      }
    }
    return wfState.nativeItemClass || '';
  }

  function getCurrentColumnCount() {
    const list = getMainVideoList();
    if (!list) return 5;
    const listRect = list.getBoundingClientRect();
    if (!listRect.width) return 5;
    const firstVisible = Array.from(list.children).find(
      (el) => !el.classList.contains('bsp-hidden') && el.getBoundingClientRect().width > 80
    );
    if (!firstVisible) return 5;
    const cardWidth = firstVisible.getBoundingClientRect().width;
    return Math.max(2, Math.min(8, Math.round(listRect.width / cardWidth)));
  }

  function createVideoCardEl(item) {
    const bvid = item.bvid || '';
    const arcurl = item.arcurl
      ? normalizeUrl(item.arcurl)
      : (bvid ? `https://www.bilibili.com/video/${bvid}` : '#');
    let pic = item.pic || '';
    if (pic.startsWith('//')) pic = `https:${pic}`;
    else if (pic.startsWith('http://')) pic = pic.replace(/^http:\/\//, 'https://');

    const titlePlain = stripHtml(item.title || '');
    const titleHtml = sanitizeTitleHtml(item.title || '');
    const author = escapeAttr(item.author || item.uname || '');
    const mid = item.mid ? `https://space.bilibili.com/${item.mid}` : '#';
    const playStr = formatCount(item.play);
    const dmStr = formatCount(item.video_review || item.danmaku);
    const duration = escapeAttr(formatDuration(item.duration));
    const dateStr = formatPubdate(item.pubdate);

    const nativeCls = getNativeItemClass();
    const wrapper = document.createElement('div');
    wrapper.className = nativeCls
      ? `${nativeCls} bsp-wf-item`
      : 'bsp-wf-item bsp-wf-fallback video-list-item';
    wrapper.innerHTML = `
      <div class="bsp-card">
        <a class="bsp-card-cover-link" href="${escapeAttr(arcurl)}" target="_blank" rel="noopener noreferrer">
          <div class="bsp-card-cover">
            <img src="${escapeAttr(pic)}" alt="${escapeAttr(titlePlain)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
            <div class="bsp-card-mask">
              <div class="bsp-card-stats-left">
                <span class="bsp-card-stat">${ICON_PLAY}<span>${playStr}</span></span>
                <span class="bsp-card-stat">${ICON_DM}<span>${dmStr}</span></span>
              </div>
              <span class="bsp-card-duration">${duration}</span>
            </div>
          </div>
        </a>
        <div class="bsp-card-info">
          <a class="bsp-card-title-link" href="${escapeAttr(arcurl)}" target="_blank" rel="noopener noreferrer">
            <h3 class="bsp-card-title" title="${escapeAttr(titlePlain)}">${titleHtml}</h3>
          </a>
          <div class="bsp-card-bottom">
            <a class="bsp-card-owner" href="${escapeAttr(mid)}" target="_blank" rel="noopener noreferrer">
              ${ICON_UP}
              <span class="bsp-card-author">${author}</span>
              ${dateStr ? `<span class="bsp-card-date"> · ${dateStr}</span>` : ''}
            </a>
          </div>
        </div>
      </div>
    `;
    return wrapper;
  }

  function clearAppendedCards() {
    document.querySelectorAll('.bsp-wf-item').forEach((el) => el.remove());
  }

  function resetWaterfall(startNextPage = 2, maxPages = 50) {
    wfState.sessionId++;
    wfState.queryKey = getCurrentQueryKey();
    wfState.nextPage = startNextPage;
    wfState.maxPages = maxPages;
    wfState.loading = false;
    wfState.done = startNextPage > maxPages;
    wfState.errorMsg = '';
    wfState.seenIds.clear();
    wfState.appendedCount = 0;
    wfState.prefetch = null;
    clearTimeout(wfState.spinnerTimer);
    wfState.spinnerTimer = null;
    wfState.showSpinner = false;

    clearAppendedCards();
    updateWaterfallFooter();
  }

  function onWaterfallScroll() {
    if (wfState.scrollRaf || !config.infiniteScroll || wfState.loading || wfState.done || wfState.errorMsg) return;
    wfState.scrollRaf = requestAnimationFrame(() => {
      wfState.scrollRaf = 0;
      if (!config.infiniteScroll || !isVideoListRoute() || wfState.loading || wfState.done || wfState.errorMsg) return;
      const footer = document.getElementById('bsp-wf-footer');
      if (footer && footer.getBoundingClientRect().top < window.innerHeight + 1600) {
        loadNextWaterfallPage();
      }
    });
  }

  function ensureWaterfallMounted() {
    if (!config.infiniteScroll || !isVideoListRoute()) {
      clearAppendedCards();
      const existingFooter = document.getElementById('bsp-wf-footer');
      if (existingFooter) existingFooter.remove();
      return;
    }

    const videoList = getMainVideoList();
    if (!videoList || !videoList.parentNode) return;

    getNativeItemClass();

    let footer = document.getElementById('bsp-wf-footer');
    if (footer && footer.parentNode !== videoList.parentNode) {
      footer.remove();
      footer = null;
    }
    if (!footer) {
      footer = document.createElement('div');
      footer.id = 'bsp-wf-footer';
      footer.addEventListener('click', () => {
        if (!wfState.loading && !wfState.done) {
          wfState.errorMsg = '';
          loadNextWaterfallPage();
        }
      });
      videoList.parentNode.insertBefore(footer, videoList.nextSibling);

      if (wfState.observer) wfState.observer.disconnect();
      wfState.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && config.infiniteScroll && !wfState.loading && !wfState.done && !wfState.errorMsg) {
            loadNextWaterfallPage();
          }
        },
        { rootMargin: '1600px 0px' }
      );
      wfState.observer.observe(footer);
    }

    if (!wfState.scrollBound) {
      wfState.scrollBound = true;
      window.addEventListener('scroll', onWaterfallScroll, { passive: true });
    }

    updateWaterfallFooter();
  }

  function updateWaterfallFooter() {
    const footer = document.getElementById('bsp-wf-footer');
    if (!footer) return;
    if (!config.infiniteScroll) {
      footer.style.display = 'none';
      return;
    }
    footer.style.display = 'flex';
    if (wfState.showSpinner && wfState.loading) {
      footer.style.opacity = '1';
      footer.innerHTML = `<span class="bsp-wf-spinner"></span><span>加载中...</span>`;
    } else if (wfState.errorMsg) {
      footer.style.opacity = '1';
      footer.textContent = `加载受限（${wfState.errorMsg}），点击重试`;
    } else if (wfState.done) {
      footer.style.opacity = '1';
      footer.textContent = '已加载全部真实结果';
    } else {
      // 正常预加载阶段保持静默无感，不显示转圈干扰视觉
      footer.style.opacity = '0';
      footer.textContent = '';
    }
  }

  function countVisibleCards() {
    const mainList = getMainVideoList();
    if (!mainList) return 0;
    return Array.from(mainList.children)
      .filter((el) => !el.classList.contains('bsp-hidden') && el.offsetParent !== null).length;
  }

  function prewarmCovers(items) {
    if (!Array.isArray(items) || items.length === 0) return;
    const limit = Math.min(items.length, 12);
    for (let i = 0; i < limit; i++) {
      let pic = items[i] && items[i].pic ? items[i].pic : '';
      if (!pic) continue;
      if (pic.startsWith('//')) pic = `https:${pic}`;
      else if (pic.startsWith('http://')) pic = pic.replace(/^http:\/\//, 'https://');
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.decoding = 'async';
      img.src = pic;
    }
  }

  async function fetchWaterfallPageData(pageToLoad, mySession) {
    const keyword = getCurrentKeyword();
    if (!keyword) return { empty: true, items: [], numPages: 0 };

    const urlParams = new URLSearchParams(location.search);
    const rawOrder = (urlParams.get('order') || '').toLowerCase();
    const effectiveOrder = (!rawOrder || rawOrder === 'totalrank')
      ? (config.classicRank ? 'click' : 'totalrank')
      : rawOrder;

    const reqUrl = await buildSignedSearchTypeUrl({
      search_type: 'video',
      keyword,
      order: effectiveOrder,
      page: String(pageToLoad),
      page_size: String(config.pageSize || 30),
      duration: urlParams.get('duration') || '0',
      pubtime_begin_s: urlParams.get('pubtime_begin_s') || '0',
      pubtime_end_s: urlParams.get('pubtime_end_s') || '0',
      platform: 'pc',
      highlight: '1',
    });

    if (mySession !== wfState.sessionId) return null;
    if (!reqUrl) throw new Error('WBI 签名初始化失败');

    const res = await fetchWithGM(reqUrl, config.anonymousMode);
    if (mySession !== wfState.sessionId) return null;

    const json = JSON.parse(res.responseText);
    if (!json || json.code !== 0 || !json.data) {
      throw new Error(`code=${json && json.code}`);
    }

    const rawList = Array.isArray(json.data.result) ? json.data.result : [];
    const numPages = json.data.numPages ? Math.min(50, Number(json.data.numPages) || wfState.maxPages) : 0;
    const filtered = filterItemList(rawList, keyword);
    if (filtered.length > 0) {
      prewarmCovers(filtered);
    }
    return { empty: rawList.length === 0, items: filtered, numPages };
  }

  function startBackgroundPrefetch() {
    if (!config.infiniteScroll || !isVideoListRoute() || wfState.done || wfState.errorMsg) return;
    const targetPage = wfState.nextPage;
    if (targetPage > wfState.maxPages) return;
    if (!getCurrentKeyword()) return;
    if (
      wfState.prefetch &&
      wfState.prefetch.sessionId === wfState.sessionId &&
      wfState.prefetch.page === targetPage
    ) {
      return;
    }

    const mySession = wfState.sessionId;
    const promise = fetchWaterfallPageData(targetPage, mySession).catch((err) => ({ error: err }));
    wfState.prefetch = { sessionId: mySession, page: targetPage, promise };
  }

  function maybeAutoFillWaterfall() {
    if (!config.infiniteScroll || !isVideoListRoute() || wfState.done || wfState.errorMsg) return;
    // 始终静默预取下一页，滚动到达时零等待瞬间插入
    startBackgroundPrefetch();
    if (wfState.loading) return;

    const cols = getCurrentColumnCount();
    const visible = countVisibleCards();
    const minFill = Math.min(config.pageSize || 30, cols * 2);
    const footer = document.getElementById('bsp-wf-footer');
    const footerNear = footer && footer.getBoundingClientRect().top < window.innerHeight + 1400;
    if (visible < minFill || footerNear) {
      loadNextWaterfallPage();
    }
  }

  async function loadNextWaterfallPage() {
    if (!config.infiniteScroll || !isVideoListRoute() || wfState.loading || wfState.done) return;
    const keyword = getCurrentKeyword();
    if (!keyword) return;

    const mySession = wfState.sessionId;
    if (wfState.nextPage > wfState.maxPages) {
      wfState.done = true;
      updateWaterfallFooter();
      return;
    }

    wfState.loading = true;
    wfState.errorMsg = '';
    wfState.showSpinner = false;
    clearTimeout(wfState.spinnerTimer);
    // 仅当真正卡在底部等待超过 450ms 时才淡入极简加载提示，常规命中预取缓存时全程零转圈
    wfState.spinnerTimer = setTimeout(() => {
      if (mySession === wfState.sessionId && wfState.loading) {
        wfState.showSpinner = true;
        updateWaterfallFooter();
      }
    }, 450);

    collectExistingCardIds();
    const pageToLoad = wfState.nextPage;

    try {
      let pageData;
      if (
        wfState.prefetch &&
        wfState.prefetch.sessionId === mySession &&
        wfState.prefetch.page === pageToLoad
      ) {
        const cached = wfState.prefetch;
        wfState.prefetch = null;
        pageData = await cached.promise;
        if (pageData && pageData.error) throw pageData.error;
      } else {
        pageData = await fetchWaterfallPageData(pageToLoad, mySession);
      }

      if (mySession !== wfState.sessionId || !pageData) return;

      if (pageData.numPages) {
        wfState.maxPages = pageData.numPages;
      }

      if (pageData.empty) {
        wfState.done = true;
        wfState.loading = false;
        clearTimeout(wfState.spinnerTimer);
        wfState.showSpinner = false;
        updateWaterfallFooter();
        return;
      }

      const videoList = getMainVideoList();
      if (videoList && pageData.items.length > 0) {
        const frag = document.createDocumentFragment();
        for (const item of pageData.items) {
          const id = item.bvid || (item.aid ? `av${item.aid}` : '');
          if (id && wfState.seenIds.has(id)) continue;
          if (id) wfState.seenIds.add(id);
          frag.appendChild(createVideoCardEl(item));
          wfState.appendedCount++;
        }
        await new Promise((resolve) => {
          requestAnimationFrame(() => {
            if (mySession === wfState.sessionId && videoList.isConnected) {
              videoList.appendChild(frag);
            }
            resolve();
          });
        });
      }

      if (mySession !== wfState.sessionId) return;

      wfState.nextPage++;
      if (wfState.nextPage > wfState.maxPages) {
        wfState.done = true;
      }

      clearTimeout(wfState.spinnerTimer);
      wfState.showSpinner = false;
      wfState.loading = false;
      updateWaterfallFooter();

      // 立即在后台静默预取再下一页，保持始终提前 1 页缓冲
      if (!wfState.done && mySession === wfState.sessionId) {
        startBackgroundPrefetch();
        const footer = document.getElementById('bsp-wf-footer');
        const footerInView = footer && footer.getBoundingClientRect().top < window.innerHeight + 1400;
        const cols = getCurrentColumnCount();
        const minFill = Math.min(config.pageSize || 30, cols * 2);
        if (footerInView || countVisibleCards() < minFill) {
          setTimeout(() => {
            if (mySession === wfState.sessionId) {
              loadNextWaterfallPage();
            }
          }, 60);
        }
      }
    } catch (e) {
      if (mySession !== wfState.sessionId) return;
      log('瀑布流加载失败:', e);
      clearTimeout(wfState.spinnerTimer);
      wfState.showSpinner = false;
      wfState.loading = false;
      wfState.errorMsg = e.message || '网络错误';
      updateWaterfallFooter();
    }
  }

  // =========================================================================
  // 6. CSS 注入（跟随原生分辨率无缝补位 + 100% 原生卡片外观 + 丝滑瀑布流）
  // =========================================================================
  function injectStyles() {
    GM_addStyle(`
      body.bsp-clean-searchbox .search-panel .trending,
      body.bsp-clean-searchbox .trending {
        display: none !important;
      }

      .bsp-hidden {
        display: none !important;
      }

      /* 追加卡片无原生列类时的响应式兜底，正常情况下直接继承 B站原生列宽类 */
      .video-list.row > .bsp-wf-item.bsp-wf-fallback {
        width: 20%;
        padding: 0 8px;
        margin-bottom: 40px;
        box-sizing: border-box;
      }
      @media (min-width: 1700px) {
        .video-list.row > .bsp-wf-item.bsp-wf-fallback {
          width: 16.666667%;
        }
      }
      @media (max-width: 1099px) {
        .video-list.row > .bsp-wf-item.bsp-wf-fallback {
          width: 25%;
        }
      }
      @media (max-width: 760px) {
        .video-list.row > .bsp-wf-item.bsp-wf-fallback {
          width: 50%;
        }
      }

      @keyframes bsp-card-in {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .bsp-wf-item {
        animation: bsp-card-in 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
      }

      @keyframes bsp-spin {
        to { transform: rotate(360deg); }
      }
      .bsp-wf-spinner {
        width: 14px;
        height: 14px;
        border: 2px solid rgba(0, 174, 236, 0.25);
        border-top-color: var(--brand_blue, #00aeec);
        border-radius: 50%;
        display: inline-block;
        margin-right: 8px;
        animation: bsp-spin 0.7s linear infinite;
      }

      /* 像素级还原 B站原生视频卡片 */
      .bsp-card {
        width: 100%;
        display: flex;
        flex-direction: column;
      }
      .bsp-card-cover-link {
        display: block;
        text-decoration: none;
      }
      .bsp-card-cover {
        position: relative;
        width: 100%;
        aspect-ratio: 16 / 10;
        border-radius: 6px;
        overflow: hidden;
        background: var(--bg2, #232527);
      }
      .bsp-card-cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.2s ease;
      }
      .bsp-card-cover-link:hover .bsp-card-cover img {
        transform: scale(1.03);
      }
      .bsp-card-mask {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 38px;
        padding: 16px 8px 6px;
        box-sizing: border-box;
        background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 100%);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #ffffff;
        font-size: 13px;
        line-height: 18px;
        pointer-events: none;
      }
      .bsp-card-stats-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .bsp-card-stat {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        white-space: nowrap;
      }
      .bsp-svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }
      .bsp-card-duration {
        white-space: nowrap;
        flex-shrink: 0;
      }
      .bsp-card-info {
        margin-top: 10px;
        display: flex;
        flex-direction: column;
      }
      .bsp-card-title-link {
        text-decoration: none;
        color: inherit;
      }
      .bsp-card-title {
        margin: 0;
        height: 44px;
        font-size: 15px;
        line-height: 22px;
        font-weight: 500;
        color: var(--text1, #18191c);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        word-break: break-word;
        transition: color 0.15s ease;
      }
      .bsp-card-title-link:hover .bsp-card-title {
        color: var(--brand_blue, #00aeec);
      }
      .bsp-card-title em.keyword {
        color: #f25d8e;
        font-style: normal;
      }
      .bsp-card-bottom {
        margin-top: 4px;
        display: flex;
        align-items: center;
      }
      .bsp-card-owner {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        line-height: 17px;
        color: var(--text3, #9499a0);
        text-decoration: none;
        min-width: 0;
        max-width: 100%;
        transition: color 0.15s ease;
      }
      .bsp-card-owner:hover {
        color: var(--brand_blue, #00aeec);
      }
      .bsp-svg-up {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }
      .bsp-card-author {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .bsp-card-date {
        flex-shrink: 0;
        white-space: nowrap;
      }

      /* 开启瀑布流时隐藏原生底部分页条 */
      body.bsp-infinite-scroll .vui_pagenation,
      body.bsp-infinite-scroll .search-page-video .flex_center.mt_x50,
      body.bsp-infinite-scroll .search-all-list ~ .flex_center.mt_x50 {
        display: none !important;
      }

      #bsp-wf-footer {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 24px;
        margin: 12px 0 32px;
        padding: 6px 16px;
        color: var(--text3, #9499a0);
        font-size: 13px;
        cursor: pointer;
        user-select: none;
        opacity: 0;
        transition: opacity 0.2s ease, color 0.15s ease;
      }
      #bsp-wf-footer:hover {
        color: var(--brand_blue, #00aeec);
      }
    `);
  }

  function applyBodyFlags() {
    if (!document.body) return;
    document.body.classList.toggle('bsp-clean-searchbox', !!config.cleanSearchBox);
    document.body.classList.toggle('bsp-infinite-scroll', !!config.infiniteScroll && isVideoListRoute());
  }

  function purifyDOM() {
    applyBodyFlags();

    const keyword = getCurrentKeyword();

    const mediaRows = document.querySelectorAll('.search-all-list > .media-item, .media-item-col, .media-card');
    mediaRows.forEach((el) => {
      const container = el.closest('.media-item') || el;
      container.classList.toggle('bsp-hidden', !!config.removeMedia);
    });

    const userRows = document.querySelectorAll('.search-all-list > .user-list, .search-all-list > .user-item, .search-all-list > .bili-user-card');
    userRows.forEach((el) => {
      el.classList.toggle('bsp-hidden', !!config.removeUser);
    });

    // 仅对主视频列表里的 B站原生卡片做 DOM 兜底净化，不动 UP主推荐卡片与追加的 .bsp-wf-item
    const mainList = getMainVideoList();
    const cardWrappers = mainList
      ? mainList.querySelectorAll(':scope > .video-list-item:not(.bsp-wf-item), :scope > div:not(.bsp-wf-item)')
      : [];
    const seen = new Set();

    cardWrappers.forEach((node) => {
      const card = node.classList.contains('video-list-item')
        ? node
        : (node.closest('.video-list-item') || node);
      if (card.classList.contains('bsp-wf-item') || seen.has(card)) return;
      seen.add(card);

      let hide = false;
      if (config.removeAd && card.querySelector('.bili-video-card__info--ad, [class*="--ad"], a[href*="cm.bilibili.com"]')) {
        hide = true;
      } else if (config.removeCheese && card.querySelector('.bili-video-card__info--cheese, a[href*="/cheese/"]')) {
        hide = true;
      } else if (config.removeLive && card.querySelector('.bili-video-card__info--living, a[href*="live.bilibili.com"]')) {
        hide = true;
      } else if (
        config.removeRecBackfill &&
        keyword &&
        (state.apiInterceptedCount === 0 || state.modeStatus === 'fallback') &&
        !card.querySelector('em.keyword')
      ) {
        hide = true;
      } else if (config.strictMatch && keyword) {
        const titleEl = card.querySelector('.bili-video-card__info--tit, h3');
        const authorEl = card.querySelector('.bili-video-card__info--author');
        const titleText = (titleEl && (titleEl.getAttribute('title') || titleEl.textContent)) || '';
        const authorText = (authorEl && authorEl.textContent) || '';
        if (titleText && !matchesStrictKeyword([titleText, authorText], keyword)) {
          hide = true;
        }
      }

      card.classList.toggle('bsp-hidden', hide);
    });

    if (config.cleanSearchBox) {
      const input = document.querySelector('.search-input-el');
      if (input && input.placeholder && input.placeholder !== '搜索内容') {
        input.placeholder = '搜索内容';
      }
    }

    if (config.infiniteScroll && isVideoListRoute()) {
      const currentKey = getCurrentQueryKey();
      if (wfState.queryKey && wfState.queryKey !== currentKey) {
        resetWaterfall(2, 50);
      } else if (!wfState.queryKey) {
        wfState.queryKey = currentKey;
      }
      ensureWaterfallMounted();
      maybeAutoFillWaterfall();
    } else {
      ensureWaterfallMounted();
    }
  }

  function triggerSpaRefetch() {
    const searchBtn = document.querySelector('.search-button');
    if (searchBtn) {
      log('触发搜索按钮以刷新结果');
      searchBtn.click();
      return true;
    }
    return false;
  }

  // =========================================================================
  // 7. 可视化设置面板（Shadow DOM 隔离，由油猴菜单弹出，支持实时调节与自动刷新）
  // =========================================================================
  const SETTINGS_GROUPS = [
    {
      title: '瀑布流与加载',
      items: [
        {
          key: 'infiniteScroll',
          type: 'toggle',
          label: '丝滑无限瀑布流（默认）',
          desc: '自动跟随网页分辨率补齐空位，提前 1200px 预加载下一页',
          effect: 'waterfall',
        },
        {
          key: 'pageSize',
          type: 'slider',
          label: '每批加载条数',
          desc: '单次搜索与瀑布流预加载的视频数量（推荐 30 或 36）',
          min: 12,
          max: 50,
          step: 1,
          unit: '条',
          presets: [
            { label: '24', value: 24 },
            { label: '30', value: 30 },
            { label: '36', value: 36 },
            { label: '42', value: 42 },
            { label: '48', value: 48 },
          ],
          effect: 'refetch',
        },
      ],
    },
    {
      title: '召回与排序',
      items: [
        {
          key: 'classicRank',
          type: 'toggle',
          label: '旧版真实召回',
          desc: '综合排序绕过热门灌水，使用真实召回并按经典相关度重排',
          effect: 'refetch',
        },
        {
          key: 'anonymousMode',
          type: 'toggle',
          label: '匿名去个性化搜索',
          desc: '剥离登录态 Cookie 画像，以独立游客身份拉取中立结果',
          effect: 'refetch',
        },
        {
          key: 'removeRecBackfill',
          type: 'toggle',
          label: '过滤灌水热门推荐',
          desc: '剔除 B站混入搜索结果的无关热门推荐卡片',
          effect: 'refetch',
        },
        {
          key: 'strictMatch',
          type: 'toggle',
          label: '严格关键词匹配',
          desc: '仅保留标题/标签/UP主完整匹配关键词的结果（支持 -排除词）',
          effect: 'refetch',
        },
      ],
    },
    {
      title: '卡片过滤与保留',
      items: [
        {
          key: 'removeUser',
          type: 'toggle',
          label: '去除顶部 UP主推荐卡',
          desc: '默认关闭（保留 UP主推荐且不影响其排版）；开启则隐藏',
          effect: 'refetch',
        },
        {
          key: 'removeMedia',
          type: 'toggle',
          label: '去除顶部影视/番剧/短剧大卡',
          desc: '隐藏综合搜索顶部的影视、番剧、短剧大横卡；关闭即可保留',
          effect: 'refetch',
        },
        {
          key: 'removeAd',
          type: 'toggle',
          label: '去除广告推广卡',
          desc: '过滤搜索结果中的商业推广与广告卡片',
          effect: 'refetch',
        },
        {
          key: 'removeCheese',
          type: 'toggle',
          label: '去除课堂/付费课程',
          desc: '隐藏 B站课堂等付费课程卡片',
          effect: 'refetch',
        },
        {
          key: 'removeLive',
          type: 'toggle',
          label: '去除直播间混排',
          desc: '过滤混排在视频列表中的直播间卡片',
          effect: 'refetch',
        },
        {
          key: 'cleanSearchBox',
          type: 'toggle',
          label: '去除搜索框热搜推荐',
          desc: '清除搜索框默认推荐词并隐藏下拉热搜榜',
          effect: 'instant',
        },
      ],
    },
    {
      title: '调试与维护',
      items: [
        {
          key: 'debug',
          type: 'toggle',
          label: '控制台调试日志',
          desc: '在浏览器开发者工具 Console 中输出详细运行日志',
          effect: 'instant',
        },
      ],
    },
  ];

  const panelRef = {
    host: null,
    shadow: null,
    controls: new Map(),
    toastEl: null,
    statusBadgeEl: null,
  };

  function showPanelToast(text, isBusy = false) {
    if (!panelRef.toastEl) return;
    panelRef.toastEl.textContent = text;
    panelRef.toastEl.classList.toggle('is-busy', !!isBusy);
    panelRef.toastEl.classList.add('is-visible');
    clearTimeout(state.toastTimer);
    if (!isBusy) {
      state.toastTimer = setTimeout(() => {
        if (panelRef.toastEl) panelRef.toastEl.classList.remove('is-visible');
      }, 1800);
    }
  }

  function scheduleAutoRefetch(delayMs = 420) {
    clearTimeout(state.refetchTimer);
    showPanelToast('已保存，正在刷新结果...', true);
    state.refetchTimer = setTimeout(() => {
      state.refetchTimer = null;
      resetWaterfall(2, 50);
      purifyDOM();
      const triggered = triggerSpaRefetch();
      if (triggered) {
        showPanelToast('已自动刷新搜索结果', false);
      } else {
        location.reload();
      }
    }, delayMs);
  }

  function applyConfigChange(key, value, effect) {
    config[key] = value;
    saveConfig();

    if (key === 'anonymousMode' && value) {
      getGuestIdentity(false);
    }
    if ((key === 'classicRank' || key === 'infiniteScroll') && value) {
      getWbiKeys();
    }

    if (effect === 'instant') {
      applyBodyFlags();
      purifyDOM();
      showPanelToast('已实时生效', false);
    } else if (effect === 'waterfall') {
      applyBodyFlags();
      if (config.infiniteScroll) {
        resetWaterfall(2, 50);
        ensureWaterfallMounted();
        maybeAutoFillWaterfall();
      } else {
        ensureWaterfallMounted();
      }
      showPanelToast(config.infiniteScroll ? '已开启无限瀑布流' : '已切换为原生分页', false);
    } else if (effect === 'refetch') {
      purifyDOM();
      scheduleAutoRefetch(420);
    }

    syncPanelUI();
  }

  function buildPanelStyles() {
    return `
      :host {
        all: initial;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      }
      * {
        box-sizing: border-box;
      }
      .bsp-backdrop {
        position: fixed;
        inset: 0;
        z-index: 2147483640;
        background: rgba(0, 0, 0, 0.14);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.22s ease;
      }
      .bsp-backdrop.is-open {
        opacity: 1;
        pointer-events: auto;
      }
      .bsp-drawer {
        position: fixed;
        top: 12px;
        right: 12px;
        bottom: 12px;
        width: 368px;
        max-width: calc(100vw - 24px);
        z-index: 2147483641;
        display: flex;
        flex-direction: column;
        border-radius: 14px;
        background: color-mix(in srgb, var(--bg1, #ffffff) 88%, transparent);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        border: 1px solid var(--line_regular, rgba(128, 128, 128, 0.22));
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.18), 0 2px 8px rgba(0, 0, 0, 0.08);
        color: var(--text1, #18191c);
        transform: translateX(calc(100% + 24px));
        opacity: 0;
        pointer-events: none;
        transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
        overflow: hidden;
      }
      .bsp-drawer.is-open {
        transform: translateX(0);
        opacity: 1;
        pointer-events: auto;
      }
      .bsp-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 18px 14px;
        border-bottom: 1px solid var(--line_light, rgba(128, 128, 128, 0.16));
        flex-shrink: 0;
      }
      .bsp-title-wrap {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .bsp-title-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .bsp-title {
        font-size: 16px;
        font-weight: 600;
        color: var(--text1, #18191c);
        letter-spacing: 0.2px;
      }
      .bsp-version {
        font-size: 11px;
        font-weight: 500;
        padding: 1px 6px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--brand_blue, #00aeec) 14%, transparent);
        color: var(--brand_blue, #00aeec);
      }
      .bsp-subtitle {
        font-size: 12px;
        color: var(--text3, #9499a0);
      }
      .bsp-close-btn {
        width: 30px;
        height: 30px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text2, #61666d);
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        line-height: 1;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .bsp-close-btn:hover {
        background: var(--bg2, rgba(128, 128, 128, 0.12));
        color: var(--text1, #18191c);
      }
      .bsp-body {
        flex: 1;
        overflow-y: auto;
        padding: 12px 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .bsp-body::-webkit-scrollbar {
        width: 5px;
      }
      .bsp-body::-webkit-scrollbar-thumb {
        background: rgba(128, 128, 128, 0.28);
        border-radius: 999px;
      }
      .bsp-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .bsp-group-title {
        font-size: 12px;
        font-weight: 600;
        color: var(--text3, #9499a0);
        padding: 0 4px;
        letter-spacing: 0.4px;
      }
      .bsp-group-card {
        border-radius: 10px;
        background: color-mix(in srgb, var(--bg2, #f6f7f8) 82%, transparent);
        border: 1px solid var(--line_light, rgba(128, 128, 128, 0.14));
        overflow: hidden;
      }
      .bsp-item {
        padding: 11px 13px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        border-bottom: 1px solid var(--line_light, rgba(128, 128, 128, 0.12));
      }
      .bsp-item:last-child {
        border-bottom: none;
      }
      .bsp-item-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .bsp-item-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        flex: 1;
      }
      .bsp-item-label {
        font-size: 13.5px;
        font-weight: 500;
        color: var(--text1, #18191c);
        line-height: 1.35;
      }
      .bsp-item-desc {
        font-size: 11.5px;
        color: var(--text3, #9499a0);
        line-height: 1.4;
      }
      /* Toggle Switch */
      .bsp-switch {
        position: relative;
        width: 40px;
        height: 22px;
        flex-shrink: 0;
        display: inline-block;
        cursor: pointer;
      }
      .bsp-switch input {
        opacity: 0;
        width: 0;
        height: 0;
        position: absolute;
      }
      .bsp-switch-track {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        background: rgba(148, 153, 160, 0.42);
        transition: background 0.2s ease;
      }
      .bsp-switch-track::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
        transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .bsp-switch input:checked + .bsp-switch-track {
        background: var(--brand_blue, #00aeec);
      }
      .bsp-switch input:checked + .bsp-switch-track::after {
        transform: translateX(18px);
      }
      /* Slider */
      .bsp-slider-value {
        font-size: 12.5px;
        font-weight: 600;
        color: var(--brand_blue, #00aeec);
        background: color-mix(in srgb, var(--brand_blue, #00aeec) 12%, transparent);
        padding: 2px 8px;
        border-radius: 6px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .bsp-range {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 5px;
        border-radius: 999px;
        background: rgba(148, 153, 160, 0.32);
        outline: none;
        cursor: pointer;
        margin: 2px 0;
      }
      .bsp-range::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--brand_blue, #00aeec);
        border: 2px solid #ffffff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.26);
        cursor: pointer;
        transition: transform 0.14s ease;
      }
      .bsp-range::-webkit-slider-thumb:hover {
        transform: scale(1.14);
      }
      .bsp-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .bsp-pill {
        border: 1px solid var(--line_regular, rgba(128, 128, 128, 0.22));
        background: var(--bg1, #ffffff);
        color: var(--text2, #61666d);
        font-size: 11.5px;
        padding: 3px 9px;
        border-radius: 999px;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .bsp-pill:hover {
        border-color: var(--brand_blue, #00aeec);
        color: var(--brand_blue, #00aeec);
      }
      .bsp-pill.is-active {
        background: var(--brand_blue, #00aeec);
        border-color: var(--brand_blue, #00aeec);
        color: #ffffff;
        font-weight: 500;
      }
      /* Footer Actions */
      .bsp-footer {
        padding: 12px 14px;
        border-top: 1px solid var(--line_light, rgba(128, 128, 128, 0.16));
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex-shrink: 0;
        background: color-mix(in srgb, var(--bg1, #ffffff) 70%, transparent);
      }
      .bsp-actions {
        display: flex;
        gap: 8px;
      }
      .bsp-btn {
        flex: 1;
        height: 34px;
        border-radius: 8px;
        border: 1px solid var(--line_regular, rgba(128, 128, 128, 0.24));
        background: var(--bg2, #f6f7f8);
        color: var(--text1, #18191c);
        font-size: 12.5px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }
      .bsp-btn:hover {
        border-color: var(--brand_blue, #00aeec);
        color: var(--brand_blue, #00aeec);
      }
      .bsp-btn-danger:hover {
        border-color: #f25d8e;
        color: #f25d8e;
      }
      .bsp-toast {
        font-size: 12px;
        color: var(--brand_blue, #00aeec);
        text-align: center;
        min-height: 17px;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      .bsp-toast.is-visible {
        opacity: 1;
      }
      .bsp-toast.is-busy {
        color: var(--text2, #61666d);
      }
    `;
  }

  function ensureSettingsPanel() {
    if (panelRef.host && panelRef.host.isConnected) return;

    const host = document.createElement('div');
    host.id = 'bsp-settings-host';
    const shadow = host.attachShadow({ mode: 'open' });

    const styleEl = document.createElement('style');
    styleEl.textContent = buildPanelStyles();
    shadow.appendChild(styleEl);

    const backdrop = document.createElement('div');
    backdrop.className = 'bsp-backdrop';
    backdrop.addEventListener('click', closeSettingsPanel);

    const drawer = document.createElement('aside');
    drawer.className = 'bsp-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'BiliSearchPurify 设置面板');

    const header = document.createElement('div');
    header.className = 'bsp-header';
    header.innerHTML = `
      <div class="bsp-title-wrap">
        <div class="bsp-title-row">
          <svg width="22" height="22" viewBox="0 0 128 128" style="flex-shrink:0" aria-hidden="true">
            <g stroke="#FB7299" stroke-width="8" stroke-linecap="round"><line x1="41" y1="16" x2="55" y2="36"/><line x1="87" y1="16" x2="73" y2="36"/></g>
            <rect x="12" y="34" width="104" height="78" rx="23" fill="#FB7299"/>
            <rect x="24" y="46" width="80" height="54" rx="14" fill="#FFFFFF"/>
            <path d="M58 53 C60 64.5 65.5 70 77 72 C65.5 74 60 79.5 58 91 C56 79.5 50.5 74 39 72 C50.5 70 56 64.5 58 53 Z" fill="#00AEEC"/>
            <path d="M84 56 C85.1 61.5 87.5 63.9 93 65 C87.5 66.1 85.1 68.5 84 74 C82.9 68.5 80.5 66.1 75 65 C80.5 63.9 82.9 61.5 84 56 Z" fill="#FB7299"/>
            <path d="M108 16 C109.2 22.2 111.8 24.8 118 26 C111.8 27.2 109.2 29.8 108 36 C106.8 29.8 104.2 27.2 98 26 C104.2 24.8 106.8 22.2 108 16 Z" fill="#00AEEC"/>
          </svg>
          <span class="bsp-title">BiliSearchPurify</span>
          <span class="bsp-version">v0.4.3</span>
        </div>
        <span class="bsp-subtitle">修改选项自动保存并即时生效 / 自动刷新</span>
      </div>
      <button class="bsp-close-btn" type="button" title="关闭 (Esc)">&times;</button>
    `;
    header.querySelector('.bsp-close-btn').addEventListener('click', closeSettingsPanel);
    drawer.appendChild(header);

    const body = document.createElement('div');
    body.className = 'bsp-body';
    panelRef.controls.clear();

    const createItemText = (label, desc) => {
      const textWrap = document.createElement('div');
      textWrap.className = 'bsp-item-text';
      const labelSpan = document.createElement('span');
      labelSpan.className = 'bsp-item-label';
      labelSpan.textContent = label;
      const descSpan = document.createElement('span');
      descSpan.className = 'bsp-item-desc';
      descSpan.textContent = desc;
      textWrap.appendChild(labelSpan);
      textWrap.appendChild(descSpan);
      return textWrap;
    };

    SETTINGS_GROUPS.forEach((group) => {
      const groupEl = document.createElement('section');
      groupEl.className = 'bsp-group';

      const titleEl = document.createElement('div');
      titleEl.className = 'bsp-group-title';
      titleEl.textContent = group.title;
      groupEl.appendChild(titleEl);

      const cardEl = document.createElement('div');
      cardEl.className = 'bsp-group-card';

      group.items.forEach((item) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'bsp-item';

        if (item.type === 'toggle') {
          const row = document.createElement('div');
          row.className = 'bsp-item-row';

          const textWrap = createItemText(item.label, item.desc);

          const labelEl = document.createElement('label');
          labelEl.className = 'bsp-switch';
          const input = document.createElement('input');
          input.type = 'checkbox';
          input.checked = !!config[item.key];
          const track = document.createElement('span');
          track.className = 'bsp-switch-track';
          labelEl.appendChild(input);
          labelEl.appendChild(track);

          input.addEventListener('change', () => {
            applyConfigChange(item.key, input.checked, item.effect);
          });

          row.appendChild(textWrap);
          row.appendChild(labelEl);
          itemEl.appendChild(row);
          panelRef.controls.set(item.key, { type: 'toggle', input });
        } else if (item.type === 'slider') {
          const row = document.createElement('div');
          row.className = 'bsp-item-row';
          const textWrap = createItemText(item.label, item.desc);
          const badge = document.createElement('span');
          badge.className = 'bsp-slider-value';
          row.appendChild(textWrap);
          row.appendChild(badge);
          itemEl.appendChild(row);

          const range = document.createElement('input');
          range.type = 'range';
          range.className = 'bsp-range';
          range.min = String(item.min);
          range.max = String(item.max);
          range.step = String(item.step || 1);

          const presetsWrap = document.createElement('div');
          presetsWrap.className = 'bsp-presets';
          const pillEls = (item.presets || []).map((p) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bsp-pill';
            btn.textContent = p.label;
            btn.dataset.val = String(p.value);
            btn.addEventListener('click', () => {
              applyConfigChange(item.key, p.value, item.effect);
            });
            presetsWrap.appendChild(btn);
            return btn;
          });

          range.addEventListener('input', () => {
            const val = Number(range.value);
            badge.textContent = `${val} ${item.unit || ''}`.trim();
            pillEls.forEach((btn) => {
              btn.classList.toggle('is-active', Number(btn.dataset.val) === val);
            });
          });
          range.addEventListener('change', () => {
            const val = Number(range.value);
            applyConfigChange(item.key, val, item.effect);
          });

          itemEl.appendChild(range);
          if (pillEls.length) itemEl.appendChild(presetsWrap);
          panelRef.controls.set(item.key, { type: 'slider', range, badge, pillEls, unit: item.unit || '' });
        }

        cardEl.appendChild(itemEl);
      });

      groupEl.appendChild(cardEl);
      body.appendChild(groupEl);
    });

    drawer.appendChild(body);

    const footer = document.createElement('div');
    footer.className = 'bsp-footer';

    const actions = document.createElement('div');
    actions.className = 'bsp-actions';

    const resetGuestBtn = document.createElement('button');
    resetGuestBtn.type = 'button';
    resetGuestBtn.className = 'bsp-btn';
    resetGuestBtn.textContent = '重置游客身份 (buvid)';
    resetGuestBtn.addEventListener('click', async () => {
      showPanelToast('正在重置游客身份...', true);
      await getGuestIdentity(true);
      scheduleAutoRefetch(120);
    });

    const resetDefaultBtn = document.createElement('button');
    resetDefaultBtn.type = 'button';
    resetDefaultBtn.className = 'bsp-btn bsp-btn-danger';
    resetDefaultBtn.textContent = '恢复默认设置';
    resetDefaultBtn.addEventListener('click', () => {
      Object.assign(config, DEFAULT_CONFIG);
      saveConfig();
      applyBodyFlags();
      syncPanelUI();
      scheduleAutoRefetch(150);
    });

    actions.appendChild(resetGuestBtn);
    actions.appendChild(resetDefaultBtn);

    const toastEl = document.createElement('div');
    toastEl.className = 'bsp-toast';
    panelRef.toastEl = toastEl;

    footer.appendChild(actions);
    footer.appendChild(toastEl);
    drawer.appendChild(footer);

    shadow.appendChild(backdrop);
    shadow.appendChild(drawer);

    (document.documentElement || document.body).appendChild(host);
    panelRef.host = host;
    panelRef.shadow = shadow;
    syncPanelUI();
  }

  function syncPanelUI() {
    if (!panelRef.shadow) return;
    panelRef.controls.forEach((ctrl, key) => {
      const val = config[key];
      if (ctrl.type === 'toggle') {
        ctrl.input.checked = !!val;
      } else if (ctrl.type === 'slider') {
        ctrl.range.value = String(val);
        ctrl.badge.textContent = `${val} ${ctrl.unit}`.trim();
        ctrl.pillEls.forEach((btn) => {
          btn.classList.toggle('is-active', Number(btn.dataset.val) === val);
        });
      }
    });
  }

  function openSettingsPanel() {
    ensureSettingsPanel();
    syncPanelUI();
    state.panelOpen = true;
    requestAnimationFrame(() => {
      if (!panelRef.shadow) return;
      panelRef.shadow.querySelector('.bsp-backdrop').classList.add('is-open');
      panelRef.shadow.querySelector('.bsp-drawer').classList.add('is-open');
    });
  }

  function closeSettingsPanel() {
    state.panelOpen = false;
    if (!panelRef.shadow) return;
    panelRef.shadow.querySelector('.bsp-backdrop').classList.remove('is-open');
    panelRef.shadow.querySelector('.bsp-drawer').classList.remove('is-open');
  }

  function toggleSettingsPanel() {
    if (state.panelOpen) {
      closeSettingsPanel();
    } else {
      openSettingsPanel();
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.panelOpen) {
      closeSettingsPanel();
    }
  });

  function registerMenus() {
    if (typeof GM_unregisterMenuCommand === 'function') {
      state.menuIds.forEach((id) => {
        try { GM_unregisterMenuCommand(id); } catch { /* ignore */ }
      });
      state.menuIds = [];
    }

    const add = (label, fn) => {
      const id = GM_registerMenuCommand(label, fn);
      if (id !== undefined) state.menuIds.push(id);
    };

    add('⚙️ 打开可视化设置面板', () => toggleSettingsPanel());
    add('🔄 重置游客身份 (buvid)', async () => {
      await getGuestIdentity(true);
      resetWaterfall(2, 50);
      if (!triggerSpaRefetch()) location.reload();
    });
  }

  // =========================================================================
  // 8. 启动与 SPA 监听
  // =========================================================================
  hookFetch();
  hookXHR();
  injectStyles();
  registerMenus();

  if (config.anonymousMode) {
    getGuestIdentity(false);
  }
  if (config.classicRank || config.infiniteScroll) {
    getWbiKeys();
  }

  function onDomReady() {
    purifyDOM();

    if ((config.anonymousMode || config.classicRank) && !state.ssrRefreshAttempted) {
      state.ssrRefreshAttempted = true;
      setTimeout(() => {
        if (state.apiStartedCount === 0 && state.apiInterceptedCount === 0) {
          triggerSpaRefetch();
        }
      }, 900);
    }

    let timer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        purifyDOM();
      }, 150);
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const origPush = history.pushState;
    const origReplace = history.replaceState;
    const onRouteChange = () => {
      setTimeout(() => {
        const currentKey = getCurrentQueryKey();
        if (wfState.queryKey !== currentKey) {
          resetWaterfall(2, 50);
        }
        purifyDOM();
      }, 200);
    };
    history.pushState = function () {
      origPush.apply(this, arguments);
      onRouteChange();
    };
    history.replaceState = function () {
      origReplace.apply(this, arguments);
      onRouteChange();
    };
    window.addEventListener('popstate', onRouteChange);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady, { once: true });
  } else {
    onDomReady();
  }
})();
