const test = require('node:test');
const assert = require('node:assert/strict');
const submit = require('../api/submit');

function response() {
    return { setHeader() {}, end(body) { this.body = JSON.parse(body); } };
}

test('submission requires a server-side endpoint and handles upstream failure', async () => {
    const originalFetch = global.fetch;
    const originalUrl = process.env.GOOGLE_SHEET_URL;
    const originalError = console.error;
    console.error = () => {};
    const req = { method: 'POST', body: { fullName: 'Test', email: 'test@example.test', phoneNumber: '123', college: 'Test' } };
    try {
        delete process.env.GOOGLE_SHEET_URL;
        global.fetch = () => { throw new Error('fetch must not be called'); };
        let res = response();
        await submit(req, res);
        assert.equal(res.statusCode, 503);

        process.env.GOOGLE_SHEET_URL = 'https://example.test/endpoint';
        global.fetch = async url => { assert.equal(url, process.env.GOOGLE_SHEET_URL); return { ok: false }; };
        res = response();
        await submit(req, res);
        assert.equal(res.statusCode, 502);

        global.fetch = async () => ({ ok: true });
        res = response();
        await submit(req, res);
        assert.equal(res.statusCode, 200);
        assert.equal(res.body.success, true);
    } finally {
        global.fetch = originalFetch;
        console.error = originalError;
        if (originalUrl === undefined) delete process.env.GOOGLE_SHEET_URL;
        else process.env.GOOGLE_SHEET_URL = originalUrl;
    }
});
