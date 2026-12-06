'use strict';
exports.reportFailure = error => { console.error(error); process.exitCode = 1; };
