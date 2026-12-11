// JSON project snapshots deliberately preserve the historical serialization contract.
export function clone(x){return JSON.parse(JSON.stringify(x));}
