import test from 'node:test';
import assert from 'node:assert/strict';
import {conversions as c} from '../ai-data.mjs';
const value={items:[{name:'bolt',qty:4},{name:'nut',qty:8}],active:true,empty:null};
test('YAML round trip',()=>assert.deepEqual(JSON.parse(c['yaml-to-json'](c['json-to-yaml'](JSON.stringify(value)))),value));
test('TOON round trip',()=>assert.deepEqual(JSON.parse(c['toon-to-json'](c['json-to-toon'](JSON.stringify(value)))),value));
test('reject malformed JSON',()=>assert.throws(()=>c['json-to-yaml']('{')));
test('reject duplicate YAML keys',()=>assert.throws(()=>c['yaml-to-json']('a: 1\na: 2')));
