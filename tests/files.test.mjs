import test from 'node:test';
import assert from 'node:assert/strict';
import { ofxToCsv, vttToSrt } from '../other.mjs';

test('WebVTT keeps milliseconds and excludes note blocks and cue settings', () => {
  const vtt = 'WEBVTT\n\nNOTE checking\n\nCue name\n00:01.123 --> 00:02.456 align:center\nA line';
  assert.equal(vttToSrt(vtt), '1\r\n00:00:01,123 --> 00:00:02,456\r\nA line\r\n');
});

test('OFX 1.x unclosed value tags retain signed amounts and neutralize spreadsheet formulas', () => {
  const data = '<OFX><STMTRS><CURDEF>USD<BANKACCTFROM><ACCTID>0123</BANKACCTFROM><STMTTRN><DTPOSTED>20261002000000<TRNAMT>-99.00<NAME>=name<MEMO>Cafe &amp; Co<FITID>ab</STMTTRN></STMTRS></OFX>';
  const csv = ofxToCsv(data);
  assert.ok(csv.includes('"0123","USD","2026-10-02","-99.00"'));
  assert.ok(csv.includes(`"'=name","Cafe & Co"`));
});
