import assert from 'node:assert/strict';
import test from 'node:test';
import { findZones, knownZone } from '../public/timezone.mjs';
import { dateRangeIssue,firstCsvRows } from '../other.mjs';

test('worldwide list includes named geographic zones, fixed offsets and UTC',()=>{
  const ids=findZones('').map(x=>x.id);
  assert.ok(ids.length>400);
  for(const id of ['UTC','America/Nuuk','Pacific/Chatham','Antarctica/Troll','Etc/GMT+12','Asia/Kathmandu'])assert.ok(ids.includes(id),id);
  assert.equal(new Set(ids).size,ids.length);
});
test('city, spelling and country searches yield real IANA names',()=>{
  for(const [city,id] of [['Mumbai','Asia/Kolkata'],['Bengaluru','Asia/Kolkata'],['Mumbai India','Asia/Kolkata'],['San Francisco','America/Los_Angeles'],['Brampton','America/Toronto'],['Kyiv','Europe/Kyiv'],['Sao Paulo','America/Sao_Paulo'],['Abu Dhabi','Asia/Dubai']])assert.ok(findZones(city).some(hit=>hit.id===id),city);
  assert.ok(findZones('India').some(hit=>hit.id==='Asia/Kolkata'));
  assert.ok(findZones('IST').filter(hit=>hit.rank===0).length>1);
  assert.deepEqual(findZones('nosuchcity123'),[]);
});
test('old browser zone aliases select a supported entry',()=>{
  assert.equal(knownZone('Asia/Calcutta'),'Asia/Kolkata');
  assert.equal(knownZone('Etc/UTC'),'UTC');
  assert.equal(knownZone('Unknown/Unknown'),'UTC');
});
test('calendar output preview retains multiline quoted text and double quotes',()=>{
  assert.deepEqual(firstCsvRows('\uFEFFTitle,Description\r\n"Sync, review","One\r\n""two"""\r\n"partial'),[['Title','Description'],['Sync, review','One\r\n"two"']]);
});
test('inclusive date range uses calendar days across daylight-saving boundaries',()=>{
  assert.equal(dateRangeIssue('2026-03-08','2026-03-08'),'');
  assert.equal(dateRangeIssue('2026-11-01','2026-11-03'),'');
  for(const [start,end] of [['',''],['2026-02-31','2026-03-31'],['2026-03-01','2026-01-01'],['2024-01-01','2026-01-01']])assert.ok(dateRangeIssue(start,end));
});
