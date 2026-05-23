const songs = [
    {
        title: "Bad Memory (feat. Devyn Rush)",
        artist: "Blue Deer",
        url: "songs/Bad Memory (feat. Devyn Rush) - Blue Deer.mp3",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Be The One",
        artist: "Lore Vain",
        url: "songs/Be The One - Lore Vain.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f928?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Chase The Sun",
        artist: "Bel Tempo",
        url: "songs/Chase The Sun - Bel Tempo.mp3",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Find My Way (feat. Luqman Frank)",
        artist: "Blue Deer",
        url: "songs/Find My Way (feat. Luqman Frank) - Blue Deer.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Scratches On The B-Side",
        artist: "National Sweetheart",
        url: "songs/Scratches On The B-Side - National Sweetheart.mp3",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Taught Her How To Leave",
        artist: "Bill Douglas",
        url: "songs/Taught Her How To Leave - Bill Douglas.mp3",
        cover: "https://images.unsplash.com/photo-1483032469466-b937c425697b?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Ten",
        artist: "Anno Domini Beats",
        url: "songs/Ten - Anno Domini Beats.mp3",
        cover: "https://images.unsplash.com/photo-1485038101637-2d4833df1b35?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "The Fog",
        artist: "Trey Xavier, Rod Kim",
        url: "songs/The Fog - Trey Xavier, Rod Kim.mp3",
        cover: "https://images.unsplash.com/photo-1516280440502-3c22b9f390f7?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Through The Night (feat. Devyn Rush)",
        artist: "Blue Deer",
        url: "songs/Through The Night (feat. Devyn Rush) - Blue Deer.mp3",
        cover: "https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Tiny Shell",
        artist: "Blue Deer, Nyles Lannon",
        url: "songs/Tiny Shell - Blue Deer, Nyles Lannon.mp3",
        cover: "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "To The End Of The World",
        artist: "National Sweetheart",
        url: "songs/To The End Of The World - National Sweetheart.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f928?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Tonight Again",
        artist: "Rod Kim (feat. Mostly Moss)",
        url: "songs/Tonight Again - Rod Kim (feat. Mostly Moss).mp3",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Turn In The Sun",
        artist: "Simon Herody",
        url: "songs/Turn In The Sun - Simon Herody.mp3",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Working",
        artist: "Cory Barker (feat. Jordan King)",
        url: "songs/Working - Cory Barker (feat. Jordan King).mp3",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=300&h=300"
    }
];

let songIndex = 0;
let isPlaying = false;
let audio = new Audio();

// DOM Elements
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const currentTrackName = document.getElementById('current-track-name');
const currentArtistName = document.getElementById('current-artist-name');
const currentAlbumArt = document.getElementById('current-album-art');
const cardsContainer = document.getElementById('cards-container');

// Initialize
function init() {
    loadCards();
    loadSong(songs[songIndex]);
}

// Load song details into player
function loadSong(song) {
    audio.src = song.url;
    currentTrackName.innerText = song.title;
    currentArtistName.innerText = song.artist;
    currentAlbumArt.src = song.cover;
}

