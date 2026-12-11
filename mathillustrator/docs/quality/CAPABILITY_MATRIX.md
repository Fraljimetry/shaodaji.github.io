# Capability matrix — CP81

Scope: runtime type inventory and appearance applicability, not exhaustive mathematical or rendered validation. Planar roles below are base cases; transformCopy inherits source roles; closed freehand/spline/bezier can gain fill. Planar node has specialized fill handling. Plot modes have dynamic raster/solid/range controls; table is the default state. Spatial reference measurements have no rendered line, unlike distance/angle. Spatial sliders have no canvas representation. Legacy width values on reference measurements remain accepted for compatibility.

| Planar type | Point role | Base fill | Line pattern |
|---|---|---|---|
| point | Yes | No | No |
| midpoint | Yes | No | No |
| segment | No | No | Yes |
| arrow | No | No | Yes |
| line | No | No | Yes |
| ray | No | No | Yes |
| perpBisector | No | No | Yes |
| angleBisector | No | No | Yes |
| parallelThrough | No | No | Yes |
| perpendicularThrough | No | No | Yes |
| perpendicularFoot | Yes | No | No |
| pointOnObject | Yes | No | No |
| tangentCircle | No | No | Yes |
| circularArc | No | No | Yes |
| parabola | No | No | Yes |
| hyperbola | No | No | Yes |
| generalIntersection | Yes | No | No |
| transformCopy | No | No | Yes |
| locus | No | No | Yes |
| fixedLength | No | No | Yes |
| fixedAngle | No | No | Yes |
| triangleCenter | Yes | No | No |
| intersection | Yes | No | No |
| circleIntersection | Yes | No | No |
| circleCircleIntersection | Yes | No | No |
| circle | No | Yes | Yes |
| circleThrough3 | No | Yes | Yes |
| ellipse | No | Yes | Yes |
| rectangle | No | Yes | Yes |
| parallelogram | No | Yes | Yes |
| polygon | No | Yes | Yes |
| polyline | No | No | Yes |
| bezier | No | No | Yes |
| angle | No | No | Yes |
| regularPolygon | No | Yes | Yes |
| spline | No | No | Yes |
| freehand | No | No | No |
| text | No | No | No |
| function | No | No | Yes |
| parametric | No | No | Yes |
| implicit | No | No | Yes |
| vectorField | No | No | Yes |
| domainColoring | No | No | No |
| node | No | No | No |
| morphism | No | No | No |

| Spatial type | Point size/style | Fill | Line pattern | Width |
|---|---|---|---|---|
| point | Yes | No | No | No |
| midpoint | Yes | No | No | No |
| pointOnObject | Yes | No | No | No |
| segment | No | No | Yes | Yes |
| line | No | No | Yes | Yes |
| ray | No | No | Yes | Yes |
| arrow | No | No | Yes | Yes |
| triangle | No | Yes | Yes | Yes |
| polygon | No | Yes | Yes | Yes |
| plane | No | Yes | Yes | Yes |
| circle | No | Yes | Yes | Yes |
| sphere | No | Yes | Yes | Yes |
| perpendicularFoot | Yes | No | No | No |
| parallelThrough | No | No | Yes | Yes |
| perpendicularThrough | No | No | Yes | Yes |
| normalPlane | No | No | Yes | Yes |
| lineIntersection | Yes | No | No | No |
| linePlaneIntersection | Yes | No | No | No |
| planeIntersection | No | No | Yes | Yes |
| lineSphereIntersection | Yes | No | No | No |
| lineCircleIntersection | Yes | No | No | No |
| planeSphereCircle | No | Yes | Yes | Yes |
| sphereSphereCircle | No | Yes | Yes | Yes |
| translatedPoint | Yes | No | No | No |
| reflectedPoint | Yes | No | No | No |
| rotatedPoint | Yes | No | No | No |
| dilatedPoint | Yes | No | No | No |
| axialReflection | Yes | No | No | No |
| pointReflection | Yes | No | No | No |
| distanceMeasurement | No | No | Yes | Yes |
| angleMeasurement | No | No | Yes | Yes |
| surfaceAreaMeasurement | No | No | No | No |
| volumeMeasurement | No | No | No | No |
| dihedralAngleMeasurement | No | No | No | No |
| linePlaneAngleMeasurement | No | No | No | No |
| angleBisector | No | No | Yes | Yes |
| circleCircleIntersection | Yes | No | No | No |
| circumsphere | No | Yes | Yes | Yes |
| parallelPlane | No | Yes | Yes | Yes |
| perpendicularPlane | No | Yes | Yes | Yes |
| tangentPlane | No | Yes | Yes | Yes |
| bisectorPlane | No | Yes | Yes | Yes |
| tetrahedron | No | Yes | Yes | Yes |
| cuboid | No | Yes | Yes | Yes |
| prism | No | Yes | Yes | Yes |
| pyramid | No | Yes | Yes | Yes |
| cylinder | No | Yes | Yes | Yes |
| cone | No | Yes | Yes | Yes |
| crossSection | No | Yes | Yes | Yes |

