// Extracts embedded streaming-sound narration from an AS2 SWF, grouping
// SoundStreamBlock data by the DefineSprite it belongs to (many IN/TI/etc.
// files have several independent sound streams — one long narration plus
// several short UI feedback sounds tied to buttons — concatenating them
// blindly produces garbled audio). Reports all streams found; the caller
// picks the one with the most blocks as the main narration.
const fs = require('fs');
const zlib = require('zlib');

function readTags(body, start, end, streamPath, streams, currentStreamKey) {
  let pos = start;
  let streamKey = currentStreamKey;
  while (pos < end - 1) {
    const tagCodeAndLength = body.readUInt16LE(pos);
    pos += 2;
    const tagType = tagCodeAndLength >> 6;
    let tagLength = tagCodeAndLength & 0x3f;
    if (tagLength === 0x3f) {
      tagLength = body.readUInt32LE(pos);
      pos += 4;
    }
    const tagStart = pos;
    if (tagType === 18 || tagType === 45) {
      streamKey = streamPath + '#' + tagStart;
      streams[streamKey] = { blocks: [], path: streamPath };
    }
    if (tagType === 19 && streamKey) {
      streams[streamKey].blocks.push(body.subarray(tagStart + 4, tagStart + tagLength));
    }
    if (tagType === 39 || tagType === 37) {
      const nestedStart = tagStart + 4;
      const nestedEnd = tagStart + tagLength;
      readTags(body, nestedStart, nestedEnd, streamPath + '>sprite@' + tagStart, streams, null);
    }
    pos = tagStart + tagLength;
    if (tagType === 0) break;
  }
}

function extract(filePath) {
  const raw = fs.readFileSync(filePath);
  const sig = raw.toString('ascii', 0, 3);
  let body;
  if (sig === 'CWS') body = zlib.inflateSync(raw.subarray(8));
  else if (sig === 'FWS') body = raw.subarray(8);
  else throw new Error('Unsupported signature ' + sig);

  let pos = 0;
  const nbits = body[0] >> 3;
  const totalBits = 5 + nbits * 4;
  pos += Math.ceil(totalBits / 8);
  pos += 4;

  const streams = {};
  readTags(body, pos, body.length, 'root', streams, null);
  return streams;
}

const [, , file, outMp3] = process.argv;
const streams = extract(file);
const entries = Object.entries(streams).filter(([, s]) => s.blocks.length > 0);
entries.sort((a, b) => b[1].blocks.length - a[1].blocks.length);

console.log(file, '-> streams:', entries.map(([k, s]) => `${s.path} (${s.blocks.length} blocks)`).join(' | '));

if (entries.length === 0) {
  console.log('  No sound streams found.');
  process.exit(0);
}

const [, main] = entries[0];
const mp3 = Buffer.concat(main.blocks);
fs.writeFileSync(outMp3, mp3);
console.log('  Wrote', outMp3, mp3.length, 'bytes from', main.blocks.length, 'blocks (main stream)');
