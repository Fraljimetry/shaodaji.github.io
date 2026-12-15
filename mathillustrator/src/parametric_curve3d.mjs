// Spatial curve expression and parameter contract.
import {parseCurveExpression} from './plot_modes.mjs?cut=round31931256615146384710518366676';
export const CURVE3D_KIND='parametricCurve3d';
// Omitted mode is the legacy Cartesian contract. Angles are radians.
export function parametricCoordinateSystem(plot){
 const mode=plot.coordinateSystem===undefined?'cartesian':plot.coordinateSystem;
 if(!['cartesian','cylindrical','spherical'].includes(mode))throw Error('Invalid spatial coordinate system.');
 return mode;
}
export function parametricCartesian(mode,a,b,c){
 if(![a,b,c].every(Number.isFinite))return [NaN,NaN,NaN];
 if(mode==='cylindrical')return [a*Math.cos(b),a*Math.sin(b),c];
 if(mode==='spherical')return [a*Math.sin(c)*Math.cos(b),a*Math.sin(c)*Math.sin(b),a*Math.cos(c)];
 return [a,b,c];
}
export function compileParametricCurve3D(plot,observe=null,parameters={}){
 if(plot.kind!==CURVE3D_KIND)throw Error('Invalid spatial curve kind.');
 if(![plot.tMin,plot.tMax].every(x=>Number.isFinite(x)&&Math.abs(x)<=1e4)||plot.tMin>=plot.tMax)throw Error('Invalid curve parameter range.');
 if(![plot.a,plot.b,plot.c].every(x=>typeof x==='string'&&x.trim()&&x.length<=400))throw Error('Invalid 3D expression.');
 const active=Object.fromEntries(Object.entries(parameters).filter(([k])=>k!=='t'));
 const fs=[plot.a,plot.b,plot.c].map(s=>parseCurveExpression(s,['t',...Object.keys(active)],observe));
 const mode=parametricCoordinateSystem(plot);
 return t=>parametricCartesian(mode,...fs.map(f=>f({...active,t})));
}
export function defaultParametricCurve3D(){return {kind:CURVE3D_KIND,a:'cos(t)',b:'sin(t)',c:'t/3-pi',tMin:0,tMax:6*Math.PI,lineWidth:1.5};}
