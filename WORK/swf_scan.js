// Quick SWF tag scanner: decompress a CWS/FWS file and report tag-type
// histogram, looking specifically for sound tags (DefineSound=14,
// SoundStreamHead=18, SoundStreamBlock=19, SoundStreamHead2=45,
// StartSound=15) to see whether narration is embedded in the timeline.
const fs = require('fs');
const zlib = require('zlib');

function parseSwf(filePath) {
  const raw = fs.readFileSync(filePath);
  const sig = raw.toString('ascii', 0, 3);
  let body;
  if (sig === 'CWS') {
    body = zlib.inflateSync(raw.subarray(8));
  } else if (sig === 'FWS') {
    body = raw.subarray(8);
  } else {
    throw new Error('Unsupported signature ' + sig);
  }

  let pos = 0;
  const nbits = body[0] >> 3;
  const totalBits = 5 + nbits * 4;
  pos += Math.ceil(totalBits / 8);
  pos += 2; // frame rate
  pos += 2; // frame count

  const tagCounts = {};
  const soundTags = [];
  while (pos < body.length - 2) {
    const tagCodeAndLength = body.readUInt16LE(pos);
    pos += 2;
    const tagType = tagCodeAndLength >> 6;
    let tagLength = tagCodeAndLength & 0x3f;
    if (tagLength === 0x3f) {
      tagLength = body.readUInt32LE(pos);
      pos += 4;
    }
    tagCounts[tagType] = (tagCounts[tagType] || 0) + 1;
    if ([14, 15, 18, 19, 45].includes(tagType)) {
      soundTags.push({ type: tagType, length: tagLength, pos });
    }
    pos += tagLength;
    if (tagType === 0) break; // End tag
  }
  return { tagCounts, soundTags, bodyLength: body.length };
}

const file = process.argv[2];
const result = parseSwf(file);
console.log('File:', file, 'decompressed bytes:', result.bodyLength);
console.log('Tag histogram:', JSON.stringify(result.tagCounts));
console.log('Sound-related tags found:', result.soundTags.length);
console.log(result.soundTags.slice(0, 10));
