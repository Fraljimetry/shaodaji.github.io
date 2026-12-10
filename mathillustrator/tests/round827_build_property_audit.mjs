import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {newDoc,validateDoc} from '../src/model.mjs';
import {submit3DAlgebra as add} from '../src/construction_expression3d.mjs';
import {GEOMETRY3D_TYPES,resolveGeometry3D} from '../src/geometry3d_model.mjs';
import {scalarValues} from '../src/algebra.mjs';
import {add3DPlot,PLOT3D_MODES} from '../src/plot3d.mjs';
const d=newDoc();d.meta.title='3D Properties audit — all spatial geometry and plot types';d.settings.plot3dEnabled=true;
const defs=['t=Slider(0,2,0.1,1)','O=(0,0,0)','A=(2,0,0)','B=(0,2,0)','C=(0,0,2)','D=(-2,0,0)','E=(2,2,0)','F=(0,0,-2)','H=(0,0,1)','I=(2,0,1)','J=(0,2,1)','FormulaPoint=(t,1,1)','XAxis=Line(D,A)','ZAxis=Line(F,C)','XYPlane=Plane(O,A,B)','XZPlane=Plane(O,A,C)','SectionPlane=Plane(H,I,J)','FirstSphere=Sphere(O,A)','SecondSphere=Sphere(A,O)','XYCircle=Circle(A,B,D)','XZCircle=Circle(A,C,D)','Mid=Midpoint(A,B)','Edge=Segment(A,B)','DirectionRay=Ray(O,B)','DirectionVector=Vector(O,A)','TriangleShape=Triangle(O,A,B)','PolygonShape=Polygon(O,A,E,B)','LineHit=Intersect(XAxis,ZAxis)','PlaneHit=Intersect(XYPlane,ZAxis)','PlaneLine=Intersect(XYPlane,XZPlane)','SphereHit0=Intersect(FirstSphere,XAxis,branch=0)','SphereHit1=Intersect(FirstSphere,XAxis,branch=1)','CircleHit0=Intersect(XYCircle,XAxis,branch=0)','CircleHit1=Intersect(XYCircle,XAxis,branch=1)','PlaneSphere=Intersect(XYPlane,FirstSphere)','SphereSphere=Intersect(FirstSphere,SecondSphere)','CircleCircle=Intersect(XYCircle,XZCircle,branch=0)','FootOnPlane=Foot(C,XYPlane)','FootOnLine=Foot(B,XAxis)','ParallelLine=Parallel(B,XAxis)','ParallelPlaneShape=Parallel(C,XYPlane)','NormalLine=Normal(A,XYPlane)','TangentPlaneShape=TangentPlane(A,FirstSphere)','CircumSphere=Circumsphere(O,A,B,C)','Translated=Translate(B,DirectionVector)','Reflected=Reflect(C,XYPlane)','Rotated=Rotate(A,ZAxis,amount=pi/4)','Dilated=Dilate(A,O,amount=2)','Axial=AxialReflection(A,ZAxis)','Central=PointReflection(A,O)','DistanceValue=Distance(O,A)','AngleValue=Angle(A,O,B)','DihedralValue=Angle(XYPlane,XZPlane)','LinePlaneValue=Angle(ZAxis,XYPlane)','AreaValue=SurfaceArea(FirstSphere)','VolumeValue=Volume(FirstSphere)','TransformedSphere=Translate(FirstSphere,DirectionVector)'];
for(const def of defs)add(d,def);
const g=d.scene3d.geometry;const id=n=>{const o=g.find(x=>x.name===n);assert.ok(o,n);return o.id;};
function raw(name,type,refs,extra={}){g.push({id:`g${g.length+1}`,name,type,refs:refs.map(id),...extra});}
raw('ConstrainedSegment','pointOnObject',['Edge'],{parameters:[0.4]});
raw('ConstrainedPlane','pointOnObject',['XYPlane'],{parameters:[0.6,0.8]});
raw('ConstrainedCircle','pointOnObject',['XYCircle'],{parameters:[0.4]});
raw('ConstrainedSphere','pointOnObject',['FirstSphere'],{parameters:[0,0,1]});
raw('PerpendicularLine','perpendicularThrough',['B','XAxis']);
raw('AngleBisectorLine','angleBisector',['A','O','B']);
raw('PerpendicularPlaneShape','perpendicularPlane',['B','XAxis']);
raw('BisectorPlaneShape','bisectorPlane',['O','A']);
for(const [name,type,refs] of [['TetrahedronShape','tetrahedron',['O','A','B','C']],['CuboidShape','cuboid',['O','A','B','C']],['PrismShape','prism',['O','A','B','C']],['PyramidShape','pyramid',['O','A','E','B','C']],['CylinderShape','cylinder',['O','C','A']],['ConeShape','cone',['O','C','A']]])raw(name,type,refs);
raw('SolidSection','crossSection',['CuboidShape','SectionPlane']);raw('CurvedSection','crossSection',['CylinderShape','SectionPlane']);
for(const [kind,expr] of [['surface3d',['sin(x)*cos(y)']],['parametric3d',['cos(u)*sin(v)','sin(u)*sin(v)','cos(v)']],['implicit3d',['x^2+y^2+z^2=1']],['vector3d',['-y','x','z']],['domain3d',['z^2']]]){const p=add3DPlot(d.scene3d,kind,expr);p.hidden=true;}
// Start with one visible object; hidden objects remain selectable in the object list.
for(const o of g){o.hidden=o.name!=='TetrahedronShape';o.showLabel=false;}
const checked=validateDoc(JSON.parse(JSON.stringify(d)));const resolved=resolveGeometry3D(checked.scene3d.geometry,scalarValues(checked));
assert.deepEqual(GEOMETRY3D_TYPES.filter(t=>!g.some(o=>o.type===t)),[]);assert.deepEqual(PLOT3D_MODES.filter(t=>!d.scene3d.plots.some(o=>o.kind===t)),[]);
for(const o of g)assert.ok(resolved.get(o.id),`${o.name} (${o.type}) unresolved`);
writeFileSync(process.argv[2]??'property-audit.json',JSON.stringify(checked,null,2)+'\n');console.log(`${g.length} spatial objects, ${GEOMETRY3D_TYPES.length} geometry types, ${d.scene3d.plots.length} plot modes; all geometry resolved`);
