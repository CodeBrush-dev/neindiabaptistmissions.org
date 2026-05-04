// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.neindiabaptistmissions.org",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.neindiabaptistmissions.org/","title_tag":"NE India Baptist Missions, Church Planting NE India | NEIBM","meta_description":"Independent Fundamental Baptist ministry for church planting, evangelistic meetings, orphanage ministry and pastoral training through Grace Baptist Bible College in NE India."},{"page_url":"https://www.neindiabaptistmissions.org/about-us","title_tag":"Gospel Proclamation & Church Planting NE India | NEIBM","meta_description":"Independent Fundamental Baptist mission partnering with Baptist churches in NE India for Gospel proclamation, church planting and pastoral training across Manipur and nearby states."},{"page_url":"https://www.neindiabaptistmissions.org/services","title_tag":"Independent Fundamental Baptist Leaders NE India | NEIBM","meta_description":"Meet NE India Baptist Missions leadership serving Independent Fundamental Baptist churches in Manipur, focusing on Gospel proclamation, church planting and pastoral training."},{"page_url":"https://www.neindiabaptistmissions.org/statement-of-faith","title_tag":"Independent Fundamental Baptist Statement of Faith | NEIBM","meta_description":"Read the Independent Fundamental Baptist doctrinal statement of NE India Baptist Missions, affirming Biblical authority, salvation in Christ, the Church and Gospel proclamation."},{"page_url":"https://www.neindiabaptistmissions.org/independent-baptist-bible-institute","title_tag":"Grace Baptist Bible College, Pastoral Training India | NEIBM","meta_description":"Grace Baptist Bible College & Seminary in Manipur provides Biblical, theological and pastoral training in India for Independent Fundamental Baptist pastors, evangelists and church leaders."},{"page_url":"https://www.neindiabaptistmissions.org/donate","title_tag":"Support Church Planting & Orphanage Ministry Manipur | NEIBM","meta_description":"Give to NE India Baptist Missions to support church planting in NE India, pastoral training at Grace Baptist Bible College, and orphanage ministry in Manipur. 501(c)(3) tax-deductible."},{"page_url":"https://www.neindiabaptistmissions.org/events","title_tag":"Evangelistic Meetings & Leadership Conferences | NEIBM","meta_description":"Learn about NE India Baptist Missions activities, including evangelistic meetings in NE India and leadership conferences for Baptist pastors and church leaders across Manipur."},{"page_url":"https://www.neindiabaptistmissions.org/contact","title_tag":"Contact NE India Baptist Missions, Baptist Churches India | NEIBM","meta_description":"Contact NE India Baptist Missions to partner with Independent Fundamental Baptist churches in India for Gospel proclamation, church planting, evangelistic meetings and pastoral training."}],"keywords":["NE India Baptist Missions","independent fundamental baptist","grace baptist bible college","church planting ne india","evangelistic meetings ne india","pastoral training india","orphanage ministry manipur","gospel proclamation ne india","leadership conferences baptist","baptist churches india"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.neindiabaptistmissions.org/#organization",
  "name": "NE India Baptist Missions",
  "url": "https://www.neindiabaptistmissions.org/",
  "description": "NE India Baptist Missions is an Independent Fundamental Baptist mission board partnering with Independent Fundamental Baptist Churches in Manipur and across Northeast India to proclaim the Gospel of Jesus Christ, plant local churches, train pastors and church leaders, and support orphan ministries and Grace Baptist Bible College & Seminary.",
  "logo": "https://static.wixstatic.com/media/790a78_d0aeb95832c047958c352ce95ffbc45c~mv2.png/v1/crop/x_0,y_32,w_2538,h_721/fill/w_1040,h_296,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/NEIBM%20and%20GBBC%26S%20Logos%20(Masthead)_edited.png",
  "image": [
    "https://static.wixstatic.com/media/790a78_68c3a15fdf194a0e84ffa1bf879a9c32~mv2.png/v1/crop/x_156,y_0,w_2687,h_1566/fill/w_720,h_420,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/GBBCandS%20Facilities%20for%20Web%20Site_edited.png",
    "https://static.wixstatic.com/media/790a78_21febaccfeea460d84b5e6613e17ba6b~mv2_d_3264_2448_s_4_2.jpg/v1/fill/w_291,h_225,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_5687_JPG.jpg"
  ],
  "email": "mailto:Jim@NEIndiaBaptistMissions.org",
  "telephone": "+1-908-500-0868",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "46 Bingham Lane",
    "addressLocality": "Crossville",
    "addressRegion": "TN",
    "postalCode": "38558",
    "addressCountry": "US"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "General",
      "telephone": "+1-908-500-0868",
      "email": "mailto:Jim@NEIndiaBaptistMissions.org"
    },
    {
      "@type": "ContactPoint",
      "contactType": "Office",
      "telephone": "+1-931-707-0741"
    }
  ],
  "founder": [
    {
      "@type": "Person",
      "name": "Jim Colyn",
      "jobTitle": "Director",
      "email": "mailto:Jim@neindiabaptistmissions.org"
    },
    {
      "@type": "Person",
      "name": "Judy Colyn",
      "jobTitle": "Director",
      "email": "mailto:Judy@neindiabaptistmissions.org"
    }
  ],
  "member": [
    {
      "@type": "Person",
      "name": "Thangminlun (Helun) Chongloi",
      "jobTitle": "Bible College and Events Coordinator"
    },
    {
      "@type": "Person",
      "name": "David Weber",
      "jobTitle": "Trustee"
    },
    {
      "@type": "Person",
      "name": "Dwain Pollard",
      "jobTitle": "Trustee"
    }
  ],
  "sameAs": [],
  "potentialAction": [
    {
      "@type": "DonateAction",
      "name": "Give to NE India Baptist Missions",
      "target": "https://www.neindiabaptistmissions.org/donate",
      "description": "Support NE India Baptist Missions in church planting, Bible college training, and orphan ministries in Northeast India."
    },
    {
      "@type": "SubscribeAction",
      "name": "Subscribe for Emails",
      "target": "https://www.neindiabaptistmissions.org/"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