## Cross-dimensional classification

| Capability | Classification | Basis |
|---|---|---|
| Identity fields, label editors, numeric editors | Shared | property_controls.mjs; browser-r839 |
| Point/line styles, width and fill | Equivalent with role adapters | selection.mjs; spatial_appearance_applicability.test.mjs |
| Geometry construction / references | Dimension-specific | model.mjs, geometry3d_model.mjs; full operation parity remains open |
| Scalar/vector/complex plots | Shared registry; dimension-specific sampling and bounds | plot_capabilities.mjs |
| Camera, cube and depth | Justified spatial-only | app.mjs; perspective/depth rendering |
| Drawing layer ordering | Justified planar-only | planar Properties actions; no artificial depth override |
| Canvas slider styling | Justified planar-only | renderSliderProperties; shared slider definition/playback |
| Label-only reference measurements | Justified no line style/width | drawSpatialMeasurement; six measurement inspector checks |
| Freehand, conics, diagrams vs spatial solids and sections | Distinct supported repertoires | runtime type inventory; do not assume equivalent unsupported construction |
| Mixed-slider clipboard | Shared independent slider copies; remapped formulas | 2D copy/paste/duplicate/cut; 3D copy/paste/duplicate in place; Cut intentionally unsupported in 3D; cross-dimensional dependent cuts rejected |

Remaining: operation-by-operation and state-dependent applicability (including transformed, degenerate and locked objects), complete rendered appearance and cross-engine evidence. No full closure claimed.

CP84: plot preset identity and application are shared via plot_detail_presets.mjs; sampling controls remain dimension-specific. Ten-mode browser matrix and independent settings contract passed.

CP150: explicit fill set independently asserted across all 49 spatial types, including locked bulk exclusions; actual spatial transform and bulk appearance workflows passed.

CP159: planar individual/bulk eligibility shares planarAppearanceApplicable; diagram nodes expose stored fill (visible when border enabled), text does not expose geometric width; old stored widths remain accepted. Both range states for all 45 planar types tested; real node/text mixed-selection regression passed.


## CP162 operation-level dimensional classification

Classification concerns supported product contracts, not a claim that every renderer or browser has passed. Earlier type tables and appearance exceptions remain applicable.

| Operation | 2D | 3D | Classification / evidence |
|---|---|---|---|
| Create and edit geometry | Planar references, expressions | Spatial references, expressions | Equivalent intent, independent mathematics; transform matrices and R839 verified; undefined recovery remains 05B |
| Transform objects | Translation, reflection, rotation, dilation, inversion where supported | Translation, reflection, rotation, dilation, axial/point reflection where supported | Dimension-specific reference requirements; inversion not a spatial feature; R292/R630/R632/R650 tests |
| Select, hide, lock, delete and restore | Geometry/plots/sliders | Geometry/plots/sliders | Shared menu, typed selection and transaction policies; R925/R933 and mixed clipboard workflow |
| Copy, paste, duplicate | Geometry and dependent sliders | Geometry/plots and dependent sliders | Equivalent independent copies, shared remapping; mixed clipboard actual browser evidence |
| Cut | Supported subject to dependent-object protection | Unsupported | Explicit current product limitation, not a mathematical impossibility; no fake parity |
| Reorder Objects list | Supported | Supported | Shared list order controls, not equivalent to depth sorting; app addObjectOrderGrip |
| Bring forward/send backward in canvas | Supported | Not offered | Justified dimensional difference: drawing order vs depth |
| Move/drag/snap | Planar geometric constraints | Spatial constraints and projection | Equivalent intent, dimension-specific geometry; CP156 local interaction evidence |
| Slider creation, playback and editing | Shared definitions, canvas and panel | Shared definitions, panel only | Intentional absence of spatial canvas slider; R693 and mixed clipboard workflow |
| Point and line choice editors | Shared propertyChoice | Shared propertyChoice | CP162 shared rollback and appearance workflow evidence |
| Appearance, labels and measurements | Role-specific, including diagrams | Role-specific, including solids and reference measurements | Equivalent where meaningful; no unsupported controls; CP159/162 eligibility and layout; full rendered behavior still 03C/06 |
| Plot quality and region | Independent planar numerical settings | Independent spatial numerical settings | Shared presets and region editor; dimension-specific bounds and samples; CP84 |
| Camera movement and reference cube | Not applicable | Supported | Justified spatial-only controls |
| History, persistence and exports | Shared transaction and document contracts | Shared transaction and document contracts | Dimension-specific rendered content; existing 04E/06E/07E evidence; external acceptance 08/12 |

