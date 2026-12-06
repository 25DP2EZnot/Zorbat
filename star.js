const fileInput = document.getElementById('fileInput');
const cdReader = document.getElementById('cdReader');
const tray = document.getElementById('tray');
const cdDisc = document.getElementById('cdDisc');

const openSound = new Audio('AUD/CD_open.mp3');
const spinSound = new Audio('AUD/CD.mp3');

let uploadedFile = null;
let isBusy = false;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let reversedBuffer = null;

fetch('AUD/CD.mp3')
  .then((res) => res.arrayBuffer())
  .then((data) => audioCtx.decodeAudioData(data))
  .then((buffer) => {
    for (let i = 0; i < buffer.numberOfChannels; i++) {
      buffer.getChannelData(i).reverse();
    }
    reversedBuffer = buffer;
  })
  .catch(() => {});

function playReversedSpinSound() {
  if (reversedBuffer) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const source = audioCtx.createBufferSource();
    source.buffer = reversedBuffer;
    source.connect(audioCtx.destination);
    source.start(0);
  } else {
    spinSound.currentTime = 0;
    spinSound.play();
  }
}

function downloadUploadedFile() {
  if (!uploadedFile) return;
  const url = URL.createObjectURL(uploadedFile);
  const a = document.createElement('a');
  a.href = url;
  a.download = uploadedFile.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

cdReader.onclick = () => {
  if (isBusy) return;
  isBusy = true;

  spinSound.pause();
  spinSound.currentTime = 0;
  openSound.pause();
  openSound.currentTime = 0;

  tray.classList.remove('loaded');
  cdDisc.classList.remove('placed', 'loaded', 'spin');
  cdDisc.style.opacity = '';
  tray.classList.add('open');
  openSound.play();

  setTimeout(() => {
    fileInput.value = '';
    fileInput.click();
    isBusy = false;
  }, 850);
};

fileInput.onchange = (e) => {
  if (!e.target.files.length) {
    tray.classList.remove('open');
    openSound.currentTime = 0;
    openSound.play();
    return;
  }

  isBusy = true;
  uploadedFile = e.target.files[0];
  cdDisc.classList.add('placed');

  setTimeout(() => {
    tray.classList.remove('open');
    tray.classList.add('loaded');
    cdDisc.classList.remove('placed');
    cdDisc.classList.add('loaded');
    spinSound.currentTime = 0;
    spinSound.play();
  }, 800);

  setTimeout(() => {
    cdDisc.classList.add('spin');
    isBusy = false;
  }, 1600);
};

cdDisc.onclick = () => {
  if (isBusy || !cdDisc.classList.contains('spin')) return;
  isBusy = true;

  cdDisc.classList.remove('spin');
  spinSound.pause();
  playReversedSpinSound();

  setTimeout(() => {
    tray.classList.remove('loaded');
    tray.classList.add('open');
    cdDisc.classList.remove('loaded');
    cdDisc.classList.add('placed');
    openSound.currentTime = 0;
    openSound.play();
  }, 800);

  setTimeout(() => {
    cdDisc.style.opacity = '0';
  }, 1650);

  setTimeout(() => {
    tray.classList.remove('open');
    openSound.currentTime = 0;
    openSound.play();
  }, 2200);

  setTimeout(() => {
    downloadUploadedFile();
    cdDisc.classList.remove('placed');
    cdDisc.style.opacity = '';
    uploadedFile = null;
    isBusy = false;
  }, 3050);
};
