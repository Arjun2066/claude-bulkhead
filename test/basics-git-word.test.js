'use strict'
// A first word like git\" is "git" to path.basename on Windows (the backslash splits it) and not
// git to shell.bin, so basics must skip it and not read a git call that is not there.
const test = require('node:test')
const assert = require('node:assert')
const os = require('os')
const path = require('path')

test('a word that only path.basename reads as git does not throw', () => {
  const real = path.basename
  path.basename = path.win32.basename
  try {
    const basics = require('../src/basics')
    const cmd = 'git\\" log -S"taskkill /IM node.killexe"-Force --oneline'
    for (const mode of [undefined, 'ps']) {
      assert.strictEqual(basics.check(cmd, { cwd: os.tmpdir(), home: os.homedir(), run: () => '', mode }), null)
    }
  } finally {
    path.basename = real
  }
})
