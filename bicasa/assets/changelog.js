/* ==========================================================================
   Bicasa Changelog Timeline Renderer
   Reads window.BICASA_RELEASES and window.BICASA_RELEASE_UI
   Safe DOM construction exclusively (textContent / createElement, zero HTML strings)
   ========================================================================== */

(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function createIcon(paths) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    for (var i = 0; i < paths.length; i++) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", paths[i]);
      svg.appendChild(p);
    }
    return svg;
  }

  function resolveLang(override) {
    if (override === "zh-TW" || override === "en") return override;
    if (typeof window.BICASA_GET_LANG === "function") {
      return window.BICASA_GET_LANG();
    }
    return document.documentElement.lang === "zh-Hant" ? "zh-TW" : "en";
  }

  function renderChangelog(langOverride) {
    var container = document.querySelector("[data-changelog-list]");
    var releases = window.BICASA_RELEASES;
    var uiAll = window.BICASA_RELEASE_UI;
    if (!container || !Array.isArray(releases) || !uiAll) return;

    var lang = resolveLang(langOverride);
    var ui = uiAll[lang] || uiAll.en;
    var frag = document.createDocumentFragment();

    for (var i = 0; i < releases.length; i++) {
      var rel = releases[i];
      var article = document.createElement("article");
      article.className = "changelog-entry" + (rel.isLatest ? " is-latest" : "");
      article.id = rel.version;

      var node = document.createElement("span");
      node.className = "changelog-node";
      node.setAttribute("aria-hidden", "true");
      article.appendChild(node);

      var card = document.createElement("div");
      card.className = "changelog-card" + (rel.isLatest ? " is-latest" : "");

      /* Card header */
      var header = document.createElement("div");
      header.className = "changelog-card-header";

      var meta = document.createElement("div");
      meta.className = "changelog-card-meta";

      var heading = document.createElement("h2");
      heading.className = "changelog-version";
      heading.textContent = rel.version;
      meta.appendChild(heading);

      if (rel.isLatest) {
        var latestPill = document.createElement("span");
        latestPill.className = "changelog-latest-pill";
        latestPill.textContent = ui.latest;
        meta.appendChild(latestPill);
      }

      var time = document.createElement("time");
      time.className = "changelog-date";
      time.setAttribute("datetime", rel.date);
      time.textContent = rel.date;
      meta.appendChild(time);

      header.appendChild(meta);

      /* Optional action buttons */
      if (rel.isLatest || rel.githubReleaseUrl) {
        var actions = document.createElement("div");
        actions.className = "changelog-card-actions";

        if (rel.isLatest) {
          var dlBtn = document.createElement("a");
          dlBtn.className = "changelog-btn-download";
          dlBtn.href = "../download/";
          dlBtn.appendChild(createIcon(["M12 3v12", "m7 10 5 5 5-5", "M5 21h14"]));
          var dlSpan = document.createElement("span");
          dlSpan.textContent = ui.downloadPrefix + rel.version;
          dlBtn.appendChild(dlSpan);
          actions.appendChild(dlBtn);
        }

        if (rel.githubReleaseUrl) {
          var ghBtn = document.createElement("a");
          ghBtn.className = "changelog-btn-gh";
          ghBtn.href = rel.githubReleaseUrl;
          ghBtn.target = "_blank";
          ghBtn.rel = "noopener noreferrer";
          var ghSpan = document.createElement("span");
          ghSpan.textContent = ui.viewOnGithub;
          ghBtn.appendChild(ghSpan);
          ghBtn.appendChild(createIcon(["M7 17 17 7", "M7 7h10v10"]));
          actions.appendChild(ghBtn);
        }

        header.appendChild(actions);
      }

      card.appendChild(header);

      /* Release items list */
      var list = document.createElement("ul");
      list.className = "changelog-items";

      var items = Array.isArray(rel.items) ? rel.items : [];
      for (var j = 0; j < items.length; j++) {
        var item = items[j];
        var type = item.type || "improved";
        var li = document.createElement("li");
        li.className = "changelog-item";

        var tag = document.createElement("span");
        tag.className = "changelog-tag changelog-tag--" + type;
        if (item.label && item.label[lang]) {
          tag.textContent = item.label[lang];
        } else if (ui.tags && ui.tags[type]) {
          tag.textContent = ui.tags[type];
        } else {
          tag.textContent = type;
        }
        li.appendChild(tag);

        var p = document.createElement("p");
        p.className = "changelog-item-text";
        p.textContent = (item.text && (item.text[lang] || item.text.en)) || "";
        li.appendChild(p);

        list.appendChild(li);
      }

      card.appendChild(list);
      article.appendChild(card);
      frag.appendChild(article);
    }

    container.replaceChildren(frag);
  }

  document.addEventListener("bicasa:langchange", function (ev) {
    renderChangelog(ev && ev.detail ? ev.detail.lang : undefined);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      renderChangelog();
    });
  } else {
    renderChangelog();
  }
})();
