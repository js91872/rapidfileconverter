import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePageRange, textStats } from '../knowledge-files.mjs';
import { formatSizeDelta, checkImageSignature } from '../modern-images.mjs';

test('parsePageRange parses blank, single pages, ranges, duplicates and rejects invalid input', () => {
  assert.deepEqual(parsePageRange('', 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(parsePageRange('  ', 3), [1, 2, 3]);
  assert.deepEqual(parsePageRange('3, 1-2, 2', 5), [1, 2, 3]);
  assert.deepEqual(parsePageRange('2-4', 5), [2, 3, 4]);
  assert.throws(() => parsePageRange('0', 5), /between 1 and 5/);
  assert.throws(() => parsePageRange('4-2', 5), /between 1 and 5/);
  assert.throws(() => parsePageRange('1-9', 5), /between 1 and 5/);
  assert.throws(() => parsePageRange('abc', 5), /valid page range/);
});

test('textStats computes accurate words, chars and lines', () => {
  assert.deepEqual(textStats(''), { chars: 0, words: 0, lines: 0 });
  assert.deepEqual(textStats('Page 1\n\nHello world\n'), { chars: 20, words: 4, lines: 3 });
});

test('formatSizeDelta formats decreases, increases and unchanged sizes honestly', () => {
  assert.equal(formatSizeDelta(1000, 250), '-75%');
  assert.equal(formatSizeDelta(1000, 1500), '+50%');
  assert.equal(formatSizeDelta(1000, 1002), '0%');
  assert.equal(formatSizeDelta(0, 500), '');
});

test('checkImageSignature validates WebP, JXL, JPEG/JFIF and ISO BMFF headers', () => {
  // Valid WebP RIFF header
  const webp = Buffer.from('RIFF\x00\x00\x00\x00WEBP');
  assert.doesNotThrow(() => checkImageSignature(webp, 'webp'));
  assert.throws(() => checkImageSignature(Buffer.from('NOTWEBPHEADER1234'), 'webp'), /WebP/);

  // Valid JXL raw codestream (FF 0A) and container box
  assert.doesNotThrow(() => checkImageSignature(Uint8Array.from([0xff, 0x0a, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), 'jxl'));
  const jxlBox = Buffer.from('\x00\x00\x00\x0cJXL \r\n\x87\n');
  assert.doesNotThrow(() => checkImageSignature(jxlBox, 'jxl'));
  assert.throws(() => checkImageSignature(Buffer.from('GIF89a00000000'), 'jxl'), /JPEG XL/);

  // Valid JPEG/JFIF header
  assert.doesNotThrow(() => checkImageSignature(Uint8Array.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]), 'jfif'));
  assert.throws(() => checkImageSignature(Buffer.from('PNG_NOT_JPEG_123'), 'jfif'), /JPEG/);

  // Valid AVIF/HEIC ftyp box
  const ftyp = Buffer.from('\x00\x00\x00\x1cftypavif\x00\x00\x00\x00');
  assert.doesNotThrow(() => checkImageSignature(ftyp, 'avif'));
  assert.doesNotThrow(() => checkImageSignature(ftyp, 'heic'));
  assert.throws(() => checkImageSignature(Buffer.from('bad_data_123456'), 'heic'), /HEIC/);

  // Too short / empty
  assert.throws(() => checkImageSignature(new Uint8Array(4), 'webp'), /too small/);
});
