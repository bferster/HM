// Recursive SWF tag scanner: decompresses, reads real frame rate/count,
// and recurses into DefineSprite (39) bodies since those have their own
// nested tag streams that a flat scan would skip over as opaque bytes.
const fs = require('fs');
const zlib = require('zlib');

function readTags(body, start, end, path, out) {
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
    out.counts[tagType] = (out.counts[tagType] || 0) + 1;
    if ([14, 15, 18, 19, 45].includes(tagType)) {
      out.soundTags.push({ type: tagType, length: tagLength, pos: tagStart, path });
    }
    if (tagType === 39 || tagType === 37) { // DefineSprite (also handle DefineSprite variants)
      // DefineSprite body: SpriteID(2) FrameCount(2) then nested tags
      const spriteId = body.readUInt16LE(tagStart);
      const nestedStart = tagStart + 4;
      const nestedEnd = tagStart + tagLength;
      readTags(body, nestedStart, nestedEnd, path + `>sprite${spriteId}`, out);
    }
    pos = tagStart + tagLength;
    if (tagType === 0) break;
  }
}

function parseSwf(filePath) {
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
  const frameRate = body.readUInt16LE(pos + 0) / 256; // 8.8 fixed point, low byte first is fraction... actually stored as fixed8
  const frameRateRaw = body.readUInt16LE(pos);
  pos += 2;
  const frameCount = body.readUInt16LE(pos);
  pos += 2;

  const out = { counts: {}, soundTags: [] };
  readTags(body, pos, body.length, 'root', out);
  return { body, frameRateRaw, frameCount, ...out };
}

const file = process.argv[2];
const r = parseSwf(file);
console.log('File:', file);
console.log('Frame rate raw (8.8 fixed):', r.frameRateRaw, '=>', (r.frameRateRaw / 256).toFixed(2), 'fps');
console.log('Frame count:', r.frameCount, '=> duration ~', (r.frameCount / (r.frameRateRaw / 256)).toFixed(2), 's');
console.log('Tag histogram:', JSON.stringify(r.counts));
console.log('Sound tags found:', r.soundTags.length);
console.log(r.soundTags.slice(0, 20));
