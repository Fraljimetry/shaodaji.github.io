import {sub,norm,dot,cross} from './spatial_vector.mjs?cut=round21530837480661241897950508057';
// Euclidean measurements in world coordinates, independent of projection.
import {safeCoord3D} from './geometry3d_constructions.mjs?cut=round21530837480661241897950508057';
export function spatialDistance(a,b){return safeCoord3D(a)&&safeCoord3D(b)?norm(sub(a,b)):null;}
export function spatialAngle(a,b,c){
 if(![a,b,c].every(safeCoord3D))return null;
 const u=sub(a,b),v=sub(c,b),m=norm(u),n=norm(v);
 if(!m||!n)return null;
 const x=u.map(t=>t/m),y=v.map(t=>t/n);
 return Math.atan2(norm(cross(x,y)),dot(x,y));
}
export function spatialObjectMeasurements(type,shape){
 if(!shape)return [];
 if(Number.isFinite(shape.surfaceArea)&&Number.isFinite(shape.volume))return [['Surface area',shape.surfaceArea],['Volume',shape.volume]];
 if(spatialObjectMeasurementTypes.includes(type)&&Number.isFinite(shape.value))return [[({surfaceAreaMeasurement:'Surface area',volumeMeasurement:'Volume',dihedralAngleMeasurement:'Angle (rad)',linePlaneAngleMeasurement:'Angle (rad)'})[type],shape.value]];
 if(type==='distanceMeasurement'&&Number.isFinite(shape.value))return [['Distance',shape.value]];
 if(type==='angleMeasurement'&&Number.isFinite(shape.value))return [['Angle (rad)',shape.value]];
 if(['segment','arrow','plotSectionSegment'].includes(type)&&Number.isFinite(shape.length)){
  const rows=[['Length',shape.length]];
  if(type==='arrow'&&safeCoord3D(shape.a)&&safeCoord3D(shape.b))rows.push(...sub(shape.b,shape.a).map((v,i)=>[['Δx','Δy','Δz'][i],v]));
  return rows;
 }
 if(['triangle','polygon','crossSection'].includes(type)&&Number.isFinite(shape.area))return [[shape.approximateMeasurements?'Approx. perimeter':'Perimeter',shape.perimeter??shape.vertices.reduce((s,p,i)=>s+spatialDistance(p,shape.vertices[(i+1)%shape.vertices.length]),0)],[shape.approximateMeasurements?'Approx. area':'Area',shape.area]];
 if(type==='circularArc')return [['Radius',shape.radius],['Arc length',shape.radius*Math.abs(shape.sweep)]];
 if(type==='ellipse')return [['Semimajor axis',Math.max(norm(shape.u),norm(shape.v))],['Semiminor axis',Math.min(norm(shape.u),norm(shape.v))],['Area',Math.PI*norm(shape.u)*norm(shape.v)]];
 if(type==='parabola')return [['Focal length',shape.p]];
 if(type==='hyperbola')return [['Transverse semiaxis',norm(shape.u)],['Conjugate semiaxis',norm(shape.v)]];
 if(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle','sphere','circumsphere'].includes(type)&&Number.isFinite(shape.radius)&&shape.radius>0){
  const r=shape.radius;
  return ['sphere','circumsphere'].includes(type)?[['Radius',r],['Diameter',2*r],['Surface area',4*Math.PI*r*r],['Volume',4*Math.PI*r*r*r/3]]:[['Radius',r],['Diameter',2*r],['Circumference',2*Math.PI*r],['Area',Math.PI*r*r]];
 }
 return [];
}

