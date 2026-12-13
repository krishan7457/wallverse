// 0. Your Adsterra Direct Link (Earns money on Download clicks)
const ADSTERRA_DIRECT_LINK = "https://asiafilm.org";

// 1. Categories List
const CATEGORIES = ["All", "Anime", "Minimal", "Cars", "Sci-Fi", "Nature", "Abstract", "Black/Dark", "Games", "Space"];

// 2. Wallpaper Database (Copy any block to add new wallpapers!)
const wallpapers = [
    {
        id: 1,
        title: "Shadow King Sung Jin-Woo (4K)",
        type: "live",
        category: "Anime",
        resolution: "3840x2160 (4K UHD)",
        format: "MP4 Dynamic Loop",
        likes: 342,
        description: "Get this Solo Leveling Shadow King Sung Jin-Woo background in 3840x2160 4K resolution from the Anime category. Features dynamic glowing shadow army motion for PC, desktop, and mobile.",
        tags: ["Sung Jin-Woo", "Solo Leveling", "Anime", "4K", "Dark", "Live Wallpaper"],
        poster: "https://picsum.photos",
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
        likes: 189,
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
        likes: 215,
        description: "Calm misty mountain landscape static wallpaper with crisp natural colors from the Nature category.",
        tags: ["Mountains", "Nature", "Minimal", "Mist", "5K"],
        src: "https://picsum.photos",
        download: "https://picsum.photos"
    }
];

let activeType = "all";
let activeCategory = "All";
let currentWallpaperId = null;

// 3. Render Category Strip
function renderCategories() {
    const bar = document.getElementById("category-bar");
    if (!bar) return;
    bar.innerHTML = CATEGORIES.map(cat => `
        <button class="cat-pill ${cat === activeCategory ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>
    `).join("");
}

// 4. Create Interactive Card HTML
function createCardHTML(item) {
    const isLive = item.type === "live" || item.type === "video";
    const shortRes = item.resolution.split(" ")[0];

    const media = isLive
        ? `<video src="${item.src}" poster="${item.poster || ''}" autoplay loop muted playsinline preload="metadata" onloadeddata="this.play().catch(()=>{})"></video>`
        : `<img src="${item.src}" alt="${item.title}" loading="lazy">`;

    return `
        <div class="card" onclick="openWallpaperPage(${item.id})">
            <div class="card-media">
                <span class="badge-type ${isLive ? 'badge-live' : 'badge-static'}">${isLive ? '⚡ Live' : 'Static'}</span>
                <span class="res-tag-overlay">${shortRes}</span>
                ${media}
            </div>
            <div class="card-info">
                <h3>${item.title}</h3>
                <div class="card-meta">
                    <span>${item.category}</span>
                    <span>❤️ ${item.likes || 100}</span>
                </div>
                <div class="download-btn">Preview & Download</div>
            </div>
        </div>
    `;
}

// 5. Render Main Gallery
function renderGallery() {
    const gallery = document.getElementById("gallery-view");
    const countLabel = document.getElementById("wallpaper-count");
    if (!gallery) return;

    const filtered = wallpapers.filter(item => {
        const matchType = activeType === "all" || item.type === activeType;
        const matchCat = activeCategory === "All" || item.category.toLowerCase() === activeCategory.toLowerCase();
        return matchType && matchCat;
    });

    if (countLabel) {
        countLabel.textContent = `${filtered.length} wallpaper${filtered.length === 1 ? '' : 's'}`;
    }
    gallery.innerHTML = filtered.length
        ? filtered.map(createCardHTML).join("")
        : `<p style="color:var(--muted); grid-column:1/-1; text-align:center; padding:40px;">No wallpapers found in this section yet.</p>`;
}

