const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

test('local server does not serve hidden configuration files', async () => {
    const root = path.resolve(__dirname, '..');
    const file = path.join(root, 'public', '.env.test');
    fs.writeFileSync(file, 'test-only');
    const child = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, PORT: '38959' }, stdio: 'pipe' });
    try {
        await new Promise((resolve, reject) => {
            child.stdout.once('data', resolve);
            child.once('exit', code => reject(new Error(`Server exited: ${code}`)));
        });
        assert.equal((await fetch('http://127.0.0.1:38959/')).status, 200);
        assert.equal((await fetch('http://127.0.0.1:38959/.env.test')).status, 404);
    } finally {
        child.kill();
        fs.unlinkSync(file);
    }
});