// Render cards
function loadCards() {
    cardsContainer.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <div class="card-title">${song.title}</div>
            <div class="card-desc">${song.artist}</div>
            <button class="card-play-btn" data-index="${index}">
                <i class="fa-solid fa-play"></i>
            </button>
        `;
        cardsContainer.appendChild(card);
    });

    // Add event listeners to card play buttons
    document.querySelectorAll('.card-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click
            const index = parseInt(btn.getAttribute('data-index'));
            if (index === songIndex && isPlaying) {
                pauseSong();
            } else {
                songIndex = index;
                loadSong(songs[songIndex]);
                playSong();
            }
        });
    });

    // Optional: Make whole card clickable
    document.querySelectorAll('.card').forEach((card, index) => {
        card.addEventListener('click', () => {
            if (index !== songIndex) {
                songIndex = index;
                loadSong(songs[songIndex]);
                playSong();
            }
        });
    });
}

// Play song
function playSong() {
    isPlaying = true;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    audio.play();
    updateCardButtons();
}

// Pause song
function pauseSong() {
    isPlaying = false;
    playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    audio.pause();
    updateCardButtons();
}

// Update card buttons based on playing state
function updateCardButtons() {
    document.querySelectorAll('.card-play-btn').forEach((btn, index) => {
        if (index === songIndex && isPlaying) {
            btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            btn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    });
}

// Format time (seconds to M:SS)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// Update Progress Bar
function updateProgress(e) {
    const { duration, currentTime } = audio;
    if (isNaN(duration)) return;
    
    // Update progress bar value
    const progressPercent = (currentTime / duration) * 100;
    progressBar.value = progressPercent;
    
    // Update colors for webkit slider using css variables
    progressBar.style.background = `linear-gradient(to right, var(--spotify-green) ${progressPercent}%, #535353 ${progressPercent}%)`;

    // Update time displays
    currentTimeEl.innerText = formatTime(currentTime);
    totalTimeEl.innerText = formatTime(duration);
}

// Set Progress Bar when dragged
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    if(!isNaN(duration)){
        audio.currentTime = (clickX / width) * duration;
    }
}

// Previous Song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Next Song
function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    loadSong(songs[songIndex]);
    if (isPlaying) playSong();
}

// Event Listeners
playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong);
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.innerText = formatTime(audio.duration);
});

// Progress bar dragging (simplistic implementation)
progressBar.addEventListener('input', (e) => {
    const value = e.target.value;
    const duration = audio.duration;
    if(!isNaN(duration)){
         audio.currentTime = (value / 100) * duration;
    }
});

// Volume Control
volumeBar.addEventListener('input', (e) => {
    const value = e.target.value;
    audio.volume = value;
    volumeBar.style.background = `linear-gradient(to right, var(--spotify-green) ${value * 100}%, #535353 ${value * 100}%)`;
});

// Initial initialization
init();

// Set initial volumes gradient
volumeBar.style.background = `linear-gradient(to right, var(--spotify-green) 100%, #535353 100%)`;

// --- Authentication & Profile Logic ---
const loginLink = document.getElementById('login-link');
const profileIconLink = document.getElementById('profile-icon-link');
const profileIcon = document.getElementById('profile-icon');
const profileDropdown = document.getElementById('profile-dropdown');
const dropdownName = document.getElementById('dropdown-name');
const dropdownUsername = document.getElementById('dropdown-username');
const logoutBtn = document.getElementById('logout-btn');

function initAuth() {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
        try {
            const user = JSON.parse(userStr);
            
            // Hide login link, show dropdown trigger
            if(loginLink) loginLink.style.display = 'none';
            if(profileIconLink) profileIconLink.href = '#';
            
            // Populate dropdown
            if(dropdownName && dropdownUsername) {
                let fullName = '';
                if(user.firstname || user.lastname) {
                    fullName = `${user.firstname || ''} ${user.lastname || ''}`.trim();
                } else {
                    fullName = user.username;
                }
                dropdownName.innerText = fullName;
                dropdownUsername.innerText = `@${user.username}`;
            }

            // Add click listener to profile icon to toggle dropdown
            if(profileIcon) {
                profileIcon.addEventListener('click', (e) => {
                    e.preventDefault();
                    profileDropdown.classList.toggle('hidden');
                });
            }

            // Close dropdown if clicked outside
            document.addEventListener('click', (e) => {
                if(!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
                    profileDropdown.classList.add('hidden');
                }
            });

            // Logout logic
            if(logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    localStorage.removeItem('currentUser');
                    window.location.reload();
                });
            }
        } catch(e) {
            console.error("Error parsing user data");
        }
    }
}

// Call initAuth
initAuth();
