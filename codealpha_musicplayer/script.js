// ==========================================
// RANGREZA MUSIC PLAYER - COMPLETE CODE
// ==========================================

const allSongs = [
    { id: 1, title: 'Kesariya', artist: 'Arijit Singh', duration: '4:28', audio: 'music_list/kesariya Brahmastra 128 Kbps.mp3', image: 'pictures/kesariya.jpg', genre: 'romantic', playlist: ['arijit-mix', 'made-for-you'] },
    { id: 2, title: 'Kitthe Jawan', artist: 'Bhoomi', duration: '3:00', audio: 'music_list/kithe_Jawan.mp3', image: 'pictures/kithe.jpg', genre: 'punjabi', playlist: ['punjabi-mix'] },
    { id: 3, title: 'Tum Hi Ho', artist: 'Arijit Singh', duration: '4:22', audio: 'music_list/Tum_Hi_Ho_Arijit_Singh.mp3', image: 'pictures/tum hi ho.jpg', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 4, title: 'Labon Ko', artist: 'KK', duration: '4:49', audio: 'music_list/Labon Ko Bhool Bhulaiyaa 128 Kbps.mp3', image: 'pictures/labonko.jpg', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 5, title: 'Apna Bana Le', artist: 'Arijit Singh', duration: '3:54', audio: 'music_list/apna-bana-le.mp3', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 6, title: 'Mat Aazma Re', artist: 'KK', duration: '4:32', audio: 'music_list/12 - Mat Aazma Re (Murder 3) - K.K.-(Mr-Jat.in).mp3', image: 'pictures/Mat-Aazma-Re-.jpg', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 7, title: 'Pehle Bhi Main', artist: 'Vishal Mishra', duration: '4:12', audio: 'music_list/Pehle Bhi Main Animal 128 Kbps.mp3', image: 'pictures/pehle.jpg', genre: 'romantic', playlist: ['made-for-you'] },
    { id: 8, title: 'Maan Meri Jaan', artist: 'King', duration: '2:37', audio: 'music_list/Maan Meri Jaan(KoshalWorld.Com).mp3', image: 'pictures/maan meri jaan.jpeg', genre: 'hip-hop', playlist: ['made-for-you'] },
    { id: 9, title: 'Kahani Suno', artist: 'Kaifi Khalil', duration: '3:45', audio: 'music_list/Kahani Suno 2 Kaifi Khalil 128 Kbps.mp3', image: 'pictures/kahani suno.jpg', genre: 'sad', playlist: ['made-for-you'] },
    { id: 10, title: 'Zara sa', artist: 'KK', duration: '3:45', audio: 'music_list/Zara Sa Jannat 128 Kbps.mp3', image: 'pictures/zarasa.jpg', genre: 'romantic', playlist: ['made-for-you'] },
    { id: 11, title: 'Raabta', artist: 'Arijit Singh', duration: '4:03', audio: 'music_list/raabta.mp3', image: 'https://images.unsplash.com/photo-1484755560615-a4c64e778a6c?w=300', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 12, title: 'Agar Tum Saath Ho', artist: 'Arijit Singh', duration: '5:41', audio: 'music_list/agar-tum-saath-ho.mp3', image: 'https://images.unsplash.com/photo-1499415479124-43c32433a620?w=300', genre: 'sad', playlist: ['arijit-mix'] },
    { id: 13, title: 'Rao Sahab Retro', artist: 'Vikram Sarkar', duration: '5:41', audio: 'music_list/Rao Sahab Retro(KoshalWorld.Com).mp3', image: 'pictures/raosahab.jpg', genre: 'chill', playlist: ['haryana-hits'] },
    { id: 14, title: 'Shayad', artist: 'Arijit Singh', duration: '3:58', audio: 'music_list/shayad.mp3', image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300', genre: 'romantic', playlist: ['arijit-mix'] },
    { id: 15, title: 'Barbaad', artist: 'Jubin Nautiyal', duration: '3:58', audio: 'music_list/Barbaad Saiyaara 128 Kbps.mp3', image: 'pictures/barbaad.jpeg', genre: 'romantic', playlist: [] },
    { id: 16, title: 'Dhun', artist: 'Arjit Singh', duration: '3:58', audio: 'music_list/Dhun Saiyaara 128 Kbps.mp3', image: 'pictures/dhun.jpg', genre: 'romantic', playlist: [] },
    { id: 17, title: 'Rajaji Ke Dilwa', artist: 'Pawan Singh', duration: '3:58', audio: 'music_list/Tohara Raja Ji Ke Dilwa Toot Jaai(Khesari2.IN).mp3', image: 'pictures/rajaji.jpg', genre: 'chill', playlist: ['bhojpuri-mix'] }
];

const playlists = {
    madeForYou: [
        { id: 'arijit-mix', title: 'Arijit Mix', description: 'Best of Arijit Singh', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400', songs: [] },
        { id: 'punjabi-mix', title: 'Punjabi Mix', description: 'Energetic Punjabi beats', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400', songs: [] },
        { id: 'bhojpuri-mix', title: 'Bhojpuri Mix', description: 'Popular Bhojpuri tracks', image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400', songs: [] }
    ],
    backTo90s: [
        { id: 'back-to-90s', title: '90s Bollywood Hits', description: 'Classic golden era', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400', songs: [] },
        { id: '90s-romantic', title: '90s Romance', description: 'Love songs', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400', songs: [] }
    ],
    haryanaMood: [
        { id: 'haryana-hits', title: 'Haryanvi Hits', description: 'Top Haryanvi songs', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400', songs: [] },
        { id: 'desi-beats', title: 'Desi Beats', description: 'Pure Haryanvi flavor', image: 'https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=400', songs: [] }
    ]
};

const moodGenres = [
    { id: 'romantic', name: 'Romantic', icon: '💕' }, { id: 'sad', name: 'Sad', icon: '😢' },
    { id: 'party', name: 'Party', icon: '🎉' }, { id: 'workout', name: 'Workout', icon: '💪' },
    { id: 'chill', name: 'Chill', icon: '😌' }, { id: 'punjabi', name: 'Punjabi', icon: '🎵' },
    { id: 'pop', name: 'Pop', icon: '🎤' }, { id: 'hip-hop', name: 'Hip-Hop', icon: '🎧' }
];

const artists = [
    { id: 1, name: 'Arijit Singh', songs: 142, image: 'artist/arjit.jpeg' },
    { id: 2, name: 'Honey Singh', songs: 45, image: 'artist/honey.jpg' },
    { id: 3, name: 'Karan Aujla', songs: 28, image: 'artist/karan.jpg' },
    { id: 4, name: 'KK', songs: 15, image: 'artist/kk.jpg' },
    { id: 5, name: 'Imran Khan', songs: 22, image: 'artist/imran.jpg' },
    { id: 6, name: 'Shreya Ghoshal', songs: 126, image: 'artist/shreya.jpeg' }
];

let currentPage = 'home', currentSongIndex = 0, isPlaying = false;
let isShuffle = false, isRepeat = false, isMuted = false, currentVolume = 0.8;
let favorites = [], wishlist = [], history = [];

window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('splashScreen').style.display = 'none';
        document.getElementById('appContainer').style.display = 'flex';
    }, 3000);
});

function init() {
    loadFromStorage();
    initializePlaylists();
    renderMadeForYou();
    renderBackTo90s();
    renderHaryanaMood();
    renderMoodGenres();
    renderSongs();
    renderTopArtists();
    renderArtists();
    updateCounts();
    updateProfileStats();
    
    const audioPlayer = document.getElementById('audioPlayer');
    audioPlayer.volume = currentVolume;
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', handleSongEnd);
    audioPlayer.addEventListener('loadedmetadata', () => {
        document.getElementById('totalTime').textContent = formatTime(audioPlayer.duration);
    });
}

function initializePlaylists() {
    allSongs.forEach(song => {
        if (song.playlist) {
            song.playlist.forEach(playlistId => {
                Object.keys(playlists).forEach(category => {
                    const playlist = playlists[category].find(p => p.id === playlistId);
                    if (playlist && !playlist.songs.includes(song.id)) {
                        playlist.songs.push(song.id);
                    }
                });
            });
        }
    });
}

function loadFromStorage() {
    try {
        favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        history = JSON.parse(localStorage.getItem('history')) || [];
    } catch (e) { }
}

function saveToStorage() {
    try {
        localStorage.setItem('favorites', JSON.stringify(favorites));
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        localStorage.setItem('history', JSON.stringify(history));
    } catch (e) { }
}

function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(`${page}Page`).classList.add('active');
    const navItem = document.querySelector(`[data-page="${page}"]`);
    if (navItem) navItem.classList.add('active');
    currentPage = page;
    if (page === 'favorites') renderFavorites();
    else if (page === 'wishlist') renderWishlist();
    else if (page === 'history') renderHistory();
    else if (page === 'artists') renderArtists();
    else if (page === 'profile') updateProfileStats();
}

function handleLogout() {
    if (!confirm('Are you sure you want to exit?')) return;
    const audioPlayer = document.getElementById('audioPlayer');
    audioPlayer.pause();
    audioPlayer.src = '';
    isPlaying = false;
    document.getElementById('playerBar').classList.remove('active');
    location.reload();
}
// RENDER FUNCTIONS
function renderMadeForYou() {
    const grid = document.getElementById('madeForYouGrid');
    grid.innerHTML = playlists.madeForYou.map(p => `
        <div class="playlist-card" onclick="openPlaylist('${p.id}')">
            <div class="playlist-cover">
                <img src="${p.image}" alt="${p.title}">
                <div class="playlist-play-overlay" onclick="playPlaylist('${p.id}', event)">▶</div>
            </div>
            <div class="playlist-info">
                <div class="playlist-title">${p.title}</div>
                <div class="playlist-desc">${p.description}</div>
            </div>
        </div>
    `).join('');
}

function renderBackTo90s() {
    const grid = document.getElementById('backTo90sGrid');
    grid.innerHTML = playlists.backTo90s.map(p => `
        <div class="playlist-card" onclick="openPlaylist('${p.id}')">
            <div class="playlist-cover">
                <img src="${p.image}" alt="${p.title}">
                <div class="playlist-play-overlay" onclick="playPlaylist('${p.id}', event)">▶</div>
            </div>
            <div class="playlist-info">
                <div class="playlist-title">${p.title}</div>
                <div class="playlist-desc">${p.description}</div>
            </div>
        </div>
    `).join('');
}

function renderHaryanaMood() {
    const grid = document.getElementById('haryanaMoodGrid');
    grid.innerHTML = playlists.haryanaMood.map(p => `
        <div class="playlist-card" onclick="openPlaylist('${p.id}')">
            <div class="playlist-cover">
                <img src="${p.image}" alt="${p.title}">
                <div class="playlist-play-overlay" onclick="playPlaylist('${p.id}', event)">▶</div>
            </div>
            <div class="playlist-info">
                <div class="playlist-title">${p.title}</div>
                <div class="playlist-desc">${p.description}</div>
            </div>
        </div>
    `).join('');
}

function renderMoodGenres() {
    const grid = document.getElementById('moodGenresGrid');
    grid.innerHTML = moodGenres.map(m => `
        <div class="mood-genre-card" onclick="filterByMoodGenre('${m.id}')">
            <div class="mood-icon">${m.icon}</div>
            <div class="mood-name">${m.name}</div>
        </div>
    `).join('');
}

function renderTopArtists() {
    const grid = document.getElementById('topArtistsGrid');
    grid.innerHTML = artists.slice(0, 6).map(a => `
        <div class="top-artist-card" onclick="openArtist(${a.id})">
            <div class="top-artist-avatar"><img src="${a.image}" alt="${a.name}"></div>
            <div class="top-artist-name">${a.name}</div>
            <div class="top-artist-songs">${a.songs} songs</div>
        </div>
    `).join('');
}

function renderSongs(filteredSongs = allSongs.slice(0, 8)) {
    const grid = document.getElementById('songsGrid');
    grid.innerHTML = filteredSongs.map(s => `
        <div class="song-card" data-id="${s.id}">
            <div class="song-cover">
                <img src="${s.image}" alt="${s.title}">
                <div class="song-actions">
                    <div class="action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleFavorite(${s.id}, event)">❤️</div>
                    <div class="action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleWishlist(${s.id}, event)">⭐</div>
                </div>
                <div class="song-play-btn" onclick="playSong(${s.id})">▶</div>
            </div>
            <div class="song-info">
                <div class="song-name">${s.title}</div>
                <div class="song-artist">${s.artist}</div>
            </div>
        </div>
    `).join('');
}

function renderFavorites() {
    const grid = document.getElementById('favoritesGrid');
    const favSongs = allSongs.filter(s => favorites.includes(s.id));
    if (favSongs.length === 0) {
        grid.innerHTML = '<p style="color: #999; padding: 40px; text-align: center;">No favorites yet! ❤️</p>';
        return;
    }
    grid.innerHTML = favSongs.map(s => `
        <div class="song-card">
            <div class="song-cover">
                <img src="${s.image}" alt="${s.title}">
                <div class="song-actions">
                    <div class="action-icon active" onclick="toggleFavorite(${s.id}, event)">❤️</div>
                    <div class="action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleWishlist(${s.id}, event)">⭐</div>
                </div>
                <div class="song-play-btn" onclick="playSong(${s.id})">▶</div>
            </div>
            <div class="song-info">
                <div class="song-name">${s.title}</div>
                <div class="song-artist">${s.artist}</div>
            </div>
        </div>
    `).join('');
}

function renderWishlist() {
    const grid = document.getElementById('wishlistGrid');
    const wishSongs = allSongs.filter(s => wishlist.includes(s.id));
    if (wishSongs.length === 0) {
        grid.innerHTML = '<p style="color: #999; padding: 40px; text-align: center;">No wishlist! ⭐</p>';
        return;
    }
    grid.innerHTML = wishSongs.map(s => `
        <div class="song-card">
            <div class="song-cover">
                <img src="${s.image}" alt="${s.title}">
                <div class="song-actions">
                    <div class="action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleFavorite(${s.id}, event)">❤️</div>
                    <div class="action-icon active" onclick="toggleWishlist(${s.id}, event)">⭐</div>
                </div>
                <div class="song-play-btn" onclick="playSong(${s.id})">▶</div>
            </div>
            <div class="song-info">
                <div class="song-name">${s.title}</div>
                <div class="song-artist">${s.artist}</div>
            </div>
        </div>
    `).join('');
}

function renderHistory() {
    const grid = document.getElementById('historyGrid');
    const historySongs = history.map(id => allSongs.find(s => s.id === id)).filter(Boolean);
    if (historySongs.length === 0) {
        grid.innerHTML = '<p style="color: #999; padding: 40px; text-align: center;">No history! 🕐</p>';
        return;
    }
    grid.innerHTML = historySongs.reverse().map(s => `
        <div class="song-card">
            <div class="song-cover">
                <img src="${s.image}" alt="${s.title}">
                <div class="song-actions">
                    <div class="action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleFavorite(${s.id}, event)">❤️</div>
                    <div class="action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleWishlist(${s.id}, event)">⭐</div>
                </div>
                <div class="song-play-btn" onclick="playSong(${s.id})">▶</div>
            </div>
            <div class="song-info">
                <div class="song-name">${s.title}</div>
                <div class="song-artist">${s.artist}</div>
            </div>
        </div>
    `).join('');
}

function renderArtists() {
    const grid = document.getElementById('artistGrid');
    grid.innerHTML = artists.map(a => `
        <div class="artist-card" onclick="openArtist(${a.id})">
            <div class="artist-avatar"><img src="${a.image}" alt="${a.name}"></div>
            <div class="artist-name">${a.name}</div>
            <div class="artist-songs">${a.songs} songs</div>
        </div>
    `).join('');
}

// MUSIC PLAYER FUNCTIONS
function playSong(songId) {
    const song = allSongs.find(s => s.id === songId);
    if (!song) return;
    currentSongIndex = allSongs.findIndex(s => s.id === songId);
    if (!history.includes(songId)) {
        history.push(songId);
        if (history.length > 50) history.shift();
        saveToStorage();
        updateProfileStats();
    }
    const audioPlayer = document.getElementById('audioPlayer');
    document.getElementById('playerTitle').textContent = song.title;
    document.getElementById('playerArtist').textContent = song.artist;
    document.getElementById('playerCover').innerHTML = `<img src="${song.image}" alt="${song.title}">`;
    document.getElementById('likeBtn').classList.toggle('active', favorites.includes(song.id));
    audioPlayer.src = song.audio;
    audioPlayer.play().then(() => {
        isPlaying = true;
        document.getElementById('playBtn').textContent = '⏸';
        document.getElementById('playerBar').classList.add('active');
    }).catch(() => alert('Could not play song!'));
}

function togglePlay() {
    const audioPlayer = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    if (isPlaying) {
        audioPlayer.pause();
        playBtn.textContent = '▶';
        isPlaying = false;
    } else {
        audioPlayer.play().then(() => {
            playBtn.textContent = '⏸';
            isPlaying = true;
        });
    }
}

function nextSong() {
    currentSongIndex = isShuffle ? Math.floor(Math.random() * allSongs.length) : (currentSongIndex + 1) % allSongs.length;
    playSong(allSongs[currentSongIndex].id);
}

function prevSong() {
    const audioPlayer = document.getElementById('audioPlayer');
    if (audioPlayer.currentTime > 3) {
        audioPlayer.currentTime = 0;
    } else {
        currentSongIndex = (currentSongIndex - 1 + allSongs.length) % allSongs.length;
        playSong(allSongs[currentSongIndex].id);
    }
}

function handleSongEnd() {
    if (isRepeat) {
        document.getElementById('audioPlayer').currentTime = 0;
        document.getElementById('audioPlayer').play();
    } else {
        nextSong();
    }
}

function updateProgress() {
    const audioPlayer = document.getElementById('audioPlayer');
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    document.getElementById('progressFill').style.width = `${percent}%`;
    document.getElementById('currentTime').textContent = formatTime(audioPlayer.currentTime);
}

function seekProgress(event) {
    const audioPlayer = document.getElementById('audioPlayer');
    const rect = event.currentTarget.getBoundingClientRect();
    const percent = (event.clientX - rect.left) / rect.width;
    audioPlayer.currentTime = percent * audioPlayer.duration;
}

function toggleLike() {
    const currentSong = allSongs[currentSongIndex];
    const likeBtn = document.getElementById('likeBtn');
    if (favorites.includes(currentSong.id)) {
        favorites = favorites.filter(id => id !== currentSong.id);
        likeBtn.classList.remove('active');
    } else {
        favorites.push(currentSong.id);
        likeBtn.classList.add('active');
    }
    saveToStorage();
    updateCounts();
    updateProfileStats();
}

function toggleShuffle() {
    isShuffle = !isShuffle;
    document.getElementById('shuffleBtn').classList.toggle('active');
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    document.getElementById('repeatBtn').classList.toggle('active');
}

function toggleMute() {
    const audioPlayer = document.getElementById('audioPlayer');
    isMuted = !isMuted;
    audioPlayer.muted = isMuted;
    document.getElementById('volumeFill').style.width = isMuted ? '0%' : `${currentVolume * 100}%`;
}

function changeVolume(event) {
    const audioPlayer = document.getElementById('audioPlayer');
    const rect = event.currentTarget.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    currentVolume = percent;
    audioPlayer.volume = percent;
    document.getElementById('volumeFill').style.width = `${percent * 100}%`;
    if (percent > 0 && isMuted) {
        isMuted = false;
        audioPlayer.muted = false;
    }
}
// FAVORITES & WISHLIST
function toggleFavorite(songId, event) {
    event.stopPropagation();
    if (favorites.includes(songId)) {
        favorites = favorites.filter(id => id !== songId);
    } else {
        favorites.push(songId);
    }
    saveToStorage();
    updateCounts();
    updateProfileStats();
    if (currentPage === 'home') renderSongs();
    else if (currentPage === 'favorites') renderFavorites();
    else if (currentPage === 'wishlist') renderWishlist();
    else if (currentPage === 'history') renderHistory();
    const currentSong = allSongs[currentSongIndex];
    if (currentSong && currentSong.id === songId) {
        document.getElementById('likeBtn').classList.toggle('active', favorites.includes(songId));
    }
}

function toggleWishlist(songId, event) {
    event.stopPropagation();
    if (wishlist.includes(songId)) {
        wishlist = wishlist.filter(id => id !== songId);
    } else {
        wishlist.push(songId);
    }
    saveToStorage();
    updateCounts();
    updateProfileStats();
    if (currentPage === 'home') renderSongs();
    else if (currentPage === 'favorites') renderFavorites();
    else if (currentPage === 'wishlist') renderWishlist();
    else if (currentPage === 'history') renderHistory();
}

function updateCounts() {
    document.getElementById('favCount').textContent = favorites.length;
    document.getElementById('wishCount').textContent = wishlist.length;
}

// PROFILE FUNCTIONS
function updateProfileStats() {
    document.getElementById('statSongsPlayed').textContent = history.length;
    document.getElementById('statFavorites').textContent = favorites.length;
    document.getElementById('statWishlist').textContent = wishlist.length;
    document.getElementById('statHistory').textContent = history.length;
}

function editProfile() {
    alert('Edit Profile!\n\n• Change picture\n• Update name\n• Change email');
}

function changeName() {
    const newName = prompt('Enter your new name:');
    if (newName) {
        document.getElementById('profileName').textContent = newName;
        alert('Name updated! ✅');
    }
}

function changeEmail() {
    const newEmail = prompt('Enter your new email:');
    if (newEmail) {
        document.getElementById('profileEmail').textContent = newEmail;
        alert('Email updated! ✅');
    }
}

function changePassword() {
    const newPassword = prompt('Enter your new password:');
    if (newPassword && newPassword.length >= 6) {
        alert('Password updated! ✅');
    } else if (newPassword) {
        alert('Password must be 6+ characters!');
    }
}

function toggleSetting(element) {
    element.classList.toggle('active');
}

function clearAllHistory() {
    if (!confirm('Clear all history?')) return;
    history = [];
    saveToStorage();
    updateProfileStats();
    renderHistory();
    alert('History cleared! ✅');
}

function resetSettings() {
    if (!confirm('Reset all settings?')) return;
    alert('Settings reset! ✅');
}

// PLAYLIST FUNCTIONS
function openPlaylist(playlistId) {
    const playlist = findPlaylistById(playlistId);
    if (!playlist) return;
    const playlistSongs = allSongs.filter(s => playlist.songs.includes(s.id));
    if (playlistSongs.length === 0) {
        alert(`${playlist.title} is empty!`);
        return;
    }
    playSong(playlistSongs[0].id);
}

function playPlaylist(playlistId, event) {
    event.stopPropagation();
    openPlaylist(playlistId);
}

function findPlaylistById(playlistId) {
    for (let category in playlists) {
        const playlist = playlists[category].find(p => p.id === playlistId);
        if (playlist) return playlist;
    }
    return null;
}

function openPlaylistModalFullscreen(categoryName) {
    let allPlaylistsInCategory = [];
    if (categoryName === 'Made for You') {
        allPlaylistsInCategory = playlists.madeForYou;
    } else if (categoryName === 'Back to 90s') {
        allPlaylistsInCategory = playlists.backTo90s;
    } else if (categoryName === 'Haryana Mood') {
        allPlaylistsInCategory = playlists.haryanaMood;
    }
    if (allPlaylistsInCategory.length === 0) return;
    
    let allSongsInCategory = [];
    allPlaylistsInCategory.forEach(playlist => {
        const playlistSongs = allSongs.filter(song => playlist.songs.includes(song.id));
        allSongsInCategory = [...allSongsInCategory, ...playlistSongs];
    });
    allSongsInCategory = allSongsInCategory.filter((song, index, self) =>
        index === self.findIndex(s => s.id === song.id)
    );
    
    if (allSongsInCategory.length === 0) {
        alert(`${categoryName} is empty!`);
        return;
    }
    
    const modal = document.getElementById('playlistModalFullscreen');
    document.getElementById('modalPlaylistImageFull').src = allPlaylistsInCategory[0].image;
    document.getElementById('modalPlaylistTitleFull').textContent = categoryName;
    document.getElementById('modalPlaylistDescFull').textContent = `${allSongsInCategory.length} songs • ${allPlaylistsInCategory.length} playlists`;
    document.getElementById('modalSongsListFull').innerHTML = allSongsInCategory.map((s, i) => `
        <div class="modal-song-item" onclick="playSong(${s.id})">
            <div class="modal-song-number">${i + 1}</div>
            <img src="${s.image}" alt="${s.title}" class="modal-song-cover-small">
            <div class="modal-song-info-text">
                <div class="modal-song-title">${s.title}</div>
                <div class="modal-song-artist">${s.artist}</div>
            </div>
            <div class="modal-song-duration">${s.duration}</div>
            <div class="modal-song-actions">
                <div class="modal-action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleFavorite(${s.id}, event)">❤️</div>
                <div class="modal-action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleWishlist(${s.id}, event)">⭐</div>
            </div>
        </div>
    `).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePlaylistModalFullscreen() {
    document.getElementById('playlistModalFullscreen').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openArtist(artistId) {
    const artist = artists.find(a => a.id === artistId);
    if (!artist) return;
    const artistSongs = allSongs.filter(s => 
        s.artist.toLowerCase().includes(artist.name.toLowerCase()) ||
        artist.name.toLowerCase().includes(s.artist.toLowerCase())
    );
    if (artistSongs.length === 0) {
        alert(`No songs for ${artist.name}!`);
        return;
    }
    const modal = document.getElementById('playlistModalFullscreen');
    document.getElementById('modalPlaylistImageFull').src = artist.image;
    document.getElementById('modalPlaylistTitleFull').textContent = artist.name;
    document.getElementById('modalPlaylistDescFull').textContent = `${artistSongs.length} songs`;
    document.getElementById('modalSongsListFull').innerHTML = artistSongs.map((s, i) => `
        <div class="modal-song-item" onclick="playSong(${s.id})">
            <div class="modal-song-number">${i + 1}</div>
            <img src="${s.image}" alt="${s.title}" class="modal-song-cover-small">
            <div class="modal-song-info-text">
                <div class="modal-song-title">${s.title}</div>
                <div class="modal-song-artist">${s.artist}</div>
            </div>
            <div class="modal-song-duration">${s.duration}</div>
            <div class="modal-song-actions">
                <div class="modal-action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleFavorite(${s.id}, event)">❤️</div>
                <div class="modal-action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleWishlist(${s.id}, event)">⭐</div>
            </div>
        </div>
    `).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function filterByMoodGenre(genreId) {
    const filteredSongs = allSongs.filter(s => s.genre === genreId);
    if (filteredSongs.length === 0) {
        alert('No songs for this genre!');
        return;
    }
    const genre = moodGenres.find(g => g.id === genreId);
    const modal = document.getElementById('playlistModalFullscreen');
    document.getElementById('modalPlaylistImageFull').src = filteredSongs[0].image;
    document.getElementById('modalPlaylistTitleFull').textContent = `${genre.icon} ${genre.name}`;
    document.getElementById('modalPlaylistDescFull').textContent = `${filteredSongs.length} songs`;
    document.getElementById('modalSongsListFull').innerHTML = filteredSongs.map((s, i) => `
        <div class="modal-song-item" onclick="playSong(${s.id})">
            <div class="modal-song-number">${i + 1}</div>
            <img src="${s.image}" alt="${s.title}" class="modal-song-cover-small">
            <div class="modal-song-info-text">
                <div class="modal-song-title">${s.title}</div>
                <div class="modal-song-artist">${s.artist}</div>
            </div>
            <div class="modal-song-duration">${s.duration}</div>
            <div class="modal-song-actions">
                <div class="modal-action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleFavorite(${s.id}, event)">❤️</div>
                <div class="modal-action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleWishlist(${s.id}, event)">⭐</div>
            </div>
        </div>
    `).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// SEARCH & BROWSE
function openBrowsePage() {
    openSearchBrowse();
}

function openSearchBrowse() {
    const modal = document.getElementById('searchBrowseModalFullscreen');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResultsSection').style.display = 'none';
        document.getElementById('browseCategoriesSection').style.display = 'block';
    }
}

function closeSearchBrowse() {
    const modal = document.getElementById('searchBrowseModalFullscreen');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function handleSearch(query) {
    const searchResultsSection = document.getElementById('searchResultsSection');
    const browseCategoriesSection = document.getElementById('browseCategoriesSection');
    const searchResultsGrid = document.getElementById('searchResultsGrid');
    
    if (query.trim() === '') {
        searchResultsSection.style.display = 'none';
        browseCategoriesSection.style.display = 'block';
        return;
    }
    
    const searchQuery = query.toLowerCase();
    const results = allSongs.filter(s => 
        s.title.toLowerCase().includes(searchQuery) ||
        s.artist.toLowerCase().includes(searchQuery) ||
        s.genre.toLowerCase().includes(searchQuery)
    );
    
    searchResultsSection.style.display = 'block';
    browseCategoriesSection.style.display = 'none';
    
    if (results.length === 0) {
        searchResultsGrid.innerHTML = `<p style="color: #999; padding: 40px; text-align: center;">No results for "${query}" 🔍</p>`;
        return;
    }
    
    searchResultsGrid.innerHTML = results.map(s => `
        <div class="song-card" data-id="${s.id}">
            <div class="song-cover">
                <img src="${s.image}" alt="${s.title}">
                <div class="song-actions">
                    <div class="action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleFavorite(${s.id}, event)">❤️</div>
                    <div class="action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                         onclick="toggleWishlist(${s.id}, event)">⭐</div>
                </div>
                <div class="song-play-btn" onclick="playSong(${s.id})">▶</div>
            </div>
            <div class="song-info">
                <div class="song-name">${s.title}</div>
                <div class="song-artist">${s.artist}</div>
            </div>
        </div>
    `).join('');
}

function viewAllSongs() {
    const modal = document.getElementById('playlistModalFullscreen');
    document.getElementById('modalPlaylistImageFull').src = allSongs[0].image;
    document.getElementById('modalPlaylistTitleFull').textContent = 'All Songs';
    document.getElementById('modalPlaylistDescFull').textContent = `${allSongs.length} songs`;
    document.getElementById('modalSongsListFull').innerHTML = allSongs.map((s, i) => `
        <div class="modal-song-item" onclick="playSong(${s.id})">
            <div class="modal-song-number">${i + 1}</div>
            <img src="${s.image}" alt="${s.title}" class="modal-song-cover-small">
            <div class="modal-song-info-text">
                <div class="modal-song-title">${s.title}</div>
                <div class="modal-song-artist">${s.artist}</div>
            </div>
            <div class="modal-song-duration">${s.duration}</div>
            <div class="modal-song-actions">
                <div class="modal-action-icon ${favorites.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleFavorite(${s.id}, event)">❤️</div>
                <div class="modal-action-icon ${wishlist.includes(s.id) ? 'active' : ''}" 
                     onclick="toggleWishlist(${s.id}, event)">⭐</div>
            </div>
        </div>
    `).join('');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// UTILITY FUNCTIONS
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// INITIALIZE
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

console.log('🎵 Rangreza Music Player - Ready!');
console.log('💿 Total Songs:', allSongs.length);
console.log('🎤 Total Artists:', artists.length);
console.log('✅ All Features: Play, Pause, Next, Previous, Progress Bar, Volume Control, Shuffle, Repeat, Favorites, Wishlist, History');
