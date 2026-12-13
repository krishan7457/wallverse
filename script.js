// 0. Your Adsterra Direct Link (Earns money on Download clicks)
const ADSTERRA_DIRECT_LINK = "https://asiafilm.org/4/d76161335e2a3bdc227eb2cbf531aae8";

// 1. Wallpaper Database
const wallpapers = [
    {
        id: 1,
        title: "Shadow King Sung Jin-Woo (4K)",
        type: "live",
        src: "https://github.com/krishan7457/wallverse/releases/download/v1.0-wallpapers/shadow-king-sung-jin-woo.3840x2160.mp4", 
        download: "https://github.com/krishan7457/wallverse/releases/download/v1.0-wallpapers/shadow-king-sung-jin-woo.3840x2160.mp4"
    },
    {
        id: 2,
        title: "Cyberpunk Street Art",
        type: "static",
        src: "https://picsum.photos", 
        download: "https://picsum.photos"
    },
    {
        id: 3,
        title: "Mist Mountain Peak",
        type: "static",
        src: "https://picsum.photos",
        download: "https://picsum.photos"
    }
];

const galleryView = document.getElementById("gallery-view") || document.getElementById("gallery");
const aiView = document.getElementById("ai-view");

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

// Download + Adsterra Monetization Handler
function handleDownload(event, downloadUrl, title) {
    event.preventDefault();

    // 1. Open Adsterra Ad in a new tab
    if (ADSTERRA_DIRECT_LINK) {
        window.open(ADSTERRA_DIRECT_LINK, "_blank");
    }

    // 2. Start downloading the wallpaper file
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Render library wallpapers dynamically
function renderWallpapers(items) {
    if (!galleryView) return;
    galleryView.innerHTML = "";
    
    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");
        
        let media = item.type === "static" 
            ? `<img src="${item.src}" alt="${item.title}" loading="lazy">` 
            : `<video autoplay loop muted playsinline><source src="${item.src}" type="video/mp4"></video>`;
            
        card.innerHTML = `
            ${media}
            <div class="card-info">
                <h3>${item.title}</h3>
                <a href="${item.download}" onclick="handleDownload(event, '${item.download}', '${item.title}')" class="download-btn">Download Free</a>
            </div>
        `;
        galleryView.appendChild(card);
    });
}

function filterWallpapers(type) {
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

