import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseColor,formatColor,rasterSize} from '../color.mjs';

test('color inputs preserve alpha and accept CSS angle and short hex forms',()=>{
 for(const [value,from,to,want] of [
  ['#369','hex','rgb','rgb(51, 102, 153)'],
  ['rgba(255,0,0,0.5)','rgba','hex','#FF000080'],
  ['hsl(1turn 100% 50%)','hsl','hex','#FF0000'],
  ['100,0,100,0','cmyk','hex','#00FF00'],
  ['000','hex','cmyk','0%, 0%, 0%, 100%'],
  ['#1234','hex','hex','#11223344'],
  ['rgba(100% 0% 0% / 0%)','rgba','hex','#FF000000']
 ]) assert.equal(formatColor(parseColor(value,from),to),want);
 assert.throws(()=>parseColor('255, 255, 512','rgb'));
 assert.throws(()=>parseColor('rgb(1,2,3)','hsl'));
});

test('image dimensions can be read without raster decoding',()=>{
 const png=Buffer.alloc(24);Buffer.from('89504e470d0a1a0a','hex').copy(png);png.write('IHDR',12);png.writeUInt32BE(50000,16);png.writeUInt32BE(50000,20);
 assert.deepEqual(rasterSize(png.buffer.slice(png.byteOffset,png.byteOffset+png.byteLength)),[50000,50000]);
 const jpg=Uint8Array.from([255,216,255,224,0,4,1,2,255,192,0,7,8,0,13,0,17]);
 assert.deepEqual(rasterSize(jpg.buffer),[17,13]);
 const webp=Buffer.alloc(30);webp.write('RIFF');webp.write('WEBPVP8X',8);webp.writeUInt32LE(10,16);webp[24]=16;webp[27]=12;
 assert.deepEqual(rasterSize(webp.buffer.slice(webp.byteOffset,webp.byteOffset+webp.byteLength)),[17,13]);
 assert.throws(()=>rasterSize(new Uint8Array([255,216,255,192,255,255,0]).buffer));
});
