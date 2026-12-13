// 0. Your Adsterra Direct Link (Earns money on Download clicks)
const ADSTERRA_DIRECT_LINK = "https://asiafilm.org";

// 1. Wallpaper Database (Add description & resolution for each wallpaper!)
const wallpapers = [
    {
        id: 1,
        title: "Shadow King Sung Jin-Woo (4K)",
        type: "live",
        resolution: "3840x2160 (4K UHD)",
        format: "MP4 Live Loop",
        description: "Solo Leveling Sung Jin-Woo standing with his Shadow Army in 4K Ultra HD dynamic motion.",
        src: "https://github.com", 
        download: "https://github.com"
    },
    {
        id: 2,
        title: "Cyberpunk Street Art",
        type: "static",
        resolution: "1920x1080 (Full HD)",
        format: "JPG Static Image",
        description: "High-contrast aesthetic static wallpaper designed for desktop and mobile lock screens.",
        src: "https://picsum.photos", 
        download: "https://picsum.photos"
    },
    {
        id: 3,
        title: "Mist Mountain Peak",
        type: "static",
        resolution: "1920x1080 (Full HD)",
        format: "JPG Static Image",
        description: "Calm misty mountain landscape static wallpaper with crisp natural colors.",
        src: "https://picsum.photos",
        download: "https://picsum.photos"
    }
];

const galleryView = document.getElementById("gallery-view") || document.getElementById("gallery");
const aiView = document.getElementById("ai-view");

// 2. Create Inline Preview Box Above the Gallery (Not Full Screen)
function createInlinePreviewBox() {
    if (document.getElementById("inline-preview-box") || !galleryView) return;

    const previewHTML = `
        <div id="inline-preview-box" style="display:none; max-width:680px; margin:0 auto 30px auto; background:#161822; border:1px solid #2d3142; border-radius:14px; overflow:hidden; box-shadow:0 10px 30px rgba(0,0,0,0.4); color:#fff; font-family:sans-serif;">
            
            <!-- Top Bar with Close Button -->
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 16px; background:#1e2130; border-bottom:1px solid #2d3142;">
                <span style="font-size:13px; color:#a4b0be; font-weight:bold;">NOW PREVIEWING</span>
                <button onclick="closePreview()" style="background:#2f3542; color:#fff; border:none; padding:4px 10px; border-radius:6px; font-size:13px; cursor:pointer;">✕ Close</button>
            </div>

            <!-- Running Preview Area (Medium Box, Not Full Screen) -->
            <div id="preview-media-box" style="background:#0b0c10; max-height:360px; display:flex; align-items:center; justify-content:center; overflow:hidden;"></div>

            <!-- Wallpaper Information & Download Button Down Below -->
            <div style="padding:18px 20px; text-align:left;">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                    <h2 id="preview-title" style="margin:0; font-size:20px; color:#ffffff;"></h2>
                    <span id="preview-type-badge" style="padding:4px 12px; border-radius:20px; font-size:12px; font-weight:bold;"></span>
                </div>

                <!-- Extra Details (Resolution & Format) -->
                <div id="preview-specs" style="font-size:13px; color:#00cec9; margin-bottom:10px; font-weight:500;"></div>

                <!-- Description About Wallpaper -->
                <p id="preview-desc" style="margin:0 0 16px 0; font-size:14px; color:#ced6e0; line-height:1.5;"></p>

                <!-- Final Download Button -->
                <button id="final-download-btn" style="background:linear-gradient(135deg, #00b894, #00cec9); color:#000; border:none; padding:12px 24px; border-radius:8px; font-size:15px; font-weight:bold; cursor:pointer; width:100%;">
                    ⬇ Download Wallpaper Free
                </button>
            </div>
        </div>
    `;

    galleryView.insertAdjacentHTML("beforebegin", previewHTML);
}

// 3. Open Inline Preview & Show Details Below
function openPreview(id) {
    createInlinePreviewBox();
    const item = wallpapers.find(w => w.id === id);
    if (!item) return;

    const previewBox = document.getElementById("inline-preview-box");
    const mediaBox = document.getElementById("preview-media-box");
    const badge = document.getElementById("preview-type-badge");
    const title = document.getElementById("preview-title");
    const specs = document.getElementById("preview-specs");
    const desc = document.getElementById("preview-desc");
    const downloadBtn = document.getElementById("final-download-btn");

    // Set Type Badge & Running Preview
    if (item.type === "live" || item.type === "video") {
        badge.textContent = "DYNAMIC / LIVE";
        badge.style.background = "#e17055";
        badge.style.color = "#fff";
        mediaBox.innerHTML = `<video src="${item.src}" autoplay loop muted playsinline style="width:100%; max-height:360px; object-fit:contain; display:block;"></video>`;
    } else {
        badge.textContent = "STATIC";
        badge.style.background = "#0984e3";
        badge.style.color = "#fff";
        mediaBox.innerHTML = `<img src="${item.src}" alt="${item.title}" style="width:100%; max-height:360px; object-fit:contain; display:block;">`;
    }

    // Fill Information Below Preview
    title.textContent = item.title;
    specs.textContent = `Resolution: ${item.resolution || "HD"}  •  Format: ${item.format || item.type.toUpperCase()}`;
    desc.textContent = item.description || "Free high-quality wallpaper for desktop and mobile.";

    // Wire Adsterra + Download Button
    downloadBtn.onclick = function() {
        triggerDownloadWithAd(item.download, item.title);
    };

    previewBox.style.display = "block";
    previewBox.scrollIntoView({ behavior: "smooth", block: "center" });
}

function closePreview() {
    const previewBox = document.getElementById("inline-preview-box");
    if (previewBox) {
        previewBox.style.display = "none";
        document.getElementById("preview-media-box").innerHTML = "";
    }
}

// 4. Download + Adsterra Monetization Handler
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

// Tab Switcher Logic
function switchTab(tabName) {
    const buttons = document.querySelectorAll(".nav-btn");
    if(window.event) {
        buttons.forEach(btn => btn.classList.remove("active"));
        window.event.target.classList.add("active");
    }

    if (tabName === 'gallery' && galleryView) {
        galleryView.classList.remove("hidden");
        if(aiView) aiView.classList.add("hidden");
    } else if (tabName === 'ai' && aiView) {
        if(galleryView) galleryView.classList.add("hidden");
        aiView.classList.remove("hidden");
    }
}

// Render library wallpapers dynamically
function renderWallpapers(items) {
    if (!galleryView) return;
    galleryView.innerHTML = "";
    
    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.style.cursor = "pointer";
        card.onclick = () => openPreview(item.id);
        
        let media = item.type === "static" 
            ? `<img src="${item.src}" alt="${item.title}" loading="lazy">` 
            : `<video autoplay loop muted playsinline><source src="${item.src}" type="video/mp4"></video>`;
            
        card.innerHTML = `
            ${media}
            <div class="card-info">
                <h3>${item.title}</h3>
                <button class="download-btn" style="border:none; cursor:pointer; width:100%;">View & Download</button>
            </div>
        `;
        galleryView.appendChild(card);
    });
}

function filterWallpapers(type) {
    closePreview();
    if(window.event) {
        const buttons = document.querySelectorAll(".nav-btn");
        buttons.forEach(btn => btn.classList.remove("active"));
        window.event.target.classList.add("active");
    }

    if (type === "all") {
        renderWallpapers(wallpapers);
    } else {
        renderWallpapers(wallpapers.filter(i => i.type === type));
    }
}

// Automatically start website and load content
renderWallpapers(wallpapers);