03E classification complete for these existing operation families; actual exhaustive geometry and appearance behavior, unresolved algorithmic defects, broader component consolidation and cross-engine tests retain their original open packages. No feature removal or unsupported operation added.


## CP165 common editor-component acceptance

| Component contract | Shared implementation | Distinct adapters retained | Current browser evidence |
|---|---|---|---|
| Inspector field state and rollback | `createPropertyControls`: field, propertyChoice, propertyCheck, propertyName, labelEditor, coordinateGrid, coordinateInput, measurementField | Stored planar/spatial label fields, expression validation and geometry resolution | R839 (72 spatial panels), R904, new retained-control Node regression |
| Color, fill and point/line appearance | `colorControls`, `appearanceGroup`, opacityControl, widthControl, palette synchronization | Domain-specific applicability, color storage, renderer, fill semantics | Bulk appearance including node fill and planar slider handle rendering; R830 and R837 |
| Multi-selection and locks | `renderBulkProperties`, `renderProperties` lock wrapper, typed inventory | Dimension-specific selection adapters and dependency protection | R925, R933 |
| Object actions and order | `appendObjectMenuTrigger`, `openSharedObjectMenu`, `addObjectOrderGrip`, `touchReorder`, `createSliderRow` | Dimension-specific list data, virtualization and reorder transactions | R884, R933, R925 |
| Sliders and plots | `renderSliderProperties`, propertyChoice, parameterRanges, drawingRegion, shared preset module | Spatial sliders have no canvas appearance; independent numerical bounds and sampling | R693, R883, R837, R882 |
| Plot and display settings | Shared plotting presets, controls and editor shell | 2D layer actions, 3D camera and Cube controls | R882 |

03D closes the bounded common editor-component work package on actual local browser evidence. It does not close geometry capabilities (03A), exhaustive rendered appearance (03C), wider implementation duplication (11A), or non-Chromium acceptance (08/12). No artificial dimensional parity introduced.

CP166–168: recovered and sealed previously unsealed appearance work; 17/17 targeted Node, seven distinct Chromium workflows (R859 all 19 fillable and 30 excluded spatial types; R861 15 point, 30 stroke and four label-only families, actual width/pattern; R856 all 49 spatial types opacity .4/0/1 and 72 inspector controls; planar closed-fill six families in two themes with SVG export; planar transform matrix, spatial transform appearance and bulk appearance). Registered portable R268, 85 portable workflows/170 additional engine executions, gate self-tests 36/36 after explicit inventory update, JS 60/60 and Python 493/493. No production changes. 03A and 03C remain partial: remaining planar rendered family/state coverage and operation coverage. 35 complete, 23 partial, 2 pending.

CP169–171: actual Chromium 144 inspector edits and rendered SVG opacity .4/0/restoration for all 45 planar object types, 10 point-role style families (cross/empty/restoration), 30 standard line-pattern families, 33 width controls, 44 enabled solid-color controls and eight fillable representatives; four stroked plot modes separately passed R267. Offscreen atlas objects brought into view using normal zoom; vector field width comparison uses .2 and 7 to account for existing screen-space arrow-length cap. Existing CP159–168 planar/spatial appearance, special freehand/morphism roles, plot mode and closed-shape regressions retained. Targeted Node 9/9, two Chromium workflows, JS 60/60, Python 494/494, gate self-tests 36/36. Registered new portable planar appearance workflow: 86 workflows, 172 additional engine executions not yet run. No production changes. 03C COMPLETE at supported local rendered family/appearance-control scope; cross-engine and broader 03A operation coverage separate. 36 complete, 22 partial, 2 pending.

CP172–174: 49/49 spatial family representatives resolved, six transform operations each (294 cases: 252 accepted, 42 intentionally unsupported); checked persistent reference order, retained type or transformed-point role, analytic translation/dilation coordinates where applicable, and radius/length/area/volume scaling. 45/45 planar types retain their resolved point/line/circle role through JSON validation/reload, alongside existing affine/inversion and dependent-role regressions. 49/49 targeted Node tests, four Chromium workflows (R292, R630, R694, spatial transform appearance). Historical R630 first failed at measurement selection using stale pre-edit screen coordinates; actual current rendered line coordinates transformed to client space preserve real click and label-picking assertions, parameter edit/history, save/reopen and SVG. R630 registered portable, 87 workflows/174 additional engine executions unrun. JS 60/60, Python 494/494, gate self-tests 36/36. No production changes. 03A COMPLETE at local supported family/role and transformation capability scope, broader numerical correctness and cross-engine evidence separate. 37 complete, 21 partial, 2 pending.
