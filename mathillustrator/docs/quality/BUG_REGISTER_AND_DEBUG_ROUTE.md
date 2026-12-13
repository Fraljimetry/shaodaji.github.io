# Historical confirmed-defect register

Current open issues are in [ISSUES.md](ISSUES.md). Historical CLOSED labels record prior fixes, not final current-source certification. Preserve linked regressions and reproduce before changing behavior.

| Bug ID | Priority | Status / round | Reproduction or symptom (abridged) | Detailed evidence |
|---|---|---|---|---|
| R72-01 | P1 | CLOSED / R74 | Fit / visibility | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-02 | P2 | CLOSED / R74 | Constrained point on ray | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-03 | P2 | CLOSED / R74 | Triangle centers / conditioning | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-04 | P1 | CLOSED / R74 | General point–line incidence | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-05 | P2 | CLOSED / R74 | Two straight-line intersection commands | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-06 | P1 | CLOSED / R74 | False line–circle crossing | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-07 | P1 | CLOSED / R74 | False circle–circle crossing | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-08 | P1 | CLOSED / R74 | Persistent general-intersection branch | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-09 | P2 | CLOSED / R74 | Many crossings / silent truncation | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-10 | P2 | CLOSED / R74 | Hierarchy / measurements | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-11 | P1 | CLOSED / R74 | Deep constructions / stack and responsiveness | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R72-12 | P2 | CLOSED / R74 | Fit failure guidance | [ROUND72_POINTS_LINES_BUG_AUDIT.md](./ROUND72_POINTS_LINES_BUG_AUDIT.md) |
| R75-01 | P1 | CLOSED / R76 | Two distinct points (0,0) and (1e-8,0) have no unique common intersection. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-02 | P2 | CLOSED / R76 | Point (0.0010001,0) lies outside circle radius .001 and admits two different tangents. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-03 | P2 | CLOSED / R76 | A point (1,0) on the unit circle has one tangent line through the point. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-04 | P2 | CLOSED / R76 | A non-self-intersecting square of side 1e-7 has area 1e-14. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-05 | P2 | CLOSED / R76 | Two perpendicular length-1e-7 polyline segments centered at the origin cross once. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-06 | P1 | CLOSED / R76 | Polyline with points (0,0), (100,0), (100,100), dilated ×3 about the origin, reaches (300,300); Fit bounds must include that image. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-07 | P2 | CLOSED / R76 | A point constrained to the ray of a Fixed angle may need to travel to distance 100. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-08 | P1 | CLOSED / R76 | A cubic Bézier whose y-coordinate is (t−0.5002)(t−0.5004)(t−0.8) has three crossings with y=0 on t in [0,1]. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-09 | P2 | CLOSED / R76 | A horizontal polyline y=.5 intersecting the exact unit circle has roots x=±√.75; each root must satisfy x²+y²=1. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R75-10 | P1 | CLOSED / R76 | A 1,500-level chain of identity dilations of a polyline must return its unchanged finite vertices. | [ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md](./ROUND75_POINTS_LINES_FOLLOWUP_BUG_AUDIT.md) |
| R77-01 | P2 | CLOSED / R78 | Unit circle, infinite horizontal line at y=1-1e-12: two roots at approximately x=±1.4142e-6, but intersectLineCircle returns tangent:true. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-02 | P2 | CLOSED / R78 | Two unit circles with center distance 2-1e-12: returns duplicated [~1,0] and tangent:true, omitting roots with nonzero ±y. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-03 | P2 | CLOSED / R78 | Externally tangent unit circles at centers (0,0) and (2,0): minus and plus both [1,0] despite comment that tangency has a unique minus root. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-04 | P2 | CLOSED / R78 | Same-radius circles at (0,0) and (1e-11,0), both radius 1: resolver returns no intersections because the centers are treated as coincident. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-05 | P2 | CLOSED / R79 | Valid circle with center (0,0) and radial point (1e-10,0): circleGeometry returns null. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-06 | P2 | CLOSED / R79 | Three noncollinear points (0,0), (1e-9,0), (0,1e-9): circumcircle returns null. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-08 | P2 | CLOSED / R80 | checkNewGeometry('hyperbola', [[0,0],[0,0],[1,0]]) and third point equal a focus both return normally, though hyperbolaPoints produces no drawable curve. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R77-09 | P2 | CLOSED / R79 | Near-collinear (0,0),(.1,0),(.2,1e-10) is rejected by circumcircle, but circleArcPoints(...,8) renders 9 points with enormous center/radius. | [ROUND77_CIRCLES_CONICS_BUG_AUDIT.md](./ROUND77_CIRCLES_CONICS_BUG_AUDIT.md) |
| R81-01 | P1 | CLOSED / R82 | Circle inversion | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-02 | P1 | CLOSED / R82 | Circle inversion | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-03 | P1 | CLOSED / R82 | Parabola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-04 | P1 | CLOSED / R82 | Hyperbola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-05 | P2 | CLOSED / R82 | Hyperbola | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-06 | P2 | CLOSED / R82 | Constrained points | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-07 | P2 | CLOSED / R82 | Constrained points | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-08 | P1 | CLOSED / R82 | General intersections | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-09 | P1 | CLOSED / R82 | General intersections | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-10 | P1 | CLOSED / R82 | 3D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-11 | P1 | CLOSED / R82 | 3D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-12 | P3 | CLOSED / R82 | Complex arithmetic | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-13 | P2 | CLOSED / R82 | 2D domain coloring | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-14 | P1 | CLOSED / R82 | Ellipse construction | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-15 | P1 | CLOSED / R82 | Legacy ellipse compatibility | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R81-16 | P2 | CLOSED / R82 | Reflection | [ROUND81_CROSS_SECTION_AUDIT.md](./ROUND81_CROSS_SECTION_AUDIT.md) |
| R83-01 | P1 | CLOSED / R83 | Point (0.5,5e-11) intersecting segment from (0,0) to (1,0) returns a false root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R83-02 | P1 | CLOSED / R83 | Point (1+5e-9,0) beyond segment endpoint returns a false root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R83-03 | P2 | CLOSED / R83 | Point (5e-12,0) exactly on a 1e-11 spline segment returns no root | [ROUND83_INTERSECTION_FOLLOWUP.md](./ROUND83_INTERSECTION_FOLLOWUP.md) |
| R84-01 | P1 | CLOSED / R84 | polylineCrossings([[0,0],[1,0]], [[1+5e-10,-1],[1+5e-10,1]]) incorrectly reports an intersection beyond the endpoint | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R84-02 | P1 | CLOSED / R84 | circlePolylineCrossings({center:[0,0],radius:1}, [[0,0],[1-5e-13,0]]) incorrectly reports an on-segment circle root | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R84-03 | P1 | CLOSED / R84 | Two analytic lines with a crossing at x=1+5e-9, outside a unit segment, still return a root | [ROUND84_INTERSECTION_BOUNDARY_AUDIT.md](./ROUND84_INTERSECTION_BOUNDARY_AUDIT.md) |
| R85-01 | P1 | CLOSED / R85 | r50SourceShape for rectangle with opposite corners [0,0] and [1e-10,2e-10] returns [] instead of five closed path vertices | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R85-02 | P1 | CLOSED / R85 | generalCrossings on two derived midpoint singletons at [0,0] and [5e-18,0] returns a false intersection | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R85-03 | P2 | CLOSED / R85 | Circle radius 1e-12 against segment at y=1.000005e-12 returns a spurious tangent at [0,1.000005e-12] | [ROUND85_FOLLOWUP_AUDIT.md](./ROUND85_FOLLOWUP_AUDIT.md) |
| R86-01 | P2 | CLOSED / R87 | Zero-radius regular polygon emits a closed path consisting only of repeated vertices | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |
| R86-02 | P2 | CLOSED / R87 | Three collinear rectangle anchors emit a zero-area closed path | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |
| R86-03 | P2 | CLOSED / R87 | Three collinear parallelogram anchors emit a zero-area closed path | [ROUND86_DEGENERATE_SHAPES_AUDIT.md](./ROUND86_DEGENERATE_SHAPES_AUDIT.md) |

Full risk analysis and debugging route: Historical originals (retained in the original source archive, outside the active distribution) (exact pre-compaction bytes; original paths inside archive).
