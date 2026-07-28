// Batch-encodes captured frame sequences for a section into cropped mp4s
// muxed with their extracted narration audio. No minterpolate — these are
// mostly static diagrams/text, not full-scene character motion.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const section = process.argv[2]; // e.g. 'ti', 'gs', 'ts'
const FFMPEG = path.join(__dirname, 'node_modules/ffmpeg-static/ffmpeg.exe');
const durationsRaw = fs.readFileSync(path.join(__dirname, `durations_${section}.txt`), 'utf8').trim();
const specs = durationsRaw.split(' ').map(s => {
  const [file] = s.split(':');
  return { file };
});

const outDir = path.join(__dirname, '../SOURCE/assets/lesson2/video');
fs.mkdirSync(outDir, { recursive: true });

for (const { file } of specs) {
  const framesDir = path.join(__dirname, `video_frames_${section}`, file, 'f%03d.png');
  const silentOut = path.join(__dirname, `silent_${file}.mp4`);
  const finalOut = path.join(outDir, `${file}.mp4`);
  const audioIn = path.join(__dirname, `extracted_audio_${section}`, `${file}_en.mp3`);

  console.log(`=== ${file}: video pass ===`);
  execSync(`"${FFMPEG}" -y -framerate 4 -i "${framesDir}" -vf "crop=662:360:68:150,fps=15,format=yuv420p" -c:v libx264 -crf 23 "${silentOut}"`, { stdio: 'inherit' });

  console.log(`=== ${file}: mux with narration ===`);
  execSync(`"${FFMPEG}" -y -i "${silentOut}" -i "${audioIn}" -c:v copy -c:a aac -b:a 96k -shortest -movflags +faststart "${finalOut}"`, { stdio: 'inherit' });

  fs.unlinkSync(silentOut);
}
console.log(`ALL ${section.toUpperCase()} VIDEOS ENCODED`);
