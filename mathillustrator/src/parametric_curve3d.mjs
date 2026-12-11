// Spatial curve expression and parameter contract.
import {parseCurveExpression} from './plot_modes.mjs?cut=round1050';
export const CURVE3D_KIND='parametricCurve3d';
export function compileParametricCurve3D(plot,observe=null){
 if(plot.kind!==CURVE3D_KIND)throw Error('Invalid spatial curve kind.');
 if(![plot.tMin,plot.tMax].every(x=>Number.isFinite(x)&&Math.abs(x)<=1e4)||plot.tMin>=plot.tMax)throw Error('Invalid curve parameter range.');
 if(![plot.a,plot.b,plot.c].every(x=>typeof x==='string'&&x.trim()&&x.length<=400))throw Error('Invalid 3D expression.');
 const fs=[plot.a,plot.b,plot.c].map(s=>parseCurveExpression(s,['t'],observe));
 return t=>fs.map(f=>f({t}));
}
export function defaultParametricCurve3D(){return {kind:CURVE3D_KIND,a:'cos(t)',b:'sin(t)',c:'t/3-pi',tMin:0,tMax:6*Math.PI,lineWidth:1.5};}
