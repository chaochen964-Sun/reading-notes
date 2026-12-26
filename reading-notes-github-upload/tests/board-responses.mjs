import assert from 'node:assert/strict';
import { handler } from '../netlify/functions/board.mjs';

process.env.SUPABASE_URL = 'http://database.test';
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test';
const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';
const pdf = { id: 'pdf', name: 'a.pdf', size: 9, path: 'pdf.pdf', device_id: A, created_at: 1 };
const initial = {
  books: [], nominees: [],
  cycles: [{ id: 'c1', meeting_pdfs: [pdf], deleted_meeting_pdfs: [pdf], pending_meeting_pdf: pdf }, { id: 'c2' }],
  library: [{ id: 'la', device_id: A }, { id: 'lb', device_id: B }],
  notes: [
    { id: 'na', device_id: A, profile: { deviceId: A, name: 'Ann' }, display_name: 'Ann', body: 'a', is_public: false },
    { id: 'early', profile: { deviceId: A, name: 'Ann' }, display_name: 'Ann', body: 'early', is_public: false },
    { id: 'nb', device_id: B, profile: { deviceId: B, name: 'Bob' }, display_name: 'Bob', body: 'b', is_public: true },
  ],
  groupNotes: [{ id: 'ga', device_id: A, display_name: 'Ann', body: 'ga' }, { id: 'gb', device_id: B, display_name: 'Bob', body: 'gb' }],
  replies: [{ id: 'r', note_id: 'ga', device_id: B, display_name: 'Bob', body: 'hi' }],
};
let db = structuredClone(initial);
globalThis.fetch = async (_url, options = {}) => {
  if (options.method === 'POST') { db = JSON.parse(options.body).data; return new Response(null, { status: 201 }); }
  return Response.json([{ data: structuredClone(db) }]);
};
const get = async (query = '') => {
  const response = await handler({ httpMethod: 'GET', rawUrl: `https://site.test/api/board${query}` });
  assert.equal(response.statusCode, 200);
  return { text: response.body, board: JSON.parse(response.body) };
};
const post = async (body) => (await handler({ httpMethod: 'POST', rawUrl: 'https://site.test/api/board', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).statusCode;
const ids = (items) => items.map((item) => item.id);

for (const query of ['', '?name=Ann', `?deviceId=${A}`, `?deviceId=${B}&name=Ann`]) {
  const { text } = await get(query);
  assert.doesNotMatch(text, /device_?id|"profile"|deleted_meeting|pending_meeting/i);
  assert.ok(!text.includes(A) && !text.includes(B));
}

const ann = (await get(`?deviceId=${A}`)).board;
assert.deepEqual(ids(ann.notes), ['na', 'early']);
assert.deepEqual(ids(ann.library), ['la']);
assert.deepEqual(ann.groupNotes.map((note) => note.is_mine), [true, false]);
assert.equal(ann.cycles[0].meeting_pdfs[0].can_delete, true);

const bob = (await get(`?deviceId=${B}&name=Ann`)).board;
assert.deepEqual(ids(bob.notes), ['nb']);
assert.deepEqual(bob.groupNotes.map((note) => note.is_mine), [false, true]);
assert.equal(bob.cycles[0].meeting_pdfs[0].can_delete, false);

const visitor = (await get()).board;
assert.deepEqual([visitor.notes, visitor.library], [[], []]);
assert.deepEqual(ids(visitor.publicNotes), ['nb']);
assert.equal(visitor.replies.length, 1);

for (const profile of [undefined, {}, { name: 'Ann' }, { deviceId: '', name: 'Ann' }, { deviceId: B, name: 'Ann' }]) {
  assert.equal(await post({ action: 'updateGroupNote', noteId: 'ga', profile, body: 'x' }), 404);
  assert.equal(await post({ action: 'deleteGroupNote', noteId: 'ga', profile }), 404);
  assert.equal(await post({ action: 'updatePersonalNote', noteId: 'na', profile, body: 'x' }), 404);
  assert.equal(await post({ action: 'deletePersonalNote', noteId: 'na', profile }), 404);
}
assert.deepEqual(db.groupNotes, initial.groupNotes);
assert.deepEqual(db.notes, initial.notes);

assert.equal(await post({ action: 'updateGroupNote', noteId: 'ga', profile: { deviceId: A, name: 'Ann' }, body: 'edited' }), 200);
assert.equal(await post({ action: 'updatePersonalNote', noteId: 'early', profile: { deviceId: A, name: 'Ann' }, body: 'edited' }), 200);
assert.equal(db.groupNotes[0].body, 'edited');
assert.equal(db.groupNotes[0].device_id, A, 'ownership stays in storage');
assert.equal(db.notes[1].body, 'edited');
assert.ok(db.cycles[0].deleted_meeting_pdfs, 'recovery records stay in storage');
console.log('Passed: board responses, reader-specific records and note ownership.');
