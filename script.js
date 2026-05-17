const musicContainer = document.getElementById('music-container2');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const audio = document.getElementById('audio');
const progress = document.getElementById('progress2');
const progressContainer = document.getElementById('progress-container2');
const title = document.getElementById('title');
const cover = document.getElementById('cover');
const currTime = document.getElementById('currTime');
const durTime = document.getElementById('durTime');

const songs = [
  {
    title: 'MydNyte',
    file: 'music/MydNyte.mp3',
    cover: 'images/Human.jpg',
  },
];

let songIndex = 0;

function formatTime(time) {
  if (!Number.isFinite(time)) {
    return '0:00';
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function loadSong(index) {
  const song = songs[index];

  title.textContent = song.title;
  audio.src = song.file;
  cover.src = song.cover;
  cover.alt = `Album artwork for ${song.title}`;
}

function playSong() {
  musicContainer.classList.add('play');
  playBtn.textContent = '⏸';
  playBtn.setAttribute('aria-label', 'Pause track');
  audio.play().catch(() => {
    musicContainer.classList.remove('play');
    playBtn.textContent = '▶';
    playBtn.setAttribute('aria-label', 'Play track');
  });
}

function pauseSong() {
  musicContainer.classList.remove('play');
  playBtn.textContent = '▶';
  playBtn.setAttribute('aria-label', 'Play track');
  audio.pause();
}

function changeSong(direction) {
  songIndex = (songIndex + direction + songs.length) % songs.length;
  loadSong(songIndex);
  playSong();
}

function updateProgress() {
  const progressPercent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progress.style.width = `${progressPercent}%`;
  progressContainer.setAttribute('aria-valuenow', Math.round(progressPercent).toString());
  currTime.textContent = formatTime(audio.currentTime);
  durTime.textContent = formatTime(audio.duration);
}

function setProgress(event) {
  if (!audio.duration) {
    return;
  }

  const rect = progressContainer.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  audio.currentTime = (clickX / rect.width) * audio.duration;
}

if (musicContainer && playBtn && prevBtn && nextBtn && audio) {
  loadSong(songIndex);

  playBtn.addEventListener('click', () => {
    if (musicContainer.classList.contains('play')) {
      pauseSong();
    } else {
      playSong();
    }
  });

  prevBtn.addEventListener('click', () => changeSong(-1));
  nextBtn.addEventListener('click', () => changeSong(1));
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('loadedmetadata', updateProgress);
  audio.addEventListener('ended', () => changeSong(1));
  progressContainer.addEventListener('click', setProgress);
  progressContainer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    }

    if (event.key === 'ArrowRight') {
      audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
    }
  });
}