// 6. Open Dedicated Wallpaper Page
function openWallpaperPage(id, pushState = true) {
    const item = wallpapers.find(w => w.id === id);
    if (!item) return;
    currentWallpaperId = id;

    if (pushState) {
        window.history.pushState({ wallpaperId: id }, "", `?id=${id}`);
    }

    document.getElementById("home-view").style.display = "none";
    const detailView = document.getElementById("detail-view");
    detailView.style.display = "block";

    setPreviewMode("desktop");

    document.getElementById("bc-category").textContent = item.category;
    document.getElementById("bc-title").textContent = item.title;
    document.getElementById("detail-title").textContent = item.title;
    document.getElementById("detail-desc").textContent = item.description;
    document.getElementById("detail-cat").textContent = item.category;
    document.getElementById("detail-res").textContent = item.resolution;
    document.getElementById("detail-format").textContent = item.format;

    const liked = localStorage.getItem(`liked_${id}`) === "true";
    const baseLikes = (item.likes || 120) + (liked ? 1 : 0);
    const likeBtn = document.getElementById("like-btn");
    if (likeBtn) {
        likeBtn.innerHTML = `${liked ? '❤️ Liked' : '🤍 Like'} (<span id="like-count">${baseLikes}</span>)`;
    }

    const isLive = item.type === "live" || item.type === "video";
    const badge = document.getElementById("detail-badge");
    badge.textContent = isLive ? "⚡ DYNAMIC / LIVE WALLPAPER" : "🖼 STATIC WALLPAPER";
    badge.className = `badge-type ${isLive ? 'badge-live' : 'badge-static'}`;

    const mediaBox = document.getElementById("detail-media-box");
    if (isLive) {
        mediaBox.innerHTML = `<video id="active-preview-video" src="${item.src}" poster="${item.poster || ''}" autoplay loop muted playsinline controls preload="auto"></video>`;
        const vid = document.getElementById("active-preview-video");
        if (vid) vid.play().catch(() => {});
    } else {
        mediaBox.innerHTML = `<img src="${item.src}" alt="${item.title}">`;
    }

    const tagsBox = document.getElementById("detail-tags");
    tagsBox.innerHTML = (item.tags || []).map(t => `<span class="tag" onclick="searchByTag('${t}')">#${t}</span>`).join("");

    document.getElementById("detail-download-btn").onclick = () => triggerDownloadWithAd(item.download, item.title);

    const related = wallpapers.filter(w => w.id !== item.id).slice(0, 4);
    document.getElementById("related-grid").innerHTML = related.map(createCardHTML).join("");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// 7. Interactive Desktop / Mobile Preview Toggle
function setPreviewMode(mode) {
    const box = document.getElementById("detail-media-box");
    const btnDesk = document.getElementById("btn-desktop-mode");
    const btnMob = document.getElementById("btn-mobile-mode");
    if (!box) return;

    if (mode === "mobile") {
        box.classList.add("mobile-mode");
        if (btnMob) btnMob.classList.add("active");
        if (btnDesk) btnDesk.classList.remove("active");
    } else {
        box.classList.remove("mobile-mode");
        if (btnDesk) btnDesk.classList.add("active");
        if (btnMob) btnMob.classList.remove("active");
    }
}

// 8. Interactive Like & Share Buttons
function toggleLike() {
    if (!currentWallpaperId) return;
    const item = wallpapers.find(w => w.id === currentWallpaperId);
    const key = `liked_${currentWallpaperId}`;
    const isLiked = localStorage.getItem(key) === "true";

    if (isLiked) {
        localStorage.removeItem(key);
        document.getElementById("like-btn").innerHTML = `🤍 Like (<span id="like-count">${item.likes || 120}</span>)`;
    } else {
        localStorage.setItem(key, "true");
        document.getElementById("like-btn").innerHTML = `❤️ Liked (<span id="like-count">${(item.likes || 120) + 1}</span>)`;
    }
}

function copyShareLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        const btn = document.getElementById("share-btn");
        btn.textContent = "✅ Link Copied!";
        setTimeout(() => { btn.textContent = "🔗 Share Link"; }, 2000);
    });
}

function searchByTag(tag) {
    document.getElementById("search-input").value = tag;
    handleSearch(tag);
}

// 9. Navigation & Filters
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