// Inspector rows remain present while a construction temporarily degenerates.
// Keep the mathematical API above unchanged: unavailable measurements are not zero.
export function spatialInspectorMeasurements(type,shape){
 const rows=spatialObjectMeasurements(type,shape);
 if(rows.length)return rows;
 const labels=({
  arrow:['Length','Δx','Δy','Δz'],segment:['Length'],plotSectionSegment:['Length'],
  triangle:['Perimeter','Area'],polygon:['Perimeter','Area'],
  sphere:['Radius','Diameter','Surface area','Volume'],circumsphere:['Radius','Diameter','Surface area','Volume'],
  circle:['Radius','Diameter','Circumference','Area'],plotSectionCircle:['Radius','Diameter','Circumference','Area'],
  planeSphereCircle:['Radius','Diameter','Circumference','Area'],sphereSphereCircle:['Radius','Diameter','Circumference','Area'],
  circularArc:['Radius','Arc length'],ellipse:['Semimajor axis','Semiminor axis','Area'],
  parabola:['Focal length'],hyperbola:['Transverse semiaxis','Conjugate semiaxis'],
  distanceMeasurement:['Distance'],angleMeasurement:['Angle (rad)'],dihedralAngleMeasurement:['Angle (rad)'],linePlaneAngleMeasurement:['Angle (rad)'],
  surfaceAreaMeasurement:['Surface area'],volumeMeasurement:['Volume']
 });
 const solidTypes=['tetrahedron','cuboid','prism','pyramid','cylinder','cone','polytope','regularSolid'];
 return (solidTypes.includes(type)?['Surface area','Volume']:Object.hasOwn(labels,type)?labels[type]:[]).map(label=>[label,null]);
}

// Object measurements use unoriented angles in [0, pi/2].
export const spatialObjectMeasurementTypes=Object.freeze(['surfaceAreaMeasurement','volumeMeasurement','dihedralAngleMeasurement','linePlaneAngleMeasurement']);
export function spatialMeasurementAnchor(shape){
 if(shape?.vertices?.length)return shape.vertices.reduce((a,p)=>a.map((v,i)=>v+p[i]/shape.vertices.length),[0,0,0]);
 return shape?.center??shape?.origin??shape?.a??null;
}
export function spatialReferenceMeasurement(type,parents){
 const [a,b]=parents;if(!a)return null;
 let value,anchor=spatialMeasurementAnchor(a);
 if(type==='surfaceAreaMeasurement'||type==='volumeMeasurement'){
  const key=type==='surfaceAreaMeasurement'?'surfaceArea':'volume';
  value=a[key]??(a.radius>0&&!a.normal?(key==='surfaceArea'?4*Math.PI*a.radius**2:4*Math.PI*a.radius**3/3):null);
 }else if(type==='planeDistance'){
  if(!safeCoord3D(a.origin)||!safeCoord3D(b?.origin)||!safeCoord3D(a.normal)||!safeCoord3D(b?.normal))return null;
  const u=a.normal,v=b.normal,c=cross(u,v);
  if(c.some((x,i)=>{const j=(i+1)%3,k=(i+2)%3;return Math.abs(x)>16*Number.EPSILON*(Math.abs(u[j]*v[k])+Math.abs(u[k]*v[j]));}))return null;
  const signed=dot(sub(b.origin,a.origin),u),foot=a.origin.map((x,i)=>x+signed*u[i]);
  value=Math.abs(signed);anchor=a.origin.map((x,i)=>x/2+foot[i]/2);
  return Number.isFinite(value)&&safeCoord3D(anchor)&&safeCoord3D(foot)?{value,anchor,measurementPoints:[a.origin,foot]}:null;
 }else if(type==='dihedralAngleMeasurement'||type==='linePlaneAngleMeasurement'||type==='lineAngle'){
  const u=type==='dihedralAngleMeasurement'?a.normal:a.d,v=type==='lineAngle'?b?.d:b?.normal;
  if(!u||!v)return null;
  const m=norm(u),n=norm(v);if(!m||!n)return null;
  const x=u.map(t=>t/m),y=v.map(t=>t/n),c=norm(cross(x,y)),d=Math.abs(dot(x,y));
  value=type!=='linePlaneAngleMeasurement'?Math.atan2(c,d):Math.atan2(d,c);
  const other=spatialMeasurementAnchor(b);if(anchor&&other)anchor=anchor.map((v,i)=>v/2+other[i]/2);
 }
 return Number.isFinite(value)&&safeCoord3D(anchor)?{value,anchor}:null;
}
