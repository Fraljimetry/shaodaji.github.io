import test from 'node:test';
import assert from 'node:assert/strict';
import {plotDetailPreset,applyPlotDetailPreset} from '../src/plot_detail_presets.mjs';
const cases=[[2,'fast',{plotQuality:'fast',plotBudget:80000,implicitGrid:18}],[2,'balanced',{plotQuality:'balanced',plotBudget:1000000,implicitGrid:12}],[2,'detailed',{plotQuality:'detailed',plotBudget:1000000,implicitGrid:8}],[3,'fast',{detail:12}],[3,'balanced',{detail:22}],[3,'detailed',{detail:48}]];
for(const [dimension,name,expected] of cases)test(`${dimension}D ${name} roundtrip and custom detection`,()=>{
 const settings={unrelated:123};assert.equal(applyPlotDetailPreset(settings,dimension,name),true);assert.deepEqual(settings,{unrelated:123,...expected});assert.equal(plotDetailPreset(settings,dimension),name);
 for(const key of Object.keys(expected))assert.equal(plotDetailPreset({...settings,[key]:null},dimension),'custom');
});
test('custom, unknown and inherited names never mutate settings',()=>{const settings={detail:17};for(const name of ['custom','unknown','constructor','__proto__'])assert.equal(applyPlotDetailPreset(settings,3,name),false);assert.equal(applyPlotDetailPreset(settings,4,'fast'),false);assert.deepEqual(settings,{detail:17});});
