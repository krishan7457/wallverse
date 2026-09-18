// 1. Cleaned up Wallpaper Database with working, cross-origin safe media urls
const wallpapers = [
    {
        id: 1,
        title: "Cyberpunk Street Art",
        type: "static",
        src: "https://picsum.photos", 
        download: "https://picsum.photos"
    },
    {
        id: 2,
        title: "Abstract Particle Loop",
        type: "live",
        src: "https://zencdn.net", 
        download: "https://zencdn.net"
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
                <a href="${item.download}" target="_blank" download class="download-btn">Download Free</a>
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
