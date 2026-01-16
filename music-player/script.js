const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

// Playlist Data
const songs = [
  {
    name: "song1",
    title: "Dream Vibes",
    artist: "Lotus",
    cover: "images/cover1.jpg"
  },
  {
    name: "song2",
    title: "Night Drive",
    artist: "Electron",
    cover: "images/cover2.jpg"
  },
  {
    name: "song3",
    title: "Chill Beats",
    artist: "DJ Flow",
    cover: "images/cover3.jpg"
  }
];

// Load Song
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = `music/${song.name}.mp3`;
  updatePlaylistUI();
}

// Play / Pause
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶";
}

// Toggle Play
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// Next Song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Previous Song
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Progress Update
audio.addEventListener("timeupdate", () => {
  const { duration, currentTime } = audio;
  progress.style.width = `${(currentTime / duration) * 100}%`;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
});

// Seek
progressContainer.addEventListener("click", e => {
  const width = progressContainer.clientWidth;
  audio.currentTime = (e.offsetX / width) * audio.duration;
});

// Format Time
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// Volume
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});
volume.value = 0.5;
audio.volume = 0.5;

// Autoplay next
audio.addEventListener("ended", nextSong);

// Playlist UI
function updatePlaylistUI() {
  playlistEl.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    if (index === songIndex) li.classList.add("active");

    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
    });

    playlistEl.appendChild(li);
  });
}

// Init
loadSong(songs[songIndex]);
updatePlaylistUI();
