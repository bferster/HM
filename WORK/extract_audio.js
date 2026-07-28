// Extracts embedded streaming-sound narration (SoundStreamHead + repeated
// SoundStreamBlock tags, MP3-compressed) from an AS2 SWF, including tags
// nested inside DefineSprite bodies. Concatenating each block's MP3 frame
// data (after its 4-byte SampleCount+SeekSamples header) reconstructs a
// standard playable MP3 file — the same technique swfextract uses.
const fs = require('fs');
const zlib = require('zlib');

function readTags(body, start, end, out) {
  let pos = start;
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
      const streamInfo = body[tagStart + 1];
      const compression = (streamInfo >> 4) & 0xf;
      out.streamHeads.push({ compression, tagType });
    }
    if (tagType === 19) {
      // SoundStreamBlock: first 4 bytes are SampleCount(2)+SeekSamples(2) for MP3
      out.blocks.push(body.subarray(tagStart + 4, tagStart + tagLength));
    }
    if (tagType === 39 || tagType === 37) {
      const nestedStart = tagStart + 4;
      const nestedEnd = tagStart + tagLength;
      readTags(body, nestedStart, nestedEnd, out);
    }
    pos = tagStart + tagLength;
    if (tagType === 0) break;
  }
}

function extract(filePath, outMp3) {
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
  pos += 4; // frame rate + frame count

  const out = { streamHeads: [], blocks: [] };
  readTags(body, pos, body.length, out);

  console.log(filePath, '-> stream heads:', JSON.stringify(out.streamHeads), 'blocks:', out.blocks.length);
  if (out.blocks.length === 0) {
    console.log('  No SoundStreamBlock tags found.');
    return false;
  }
  const mp3 = Buffer.concat(out.blocks);
  fs.writeFileSync(outMp3, mp3);
  console.log('  Wrote', outMp3, mp3.length, 'bytes');
  return true;
}

const [, , file, outMp3] = process.argv;
extract(file, outMp3);
