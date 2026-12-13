const ADSTERRA_DIRECT_LINK = "https://asiafilm.org";

const CATEGORIES = ["All", "Anime", "Minimal", "Cars", "Sci-Fi", "Nature", "Abstract", "Black/Dark", "Games", "Space"];

const wallpapers = [
    {
        id: 1,
        title: "Shadow King Sung Jin-Woo (4K)",
        type: "live",
        category: "Anime",
        resolution: "3840x2160 (4K UHD)",
        format: "MP4 Dynamic Loop",
        description: "Get this Solo Leveling Shadow King Sung Jin-Woo background in 3840x2160 4K resolution from the Anime category. Features dynamic shadow aura animation for PC and desktop.",
        tags: ["Sung Jin-Woo", "Solo Leveling", "Anime", "4K", "Dark", "Live Wallpaper"],
        src: "https://github.com",
        download: "https://github.com"
    },
    {
        id: 2,
        title: "Cyberpunk Neon Night",
        type: "static",
        category: "Sci-Fi",
        resolution: "3840x2160 (4K UHD)",
        format: "JPG Static Image",
        description: "High-contrast aesthetic static wallpaper designed for 4K monitors, laptops, and mobile lock screens.",
        tags: ["Cyberpunk", "Neon", "Sci-Fi", "Night", "4K"],
        src: "https://picsum.photos",
        download: "https://picsum.photos"
    },
    {
        id: 3,
        title: "Mist Mountain Peak",
        type: "static",
        category: "Nature",
        resolution: "5120x2880 (5K)",
        format: "JPG Static Image",
        description: "Calm misty mountain landscape static wallpaper with crisp natural colors from the Nature category.",
        tags: ["Mountains", "Nature", "Minimal", "Mist", "5K"],
        src: "https://picsum.photos",
        download: "https://picsum.photos"
    }
];

let activeType = "all";
let activeCategory = "All";

function renderCategories() {
    const bar = document.getElementById("category-bar");
    if (!bar) return;
    bar.innerHTML = CATEGORIES.map(cat => `
        <button class="cat-pill ${cat === activeCategory ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>
    `).join("");
}

function createCardHTML(item) {
    const isLive = item.type === "live" || item.type === "video";
    const media = isLive
        ? `<video autoplay loop muted playsinline><source src="${item.src}" type="video/mp4"></video>`
        : `<img src="${item.src}" alt="${item.title}" loading="lazy">`;

    return `
        <div class="card" onclick="openWallpaperPage(${item.id})">
            <div class="card-media">
                <span class="badge-type ${isLive ? 'badge-live' : 'badge-static'}">${isLive ? 'Live / Dynamic' : 'Static'}</span>
                ${media}
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <div class="card-meta">
                    <span>${item.category}</span>
                    <span>${item.resolution.split(" ")[0]}</span>
                </div>
                <div class="download-btn">Preview & Download</div>
            </div>
        </div>
    `;
}

function renderGallery() {
    const gallery = document.getElementById("gallery-view");
    const countLabel = document.getElementById("wallpaper-count");
    if (!gallery) return;

    const filtered = wallpapers.filter(item => {
        const matchType = activeType === "all" || item.type === activeType;
        const matchCat = activeCategory === "All" || item.category.toLowerCase() === activeCategory.toLowerCase();
        return matchType && matchCat;
    });

    countLabel.textContent = `${filtered.length} wallpaper${filtered.length === 1 ? '' : 's'}`;
    gallery.innerHTML = filtered.length
        ? filtered.map(createCardHTML).join("")
        : `<p style="color:var(--muted); grid-column:1/-1; text-align:center; padding:40px;">No wallpapers found in this section yet.</p>`;
}

function openWallpaperPage(id, pushState = true) {
    const item = wallpapers.find(w => w.id === id);
    if (!item) return;

    if (pushState) {
        window.history.pushState({ wallpaperId: id }, "", `?id=${id}`);
    }

    document.getElementById("home-view").style.display = "none";
    const detailView = document.getElementById("detail-view");
    detailView.style.display = "block";

    document.getElementById("bc-category").textContent = item.category;
    document.getElementById("bc-title").textContent = item.title;
    document.getElementById("detail-title").textContent = item.title;
    document.getElementById("detail-desc").textContent = item.description;
    document.getElementById("detail-cat").textContent = item.category;
    document.getElementById("detail-res").textContent = item.resolution;
    document.getElementById("detail-format").textContent = item.format;

    const isLive = item.type === "live" || item.type === "video";
    const badge = document.getElementById("detail-badge");
    badge.textContent = isLive ? "DYNAMIC / LIVE WALLPAPER" : "STATIC WALLPAPER";
    badge.className = `badge-type ${isLive ? 'badge-live' : 'badge-static'}`;

    const mediaBox = document.getElementById("detail-media-box");
    mediaBox.innerHTML = isLive
        ? `<video src="${item.src}" autoplay loop muted playsinline controls></video>`
        : `<img src="${item.src}" alt="${item.title}">`;

    const tagsBox = document.getElementById("detail-tags");
    tagsBox.innerHTML = (item.tags || []).map(t => `<span class="tag">#${t}</span>`).join("");

    document.getElementById("detail-download-btn").onclick = () => triggerDownloadWithAd(item.download, item.title);

    const related = wallpapers.filter(w => w.id !== item.id).slice(0, 4);
    document.getElementById("related-grid").innerHTML = related.map(createCardHTML).join("");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome(pushState = true) {
    if (pushState) {
        window.history.pushState({}, "", window.location.pathname);
    }
    document.getElementById("detail-view").style.display = "none";
    document.getElementById("detail-media-box").innerHTML = "";
    document.getElementById("home-view").style.display = "block";
    renderGallery();
}

function filterByType(type, btnElement) {
    activeType = type;
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");
    goHome();
}

function filterByCategory(category) {
    activeCategory = category;
    document.getElementById("gallery-title").textContent = category === "All" ? "Recent Wallpapers" : `${category} Wallpapers`;
    renderCategories();
    goHome();
}

function handleSearch(query) {
    const q = query.toLowerCase().trim();
    if (document.getElementById("detail-view").style.display === "block") {
        goHome();
    }
    const gallery = document.getElementById("gallery-view");
    const results = wallpapers.filter(w =>
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        (w.tags && w.tags.some(t => t.toLowerCase().includes(q)))
    );
    document.getElementById("gallery-title").textContent = q ? `Search results for "${query}"` : "Recent Wallpapers";
    document.getElementById("wallpaper-count").textContent = `${results.length} found`;
    gallery.innerHTML = results.map(createCardHTML).join("");
}

function triggerDownloadWithAd(downloadUrl, title) {
    if (ADSTERRA_DIRECT_LINK) {
        window.open(ADSTERRA_DIRECT_LINK, "_blank");
    }
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));
    if (id) openWallpaperPage(id, false);
    else goHome(false);
});

renderCategories();
const initialId = parseInt(new URLSearchParams(window.location.search).get("id"));
if (initialId) {
    openWallpaperPage(initialId, false);
} else {
    renderGallery();
}
