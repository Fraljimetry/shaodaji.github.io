'use strict';
const vm = require('node:vm');
exports.documentContext = (documentFirst = false) => {
  const document = {addEventListener(){}};
  return vm.createContext(documentFirst ? {document, console} : {console, document});
};
