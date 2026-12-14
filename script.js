const siteList = document.getElementById("site-list");
const status = document.getElementById("status");

function nameFromFolder(folder) {
  return folder
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function nameFromTitle(title, folder) {
  const name = title
    .replace(/\s*[|–—-]\s*.*/, "")
    .replace(/\b(studio|website)\b$/i, "")
    .trim();

  return name || nameFromFolder(folder);
}

function indexUrl(entry) {
  if (typeof entry !== "string") {
    return entry.url;
  }

  if (/(^|\/)index\.html(?:[?#]|$)/i.test(entry)) {
    return entry;
  }

  return `${entry.replace(/\/$/, "")}/index.html`;
}

function folderName(entry) {
  if (typeof entry === "object" && entry.name) {
    return entry.name;
  }

  const url = indexUrl(entry).replace(/[?#].*$/, "").replace(/\/+$/, "");
  const parts = url.split("/");
  return parts.at(-2) || parts.at(-1);
}

async function readSite(entry) {
  const url = indexUrl(entry);
  const fallbackName =
    typeof entry === "object" && entry.name
      ? entry.name
      : nameFromFolder(folderName(entry));

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      return null;
    }

    const html = await response.text();
    const documentFragment = new DOMParser().parseFromString(html, "text/html");
    const title = documentFragment.querySelector("title")?.textContent.trim();

    return {
      name: title ? nameFromTitle(title, folderName(entry)) : fallbackName,
      url,
    };
  } catch {
    return null;
  }
}

async function loadSites() {
  try {
    const response = await fetch("./config.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load config.json (${response.status})`);
    }

    const entries = await response.json();
    if (!Array.isArray(entries) || entries.length === 0) {
      throw new Error("config.json must contain a non-empty array");
    }

    const found = await Promise.all(entries.map(readSite));
    const sites = found.filter(Boolean);

    if (sites.length === 0) {
      throw new Error("No site index.html files were found");
    }

    siteList.replaceChildren();

    sites.forEach((entry) => {
      const link = document.createElement("a");
      link.className = "site-link";
      link.href = entry.url;
      link.textContent = entry.name;
      link.target = "_self";
      siteList.append(link);
    });

    status.hidden = true;
  } catch (error) {
    status.hidden = false;
    status.classList.add("error");
    status.textContent =
      error.message === "Failed to fetch"
        ? "Serve this folder with a web server, then load it through HTTP."
        : error.message;
  }
}

loadSites();
