'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
exports.readSource = file => fs.readFileSync(path.join(root, file), 'utf8');
exports.readNormalizedSource = file => exports.readSource(file).replace(/\r\n/g, '\n');
exports.readCompressedFixture = file => require('node:zlib').gunzipSync(fs.readFileSync(path.join(root, file + '.gz'))).toString('utf8');
