import {bezierClosure} from './bezier_closure.mjs?cut=round31931256615146384710518366676';
import {planarMeasurementTypes,planarMeasurementAccepts} from './planar_measurement_types.mjs?cut=round31931256615146384710518366676';

import {pickPlanarPlotParameter} from './plot_geometry.mjs?cut=round31931256615146384710518366676';
import {compileSpatialPlotPoint,findSpatialPlotParameters,spatialPlotPointRanges,recognizeSpatialPlotCarrier} from './plot_geometry3d.mjs?cut=round31931256615146384710518366676';
import {restoreDeletedEntry} from './trash_restore.mjs?cut=round31931256615146384710518366676';
import {captureEditorClipboard,pasteEditorClipboard} from './mixed_clipboard.mjs?cut=round31931256615146384710518366676';
import {plotDetailPreset,applyPlotDetailPreset} from './plot_detail_presets.mjs?cut=round31931256615146384710518366676';
import {spatialAutomaticName} from './spatial_naming.mjs?cut=round31931256615146384710518366676';
import {spatialLockSources,spatialLockedIds,spatialTranslationPlan,spatialGroupTranslationPlan,spatialTranslatedPoints,spatialSnapExclusions,nearestSpatialSnap,spatialEdgeSnap,spatialRoundSnap,spatialSelectionKey,editorSelectionInventory,invertedEditorSelection,spatialSelectionInventory,spatialSelectionTransition,spatialDeletionPlan,planarDeletionPlan,spatialSliderDeletionReason} from './spatial_interaction.mjs?cut=round31931256615146384710518366676';
import {captureSpatialMixedSelection,pasteSpatialMixedSelection} from './spatial_clipboard.mjs?cut=round31931256615146384710518366676';
import {submitAlgebra,spatialInputName,spatialConstructionExpression,applySpatialConstructionExpression} from './construction_expression3d.mjs?cut=round31931256615146384710518366676';
import {spatialSolidArity} from './geometry3d_solids.mjs?cut=round31931256615146384710518366676';
import {spatialInspectorMeasurements,spatialObjectMeasurementTypes} from './geometry3d_measurements.mjs?cut=round31931256615146384710518366676';
import {spatialConstraintFromRay,spatialConstraintFrame,validSpatialConstraint,resolveSpatialConstraint,sphereConstraintAngles,sphereConstraintDirection} from './geometry3d_constraints.mjs?cut=round31931256615146384710518366676';
import {opaquePointOcclusion,visibleSpatialSegments,projectedFaceHit,projectedPlotHits} from './geometry3d_depth.mjs?cut=round31931256615146384710518366676';
import {spatialConstructionPaths,resolveSpatialConstruction,spatialRegularPolygon,spatialQuadrilateral,spatialOrientedCircle,spatialTriangleCenter,spatialCircumsphere,SPATIAL_CENTER_KINDS} from './geometry3d_constructions.mjs?cut=round31931256615146384710518366676';
import {resolveGeometry3D,createSpatialResolutionCache,spatialLineEndpoints,spatialToolAccepts,spatialToolCandidates,spatialPlotIntersectionCandidates,spatialPlotSectionCandidates,spatialRelationAccepts,spatialToolArity,spatialPointType,spatialFillable,spatialFillEnabled,spatialFillColor} from './geometry3d_model.mjs?cut=round31931256615146384710518366676';
import {constructionPlane,pointOnConstructionPlane} from './geometry3d_plane.mjs?cut=round31931256615146384710518366676';
import {planarLockSources,createDependencyGraph,objectDependencies,sliderDependents,effectivelyLocked,lockedObjectIds,usesSlider} from './dependency_graph.mjs?cut=round31931256615146384710518366676';
import {createDocumentHistory,commitDocumentChange} from './document_history.mjs?cut=round31931256615146384710518366676';
import {plotCapability,plotState,MIN_RASTER_RESOLUTION} from './plot_capabilities.mjs?cut=round31931256615146384710518366676';
import {addExpressionCaretControls,configureMathInput,createPropertyControls,rangeHint,numericExpression,appearanceCapabilities,formatMeasurement} from './property_controls.mjs?cut=round31931256615146384710518366676';
import {constructionExpression,displayCoordinate,applyConstructionExpression} from './construction_expression.mjs?cut=round31931256615146384710518366676';
import {captureObjectSelection,pasteObjectSelection} from './object_clipboard.mjs?cut=round31931256615146384710518366676';
import {attachInputAssistant} from './input_assist.mjs?cut=round31931256615146384710518366676';
import {createSlider,evaluateAlgebra,recalculateAlgebra,bindMeasurement,validSliderName,splitAlgebraArguments,SLIDER_PLAY_MODES,sliderPlaybackValue,scalarValues,spatialFormulaNames,remapScalarNames} from './algebra.mjs?cut=round31931256615146384710518366676';
import {planarPlotAdmits,compileRegionCondition,inRegion,segmentInRegion,restrictPlanarSegments} from './region_condition.mjs?cut=round31931256615146384710518366676';
import {parseCurveExpression as r50ParseExpr} from './plot_modes.mjs?cut=round31931256615146384710518366676';
import {r50Shape,r50SourceShape,projectToCurve,generalCrossings,circleTangents,CENTER_KINDS} from './geometry_round50.mjs?cut=round31931256615146384710518366676';
import {toggleIds,windowSelection,commonValue,compatibleObjects,planarFillable,planarLinePatternApplicable,planarAppearanceApplicable,spatialAppearanceApplicable,spatialCompatibleObjects} from './selection.mjs?cut=round31931256615146384710518366676';
import {planarPropertyMeasurements,planarAnnotationMeasurement,planarMeasurementLabel} from './geometry_measurements.mjs?cut=round31931256615146384710518366676';
import {reorderVisible,shiftVisible} from './object_order.mjs?cut=round31931256615146384710518366676';
import {canvasShortcut,shortcutForTool,spatialShortcutForTool} from './keyboard_shortcuts.mjs?cut=round31931256615146384710518366676';
import {AXIS_OBJECTS,TOOLS,pointRole,geometricPoint,geometricLine,geometricCircle,PRESETS,PRESET_MODULES,defaultFillForType,newDoc,upgradeRecoveredLegacyPalette,clone,append,appendPolygonEdges,appendDerivedShapeEdges,resizeRegularPolygon,isObjectVisible,get,position,remove,affected,snapPoint,focalEllipse,circumcircle,intersectStraightLines,intersectLineCircle,intersectCircles,addPoint,createResolver,validateDoc,command,parseExpression,checkNewGeometry,guardAnchorMove,shapeVerticesFromPoints,finite,preserveInheritedPointSizes,functionSliderParameters} from './model.mjs?cut=round31931256615146384710518366676';
import {shapeFromStroke} from './freehand_shapes.mjs?cut=round31931256615146384710518366676';
import {clipRay,smoothCurveSvg,freehandCurveSvg,smoothPath,closeFreehandStroke,nearestFreehandAttachment,pageRect,arrowCurve,regularPolygonVertices,arrowHeadPoints,clipInfiniteLine,formatCoordinate,fitSceneView,bboxOutsideViewport,circleOutsideViewport} from './geometry.mjs?cut=round31931256615146384710518366676';
import {importTikzCd,exportTikzCd} from './diagram.mjs?cut=round31931256615146384710518366676';
import {sampleExplicitPlot,plotPath} from './plot.mjs?cut=round31931256615146384710518366676';
import {newScene3D,add3DPlot,parse3D,project3DScene,create3DProjectionTask,set3DFixRegion,parse3DRangeExpression,rampColor,makeCamera,scene3DBounds,spatialPlotParameterNames,remapSpatialPlot} from './plot3d.mjs?cut=round31931256615146384710518366676';
import {parseParametric,parseImplicit,parseVectorField,parseComplexExpression,renameCurveParameter,validatePlotRegion,validatePlanarBounds,resolvePlanarSamplingRegion,sampleVectorField,sampleDomainColors,MAX_DOMAIN_RESOLUTION,MAX_DOMAIN_PIXELS,sampleParametricPlot,sampleImplicitPlot,sampleImplicitColors,DOMAIN_COLOR_SCHEMES,IMPLICIT_COLOR_SCHEMES} from './plot_modes.mjs?cut=round31931256615146384710518366676';
import {mathReady,mathMetrics,renderLatexSvg,validateLatexInput,automaticMathLabel,pointLabelRenderMode,newPointLabel,newGeometryLabel} from './math_labels.mjs?cut=round31931256615146384710518366676';
import {localizeUI,translated,translatedGeneratedPlotName,translatedInputHint} from './i18n.mjs?cut=round31931256615146384710518366676';
import {compareAndWrite,coordinateSave} from './storage.mjs?cut=round31931256615146384710518366676';
import {paintedCropBounds,rasterExportDimensions,pointCoordinatesCsv,tikzGeometryIssue,tikzPoint,imageExportState,isolatedRenderStatus,projectedArrow} from './export_fidelity.mjs?cut=round31931256615146384710518366676';
import {nodeBox,layoutNodeLabel,plainNodeInkBox,boxEdgeToward} from './diagram_layout.mjs?cut=round31931256615146384710518366676';
import {routeDiagramEdge,labelOnQuadratic,labelDragOffset,hookTailGeometry} from './diagram_routing.mjs?cut=round31931256615146384710518366676';
import {createAnchorIndex,cycleSelection} from './anchor_index.mjs?cut=round31931256615146384710518366676';
import {rankGeometryHits} from './geometry_pick.mjs?cut=round31931256615146384710518366676';
import {layoutPointLabels,createLabelLayoutCache,visibleSegmentLabelAnchor} from './label_layout.mjs?cut=round31931256615146384710518366676';
import {createWeightedCache,createPlotArtifactCache,plotArtifactKey} from './plot_cache.mjs?cut=round31931256615146384710518366676';
import {PANEL_MIN, PANEL_MAX, validPanelWidth, fitPanels} from './panel_sizes.mjs?cut=round31931256615146384710518366676';
import {PROPERTY_DOCK_DEFAULT, normalizePropertiesLayout, fitDockPropertiesHeight} from './properties_layout.mjs?cut=round31931256615146384710518366676';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
// Large raster PNGs must remain cacheable: otherwise every redraw recomputes millions of samples.
// Retain ordinary multi-curve scenes without increasing the raster character budget.
const plotCache=createPlotArtifactCache({maxEntries:128,maxCharacters:12_000_000});
// Locus samples are owned by one committed revision, never by a transient edit.
const locusCache=createWeightedCache({maxEntries:16,maxWeight:16*129,weight:points=>points.length});
let locusCacheRevision=null;
const labelCache=createLabelLayoutCache();
let plotLimitedInScene=false;
const glyph={select:'<path d="M5 3L5 22L10 16L14 23L17 21L13 14L21 13Z"/>',pan:'<path d="M12 2V22M2 12H22M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',point:'<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',segment:'<path d="M4 20L20 4"/><circle cx="4" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="4" r="2" fill="currentColor"/>',arrow:'<path d="M3 20L21 4M13 4h8v8"/>',circle:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',rectangle:'<path d="M4 6H20V18H4Z"/><circle cx="4" cy="6" r="2" fill="currentColor"/><circle cx="20" cy="6" r="2" fill="currentColor"/><circle cx="20" cy="18" r="2" fill="currentColor"/><circle cx="4" cy="18" r="2" fill="currentColor"/>',polygon:'<path d="M6 3L18 3L22 12L18 21L6 21L2 12Z"/><circle cx="6" cy="3" r="2" fill="currentColor"/><circle cx="18" cy="3" r="2" fill="currentColor"/><circle cx="22" cy="12" r="2" fill="currentColor"/><circle cx="18" cy="21" r="2" fill="currentColor"/><circle cx="6" cy="21" r="2" fill="currentColor"/><circle cx="2" cy="12" r="2" fill="currentColor"/>',polyline:'<path d="M3 18L9 6L15 18L21 6"/><circle cx="3" cy="18" r="2" fill="currentColor"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="18" r="2" fill="currentColor"/><circle cx="21" cy="6" r="2" fill="currentColor"/>',freehand:'<path d="M2 20C8-6 12 30 22 3"/>',text:'<path d="M3 6V3h18v3M12 3v18M8 21h8"/>'};
glyph.slider='<path d="M3 12H7M13 12H21"/><circle cx="10" cy="12" r="3" fill="none"/>';
glyph.parallelogram='<path d="M3 18L16 18L21 6L8 6Z"/><circle cx="3" cy="18" r="2" fill="currentColor"/><circle cx="16" cy="18" r="2" fill="currentColor"/><circle cx="21" cy="6" r="2" fill="currentColor"/><circle cx="8" cy="6" r="2" fill="currentColor"/>';
glyph.line='<path d="M2 22L22 2"/><circle cx="7" cy="17" r="2" fill="currentColor" stroke="none"/><circle cx="17" cy="7" r="2" fill="currentColor" stroke="none"/>';glyph.ellipse='<ellipse cx="12" cy="12" rx="9" ry="7.2"/><circle cx="6.6" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="17.4" cy="12" r="2" fill="currentColor" stroke="none"/>'; glyph.bezier='<path d="M4 19C5 6 19 6 20 19"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/>';glyph.regularPolygon='<path d="M12 1.5L21.99 8.76L18.18 20.49L5.82 20.49L2.01 8.76Z"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>';glyph.angle='<path d="M3.5 5L8.5 19H21M7 14.8Q10.6 13.8 12.6 19"/><circle cx="3.5" cy="5" r="2" fill="currentColor"/><circle cx="8.5" cy="19" r="2" fill="currentColor"/><circle cx="21" cy="19" r="2" fill="currentColor"/>';glyph.node='<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M8 12h8" stroke-opacity=".35"/>';glyph.morphism='<rect x="2" y="8.5" width="5" height="7" rx="1.8" stroke-opacity=".35"/><rect x="17" y="8.5" width="5" height="7" rx="1.8" stroke-opacity=".35"/><path d="M9 12H15M12 9l3 3-3 3"/>';
glyph.arrow='<path d="M4 20L20 4M12 4H20V12"/><circle cx="4" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="4" r="2" fill="currentColor"/>';
glyph.bezier='<path d="M3 19C5 4 19 4 21 19"/><circle cx="3" cy="19" r="2" fill="currentColor"/><circle cx="5" cy="4" r="2" fill="currentColor" opacity=".35"/><circle cx="19" cy="4" r="2" fill="currentColor" opacity=".35"/><circle cx="21" cy="19" r="2" fill="currentColor"/>';
glyph.midpoint='<path d="M4 20L20 4"/><circle cx="4" cy="20" r="2" fill="currentColor"/><circle cx="20" cy="4" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>';
glyph.ray='<path d="M4 20L22 2"/><circle cx="4" cy="20" r="2" fill="currentColor" stroke="none"/><circle cx="12.5" cy="11.5" r="2" fill="currentColor" stroke="none"/>' 
glyph.perpBisector='<path d="M4 12H20M12 3V21"/><path d="M12 9H15V12"/><circle cx="4" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2" fill="currentColor" stroke="none"/>';
glyph.circleDiameter='<circle cx="12" cy="12" r="8"/><path d="M4 12H20"/><circle cx="4" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2" fill="currentColor" stroke="none"/>'; 
glyph.circleThrough3='<circle cx="12" cy="12" r="8"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="20" cy="12" r="2" fill="currentColor"/><circle cx="4" cy="12" r="2" fill="currentColor"/>';
glyph.triangle='<path d="M12 3L21 20H3Z"/><circle cx="12" cy="3" r="2" fill="currentColor"/><circle cx="21" cy="20" r="2" fill="currentColor"/><circle cx="3" cy="20" r="2" fill="currentColor"/>';
glyph.spline='<path d="M3 19Q7 2 12 12T21 4"/><circle cx="3" cy="19" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="21" cy="4" r="2" fill="currentColor"/>';
glyph.closedSpline='<path d="M12 4 C16 4 21 14 20 18 C19 22 5 22 4 18 C3 14 8 4 12 4 Z"/><circle cx="12" cy="4" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="18" r="2" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="2" fill="currentColor" stroke="none"/>';
glyph.quadrilateral='<path d="M3 4L21 5L12 11L5 21Z"/><circle cx="3" cy="4" r="2" fill="currentColor"/><circle cx="21" cy="5" r="2" fill="currentColor"/><circle cx="12" cy="11" r="2" fill="currentColor"/><circle cx="5" cy="21" r="2" fill="currentColor"/>';
// A fixed, keyboard-operable palette only changes ordinary document colors.
// Custom hues remain available via native <input type=color> controls.
const COMMON_COLORS=[
 ['Ink','#111827'],['White','#ffffff'],['Gray','#94a3b8'],
 ['Red','#ef4444'],['Orange','#f97316'],['Yellow','#eab308'],
 ['Green','#22c55e'],['Cyan','#48b6c8'],['Blue','#3b82f6'],
 ['Purple','#a855f7']
];
function syncColorSwatches(){
 for(const group of document.querySelectorAll('[data-color-swatches]')){
  const role=group.dataset.colorSwatches,property=group.dataset.colorProperty;
  const value=role==='slider'?(doc.algebra?.sliders.find(s=>s.name===selectedSlider)?.color??'#2563eb'):role==='geometry3d'?(property==='fill'?spatialFillColor(doc.scene3d?.geometry?.find(o=>o.id===spatialSelected?.id)??{},canvasForeground()):(doc.scene3d?.geometry?.find(o=>o.id===spatialSelected?.id)?.color??canvasForeground())):role==='plot3d'?doc.scene3d?.plots.find(plot=>plot.id===selected3d)?.color:role==='default'?doc.settings[property]:role==='bulk3d'?commonValue(spatialCompatibleObjects(spatialBulkObjects(),property),property):role==='bulk'?commonValue(planarBulkCompatible(planarBulkObjects(),property),property):get(doc,selected)?.style?.[property];
  if(typeof value!=='string'){if(role==='bulk3d'||role==='bulk')for(const button of group.querySelectorAll('button[data-color]'))button.setAttribute('aria-pressed','false');continue;}
  for(const button of group.querySelectorAll('button[data-color]'))
   button.setAttribute('aria-pressed',String(button.dataset.color===value.toLowerCase()));
  // The property pane may keep keyboard focus after a transaction; update its
  // live picker without replacing the focused swatch or invalidating handlers.
  if(role==='object'||role==='slider'||role==='bulk'||role==='bulk3d'||role==='plot3d'||role==='geometry3d'){
   const picker=group.previousElementSibling?.querySelector('input[type=color]');
   if(picker&&picker!==document.activeElement){picker.value=value;picker.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:picker.value}}));}
  }
 }
}
function appendColorSwatches(parent,{scope,property,apply,caption=property==='stroke'?'Stroke colors':'Fill colors'}){
 const group=document.createElement('div');group.className='color-swatches';group.dataset.colorSwatches=scope;
 group.dataset.colorProperty=property;group.setAttribute('role','group');
 group.setAttribute('aria-label',translated(caption,uiPrefs.language));
 for(const [name,hex] of COMMON_COLORS){
  const button=document.createElement('button');button.type='button';button.className='color-swatch';
  button.dataset.color=hex;button.style.setProperty('--swatch',hex);
  button.setAttribute('aria-label',name);button.title=name+' ('+hex+')';
  button.setAttribute('aria-pressed','false');
  button.onclick=()=>{if(apply(hex)!==false)syncColorSwatches();};
  group.append(button);
 }
 parent.append(group);syncColorSwatches();return group;
}
glyph.parallelThrough='<path d="M2 7L22 7M2 18L22 18"/><circle cx="12" cy="7" r="2" fill="currentColor" stroke="none"/>';
glyph.perpendicularThrough='<path d="M2 18H22M12 2V22M12 15H15V18"/><circle cx="12" cy="7" r="2" fill="currentColor" stroke="none"/>';
glyph.circleCircleIntersection='<circle cx="8" cy="12" r="7"/><circle cx="16" cy="12" r="7"/><circle cx="12" cy="6.26" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="17.74" r="2" fill="currentColor" stroke="none"/>';
glyph.circleIntersection='<circle cx="12" cy="12" r="8"/><path d="M2 12H22"/><circle cx="4" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2" fill="currentColor" stroke="none"/>';
// Three construction clicks = exactly three identical 2px filled markers.
// The dashed-looking diagonal is the internal bisector of the right angle.
glyph.angleBisector='<path d="M6 5V19H20M6 19L17 8"/><circle cx="6" cy="5" r="2" fill="currentColor"/><circle cx="6" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/>';
// Two construction clicks: source point and existing straight object. The computed foot is not a control click.
glyph.perpendicularFoot='<path d="M3 19H21M12 3V19M12 15H16V19"/><circle cx="12" cy="3" r="2" fill="currentColor"/>';
glyph.intersection='<path d="M3 3L21 21M21 3L3 21"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>';
// Round 51: redraw only the Round 50+ construction glyphs. Uniform 2px
// filled dots indicate defining points when they clarify the construction;
// transformed images use crosses. Icons prioritize mathematically faithful
// placement over a rigid marker-per-click convention.
const r50Glyph=(path,markers)=>path+markers.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="currentColor" stroke="none"/>`).join('');
Object.assign(glyph,{
 pointOnObject:r50Glyph('<path d="M2 18Q10 2 22 8"/>',[[13.04,6.72]]),
 tangentCircle:'<circle cx="15" cy="13" r="6"/><path d="M15 3L10.2 9.4M15 3L19.8 9.4"/><circle cx="15" cy="3" r="2" fill="currentColor" stroke="none"/><circle cx="10.2" cy="9.4" r="2" fill="currentColor" stroke="none"/><circle cx="19.8" cy="9.4" r="2" fill="currentColor" stroke="none"/>',
 circularArc:r50Glyph('<path d="M4 16A8 8 0 0 1 20 16"/>',[[4,16],[12,8],[20,16]]),
 parabola:'<path d="M3 11.2Q12 18.4 21 11.2M2 20H22"/><circle cx="12" cy="8" r="2" fill="currentColor" stroke="none"/>',
 hyperbola:'<path d="M7.2 6.6C9.1 8.8 10.2 10.3 10.6 12C10.2 13.7 9.1 15.2 7.2 17.4M16.8 6.6C14.9 8.8 13.8 10.3 13.4 12C13.8 13.7 14.9 15.2 16.8 17.4"/><circle cx="5" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="8.3" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="15.7" cy="12" r="2" fill="currentColor" stroke="none"/>',
 generalIntersection:'<path d="M2 17Q12 5 22 17M3 5Q12 17 21 5"/><circle cx="12" cy="11" r="2" fill="currentColor" stroke="none"/>',
 reflection:'<path d="M12 2V22M3 12H21M16.8 10.2l3.6 3.6M20.4 10.2l-3.6 3.6"/><circle cx="7" cy="12" r="2" fill="currentColor" stroke="none"/>',
 rotation:'<path d="M6 6A8 8 0 0 1 20 14"/><path d="M4.2 4.2l3.6 3.6M7.8 4.2L4.2 7.8"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="20" cy="14" r="2" fill="currentColor" stroke="none"/>',
 translation:'<path d="M6 7H12M4 17H10M8.2 15.2l3.6 3.6M11.8 15.2l-3.6 3.6"/><circle cx="6" cy="7" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="7" r="2" fill="currentColor" stroke="none"/><circle cx="4" cy="17" r="2" fill="currentColor" stroke="none"/>',
 dilation:'<path d="M4 12H20M18.2 10.2l3.6 3.6M21.8 10.2l-3.6 3.6"/><circle cx="4" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="8" cy="12" r="2" fill="currentColor" stroke="none"/>',
 locus:'<path d="M4 20C21 20 3 4 20 4" stroke-dasharray="2.5 2"/><circle cx="20" cy="4" r="2.8" fill="currentColor" stroke="none"/>',
 fixedLength:r50Glyph('<path d="M4 20L20 4M9 12L12 15M12 9L15 12"/>',[[4,20],[20,4]]),
 triangleCenter:r50Glyph('<path d="M12 3L21 20H3Z"/><path d="M12 3V20 M3 20L16.5 11.5 M21 20L7.5 11.5" opacity=".35"/><circle cx="12" cy="14.33" r="2" fill="currentColor" stroke="none"/>',[[12,3],[21,20],[3,20]]),
 circleInversion:'<circle cx="12" cy="12" r="8.5"/><path d="M12 12H15.2M19.2 10.2l3.6 3.6M22.8 10.2l-3.6 3.6"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="15.2" cy="12" r="2" fill="currentColor" stroke="none"/>'
});
// Round 51I: one point marker scale throughout both panels. The explicit
// geometry below uses true tangency, disjoint foci, and analytic inversion.
const GLYPH_POINT_RADIUS=2.8;
const glyphDot=(x,y)=>`<circle cx="${x}" cy="${y}" r="${GLYPH_POINT_RADIUS}" fill="currentColor" stroke="none"/>`;
const glyphDots=(positions)=>positions.map(([x,y])=>glyphDot(x,y)).join('');
const glyphCrossSectionCircle=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const angleBase='<path d="M3.5 5L8.5 19H21"/>';
const angleArc=r=>`<path d="M${8.5-5*r/Math.hypot(5,14)} ${19-14*r/Math.hypot(5,14)}A${r} ${r} 0 0 1 ${8.5+r} 19"/>`;
const angleDots=glyphDots([[3.5,5],[8.5,19],[21,19]]);
glyph.angle=angleBase+angleArc(6)+angleDots;
glyph.fixedAngle=angleBase+angleArc(6)+angleArc(10)+angleDots;
// Same source construction shown by a more distant, oblique external point.
// Match the Circle glyph scale: the tangent target circle uses radius 8.
const tangentCenter=[15,14], tangentRadius=8, tangentSource=[2.8,3.2];
const tangentVector=[tangentSource[0]-tangentCenter[0],tangentSource[1]-tangentCenter[1]];
const tangentD2=tangentVector[0]**2+tangentVector[1]**2;
const tangentA=tangentRadius**2/tangentD2;
const tangentB=tangentRadius*Math.sqrt(tangentD2-tangentRadius**2)/tangentD2;
const tangentFoot=(sign)=>[tangentCenter[0]+tangentA*tangentVector[0]-sign*tangentB*tangentVector[1],tangentCenter[1]+tangentA*tangentVector[1]+sign*tangentB*tangentVector[0]];
const tangentFeet=[tangentFoot(-1),tangentFoot(1)];
glyph.tangentCircle=glyphCrossSectionCircle(...tangentCenter,tangentRadius)+tangentFeet.map(p=>`<path d="M${tangentSource.join(' ')}L${p.join(' ')}"/>`).join('')+glyphDots([tangentSource,...tangentFeet]);
// The vertices are unmarked; each focus is detached from both branches.
// GD01: candidate B, sampled from x²/9 - y²/36 = 1; two exact foci.
const hyperbolaGlyphBranch=sign=>Array.from({length:101},(_,i)=>{
 const y=i/5-10, x=12+sign*3*Math.sqrt(1+y*y/36);
 return `${i?'L':'M'}${x.toFixed(6)} ${(12+y).toFixed(6)}`;
}).join('');
glyph.hyperbola=`<path d="${hyperbolaGlyphBranch(-1)}${hyperbolaGlyphBranch(1)}"/>`+glyphDots([[12-Math.hypot(3,6),12],[12+Math.hypot(3,6),12]]);
// No hollow image point or cross: every transformation uses filled points.
glyph.translation='<path d="M1.5 6H16M8 18H22.5"/>'+glyphDots([[1.5,6],[16,6],[8,18],[22.5,18]]);
glyph.reflection='<path d="M12 2V22M4 12H20"/>'+glyphDots([[5,12],[19,12]]);
// The rotation sweep is centered visually in the 24-unit icon rather than
// occupying one corner; the origin remains distinct from the two orbit points.
glyph.rotation='<path d="M2.4 15A10.8 10.8 0 0 1 21.6 15"/>'+glyphDots([[12,19.92],[2.4,15],[21.6,15]]);
glyph.dilation='<path d="M4 12H21"/>'+glyphDots([[4,12],[11,12],[21,12]]);
// Circle inversion: east-facing placement keeps the two points well separated
// while restoring the user-preferred direction and preserving reciprocal distances.
// C=(8.5,12), R=8, P'=(21.3,12), P=C+(R²/|P'-C|²)(P'-C).
// The inversion center is neither drawn nor connected to either point.
const inversionGlyphCenter=[8.5,12], inversionGlyphFar=[21.3,12];
const inversionGlyphScale=8**2/((inversionGlyphFar[0]-inversionGlyphCenter[0])**2+(inversionGlyphFar[1]-inversionGlyphCenter[1])**2);
const inversionGlyphNear=inversionGlyphCenter.map((v,i)=>v+inversionGlyphScale*(inversionGlyphFar[i]-v));
glyph.circleInversion=glyphCrossSectionCircle(...inversionGlyphCenter,8)+`<path d="M${inversionGlyphNear.join(' ')}L${inversionGlyphFar.join(' ')}" opacity=".65"/>`+glyphDots([inversionGlyphNear,inversionGlyphFar]);
// Replace each *filled* glyph circle radius including older shared glyphs;
// geometric outlines with no fill remain unchanged.
for(const type of Object.keys(glyph))glyph[type]=glyph[type].replace(/<circle\b[^>]*\bfill="currentColor"[^>]*\/>/g,tag=>{
 // A filled point must never inherit SVG's outline stroke: the extra stroke
 // made 2.8-unit points look larger than neighbouring 2.8-unit points.
 const scaled=tag.replace(/\br="[^"]+"/,`r="${GLYPH_POINT_RADIUS}"`);
 return /\bstroke="[^"]+"/.test(scaled)?scaled.replace(/\bstroke="[^"]+"/,'stroke="none"'):scaled.replace(/\/>$/,' stroke="none"/>');
});
// Inversion: canonical markers; the exterior marker is secondary.
glyph.circleInversion=glyph.circleInversion.replace('r="8"/>','r="8" opacity=".35"/>').replace(glyphDot(...inversionGlyphFar),glyphDot(...inversionGlyphFar).replace('/>',' opacity=".65"/>'));
// Spatial glyphs are separate from the established 2D palette. Equivalent
// tools resolve to the exact shared 2D SVG, not a redrawn approximation.
const spatialGlyphAliases=Object.freeze({plotSectionSegment:'segment',plotSectionCircle:'circleThrough3',linePlotIntersection:'intersection',pointOnPlot:'pointOnObject',plotTangent:'line',plotNormal:'line',plotTangentPlane:'plane',intersectionPoints:'circleIntersection',circle:'circleThrough3',lineIntersection:'intersection',lineCircleIntersection:'circleIntersection',distanceMeasurement:'fixedLength',angleMeasurement:'angle',translatedPoint:'translation',rotatedPoint:'rotation',axialReflection:'reflection',dilatedPoint:'dilation'});
// Canonical horizontal plane projection: dx/dy = 3/10.
const planeGlyphPath=(left,bottom,right,top)=>{
 const dx=(bottom-top)*3/10, fmt=n=>Number(n.toFixed(4));
 return `M${left} ${bottom}L${fmt(left+dx)} ${top}H${right}L${fmt(right-dx)} ${bottom}Z`;
};
// The section and cube use the same projected depth vector (2.4,-8).
const sectionGlyph=()=>{
 const face=y=>planeGlyphPath(4,y,20.4,y-8);
 return `<path d="${face(9)}M4 9V23H18V9M18 23L20.4 15V1" opacity=".35"/><path d="${planeGlyphPath(-0.5,19,24.5,5)}" opacity=".35"/><path d="${face(16)}" fill="currentColor" fill-opacity=".35" stroke-width="1.6"/>`;
};
const spatialGlyphs=Object.freeze({
 invertedPoint:glyph.circleInversion.replace('/><path','/><ellipse cx="8.5" cy="12" rx="8" ry="3.5" opacity=".35"/><path'),
 plotTangent:'<path d="M3 19Q12 1 21 19" opacity=".35"/><path d="M3 10H21" stroke-width="2.5"/><circle cx="12" cy="10" r="2.8" fill="currentColor" stroke="none"/>',
 plotNormal:'<path d="M2 17Q12 9 22 17" opacity=".35"/><path d="M4 20Q12 13 20 20" opacity=".35"/><path d="M12 13V2" stroke-width="2.5"/><circle cx="12" cy="13" r="2.8" fill="currentColor" stroke="none"/>',
 plotTangentPlane:`<path d="M2 19Q12 9 22 19" opacity=".35"/><path d="M4 22Q12 15 20 22" opacity=".35"/><path d="${planeGlyphPath(1,19,23,9)}" fill="currentColor" fill-opacity=".23"/><circle cx="12" cy="14" r="2.8" fill="currentColor" stroke="none"/>`,
 crossSection:sectionGlyph(),
 reflectedPoint:`<path d="${planeGlyphPath(1,17,23,7)}" opacity=".35"/><path d="M12 2V22" opacity=".65"/><circle cx="12" cy="2" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="12" cy="22" r="2.8" fill="currentColor" stroke="none"/>`,
 pointReflection:'<path d="M3 21L21 3" opacity=".65"/><path d="M6 12L12 18M12 6L18 12" opacity=".35"/><circle cx="3" cy="21" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="12" cy="12" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="21" cy="3" r="2.8" fill="currentColor" stroke="none"/>',

 surfaceAreaMeasurement:`<path d="${planeGlyphPath(1,21,23,3)}" fill="currentColor" fill-opacity=".23"/>`,
 volumeMeasurement:'<path d="M1 8L7 2H22L16 8ZM16 8L22 2V17L16 23ZM1 8H16V23H1Z" fill="currentColor" fill-opacity=".23" stroke="none"/><path d="M1 8H16V23H1ZM1 8L7 2H22V17L16 23M16 8L22 2"/>',
 dihedralAngleMeasurement:'<path d="M2 20L12 13L22 20" opacity=".35"/><path d="M12 13V2L2 9V20" opacity=".35"/><path d="M12 2L22 9V20" opacity=".35"/><path d="M6 17Q12 22 18 17" stroke-width="2.5"/>',
 linePlaneAngleMeasurement:`<path d="${planeGlyphPath(1,22,23,12)}" opacity=".35"/><path d="M7 19L18 2" opacity=".65"/><path d="M7 19H19" opacity=".65"/><path d="M12 19Q13 15 11 13" stroke-width="2.5"/>`,

 camera:'<path d="M20 8A9 9 0 1 0 21 14M15 8H20V3"/>',
 plane:`<path d="${planeGlyphPath(0,22,24,2)}" fill="currentColor" fill-opacity=".23"/>`+glyphDots([[8,15],[13,7],[14,17]]),
 sphere:'<circle cx="12" cy="12" r="9"/><path d="M3 12A9 5.2 0 0 1 21 12" opacity=".35"/><path d="M3 12A9 5.2 0 0 0 21 12"/>'+glyphDots([[12,12],[21,12]]),
 normalPlane:`<path d="${planeGlyphPath(1,22,23,10)}" fill="currentColor" fill-opacity=".23" opacity=".35"/><path d="M12 3V16.6" stroke-width="2.5"/><path d="M12 13H16V17H12"/><circle cx="12" cy="3" r="2.8" fill="currentColor" stroke="none"/>`,
 linePlaneIntersection:`<path d="${planeGlyphPath(2,18,22,8)}" opacity=".35"/><path d="M12 2V22" opacity=".35"/><circle cx="12" cy="13" r="2.8" fill="currentColor" stroke="none"/>`,
 planeIntersection:`<path d="${planeGlyphPath(1,17,23,7)}" opacity=".35"/><path d="M4 3H20V21H4Z" opacity=".35"/><path d="M4 12H20" stroke-width="2.5"/>`,
 lineSphereIntersection:'<circle cx="12" cy="12" r="8" opacity=".35"/><ellipse cx="12" cy="12" rx="8" ry="3" transform="rotate(90 12 12)" opacity=".35"/><path d="M2 12H22" opacity=".35"/><circle cx="4" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 planeSphereCircle:`<circle cx="12" cy="12" r="9" opacity=".35"/><path d="${planeGlyphPath(0,17,24,7)}" opacity=".35"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/>`,
 circumsphere:'<circle cx="12" cy="12" r="9"/><path d="M3 12A9 3.5 0 0 1 21 12" opacity=".35"/><path d="M3 12A9 3.5 0 0 0 21 12"/>'+glyphDots([[12,3],[3,12],[21,12],[12,21]]),
 parallelPlane:`<path d="${planeGlyphPath(1,10,23,1)}" fill="currentColor" fill-opacity=".23"/><path d="${planeGlyphPath(1,23,23,14)}" opacity=".35"/><circle cx="13" cy="5.5" r="2.8" fill="currentColor" stroke="none"/>`,
 perpendicularPlane:`<path d="${planeGlyphPath(1,20,23,9)}" fill="currentColor" fill-opacity=".23"/><path d="M12 1V16H16V12H12" opacity=".65"/><circle cx="8" cy="16" r="2.8" fill="currentColor" stroke="none"/>`,
 tangentPlane:`<circle cx="12" cy="14" r="8" opacity=".35"/><ellipse cx="12" cy="14" rx="8" ry="3" opacity=".35"/><path d="${planeGlyphPath(0,10,24,0)}" fill="currentColor" fill-opacity=".23"/><circle cx="12" cy="6" r="2.8" fill="currentColor" stroke="none"/>`,
 bisectorPlane:`<path d="${planeGlyphPath(1,17,23,7)}" fill="currentColor" fill-opacity=".23"/><path d="M12 2V22" opacity=".35"/><path d="M9.5 9.5H14.5" opacity=".65"/><path d="M9.5 14.5H14.5" opacity=".65"/><circle cx="12" cy="2" r="2.8" fill="currentColor" stroke="none"/><circle cx="12" cy="22" r="2.8" fill="currentColor" stroke="none"/>`,
 regularSolid:'<path d="M12 1L9 10L12 23M1 12L9 10L23 12" opacity=".35"/><path d="M12 1L1 12L12 23L23 12ZM12 1L15 14L12 23M1 12L15 14L23 12"/>',
 polytope:'<path d="M2 8L8 2L20 3L24 10L15 13L6 12ZM2 8L6 12L5 21L1 16ZM6 12L15 13L18 24L5 21ZM15 13L24 10L24 19L18 24Z"/>',
 tetrahedron:'<path d="M2 14H22" opacity=".35"/><path d="M12 2L2 14L12 23L22 14ZM12 2V23"/>',
 cuboid:'<path d="M8 2V16H22M2 22L8 16" opacity=".35"/><path d="M2 8H16V22H2ZM2 8L8 2H22V16L16 22M16 8L22 2"/>',
 prism:'<path d="M2 17H22" opacity=".35"/><path d="M2 4H22L12 10ZM2 4V17L12 23L22 17V4M12 10V23"/>',
 cylinder:'<path d="M3 19A9 3 0 0 1 21 19" opacity=".35"/><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/>',
 cone:'<path d="M3 19A9 3 0 0 1 21 19" opacity=".35"/><path d="M3 19L12 2L21 19M3 19A9 3 0 0 0 21 19"/>',
 pyramid:'<path d="M4 17L9 12L20 16M12 2L9 12" opacity=".35"/><path d="M4 17L15 21L20 16M12 2L4 17M12 2L20 16M12 2L15 21"/>',
 sphereSphereCircle:'<circle cx="8.5" cy="12" r="8" opacity=".35"/><circle cx="15.5" cy="12" r="8" opacity=".35"/>'+`<ellipse cx="12" cy="12" rx="${Math.sqrt(64-49/3)/2}" ry="${Math.sqrt(64-49/3)}"/>`
});
glyph.plotTangent='<path d="M3 19Q12 1 21 19M3 10H21"/>'+glyphDot(12,10);
glyph.plotNormal='<path d="M3 19Q12 1 21 19M12 2V22"/>'+glyphDot(12,10);
Object.assign(glyph,{
 distanceMeasurement:glyph.fixedLength,
 areaMeasurement:`<path d="${planeGlyphPath(1,21,23,3)}" fill="currentColor" fill-opacity=".23"/>`,
 perimeterMeasurement:`<path d="${planeGlyphPath(1,21,23,3)}" stroke-width="2.8"/>`,
 arcLengthMeasurement:'<circle cx="12" cy="13" r="9" opacity=".35"/><path d="M4.206 8.5A9 9 0 0 1 19.794 8.5" stroke-width="2.8"/>'+glyphDots([[4.206,8.5],[19.794,8.5]]),
 slopeMeasurement:'<path d="M2 21L22 3"/><path d="M2 21H22V3" stroke-dasharray="2.5 2" opacity=".35"/><path d="M17 21V16H22" opacity=".35"/>'
});
// Geometry glyph role styling: reference elements fade, constructed elements stay opaque.
Object.assign(glyph,{
 angle:angleBase.replace('/>',' opacity=".65"/>')+angleArc(6)+angleDots,
 midpoint:'<path d="M4 20L20 4" opacity=".35"/><circle cx="4" cy="20" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="20" cy="4" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="12" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 perpBisector:'<path d="M4 12H20" opacity=".35"/><path d="M12 3V21"/><path d="M12 9H15V12"/><circle cx="4" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 parallelThrough:'<path d="M2 7L22 7"/><path d="M2 18L22 18" opacity=".35"/><circle cx="12" cy="7" r="2.8" fill="currentColor" stroke="none"/>',
 perpendicularThrough:'<path d="M3 19H21" opacity=".35"/><path d="M12 3V19"/><path d="M12 15H16V19"/><circle cx="12" cy="3" r="2.8" fill="currentColor" stroke="none"/><circle cx="12" cy="19" r="2.8" fill="currentColor" stroke="none" opacity=".35"/>',
 circleCircleIntersection:'<circle cx="8" cy="12" r="7" opacity=".35"/><circle cx="16" cy="12" r="7" opacity=".35"/><circle cx="12" cy="6.26" r="2.8" fill="currentColor" stroke="none"/><circle cx="12" cy="17.74" r="2.8" fill="currentColor" stroke="none"/>',
 circleIntersection:'<circle cx="12" cy="12" r="8" opacity=".35"/><path d="M2 12H22" opacity=".35"/><circle cx="4" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 angleBisector:'<path d="M6 5V19H20" opacity=".35"/><path d="M6 19L17 8"/><circle cx="6" cy="5" r="2.8" fill="currentColor" stroke="none"/><circle cx="6" cy="19" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="19" r="2.8" fill="currentColor" stroke="none"/>',
 perpendicularFoot:'<path d="M3 19H21" opacity=".35"/><path d="M12 3V19" opacity=".35"/><path d="M12 15H16V19" opacity=".35"/><circle cx="12" cy="3" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="12" cy="19" r="2.8" fill="currentColor" stroke="none"/>',
 intersection:'<path d="M3 3L21 21M21 3L3 21" opacity=".35"/><circle cx="12" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 pointOnObject:'<path d="M2 18Q10 2 22 8" opacity=".35"/><circle cx="13.04" cy="6.72" r="2.8" fill="currentColor" stroke="none"/>',
 tangentCircle:glyphCrossSectionCircle(...tangentCenter,tangentRadius).replace('/>',' opacity=".35"/>')+tangentFeet.map(p=>`<path d="M${tangentSource.join(' ')}L${p.join(' ')}"/>`).join('')+glyphDots([tangentSource,...tangentFeet]),
 parabola:'<path d="M3 11.2Q12 18.4 21 11.2"/><path d="M2 20H22" opacity=".35"/><circle cx="12" cy="8" r="2.8" fill="currentColor" stroke="none"/>',
 generalIntersection:'<path d="M2 17Q12 5 22 17M3 5Q12 17 21 5" opacity=".35"/><circle cx="12" cy="11" r="2.8" fill="currentColor" stroke="none"/>',
 reflection:'<path d="M12 2V22" opacity=".35"/><path d="M4 12H20" opacity=".65"/><circle cx="5" cy="12" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="19" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 rotation:'<path d="M2.4 15A10.8 10.8 0 0 1 21.6 15" opacity=".65"/><circle cx="12" cy="19.92" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="2.4" cy="15" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="21.6" cy="15" r="2.8" fill="currentColor" stroke="none"/>',
 translation:'<path d="M1.5 6H16" opacity=".65"/><path d="M8 18H22.5"/><circle cx="1.5" cy="6" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="16" cy="6" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="8" cy="18" r="2.8" fill="currentColor" stroke="none"/><circle cx="22.5" cy="18" r="2.8" fill="currentColor" stroke="none"/>',
 dilation:'<path d="M4 12H21" opacity=".65"/><circle cx="4" cy="12" r="2.8" fill="currentColor" stroke="none" opacity=".35"/><circle cx="11" cy="12" r="2.8" fill="currentColor" stroke="none" opacity=".65"/><circle cx="21" cy="12" r="2.8" fill="currentColor" stroke="none"/>',
 fixedLength:'<path d="M4 20L20 4" opacity=".65"/><path d="M9 12L12 15" stroke-width="2.5"/><path d="M12 9L15 12" stroke-width="2.5"/><circle cx="4" cy="20" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="4" r="2.8" fill="currentColor" stroke="none"/>',
 plotTangent:'<path d="M3 19Q12 1 21 19" opacity=".35"/><path d="M3 10H21" stroke-width="2.5"/><circle cx="12" cy="10" r="2.8" fill="currentColor" stroke="none"/>',
 plotNormal:'<path d="M3 19Q12 1 21 19" opacity=".35"/><path d="M12 2V22" stroke-width="2.5"/><circle cx="12" cy="10" r="2.8" fill="currentColor" stroke="none"/>',
});
glyph.distanceMeasurement=glyph.fixedLength;
const spatialGlyphSvg=type=>{const body=spatialGlyphs[({intersectionCurve:'planeIntersection'})[type]??type]??glyph[spatialGlyphAliases[type]??type];if(!body)throw Error('No spatial SVG icon for '+type);return `<svg viewBox="-1.5 -1.5 27 27" aria-hidden="true">${body}</svg>`;};
// One ordered category registry for both dimensions; tool IDs remain stable.
const geometryRegistry=[
 {id:'basic-points',spatialId:'point',title:'Points',planar:['point','midpoint','pointOnObject','circleIntersection','perpendicularFoot'],spatial:['point','midpoint','pointOnObject','intersectionPoints','perpendicularFoot']},
 {id:'basic-lines',spatialId:'segment',title:'Lines, vectors & angles',planar:['segment','ray','arrow','line','angle'],spatial:['segment','ray','arrow','line','angleMeasurement']},
 {id:'lines-constructions',spatialId:'parallelThrough',title:'Line constructions',planar:['parallelThrough','perpendicularThrough','perpBisector','angleBisector','plotTangent','plotNormal'],spatial:['parallelThrough','perpendicularThrough','angleBisector','plotTangent','normalPlane']},
 {id:'circles-conics',spatialId:'circle',title:'Circles',planar:['circle','circularArc','tangentCircle'],spatialTitle:'Circles & spheres',spatial:['circle','circularArc','sphere']},
 {id:'conics',spatialId:'conics',title:'Conics',planar:['ellipse','parabola','hyperbola'],spatial:['ellipse','parabola','hyperbola']},
 {id:'polygons-centers',spatialId:'triangle',title:'Polygons',planar:['triangle','rectangle','parallelogram','polygon','regularPolygon','triangleCenter'],spatial:['triangle','rectangle','parallelogram','polygon','regularPolygon','triangleCenter']},
 {id:'curves-loci',spatialId:'polyline',spatialTitle:'Curves',title:'Curves & loci',spatial:['polyline','bezier','spline'],planar:['polyline','bezier','spline','freehand','locus']},
 {id:'planes',spatialId:'plane',title:'Planes',spatial:['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane']},
 {id:'solids',spatialId:'tetrahedron',title:'Solids',spatial:['tetrahedron','cuboid','prism','pyramid','cylinder','cone','polytope','regularSolid']},
 {id:'intersections',spatialId:'intersectionPoints',title:'Intersections',spatial:['intersectionCurve','crossSection']},
 {id:'measurements',spatialId:'distanceMeasurement',title:'Measurements',planar:['distanceMeasurement','perimeterMeasurement','areaMeasurement','arcLengthMeasurement','slopeMeasurement'],spatial:['distanceMeasurement','surfaceAreaMeasurement','volumeMeasurement']},
 {id:'transformations',spatialId:'translatedPoint',title:'Transformations',planar:['translation','rotation','reflection','dilation','circleInversion'],spatial:['translatedPoint','rotatedPoint','reflection','dilatedPoint','invertedPoint']}
];
const spatialToolGroups=[['Navigation',['select','camera'],'camera'],...geometryRegistry.filter(g=>g.spatial).map(g=>[g.spatialTitle??g.title,g.spatial,g.spatialId])];
const spatialLegacyToolNames=Object.freeze({plotSectionSegment:'Intersection line',plotSectionCircle:'Intersection circle',linePlotIntersection:'Intersection',pointOnPlot:'Point on object',plotTangent:'Tangent line',plotNormal:'Surface normal',plotTangentPlane:'Tangent plane',circle:'Circle through 3 points',parallelThrough:'Parallel through point',perpendicularThrough:'Perpendicular through point',normalPlane:'Normal to plane',bisectorPlane:'Perpendicular bisector plane',translatedPoint:'Translate object',rotatedPoint:'Rotate object',reflectedPoint:'Reflect object',axialReflection:'Axial reflection',dilatedPoint:'Dilate object',crossSection:'Cross-section'});
function syncSpatialToolButtons(){
 const mode=$('geometry3d-tool').value;
 $('geometry3d-plane-controls').hidden=!(mode==='select'||mode==='point'||spatialLinearTools.has(mode)||spatialShapeTools.has(mode));
 for(const button of document.querySelectorAll('#geometry3d-palette [data-spatial-tool], #spatial-basic-tools [data-spatial-tool]')){const active=button.dataset.spatialTool===mode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));}
}
function selectSpatialTool(type){
 const select=$('geometry3d-tool');if(!in3D()||select.value===type||![...select.options].some(o=>o.value===type))return;
 select.value=type;select.dispatchEvent(new Event('change',{bubbles:true}));
}
function nextSliderName(){
 const used=new Set([...(doc.algebra?.sliders??[]),...doc.objects,...(doc.scene3d?.geometry??[])].flatMap(o=>[o.name,o.id]));
 let n=1;while(used.has('a'+n))n++;return 'a'+n;
}
function populateSpatialTools(){
 const root=$('geometry3d-palette'),select=$('geometry3d-tool'),options=new Map([...select.options].map(o=>[o.value,o.textContent]));
 for(const [label,types,id] of spatialToolGroups){
  const group=document.createElement('section');group.className='geometry-subgroup';
  group.dataset.geometryGroup=id;group.dataset.sectionId='spatial-geometry-'+id;
  const heading=document.createElement('h4');heading.textContent=label;heading.dataset.sectionTitle=label;
  const grid=document.createElement('div');grid.className='toolgrid';group.append(heading,grid);if(label==='Navigation')$('spatial-basic-tools').append(grid);else root.append(group);
  for(const type of types){const name=options.get(type);if(!name)throw Error('Missing spatial tool '+type);options.delete(type);const button=document.createElement('button');button.type='button';button.className='tool';button.dataset.spatialTool=type;button.title=(type==='select'?'Move':name)+(spatialShortcutForTool[type]?' ('+spatialShortcutForTool[type]+')':'');if(spatialShortcutForTool[type])button.setAttribute('aria-keyshortcuts',spatialShortcutForTool[type]);button.setAttribute('aria-label',type==='select'?'Move':name);button.innerHTML=spatialGlyphSvg(type);const text=document.createElement('span');text.textContent=type==='select'?'Move':name;button.append(text);button.onclick=()=>selectSpatialTool(type);grid.append(button);}
 }
 const slider=document.createElement('button');slider.type='button';slider.className='tool';slider.id='spatial-add-slider';slider.title='Slider';slider.setAttribute('aria-label','Slider');slider.innerHTML=spatialGlyphSvg('slider')+'<span>Slider</span>';slider.onclick=()=>{if(!in3D())return;update(()=>createSlider(doc,nextSliderName()));};$('spatial-basic-tools').querySelector('.toolgrid').append(slider);

 for(const type of ['circumsphere','closedSpline','lineIntersection','linePlaneIntersection','lineCircleIntersection','lineSphereIntersection','circleCircleIntersection','planeIntersection','planeSphereCircle','sphereSphereCircle','plotSectionSegment','plotSectionCircle','linePlotIntersection','pointOnPlot','plotNormal','plotTangentPlane','reflectedPoint','axialReflection','pointReflection','dihedralAngleMeasurement','linePlaneAngleMeasurement'])options.delete(type);
 if(options.size)throw Error('Unlisted spatial tools: '+[...options.keys()].join(', '));
 syncSpatialToolButtons();
}
const toolGroups={
 'basic-tools':[['select','Move'],['pan','Pan'],['slider','Slider']],
 'construction-tools':[['point','Point'],['midpoint','Midpoint'],['pointOnObject','Point on object'],['angle','Angle'],['distanceMeasurement','Distance'],['areaMeasurement','Area'],['perimeterMeasurement','Perimeter'],['arcLengthMeasurement','Arc length'],['slopeMeasurement','Slope'],['fixedLength','Fixed length'],['fixedAngle','Fixed angle'],['segment','Segment'],['ray','Ray'],['arrow','Vector'],['line','Line'],['perpBisector','Perpendicular bisector'],['parallelThrough','Parallel through point'],['perpendicularThrough','Perpendicular through point'],['perpendicularFoot','Perpendicular foot'],['angleBisector','Angle bisector'],['plotTangent','Tangent line'],['plotNormal','Normal line'],['circle','Circle'],['circleDiameter','Diameter circle'],['circleThrough3','3-point circle'],['circularArc','Circular arc'],['ellipse','Ellipse'],['tangentCircle','Tangents to circle'],['parabola','Parabola'],['hyperbola','Hyperbola'],['triangle','Triangle'],['rectangle','Rectangle'],['parallelogram','Parallelogram'],['polygon','Polygon'],['regularPolygon','Regular polygon'],['triangleCenter','Triangle centers'],['circleIntersection','Intersection'],['generalIntersection','General intersection'],['intersection','Line intersection'],['circleCircleIntersection','Circle–circle intersections'],['translation','Translation'],['reflection','Reflection'],['rotation','Rotation'],['dilation','Dilation'],['circleInversion','Circle inversion'],['polyline','Polyline'],['bezier','Bézier'],['spline','Spline'],['closedSpline','Closed spline'],['freehand','Free curve'],['locus','Locus / trace']],
 'transform-tools':[],
 'diagram-tools':[['node','Diagram node'],['morphism','Morphism'],['text','Text']]
};
// An interface-only visibility preference: advanced tools remain functional in
// existing projects and are never lost from JSON, undo history or SVG export.
const ESSENTIAL_GEOMETRY=new Set(['point','segment','arrow','line','angle','circle','ellipse','rectangle','parallelogram','polygon','regularPolygon','polyline','bezier','spline','freehand']);
const geometryCategories=geometryRegistry.filter(g=>g.planar).map(g=>({id:g.id,title:g.title,tools:g.planar}));
const touchContacts=new Map();let pinch=null;let touchBlocked=false,touchPinchSuppressed=false,pendingTouchTap=null,lastMoveCanvasTap=null,spatialTouchHold=null;
let currentMorphismLabels=new Map();
const selectedIds=new Set();
const constructionEmphasis=new Set(); // transient reference highlighting, never persisted
let gridSnapOverride=null; // transient tool-context preference, never written into project JSON
let draftMeasure=null,draftReference=null,trash=[],doc=newDoc(),selected=null,tool='select',drag=null,draftStart=null,draftPoints=[],hover=null,view={cx:0,cy:0,scale:48},size={w:900,h:600},saveTimer=null,dirty=false,lastRender=0,frame=0,draftNode=null,lastStored=null,storageConflict=false,documentRevision=0,documentGeneration=0;
const STORAGE='mathillustrator-project-v1',TRASH='mathillustrator-trash-v1';
/** Global site preferences are authoritative; legacy values are migrated at startup. */
// Keep this breakpoint aligned with the responsive stylesheet.
const MOBILE_LAYOUT_QUERY = '(max-width:700px), (pointer:coarse)';

function initialSiteTheme(){return window.readSuitePreference('theme');}
let selected3d=null, selectedSlider=null, cameraDrag=null;
let selectedPlotIds=[],selectedSliderIds=[];
function setSliderSelection(ids){selectedSliderIds=[...new Set(ids)];selectedSlider=selectedSliderIds.at(-1)??null;}
function liveSelectedSliders(){const live=new Set((doc.algebra?.sliders??[]).map(s=>s.name));return selectedSliderIds.filter(id=>live.has(id));}
function setSelectedPlots(ids){selectedPlotIds=[...new Set(ids)];selected3d=selectedPlotIds.at(-1)??null;}
function liveSelectedPlots(){const live=new Set((doc.scene3d?.plots??[]).map(p=>p.id));return selectedPlotIds.filter(id=>live.has(id));}
let spatialGesture=null, spatialSelected=null, spatialDraft=null;
const spatialLinearTools=new Set(['segment','line','ray','arrow','midpoint']);
const spatialShapeTools=new Set(['triangle','rectangle','parallelogram','regularPolygon','polygon','triangleCenter','plane','circle','sphere','circularArc','ellipse','parabola','hyperbola','polyline','bezier','spline','closedSpline',...Object.keys(spatialSolidArity)]);
const spatialRelationTool=mode=>spatialToolArity(mode)>0;
const spatialParameterizedTool=mode=>mode==='rotatedPoint'||mode==='dilatedPoint';
const spatialMeasurementTool=mode=>mode==='distanceMeasurement'||mode==='angleMeasurement'||spatialObjectMeasurementTypes.includes(mode);

const spatialConstructionTool=mode=>mode==='point'||spatialRelationTool(mode)||['pointOnObject','pointOnPlot'].includes(mode)||spatialLinearTools.has(mode)||spatialShapeTools.has(mode);
let autoOrbit=null,autoOrbitFrame=0,autoOrbitSpeed=6;
// Background is independent of the interface theme after startup.
const isBlackCanvas=()=>doc.settings.background==='#000000';
const canvasForeground=()=>isBlackCanvas()?'#ffffff':'#000000';
const canvasControlForeground=()=>isBlackCanvas()?'#ffffff':'#334155';
function setCanvasBackground(background){
 const color=background==='#000000'?'#000000':'#ffffff';
 doc.settings.background=color;
 doc.settings.stroke=doc.settings.fill=canvasForeground();
}
function normalizeLoadedBackground(){
 const background=doc.settings.background.toLowerCase();
 if(!['#000000','#ffffff'].includes(background)){setCanvasBackground('#ffffff');return;}
 doc.settings.background=background;
 // Explicit saved colors are project data, even when they match the background.
}
function syncBackgroundButtons(){
 const button=$('background');button.value=doc.settings.background;
 button.style.setProperty('--canvas-swatch',doc.settings.background);
 button.setAttribute('aria-pressed',String(isBlackCanvas()));
}
const in3D=()=>doc.settings.plot3dEnabled===true;
let uiPrefs={language:'en',font:'system',autoPan:true,autoSpatialNavigation:false,selectionPreview:true,fast3DOrbit:true,sections:[],geometryGroups:[],spatialGeometryGroups:[],collapsed:{}};
const {field, propertyChoice, propertyCheck, propertyName, vectorOptions, parameterRanges, drawingRegion, colorControls, opacityControl, widthControl, appearanceGroup, labelEditor, coordinateGrid, coordinateInput, measurementField, expressionPrecision}=createPropertyControls({document,language:()=>uiPrefs.language,notice,appendColorSwatches});
function localizedConfirm(message){return window.confirm(translated(message,uiPrefs.language));}
function localizedPrompt(message,initial){return window.prompt(translated(message,uiPrefs.language),initial);}
function notice(msg){const e=$('toast');e.textContent=translated(msg,uiPrefs.language);e.classList.add('visible');clearTimeout(notice.timer);notice.timer=setTimeout(()=>e.classList.remove('visible'),3400);}
function safeStorageSet(key,value){try{localStorage.setItem(key,value);return true;}catch(e){notice('Local save unavailable: '+e.message);return false;}}
let saveStatusSource="";
function saveStatus(message,canRetry=false){
 saveStatusSource=message;
 const node=$('autosave-info');if(node)node.textContent=translated(message,uiPrefs.language);
 const retry=$('retry-autosave');if(retry)retry.hidden=!canRetry;
}
function setStorageConflict(state,reason='other'){
 storageConflict=state;
 if(state)stopAutoOrbit();
 const banner=$('conflict-banner');banner.hidden=!state;
 // A corrupted startup snapshot and a later cross-tab disagreement are
 // different incidents. Never retain the stale 'invalid' heading after recovery.
 banner.querySelector('strong').textContent=state&&reason==='corrupt'
  ?'The locally saved project is invalid.':'Another tab changed this project.';
 banner.querySelector('strong').textContent=translated(banner.querySelector('strong').textContent,uiPrefs.language);
 if(state){saveStatus(reason==='corrupt'?'Corrupt local project · autosave paused':'Autosave paused · other tab changed');
  if(reason!=='corrupt')notice('Other tab changed this project. Resolve conflict before autosaving.');}
}
function commitLatest(){
 if(storageConflict||!dirty)return false;
 try{
  // Construct the snapshot only inside the critical section. A queued save
  // must never apply a stale captured document after Undo, Open or Load other.
  // During orbit, persist the committed pre-orbit state until the camera edit ends.
  const payload=autoOrbit?.before??JSON.stringify(doc),result=compareAndWrite(localStorage,STORAGE,lastStored,payload);
  if(!result.ok){setStorageConflict(true);return false;}
  lastStored=payload;dirty=false;
  saveStatus(navigator.locks?.request?'Saved locally':'Saved locally · cross-tab lock unavailable');return true;
 }catch(e){saveStatus('Not saved locally · download JSON',true);notice('Autosave unavailable: '+e.message+'. Use Save to download a backup.');return false;}
}
function persistNow(){
 if(storageConflict){saveStatus('Autosave paused · conflict');return false;}
 try{
  // Secure-context browsers coordinate writers across tabs. The callback
  // rechecks dirty/conflict and the latest storage revision under the lock.
  const result=coordinateSave(navigator.locks,STORAGE,commitLatest);
  if(result&&typeof result.catch==='function')return result.catch(e=>{saveStatus('Save coordination failed · download JSON',true);notice('Save coordination failed: '+e.message);return false;});
  return result;
 }catch(e){saveStatus('Save coordination failed · download JSON',true);notice('Save coordination failed: '+e.message);return false;}
}
function enqueueSave(){dirty=true;saveStatus('Local changes pending…');clearTimeout(saveTimer);saveTimer=setTimeout(persistNow,400);}
function activeSelection(){
 // Reconcile stale ids after import, undo, deletion and project replacement.
 const ids=new Set(doc.objects.map(o=>o.id));
 for(const id of selectedIds)if(!ids.has(id))selectedIds.delete(id);
 if(selected&&ids.has(selected))selectedIds.add(selected);
 if(!selectedIds.has(selected))selected=[...selectedIds].at(-1)||null;
 return doc.objects.filter(o=>selectedIds.has(o.id));
}
function setSelection(ids,primary=null,{preserveSliders=false}={}){
 if(!preserveSliders)setSliderSelection([]);constructionEmphasis.clear();
 const available=new Set(doc.objects.map(o=>o.id));
 selectedIds.clear();
 for(const id of ids)if(available.has(id))selectedIds.add(id);
 selected=primary&&selectedIds.has(primary)?primary:[...selectedIds].at(-1)||null;
 syncDiagramSnapFocus(true);
 renderAlgebra();renderList();renderProperties();localizeUI($('properties'),uiPrefs.language);scheduleRender();
}
function selectToggle(id){
 if(!id)return;
 const next=toggleIds(selectedIds,id);
 setSelection(next,next.has(id)?id:(selected!==id?selected:null),{preserveSliders:true});
}
const documentHistory=createDocumentHistory();
function recordUndo(before){
 if(documentHistory.record(before,trash))notice('Older undo states were evicted to limit memory use.');
 syncHistory();
}
function syncHistory(){$('undo').disabled=!documentHistory.canUndo;$('redo').disabled=!documentHistory.canRedo;}
function commitEdit(before){return commitDocumentChange(before,JSON.stringify(doc),prior=>{recordUndo(prior);documentRevision++;enqueueSave();});}
function prepareHistoryDocument(s){const next=validateDoc(JSON.parse(s));return next;}
function restoreHistory(entry){constructionEmphasis.clear();lastMoveCanvasTap=null;doc=entry.document;trash=entry.trash;documentRevision++;documentGeneration++;selected=null;setSliderSelection([]);setSelectedPlots([]);spatialSelected=null;selectedIds.clear();activeSelection();clearDraft();enqueueSave();persistTrash();syncHistory();renderAll();}
function navigateHistory(direction){
 stopAutoOrbit();
 if(drag){cancelDrag();return;}
 if(cancelSpatialInteraction())return;
 // Planar touch previews are not history entries either.
 if(cancelPlanarTouchPreview())return;
 // Close an active playback transaction before choosing the next history entry.
 stopAllSliderPlayback();
 try{const entry=documentHistory[direction](JSON.stringify(doc),trash,prepareHistoryDocument);if(entry)restoreHistory(entry);}
 catch(error){notice(error.message);}
}
function undo(){navigateHistory('undo');}
function redo(){navigateHistory('redo');}
let pendingPropertiesFrame=0;
// Keep the displayed definition in sync even when a focused Name input means
// the Properties tree cannot safely be replaced. Never overwrite an in-progress
// edit inside the definition field itself.
function synchronizeConstructionExpression(){
 const input=$('properties')?.querySelector('.construction-expression-editor');
 if(!input||document.activeElement===input)return;
 const spatial=input.dataset.spatialExpressionId;
 const live=spatial?doc.scene3d?.geometry?.find(o=>o.id===spatial):get(doc,input.dataset.objectId);
 const expression=live&&(spatial?spatialConstructionExpression(doc,live,{fullPrecision:false}):constructionExpression(doc,live));
 if(expression===null||expression===undefined)return;
 if(input.value!==expression){input.value=expression;input.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:expression}}));}
}
function synchronizeSliderExpression(){
 const expression=$('properties')?.querySelector('.slider-expression-editor');
 if(!expression||document.activeElement===expression)return;
 const live=doc.algebra?.sliders?.find(item=>item.name===selectedSlider);
 if(live){const expected=sliderExpression(live);if(expression.value!==expected){expression.value=expected;expression.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:expected}}));}}
}
// A focused Properties editor blocks full panel replacement, but must not
// freeze *other* fields representing the same state. Sync committed model
// values into idle controls, never into the focused draft or its undo buffer.
// Properties use the same displayed units as planar measurements and canvas labels.
function spatialPropertyMeasurements(type,shape){
 const units={'Distance':'Distance (units)','Length':'Length (units)','Radius':'Radius (units)','Diameter':'Diameter (units)','Circumference':'Circumference (units)','Perimeter':'Perimeter (units)','Approx. perimeter':'Approx. perimeter (units)','Arc length':'Arc length (units)','Semimajor axis':'Semimajor axis (units)','Semiminor axis':'Semiminor axis (units)','Focal length':'Focal length (units)','Transverse semiaxis':'Transverse semiaxis (units)','Conjugate semiaxis':'Conjugate semiaxis (units)','Area':'Area (units²)','Approx. area':'Approx. area (units²)','Surface area':'Surface area (units²)','Volume':'Volume (units³)'};
 const rows=spatialInspectorMeasurements(type,shape);
 return rows.map(([label,value])=>label==='Angle (rad)'?['Angle (degrees)',Number.isFinite(value)?value*180/Math.PI:null]:[units[label]??label,value]);
}
const spatialPlotConstraintLabels=parent=>parent?.kind==='surface3d'?['x','y']:parent?.kind==='parametricCurve3d'?['Parameter']:['U','V'];
function synchronizeRelatedPropertyFields(){
 const root=$('properties');if(!root)return;
 // A focused control owns its draft. All other controls show the *live* model,
 // including derived measurements, while their retained rollback baselines
 // track the synchronized value rather than an obsolete render snapshot.
 const setIdle=(input,value)=>{
  if(!input||input===document.activeElement||value===undefined||value===null)return;
  const next=String(value);if(input.dataset.acceptedBound!==undefined){if(input.dataset.acceptedBound===next)return;input.dataset.acceptedBound=next;}if(input.value!==next){input.value=next;
   input.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:next}}));
  }
 };
 const setCheck=(input,value)=>{if(input&&input!==document.activeElement){input.checked=!!value;input.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:input.checked}}));}};
 const findField=(caption)=>[...root.querySelectorAll('label.field')].find(label=>
  label.dataset.propertyLabel===caption||
  (label.firstChild?.nodeType===Node.TEXT_NODE&&label.firstChild.textContent.trim()===caption)
 )?.querySelector('input,select,textarea');
 const syncFields=values=>{for(const [caption,value] of Object.entries(values))setIdle(findField(caption),value);};
 if(in3D()?(mixedSpatialSelection()||spatialSelectionIds().length>1):planarSelectionKeys().length>1)return;
 if(in3D()&&!selectedSlider){
  const live=spatialSelected?.document===doc&&doc.scene3d?.geometry?.find(o=>o.id===spatialSelected.id);
  if(!live)return;
  const shape=resolveCommittedSpatial(doc.scene3d.geometry).get(live.id);
  for(const [i,input] of [...root.querySelectorAll('.point-coordinate-grid input')].entries())setIdle(input,displayCoordinate(live.xyzExpr?.[i]??shape?.xyz?.[i]??'—'));
  syncFields({'Point style':live.pointShape??'solid','Line style':live.linePattern??(spatialMeasurementTool(live.type)?'dashed':'solid'),'Width':live.lineWidth??1.8,'Size':live.pointSize??4});
  if(live.type==='pointOnPlot'){
   const labels=spatialPlotConstraintLabels(doc.scene3d.plots.find(p=>p.id===live.plotId));
   setIdle(findField('Plot ID'),live.plotId);
   for(const [i,v] of live.parameters.entries()){
    const input=findField(labels[i]);if(!input||input===document.activeElement)continue;
    input.dispatchEvent(new CustomEvent('properties-synced',{detail:{value:String(v)}}));input.value=formatMeasurement(v);
   }
  }
  for(const [label,value] of spatialPropertyMeasurements(live.type,shape))setIdle(findField(label),formatMeasurement(value));
  return;
 }
 if(selectedSlider){
  const slider=doc.algebra?.sliders.find(s=>s.name===selectedSlider);if(!slider)return;
  syncFields({Name:slider.name,Minimum:slider.min,Maximum:slider.max,Step:slider.step,
   Value:slider.value,'Speed (cycles/s)':slider.playSpeed??1,'Play mode':slider.playMode??'periodic',
   Color:slider.color??'#2563eb',Opacity:slider.opacity??1});
  setCheck(root.querySelector('.slider-border-control input'),slider.border!==false);
  const range=root.querySelector('.slider-property-value-range');if(range){
   range.min=String(slider.min);range.max=String(slider.max);range.step=String(slider.step);setIdle(range,slider.value);
  }
  return;
 }
 // Bulk Properties represents multiple objects; never replace aggregate controls
 // with the primary selected object's individual values.
 if(activeSelection().length!==1)return;
 const live=get(doc,selected);if(!live)return;
 const name=live.name;
 const values={Name:name,'Label format':live.pointLabelMode||live.displayLabelMode||live.textMode||'plain',
  Label:['text','node','morphism'].includes(live.type)?live.text:pointRole(live,id=>get(doc,id))?(live.pointLabel||''):(live.displayLabel||''),
  'Stroke':live.style?.stroke,'Fill':live.style?.fill,
  'Opacity':live.style?.opacity,'Width':live.style?.width,
  'Size':live.style?.pointSize??doc.settings.pointSize,
  'Point style':live.style?.pointShape||'solid','Line style':live.style?.linePattern||'solid',
  'Number of sides':live.sides,
  'Font':live.fontFamily|| (live.type==='text'?'Arial, sans-serif':'Georgia, serif'),
  'Font size':live.fontSize||18,
  'Bend':live.bend??0,'Label position':live.labelT??.5,'Label distance (px)':live.labelDistance??17,
  'Label shift X (px)':live.labelDx??0,'Label shift Y (px)':live.labelDy??0,
  'Density':live.density,'Transformation amount':live.measureExpr?.amount};
 if(live.type==='function'||live.type==='implicit'||live.type==='domainColoring'){
  values[live.type==='function'?'f(x)':live.type==='implicit'?'F(x, y)':'F(z)']=live.expr;
 }
 if(live.type==='parametric'){
  values['Coordinate system']=live.polar===true?'polar':'cartesian';
  if(live.polar)values['r(t)']=live.rExpr??'1';
  else{const sliders=Object.keys(functionSliderParameters(doc));
   values['x(t)']=renameCurveParameter(live.xExpr,live.parameter||'u','t',sliders);
   values['y(t)']=renameCurveParameter(live.yExpr,live.parameter||'v','t',sliders);}
  values['t min']=live.tMin;values['t max']=live.tMax;
 }
 if(live.type==='vectorField'){values['X(x, y)']=live.xExpr;values['Y(x, y)']=live.yExpr;}
 syncFields(values);
 if(['point','node','text'].includes(live.type)){
  const coords=root.querySelectorAll('.point-coordinate-grid input');
  for(let i=0;i<2;i++)setIdle(coords[i],displayCoordinate(live.xyExpr?.[i]??live.xy?.[i]));
 }
 // Derived measurements must follow slider motion, dragging, and dependent
 // geometry even when an unrelated Properties textbox retains focus.
 for(const [label,value] of planarPropertyMeasurements(live,createResolver(doc)))setIdle(findField(label),formatMeasurement(value));
 setCheck(root.querySelector('.node-font-row .compact-property-check input'),live.nodeBorder);
 setCheck(root.querySelector('.freehand-regular-check input'),live.curveRegular!==false);
 setCheck(root.querySelector('[aria-label="Closed curve"]'),live.closed===true);
}

function refreshAfterMutation(forceProperties=false){
 if(in3D())setHoverPick(null);
 syncDiagramSnapFocus(true);renderAlgebra();renderList();syncSettings();render();synchronizeConstructionExpression();synchronizeSliderExpression();synchronizeRelatedPropertyFields();
 // Editing controls must not be replaced after the next animation frame while
 // focus remains inside the property pane: two rapid changes otherwise race
 // against detached onchange handlers and silently lose one of the edits.
 if(pendingPropertiesFrame)cancelAnimationFrame(pendingPropertiesFrame);
 pendingPropertiesFrame=requestAnimationFrame(()=>{
  pendingPropertiesFrame=0;
  if(forceProperties||!$('properties').contains(document.activeElement)){renderProperties();localizeUI($('properties'),uiPrefs.language);}
 });
}
// Playback is ephemeral; saved documents contain only validated values and settings.
// One RAF loop coordinates all active 2D sliders and never creates undo entries per frame.
const playingSliders=new Map();let playbackFrame=0,playbackLast=0,playbackBefore=null;
// A concurrent playback session has one shared undo boundary. Individual
// pauses/completions must not record snapshots containing other moving sliders.
function stopSliderPlayback(name,{commit=true,refresh=true}={}){
 const state=playingSliders.get(name);if(!state)return;
 playingSliders.delete(name);
 if(!playingSliders.size){
  if(commit)commitEdit(playbackBefore);
  playbackBefore=null;
  if(playbackFrame){cancelAnimationFrame(playbackFrame);playbackFrame=0;}
  playbackLast=0;
 }
 if(refresh){renderAlgebra();if(in3D())render3DList();renderProperties();}
}
function stopAllSliderPlayback({commit=true}={}){for(const name of [...playingSliders.keys()])stopSliderPlayback(name,{commit,refresh:false});}
function playbackTick(timestamp){
 playbackFrame=0;if(!playingSliders.size||document.hidden){stopAllSliderPlayback();renderAlgebra();if(in3D())render3DList();renderProperties();return;}
 // Large elapsed gaps must not skip entire cycles or cause unstable updates.
 const dt=playbackLast?Math.min(.1,Math.max(0,(timestamp-playbackLast)/1000)):0;
 playbackLast=timestamp;let changed=false, membershipChanged=false;
 for(const [name,state] of [...playingSliders]){
  const item=doc.algebra?.sliders.find(s=>s.name===name);
  if(!item||item.locked||!item.visible){stopSliderPlayback(name,{refresh:false});membershipChanged=true;continue;}
  state.elapsed+=dt;
  const next=sliderPlaybackValue(item,state.elapsed,state.startValue);
  if(next.value!==item.value){const previous=item.value;item.value=next.value;
   try{recalculateAlgebra(doc,{recoverUndefined:true});validateDoc(doc);changed=true;}
   catch(error){item.value=previous;recalculateAlgebra(doc,{recoverUndefined:true});stopSliderPlayback(name,{refresh:false});membershipChanged=true;notice('Animation stopped: '+error.message);}
  }
  if(next.finished){stopSliderPlayback(name,{refresh:false});membershipChanged=true;}
 }
 if(changed){
  for(const [name] of playingSliders){const item=doc.algebra.sliders.find(s=>s.name===name);const row=[...document.querySelectorAll(in3D()?'#objects-3d [data-slider]':'#objects [data-slider], #algebra-list [data-slider]')].find(el=>el.dataset.slider===name);
   if(item&&row){const label=row.querySelector('.algebra-entry-label');if(label){label.textContent=item.name+' = '+Number(item.value.toPrecision(7));label.title=label.textContent;}}
  }
  const selected=doc.algebra?.sliders.find(s=>s.name===selectedSlider);
  const propertySlider=$('properties')?.querySelector('.slider-property-value-range');
  if(selected&&propertySlider&&document.activeElement!==propertySlider)propertySlider.value=String(selected.value);
  synchronizeSliderExpression();synchronizeRelatedPropertyFields();scheduleRender(true);
 }
 if(playingSliders.size){
  if(membershipChanged){renderAlgebra();if(in3D())render3DList();}
  playbackFrame=requestAnimationFrame(playbackTick);
 }
 else{playbackLast=0;renderAlgebra();if(in3D())render3DList();renderProperties();}
}
function toggleSliderPlayback(name){
 if(playingSliders.has(name)){stopSliderPlayback(name);return;}
 const item=doc.algebra?.sliders.find(s=>s.name===name);
 if(!item||item.locked||!item.visible)return;
 // Do not stop other sliders: the shared RAF advances each slider independently.
 // Capture the session once so pause, once-completion and undo remain atomic.
 if(!playingSliders.size)playbackBefore=JSON.stringify(doc);
 playingSliders.set(name,{startValue:item.value,elapsed:0});
 if(!playbackFrame){playbackLast=0;playbackFrame=requestAnimationFrame(playbackTick);}
 renderAlgebra();if(in3D())render3DList();renderProperties();
}
function update(mutator,{refreshList=true,renderCanvas=true,preservePlayback=false}={}){
 if(spatialGesture)finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});
 // Camera previews mutate live options; restore the committed state before any independent edit.
 if(cameraDrag)cancelCameraDrag();
 if(pinch?.mode3d){finishPinch(true);blockCancelledTouch();}
 stopAutoOrbit();
 // Pure lock toggles must not stop independent animations. Split undo history
 // at the toggle, leaving the current RAF session running from a new baseline.
 const splitPlayback=preservePlayback&&playingSliders.size>0;
 const playbackBoundary=splitPlayback?playbackBefore:null;
 if(playingSliders.size&&!splitPlayback)stopAllSliderPlayback();
 if(drag)cancelDrag(); // A document mutation must not leave an old gesture able to commit later.
 const old=JSON.stringify(doc),previousSelected=selected,previousSliders=liveSelectedSliders(),previousIds=new Set(selectedIds),beforeDoc=doc,previousSpatial=spatialSelectionIds(),previousPlots=liveSelectedPlots();
 // A rejected edit rolls back JSON but does not replace the *logical* project.
 // The still-focused controls must be able to resolve their live object by ID
 // until the deferred property-pane refresh. A genuinely new/imported project
 // instead increments documentGeneration, invalidating all old controls.
 try{mutator();recalculateAlgebra(doc,{recoverUndefined:true});validateDoc(doc);}catch(e){doc=JSON.parse(old);spatialSelected=previousSpatial.length?{document:doc,id:previousSpatial.at(-1),ids:previousSpatial}:null;setSelectedPlots(previousPlots);spatialDraft=null;selected=previousSelected;setSliderSelection(previousSliders);selectedIds.clear();for(const id of previousIds)selectedIds.add(id);notice(e.message);if(renderCanvas)refreshAfterMutation(true);else syncSettings();return false;}
 const replaced=doc!==beforeDoc;
 if(replaced){lastMoveCanvasTap=null;documentGeneration++;selectedIds.clear();selected=null;setSliderSelection([]);setSelectedPlots([]);spatialSelected=null;clearDraft();}
 else {
  for(const id of selectedIds)if(!get(doc,id))selectedIds.delete(id);
  if(selected!==previousSelected&&selected&&get(doc,selected)){
   setSliderSelection([]);selectedIds.clear();selectedIds.add(selected); // A newly made or explicitly switched primary object.
  }
  activeSelection();
  setSliderSelection(liveSelectedSliders());
 }
 if(JSON.stringify(doc)!==old){
  if(splitPlayback&&playbackBoundary!==null&&playbackBoundary!==old)recordUndo(playbackBoundary);
  commitEdit(old);
  if(replaced)detachTrashDependencies(beforeDoc);
 }
 if(splitPlayback)playbackBefore=JSON.stringify(doc);
 if(refreshList)refreshAfterMutation(replaced||selected!==previousSelected);else{syncSettings();if(renderCanvas)render();}return true;
}
function el(tag,attrs={},content){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs)){if(v!==undefined&&v!==null)e.setAttribute(k,String(v));}if(content!==undefined)e.textContent=String(content);return e;}
function project(p){return [(p[0]-view.cx)*view.scale+size.w/2,(view.cy-p[1])*view.scale+size.h/2];}
function unproject(x,y){return [(x-size.w/2)/view.scale+view.cx,(size.h/2-y)/view.scale+view.cy];}
function xyEvent(e){const b=$('drawing').getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top];}
function desc(o,nameById=null){
 // Hover/search may show dependencies, but never invent '?' for unavailable names.
 const referenceNames=()=>Array.isArray(o.refs)?o.refs.map(id=>nameById?.get(id)||get(doc,id)?.name).filter(Boolean):[];
 const namedRefs=()=>{const names=referenceNames();return names.length===o.refs?.length?names.join(' and '):'';};
 if(o.type==='point')return o.xy===null?translated('Undefined',uiPrefs.language):`(${o.xy.map(formatCoordinate).join(', ')})`;
 if(o.type==='midpoint')return o.fraction===undefined?`Midpoint${namedRefs()?' of '+namedRefs():''}`:constructionExpression(doc,o);
 if(o.type==='function')return `y = ${o.expr}`;
 if(o.type==='parametric'&&o.polar)return `r(t) = ${o.rExpr}, t in [${o.tMin}, ${o.tMax}]`;
 if(o.type==='parametric')return `x(${o.parameter||'u'}) = ${o.xExpr}; y(${o.parameter||'v'}) = ${o.yExpr}, [${o.tMin}, ${o.tMax}]`;
 if(o.type==='vectorField')return `(${o.xExpr}, ${o.yExpr}), ${o.density} arrows across x`;
 if(o.type==='domainColoring')return `F(z) = ${o.expr}`;
 if(o.type==='implicit')return o.expr.includes('=')?o.expr:`${o.expr} = 0`;
 if(o.type==='circleThrough3')return 'circle through 3 points';
 if(o.type==='perpBisector')return 'perpendicular bisector';
 if(o.type==='parallelThrough')return 'Parallel line'+(referenceNames()[1]?' through '+referenceNames()[0]+', relative to '+referenceNames()[1]:'');
 if(o.type==='perpendicularThrough')return 'Perpendicular line'+(referenceNames()[1]?' to '+referenceNames()[1]:'');
 if(o.type==='perpendicularFoot')return 'Perpendicular foot'+(namedRefs()?' of '+namedRefs():'');
 if(o.type==='circleCircleIntersection')return 'Circle–circle intersection'+(namedRefs()?' of '+namedRefs():'');
 if(o.type==='circleIntersection')return 'Line–circle intersection'+(namedRefs()?' of '+namedRefs():'');
 if(o.type==='intersection')return 'Intersection'+(namedRefs()?' of '+namedRefs():'');
 if(o.type==='spline')return o.closed?'closed spline':'spline';
 if(o.type==='ray')return 'ray';
 if(o.type==='regularPolygon')return `Regular polygon · ${o.sides} sides`;
 if(o.type==='parallelogram')return 'parallelogram · 3 defining vertices';
 if(o.type==='text')return o.text;
 if(o.refs)return `${o.type}${namedRefs()?' ('+referenceNames().join(', ')+')':''}`;
 if(o.path)return `${o.path.length} path points`;
 return o.type;
}
function drawPageFrame(svg){
 const r=pageRect(size,doc.settings.page);if(!r)return;
 svg.append(el('rect',{x:r.x,y:r.y,width:r.width,height:r.height,fill:'none',stroke:'#94a3b8','stroke-width':1.5,'stroke-dasharray':'5 4',opacity:.8,'pointer-events':'none','data-page-frame':''}));
}
let guideCache=null;
function drawBackground(svg,includeGrid=true,exporting=false,guidesOnly=false){if(!guidesOnly&&!(exporting&&doc.settings.exportTransparent))svg.append(el('rect',{x:0,y:0,width:size.w,height:size.h,fill:doc.settings.background||'#fff'}));
 const settings=doc.settings;if(!guidesOnly&&!exporting)drawPageFrame(svg);
 if(!includeGrid)return;
 const key=JSON.stringify([view.cx,view.cy,view.scale,size.w,size.h,settings.snapStep,settings.grid,settings.showAxes,settings.showLabels,exporting]);
 if(guideCache?.key===key){svg.append(guideCache.fragment.cloneNode(true));return;}
 const target=svg;svg=document.createDocumentFragment();
 const minX=view.cx-size.w/(2*view.scale),maxX=view.cx+size.w/(2*view.scale),minY=view.cy-size.h/(2*view.scale),maxY=view.cy+size.h/(2*view.scale);
 let step=Number(settings.snapStep)||.5;while(step*view.scale<24)step*=2;while(step*view.scale>100)step/=2;
 if(settings.grid){const g=el('g',{'stroke':'#9daec1','stroke-width':.65,opacity:.28,'pointer-events':'none'});for(let x=Math.ceil(minX/step)*step,n=0;x<=maxX&&n<150;x+=step,n++){const [sx]=project([x,0]);g.append(el('line',{x1:sx,y1:0,x2:sx,y2:size.h}));}for(let y=Math.ceil(minY/step)*step,n=0;y<=maxY&&n<150;y+=step,n++){const [,sy]=project([0,y]);g.append(el('line',{x1:0,y1:sy,x2:size.w,y2:sy}));}svg.append(g);}
 if(settings.showAxes){const [zx,zy]=project([0,0]),g=el('g',{stroke:'#738396','stroke-width':1,'pointer-events':'none'});if(zx>=0&&zx<=size.w)g.append(el('line',{x1:zx,y1:0,x2:zx,y2:size.h}));if(zy>=0&&zy<=size.h)g.append(el('line',{x1:0,y1:zy,x2:size.w,y2:zy}));svg.append(g);}
 if(settings.showAxes&&settings.showLabels){const [zx,zy]=project([0,0]);
  if(zy>=0&&zy<=size.h)appendAxisLabel(svg,'x',size.w-12,zy-8,'#738396');
  if(zx>=0&&zx<=size.w)appendAxisLabel(svg,'y',zx+10,12,'#738396');
 }
 // Construction axes are virtual, immutable objects: reuse the visible guides
 // rather than introducing draggable, serialized, or duplicate lines.
 // Do not place any hit overlay in exports or over normal editable objects.
 if(settings.showAxes&&!exporting){const [zx,zy]=project([0,0]);const hits=el('g',{stroke:'transparent','stroke-width':12,'pointer-events':'none'});
  if(zy>=0&&zy<=size.h)hits.append(el('line',{x1:0,y1:zy,x2:size.w,y2:zy,'data-axis':'axis-x','pointer-events':'stroke'}));
  if(zx>=0&&zx<=size.w)hits.append(el('line',{x1:zx,y1:0,x2:zx,y2:size.h,'data-axis':'axis-y','pointer-events':'stroke'}));svg.append(hits);
 }
 guideCache={key,fragment:svg.cloneNode(true)};target.append(svg);
}
function attr(o,selectHighlight=false){return {stroke:o.style?.stroke||'#000000','stroke-width':Math.max(.15,Number(o.style?.width)||2)+(selectHighlight?0.6:0),fill:o.style?.fill||'none',opacity:o.style?.opacity??1};}
/** Explicit author newlines are SVG text lines, not collapsed whitespace.
 * Keep single-line text as one text node for compatibility and DOM economy.
 * Only visual layout changes; JSON always retains the original author string.
 */
function textLines(value){return String(value).split(/\r\n?|\n/u);}
function appendTextLines(node,value,x,y,fontSize=18,{centered=false}={}){
 const lines=textLines(value);
 if(lines.length===1){node.textContent=value;return;}
 const height=fontSize*1.32,top=y-(centered?(lines.length-1)*height/2:0);
 for(let i=0;i<lines.length;i++)node.append(el('tspan',{x,y:top+i*height},lines[i]));
}
/** Conservative text bounds for safely culling labels far outside the canvas.
 * Approximate text metrics are intentionally widened: no near-edge label may
 * disappear just because the browser chooses a different font.
 */
function textOutside(x,y,text,fontSize){
 const lines=textLines(text),longest=Math.max(0,...lines.map(line=>[...line].length));
 const right=x+longest*fontSize*1.7+fontSize,top=y-fontSize*1.6;
 const bottom=y+fontSize*(lines.length-1)*1.4+fontSize;
 return bboxOutsideViewport([[x-fontSize,top],[right,bottom]],size.w,size.h,40);
}
function labelBox(o){
 if(o?.textMode==='latex'&&mathReady()){
  try{const m=mathMetrics(o.text,o.fontSize||17);return {width:Math.max(12,m.width+16),height:Math.max(18,m.height+12),lines:[o.text],lineHeight:m.height};}
  catch{ return {width:140,height:40,lines:[o.text],lineHeight:20}; }
 }
 return nodeBox(o.text,o.fontSize);
}
/** The visible object, not its invisible selectable hit rectangle, determines
 * morphism endpoints. When a node has a border the border is the object;
 * otherwise the target is its mathematical/plain text glyphs. */
function arrowTargetBox(o){
 if(o.nodeBorder)return labelBox(o);
 if(o.textMode==='latex'&&mathReady()){
  try{const m=mathMetrics(o.text,o.fontSize||17);return {width:Math.max(4,m.width),height:Math.max(4,m.height)};}
  catch{return labelBox(o);}
 }
 return plainNodeInkBox(o.text,o.fontSize||17);
}
/** Iterate clip points with the quadratic control tangent, rather than
 * clipping a curved arrow to the irrelevant node-center line. All paths and
 * exports consume the same normalized endpoint pair. For bends=0 the exact
 * straight-routing result is retained. */
function curveEndpointRoute(from,to,fromBox,toBox,route,bend){
 if(!route?.points||route.points.length!==2||!bend)return route;
 let [start,end]=route.points;
 for(let i=0;i<4;i++){
  const curve=arrowCurve(start,end,bend);
  if(!curve)break;
  const s=boxEdgeToward(from,curve.control,fromBox,4),t=boxEdgeToward(to,curve.control,toBox,4);
  if(!s||!t||Math.hypot(s[0]-t[0],s[1]-t[1])<7)break;
  start=s;end=t;
 }
 return {...route,points:[start,end]};
}
function latexDisplay(o,x,y,fontSize,{anchor='start',vertical='baseline',color=o.style.stroke,opacity=o.style.opacity,exporting=false}={}){
 if(o.textMode!=='latex')return null;
 try{return renderLatexSvg(o.text,x,y,fontSize,{anchor,vertical,color,opacity});}
 catch(error){if(exporting)throw Error('Cannot export LaTeX label "'+o.name+'": '+error.message);
  return el('text',{x,y,fill:'#b45309','font-size':12,'pointer-events':'none'},'⚠ TeX');}
}
/** A single anchor rule shared by displayed-label layout, canvas and SVG export.
 * Do not use raw SVG bounding boxes: they depend on frame-specific DOM state. */
// Pick a visible sample near the viewport center, leaving room for the label.
function visibleLabelAnchor(segments){
 let best=null,score=Infinity;
 for(const segment of segments)for(const p of segment){
  if(!p?.every(Number.isFinite)||p[0]<0||p[0]>size.w||p[1]<0||p[1]>size.h)continue;
  const edge=p[0]>size.w-40||p[1]<20?size.w+size.h:0;
  const d=Math.hypot(p[0]-size.w/2,p[1]-size.h/2)+edge;
  if(d<score){best=p;score=d;}
 }
 return best;
}
function curveArtifact(o){
  const key=plotArtifactKey(o,functionSliderParameters(doc),doc.settings,view,size,MAX_DOMAIN_PIXELS);
  return plotCache.get(key,()=>{
   const options={quality:doc.settings.plotQuality,maxEvaluations:doc.settings.plotBudget??80000};
   const plot=o.type==='function'?sampleExplicitPlot(parseExpression(o.expr,functionSliderParameters(doc)),px=>unproject(px,0)[0],y=>project([0,y])[1],size.w,size.h,options):
    o.type==='parametric'?sampleParametricPlot(o.polar?polarParametric(o):parseParametric(o.xExpr,o.yExpr,o.parameter,functionSliderParameters(doc)),o.tMin,o.tMax,project,options):
    sampleImplicitPlot(parseImplicit(o.expr,functionSliderParameters(doc),true),px=>unproject(px,0)[0],py=>unproject(0,py)[1],size.w,size.h,{...options,cellPx:doc.settings.implicitGrid??12});
   const segments=restrictPlanarSegments(plot.segments,unproject,o.region,compileRegionCondition(o.regionCondition,2));
   return {content:plotPath(segments),limited:plot.limited,anchor:visibleLabelAnchor(segments)};
  });
 }
function geometryLabelAnchor(o,resolver){
 if(!o)return null;
 if(planarMeasurementTypes.includes(o.type)&&o.type!=='distanceMeasurement')return geometryLabelAnchor(resolver.object(o.refs[0]),resolver);
 if(['function','parametric'].includes(o.type)||(o.type==='implicit'&&!o.colorRange))return curveArtifact(o).anchor;
 if(geometricLine(o,resolver)){
  const line=resolver.line(o);if(!line)return null;
  const a=project(line.a),b=project([line.a[0]+line.d[0]*line.length,line.a[1]+line.d[1]*line.length]);
  const points=line.domain==='infinite'?clipInfiniteLine(a,b,size.w,size.h):line.domain==='ray'?clipRay(a,b,size.w,size.h):[a,b];
  return points?[(points[0][0]+points[1][0])/2,(points[0][1]+points[1][1])/2]:null;
 }
 if(['transformCopy','locus','circularArc','parabola','hyperbola','fixedAngle'].includes(o.type)){
  const path=o.type==='locus'?r50Locus(o):r50Shape(o,resolver,Math.min(160,Math.max(80,Math.ceil(size.w/7))));
  return visibleLabelAnchor([path.map(p=>p?.length===2?project(p):null)]);
 }
 if(o.type==='vectorField'||isRasterPlot(o)){
  const region=planarRenderRegion(o);if(!region)return null;
  const a=project([region.xMin,region.yMax]),b=project([region.xMax,region.yMin]);
  const left=Math.max(0,a[0]),right=Math.min(size.w,b[0]),top=Math.max(0,a[1]),bottom=Math.min(size.h,b[1]);
  return left<=right&&top<=bottom?[(left+right)/2,(top+bottom)/2]:null;
 }
 if(o.type==='freehand')return visibleLabelAnchor([(o.path||[]).map(project)]);
 const p=resolver.points(o);
 if(!p.length||!p.every(Boolean))return null;
 if(o.type==='ellipse'&&p.length===3)return project([(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]);
 if(o.type==='circle'||o.type==='regularPolygon')return project(p[0]);
 if(['rectangle','parallelogram'].includes(o.type)){const vertices=shapeVerticesFromPoints(o.type,p);if(!vertices.length)return null;return project([vertices.reduce((v,q)=>v+q[0],0)/4,vertices.reduce((v,q)=>v+q[1],0)/4]);}
 return project([p.reduce((sum,pt)=>sum+pt[0],0)/p.length,p.reduce((sum,pt)=>sum+pt[1],0)/p.length]);
}
function r50PointPosition(o,resolver){
 if(!o)return null;
 if(o.type==='transformCopy'){
  if(!geometricPoint(o,resolver))return null;
  return r50Shape(o,resolver,2)[0]||null;
 }
 return resolver.at(o.id);
}
function r50Locus(o){
 const target=get(doc,o.refs?.[0]),driver=get(doc,o.refs?.[1]);
 if(!target||driver?.type!=='pointOnObject'||doc.objects.length>250)return [];
 const count=128,points=[];
 // Pure document snapshots: never rewrite a live object during sampling.
 // Include replacement/rollback generation; playback changes coordinates without
 // committing a revision on each frame. Never retain transient gesture samples.
 const revision=`${documentGeneration}/${documentRevision}`;
 if(locusCacheRevision!==revision){locusCache.clear();locusCacheRevision=revision;}
 const cacheable=(!drag||drag.kind==='pan')&&!playingSliders.size;
 if(cacheable){const cached=locusCache.lookup(o.id);if(cached!==undefined)return cached;}
 const driverCopy={...driver};
 const temp={...doc,objects:doc.objects.map(item=>item.id===driver.id?driverCopy:item)};
 for(let i=0;i<=count;i++){
  driverCopy.parameter=i/count;
  const p=r50PointPosition(target,createResolver(temp));
  points.push(p&&p.every(Number.isFinite)?p:null);
 }
 // Gaps are significant: never join across a singular/undefined parameter.
 if(cacheable)locusCache.store(o.id,points);
 return points;
}

// Independent line patterns share the attached-tip geometry for decorated arrows.
// Ordinary free curves retain their filled arrowheads for solid/dashed/dotted.
const LINE_CHOICES=[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted'],['double','Double'],['wavy','Wavy']];
const HEAD_CHOICES=[['none','None'],['end','End'],['start','Start'],['both','Both'],['double-end','Double end'],['hook','Hook'],['tail','Tail'],['harpoon','Harpoon']];
const FREE_CURVE_HEAD_CHOICES=HEAD_CHOICES.slice(0,4);
const SIMPLE_DECORATED_HEADS=new Set(['none','end','start','both']);
const SHAPE_CHOICES=[['free','Free'],['ellipse','Ellipse'],['polygon','Polygon']];
const SHAPE_LINE_CHOICES=LINE_CHOICES.slice(0,3);
let freehandShapeMode='free',freehandRegular=true,freehandLine='solid',freehandHeads='none';
const visibleArrowheads=(line,heads)=>['double','wavy'].includes(line)&&!SIMPLE_DECORATED_HEADS.has(heads)?'none':heads;
function inheritedMorphismAppearance(o){
 const old=o.arrowStyle||'solid';
 return {line:o.morphismLine||({'dashed':'dashed','dotted':'dotted','hook-dashed':'dashed'}[old]||'solid'),
  heads:o.morphismHeads||({'hook':'hook','hook-dashed':'hook','twohead':'both','tail':'tail'}[old]||'end')};
}
function styleDecoratedPath(parent,path,line,mk,heads='none'){
 if(line==='dashed')path.setAttribute('stroke-dasharray','7 5');
 if(line==='dotted')path.setAttribute('stroke-dasharray','2 5');
 if(!['double','wavy'].includes(line))return;
 const length=path.getTotalLength();if(!(length>1))return;
 // Take normals from the rendered SVG, not from unsmoothed control chords.
 const steps=Math.max(4,Math.min(600,Math.ceil(length/2.5)));
 const sample=(t,offset=0)=>{const at=Math.max(0,Math.min(length,t)),pt=path.getPointAtLength(at);
  const prev=path.getPointAtLength(Math.max(0,at-0.6)),next=path.getPointAtLength(Math.min(length,at+0.6));
  const dx=next.x-prev.x,dy=next.y-prev.y,n=Math.hypot(dx,dy)||1;
  return [pt.x-dy/n*offset,pt.y+dx/n*offset];};
 const trace=(fn)=>{let d='';for(let i=0;i<=steps;i++){const v=sample(i*length/steps,fn(i*length/steps));d+=(i?'L':'M')+v[0].toFixed(2)+' '+v[1].toFixed(2)+' ';}return d;};
 path.setAttribute('stroke','none');
 const startHead=heads==='start'||heads==='both',endHead=heads==='end'||heads==='both';
 // The two shafts must converge at a headed endpoint. Without convergence
 // their separate caps leave a conspicuous gap underneath a V-shaped tip.
 const taper=(t,nearStart,nearEnd)=>Math.min(1,nearStart?Math.max(0,t)/11:1,nearEnd?Math.max(0,length-t)/11:1);
 if(line==='double')for(const side of [-1,1])parent.append(mk('path',{d:trace(t=>side*2.1*taper(t,startHead,endHead)),fill:'none','stroke-width':Math.max(.8,Number(path.getAttribute('stroke-width'))||1),'stroke-linecap':'round'}));
 else parent.append(mk('path',{d:trace(t=>2.8*Math.sin(t*Math.PI/8)*Math.min(1,t/9,(length-t)/9)*taper(t,startHead,endHead)),fill:'none','stroke-linecap':'round'}));
}
function decoratedHeads(group,path,mode,stroke,width,latex=false,lineStyle='solid',swapSide=false){
 if(mode==='none')return;
 const len=path.getTotalLength();if(!(len>0.5))return;
 const pointAt=t=>{const v=path.getPointAtLength(Math.max(0,Math.min(len,t)));return [v.x,v.y]};
 const head=(atStart,shift=0,kind='normal')=>{
  const endpoint=atStart?pointAt(shift):pointAt(len-shift),inward=atStart?pointAt(shift+Math.min(12,len*.45)):pointAt(len-shift-Math.min(12,len*.45));
  // Freehand stroke caps project beyond the SVG endpoint. Put the sharp tip
  // just past that cap; keep mathematical morphism tips at their endpoints.
  const vx=endpoint[0]-inward[0],vy=endpoint[1]-inward[1],vlen=Math.hypot(vx,vy);
  const advance=!latex&&vlen>1e-5?Math.min(2.5,Math.max(.55,width/2+.35)):0;
  const tip=vlen>1e-5?[endpoint[0]+vx/vlen*advance,endpoint[1]+vy/vlen*advance]:endpoint;
  const dx=tip[0]-inward[0],dy=tip[1]-inward[1],norm=Math.hypot(dx,dy);if(norm<1e-5)return;
  const ux=dx/norm,uy=dy/norm,px=-uy,py=ux,size=['double','wavy'].includes(lineStyle)?Math.min(11,Math.max(8,7.6+width*.5)):Math.min(8,Math.max(5,4.8+width*.6));
  if(latex){const branches=kind==='harpoon'?[swapSide?-1:1]:[-1,1];
   for(const sign of branches){const bx=tip[0]-size*ux+sign*size*.45*px,by=tip[1]-size*uy+sign*size*.45*py;
    group.append(el('path',{d:`M${bx} ${by}L${tip[0]} ${tip[1]}`,stroke,'stroke-width':['double','wavy'].includes(lineStyle)?Math.max(1.35,width*1.25):Math.max(.9,width),'stroke-linecap':'round',fill:'none','pointer-events':'none',class:'latex-morphism-tip'}));}
  }else{const headWidth=!latex&&lineStyle==='double'?Math.max(width,3.5):width;
   const pts=arrowHeadPoints(tip,inward,headWidth);if(pts.length)group.append(el('polygon',{class:'arrowhead freehand-arrowhead',points:pts.map(v=>v.join(',')).join(' '),fill:stroke,'pointer-events':'none'}));}
 };
 if(mode==='start'||mode==='both')head(true);
 if(['end','both','double-end','hook','tail','harpoon'].includes(mode))head(false,0,mode==='harpoon'?'harpoon':'normal');
 if(mode==='double-end')head(false,7);
 if(mode==='tail'){
  const a=pointAt(0),b=pointAt(Math.min(9,len*.4)),dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy)||1,px=-dy/r,py=dx/r;
  group.append(el('line',{x1:a[0]-px*6,y1:a[1]-py*6,x2:a[0]+px*6,y2:a[1]+py*6,stroke,'stroke-width':Math.max(.9,width),fill:'none','pointer-events':'none'}));
 }
}

// Keep filled vector tips at the analytic endpoint. The shaft ends inside
// the head, rather than extending its full stroke width to the sharp tip.
function renderStraightArrow(a,b,o,sty,mk){
 const head=arrowHeadPoints(b,a,sty['stroke-width']);
 const item=el('g',{opacity:sty.opacity});
 if(!head.length)return item;
 const base=[(head[1][0]+head[2][0])/2,(head[1][1]+head[2][1])/2];
 const end=[base[0]+(b[0]-base[0])*.15,base[1]+(b[1]-base[1])*.15];
 const path=mk('path',{d:`M${a.join(' ')} L${end.join(' ')}`,fill:'none',opacity:1,'stroke-linecap':'butt'});
 // Align the final dash with the head; never leave a gap at its base.
 const pattern=o.style.linePattern;
 if(pattern==='dashed'||pattern==='dotted'){
  const period=pattern==='dashed'?12:7, on=pattern==='dashed'?7:2;
  path.setAttribute('stroke-dashoffset',on*.5-Math.hypot(end[0]-a[0],end[1]-a[1])%period);
 }
 item.append(path,el('polygon',{class:'arrowhead',points:head.map(q=>q.join(',')).join(' '),fill:o.style.stroke,stroke:'none','pointer-events':'none'}));
 return item;
}

// A fill is an opt-in for newly supported closed curves. Existing polygon
// projects keep their historical fill, and legacy ellipses keep ellipseFilled.
function fillableClosedShape(o,resolver=null){return planarFillable(o,id=>resolver?.object(id));}
function shapeFillEnabled(o){
 if(o.style.fillEnabled!==undefined)return o.style.fillEnabled;
 if(o.type==='ellipse')return o.ellipseFilled!==false;
 return ['polygon','regularPolygon','rectangle','parallelogram'].includes(o.type);
}
function shapeFillAttributes(o){return {fill:shapeFillEnabled(o)?o.style.fill:'none','fill-opacity':o.type==='ellipse'?.20:.24};}
function isRasterPlot(o){return plotState(o).raster;}
function rasterPlotUri(result){
 const canvas=document.createElement('canvas');canvas.width=result.width;canvas.height=result.height;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Browser canvas is unavailable for plot coloring.');
 const image=ctx.createImageData(result.width,result.height);image.data.set(result.rgba);ctx.putImageData(image,0,0);
 return canvas.toDataURL('image/png');
}
function rasterRegionImage(region,uri,opacity){
 const a=project([region.xMin,region.yMax]),b=project([region.xMax,region.yMin]);
 return el('image',{x:a[0],y:a[1],width:b[0]-a[0],height:b[1]-a[1],href:uri,opacity,preserveAspectRatio:'none'});
}
function planarRenderRegion(o){
 const b=o.region;
 // Preserve the sampling grid and color normalization of existing fully bounded plots.
 if(b&&["xMin","xMax","yMin","yMax"].every(k=>Number.isFinite(b[k])))return b;
 return resolvePlanarSamplingRegion(b,visiblePlotRegion());
}
function visiblePlotRegion(){
 const a=unproject(0,size.h),b=unproject(size.w,0);
 return {xMin:a[0],xMax:b[0],yMin:a[1],yMax:b[1]};
}
// Keep point rendering independent of reference projection and generic stroke setup.
function finishRenderedObject(svg,item,o,isSel,opacity){
 if(opacity===0)item.setAttribute('pointer-events','none');
 item.dataset.id=o.id;
 item.classList.add('clickable');if(isSel)item.classList.add('selected-shape');if(uiPrefs.selectionPreview!==false&&o.id===hoverPickId)item.classList.add('pick-preview');
 svg.append(item);
}
function renderObject(svg,o,resolver,exporting=false,labelPositions=null,morphismLabels=null,morphismRoutes=null,labelFrame){
 if(!isObjectVisible(doc,o,resolver.object))return;
 if(planarMeasurementTypes.includes(o.type)){
  const m=planarAnnotationMeasurement(o,resolver);
  if(m.value===null||o.style.opacity===0||doc.settings.showLabels===false)return;
  const p=labelFrame.anchor(o);
  if(!p||!p.every(Number.isFinite))return;
  const text=planarMeasurementLabel(o,m.value,formatMeasurement);
  const placed=labelPositions?.get(o.id),anchor=placed?.anchor||(p[0]>size.w-40?'end':'start');
  const x=placed?.x??p[0]+(anchor==='end'?-9:9),y=placed?.y??p[1]+(p[1]<24?20:-10);
  const item=o.displayLabelMode==='latex'?latexDisplay({...o,text,textMode:'latex'},x,y,13,{anchor,exporting}):el('text',{x,y,'text-anchor':anchor,fill:o.style.stroke,opacity:o.style.opacity,'font-size':13,'font-family':'Arial, sans-serif'},text);
  item.setAttribute('aria-label',text);item.setAttribute('pointer-events','bounding-box');
  finishRenderedObject(svg,item,o,(selected===o.id||selectedIds.has(o.id))&&!exporting,o.style.opacity);return;
 }
 const pointObject=pointRole(o,resolver.object);
 const isSel=(selectedIds.has(o.id)||selected===o.id||constructionEmphasis.has(o.id)||draftReference===o.id)&&!exporting;
 if(pointObject){
  let item;const opacity=o.style?.opacity??1;
  const pt=resolver.at(o.id);if(!pt)return;const [x,y]=project(pt);
  const radius=Number(o.style.pointSize??doc.settings.pointSize)||5;
  const displayedLabel=doc.settings.showLabels===false?'':(o.pointLabel??o.name);
  const labelMode=pointLabelRenderMode(displayedLabel,o.pointLabelMode,o.pointLabel===undefined);
  const reach=displayedLabel?Math.max(50,displayedLabel.length*14+18):0;
  // Offscreen point culling preserves visible labels that reach into the frame.
  if(x < -radius-reach || x > size.w+radius || y < -radius-22 || y > size.h+radius+22)return;
  const pointShape=o.style.pointShape||'solid';
  if(pointShape==='cross'){
   // Keep a transparent circular hit target even though the visible glyph is a cross.
   item=el('g');
   item.append(el('circle',{cx:x,cy:y,r:Math.max(6,radius),fill:'transparent',stroke:'none'}));
   item.append(el('path',{d:`M${x-radius} ${y-radius}L${x+radius} ${y+radius}M${x-radius} ${y+radius}L${x+radius} ${y-radius}`,stroke:o.style.stroke,'stroke-width':Math.max(1.5,radius*.34),'stroke-linecap':'round',fill:'none',opacity,'pointer-events':'none'}));
  }else item=el('circle',{cx:x,cy:y,r:radius,stroke:o.style.stroke,fill:pointShape==='empty'?'transparent':o.style.stroke,'stroke-width':pointShape==='empty'?Math.max(1.5,radius*.30):1,opacity});
  if(displayedLabel&&opacity>0){const placed=labelPositions?.get(o.id),lx=placed?.x??x+8,ly=placed?.y??y-9;
   const label=labelMode==='latex'?latexDisplay({...o,text:o.pointLabel!==undefined?displayedLabel:automaticMathLabel(displayedLabel),textMode:'latex'},lx,ly,12,{anchor:placed?.anchor||'start',exporting}):el('text',{'xml:space':'preserve',x:lx,y:ly,'text-anchor':placed?.anchor||'start','font-size':12,'font-family':'Arial, sans-serif',fill:o.style.stroke,opacity},displayedLabel);
   label.classList.add('point-display-label');label.setAttribute('aria-label',displayedLabel);label.setAttribute('pointer-events','none');labelFrame.labels.push(label);}

  finishRenderedObject(svg,item,o,isSel,opacity);return;
 }
 const sty=attr(o,isSel),p=resolver.points(o);
 const coords=p.every(Boolean)?p.map(project):null;
 // Avoid building large, fully offscreen SVG subtrees. This is deliberately
 // conservative: control-point hulls bound Béziers, and labels/node boxes are
 // excluded because they have their own independent pixel dimensions.
 const cullMargin=Math.max(28,(Number(o.style.width)||2)*2+12);
 if(coords&&['segment','arrow','polygon','polyline','bezier','angle'].includes(o.type)
   &&bboxOutsideViewport(o.type==='bezier'&&o.closed&&coords.length===4?[...coords,...bezierClosure(coords)]:coords,size.w,size.h,cullMargin))return;
 if(o.type==='circle'&&coords?.length===2&&circleOutsideViewport(coords[0],
    Math.hypot(coords[1][0]-coords[0][0],coords[1][1]-coords[0][1]),size.w,size.h,cullMargin))return;
 const mk=(tag,a)=>el(tag,{...sty,...a});let item=null;
 if(o.type==='transformCopy'&&geometricLine(o,resolver)){
  // Affine images of straight objects are exact geometric lines, not short
  // sampled strokes that visually stop while their analytic line continues.
  const line=resolver.line(o);
  let a=project(line.a),b=project([line.a[0]+line.d[0]*line.length,line.a[1]+line.d[1]*line.length]);
  if(line.domain==='infinite'){
   const clipped=clipInfiniteLine(a,b,size.w,size.h);if(!clipped)return;[a,b]=clipped;
  }else if(line.domain==='ray'){
   const clipped=clipRay(a,b,size.w,size.h);if(!clipped)return;[a,b]=clipped;
  }
  let source=o;
  while(source?.type==='transformCopy')source=resolver.object(source.refs?.[0]);
  if(source?.type==='arrow'){
   item=renderStraightArrow(a,b,o,sty,mk);
  }else item=mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],fill:'none'});
 }else if(o.type==='transformCopy'&&geometricCircle(o,resolver)){
  // A similarity image of a circle remains exactly circular, even at high zoom.
  const c=resolver.circle(o),[cx,cy]=project(c.center),radius=c.radius*view.scale;
  if(circleOutsideViewport([cx,cy],radius,size.w,size.h,cullMargin))return;
  item=mk('circle',{cx,cy,r:radius,...shapeFillAttributes(o)});
 }else if(['circularArc','parabola','hyperbola','transformCopy','fixedAngle','locus'].includes(o.type)){
  const path=o.type==='locus'?r50Locus(o):r50Shape(o,resolver,Math.min(160,Math.max(80,Math.ceil(size.w/7))));
  if(path.length===1&&Array.isArray(path[0])){const [x,y]=project(path[0]);item=mk('circle',{cx:x,cy:y,r:4,fill:o.style.stroke});}
  else if(path.length>1){
   const pieces=[];let current=[];
   for(const point of path){
    const xy=point?.length===2?project(point):null;
    if(xy?.every(Number.isFinite))current.push(xy);
    else {if(current.length>1)pieces.push(current);current=[];}
   }
   if(current.length>1)pieces.push(current);
   if(pieces.length){
    if(pieces.length===1){const closed=fillableClosedShape(o,resolver)&&o.type==='transformCopy';item=mk(closed?'polygon':'polyline',{points:pieces[0].map(pt=>pt.join(',')).join(' '),...(closed?shapeFillAttributes(o):{fill:'none'})});}
    else {item=mk('g',{});for(const part of pieces)item.append(el('polyline',{points:part.map(pt=>pt.join(',')).join(' '),fill:'none'}));}
   }
  }
 }else if(['segment','arrow','line','ray','perpBisector','angleBisector','parallelThrough','perpendicularThrough','tangentCircle','plotTangent','plotNormal','fixedLength'].includes(o.type)){
  const line=resolver.line(o);if(!line)return;
  let a=project(line.a),b=project([line.a[0]+line.d[0]*line.length,line.a[1]+line.d[1]*line.length]);
  if(line.domain==='infinite'){
   const clipped=clipInfiniteLine(a,b,size.w,size.h);
   if(!clipped)return;[a,b]=clipped;
  }else if(line.domain==='ray'){
   const clipped=clipRay(a,b,size.w,size.h);
   if(!clipped)return;[a,b]=clipped;
  }
  if(o.type==='arrow'){
   item=renderStraightArrow(a,b,o,sty,mk);
  }else if(o.type==='tangentCircle'){
   item=el('g');item.append(mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],fill:'none'}));
   const feet=circleTangents(resolver.at(o.refs[0]),resolver.circle(o.refs[1]));
   const foot=feet[feet.length===1?0:o.branch===1?1:0];
   if(foot){const [x,y]=project(foot);item.append(el('circle',{cx:x,cy:y,r:Math.max(3,Number(o.style.pointSize??doc.settings.pointSize)||5),fill:o.style.stroke,opacity:sty.opacity,'pointer-events':'none'}));}
  }else item=mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],fill:'none'});
 }else if(o.type==='circle'){const c=resolver.circle(o);if(!c)return;const [cx,cy]=project(c.center),radius=c.radius*view.scale;if(circleOutsideViewport([cx,cy],radius,size.w,size.h,cullMargin))return;item=mk('circle',{cx,cy,r:radius,...shapeFillAttributes(o)});
  }else if(o.type==='circleThrough3'&&p.length===3&&p.every(Boolean)){
  const circ=circumcircle(p);if(!circ)return;
  const [cx,cy]=project(circ.center),radius=circ.radius*view.scale;
  if(circleOutsideViewport([cx,cy],radius,size.w,size.h,cullMargin))return;
  item=mk('circle',{cx,cy,r:radius,...shapeFillAttributes(o)});
 }else if(o.type==='ellipse'&&p.length===3&&p.every(Boolean)){
  const f=focalEllipse(p);if(!f)return;
  const outerX=Math.hypot(f.rx*Math.cos(f.angle),f.ry*Math.sin(f.angle))*view.scale;
  const outerY=Math.hypot(f.rx*Math.sin(f.angle),f.ry*Math.cos(f.angle))*view.scale;
  const [cx,cy]=project([f.cx,f.cy]);
  if(bboxOutsideViewport([[cx-outerX,cy-outerY],[cx+outerX,cy+outerY]],size.w,size.h,cullMargin))return;
  item=mk('ellipse',{cx,cy,rx:f.rx*view.scale,ry:f.ry*view.scale,
   transform:`rotate(${-f.angle*180/Math.PI} ${cx} ${cy})`,...shapeFillAttributes(o)});
 }else if(o.type==='ellipse'&&coords?.length===2){
  const a=coords[0],b=coords[1],rx=Math.abs(a[0]-b[0])/2,ry=Math.abs(a[1]-b[1])/2;
  // Render historical v1 flattened ellipses as their limiting line, not invisible SVG ellipses.
  item=rx<1e-7||ry<1e-7 ?mk('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],fill:'none'})
   :mk('ellipse',{cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,rx,ry,...shapeFillAttributes(o)});
 }else if(['rectangle','parallelogram'].includes(o.type)&&p.every(Boolean)){
  const vertices=shapeVerticesFromPoints(o.type,p).map(project);
  if(vertices.length&&bboxOutsideViewport(vertices,size.w,size.h,cullMargin))return;
  if(vertices.length)item=mk('polygon',{points:vertices.map(q=>q.join(',')).join(' '),...shapeFillAttributes(o)});
 }else if(['polygon','polyline'].includes(o.type)&&coords?.length>=2){item=mk(o.type==='polygon'?'polygon':'polyline',{points:coords.map(q=>q.join(',')).join(' '),...(o.type==='polygon'?shapeFillAttributes(o):{fill:'none'})});
 }else if(o.type==='regularPolygon'&&p.length===2&&p.every(Boolean)){const vertices=regularPolygonVertices(p[0],p[1],o.sides).map(project);if(bboxOutsideViewport(vertices,size.w,size.h,cullMargin))return;if(vertices.length)item=mk('polygon',{points:vertices.map(q=>q.join(',')).join(' '),...shapeFillAttributes(o)});
 }else if(o.type==='spline'&&coords?.length>=3){item=mk('path',{d:smoothCurveSvg(coords,!!o.closed),...(o.closed?shapeFillAttributes(o):{fill:'none'})});
 }else if(o.type==='bezier'&&coords?.length===4){item=mk('path',{d:`M${coords[0].join(' ')} C${coords[1].join(' ')},${coords[2].join(' ')},${coords[3].join(' ')}${o.closed?' C'+bezierClosure(coords).slice(1).map(q=>q.join(' ')).join(',')+' Z':''}`,...(o.closed?shapeFillAttributes(o):{fill:'none'})});
 }else if(o.type==='angle'&&coords?.length===3){const [a,b,c]=coords,r=26,theta1=Math.atan2(a[1]-b[1],a[0]-b[0]),theta2=Math.atan2(c[1]-b[1],c[0]-b[0]);let delta=(theta2-theta1+Math.PI*2)%(Math.PI*2);if(delta>Math.PI)delta-=2*Math.PI;const start=[b[0]+r*Math.cos(theta1),b[1]+r*Math.sin(theta1)],end=[b[0]+r*Math.cos(theta1+delta),b[1]+r*Math.sin(theta1+delta)];item=mk('path',{d:`M${start.join(' ')} A${r} ${r} 0 0 ${delta>0?1:0} ${end.join(' ')}`,fill:'none'});
 }else if(o.type==='freehand'&&o.path?.length>1){
  const pathCoords=o.path.map(project);if(bboxOutsideViewport(pathCoords,size.w,size.h,cullMargin))return;
  const path=mk('path',{d:o.curveShape&&o.curveShape!=='free'?`M${pathCoords.map(p=>p.join(' ')).join(' L')} Z`:freehandCurveSvg(pathCoords,!!o.closed),...(fillableClosedShape(o)?shapeFillAttributes(o):{fill:'none'}),'stroke-linejoin':'round','stroke-miterlimit':3,'stroke-linecap':'round'});
  const shapeMode=o.curveShape||'free',pattern=shapeMode==='free'?(o.curveLine||'solid'):SHAPE_LINE_CHOICES.some(([v])=>v===o.curveLine)?o.curveLine:'solid',heads=shapeMode==='free'?(o.curveHeads||(o.curveArrows||'none')):'none';
  if(pattern==='solid'&&heads==='none'){item=path;}
  else{item=el('g');item.append(path);styleDecoratedPath(item,path,pattern,mk,visibleArrowheads(pattern,heads));
   decoratedHeads(item,path,visibleArrowheads(pattern,heads),o.style.stroke,o.style.width,true,pattern);}
 }else if(o.type==='text'){const [x,y]=project(o.xy),fontSize=o.fontSize||18;if(textOutside(x,y,o.text,fontSize))return;
  if(o.textMode==='latex'){item=latexDisplay(o,x,y,fontSize,{exporting});if(!exporting)item.setAttribute('pointer-events','visiblePainted');}
  else{item=el('text',{'xml:space':'preserve',x,y,'font-size':fontSize,'font-family':o.fontFamily||'Arial, sans-serif',fill:o.style.stroke,opacity:sty.opacity});
   appendTextLines(item,o.text,x,y,fontSize);}
 }else if(o.type==='node'){
  const [x,y]=project(o.xy),{width,height,lines,lineHeight}=o.textMode==='latex'?labelBox(o):layoutNodeLabel(o.text,o.fontSize||17);
  if(bboxOutsideViewport([[x-width/2,y-height/2],[x+width/2,y+height/2]],size.w,size.h,cullMargin))return;
  item=el('g',{'data-id':o.id});
  if(o.nodeBorder)item.append(el('rect',{x:x-width/2,y:y-height/2,width,height,rx:7,stroke:sty.stroke,'stroke-width':sty['stroke-width'],fill:sty.fill,'fill-opacity':.18,opacity:sty.opacity}));
  else if(!exporting)item.append(el('rect',{x:x-width/2,y:y-height/2,width,height,fill:'transparent','pointer-events':'all','data-id':o.id,'aria-label':translated('Select diagram node',uiPrefs.language)}));
  if(o.textMode==='latex')item.append(latexDisplay(o,x,y,o.fontSize||17,{anchor:'middle',vertical:'middle',exporting}));
  else{const label=el('text',{'xml:space':'preserve','text-anchor':'middle','font-size':o.fontSize||17,'font-family':o.fontFamily||'Georgia, serif',fill:sty.stroke,opacity:sty.opacity,'pointer-events':'none'});
   const startY=y-(lines.length-1)*lineHeight/2+(o.fontSize||17)*.32;
   lines.forEach((line,i)=>label.append(el('tspan',{x,y:startY+i*lineHeight},line||'\u00a0')));item.append(label);}
 }else if(o.type==='morphism'&&coords?.length===2){
  const fromNode=resolver.object(o.refs[0]),toNode=resolver.object(o.refs[1]);
  if(!fromNode||!toNode||fromNode.hidden||toNode.hidden||fromNode.style.opacity===0||toNode.style.opacity===0)return;
  const route=morphismRoutes?.get(o.id);
  if(!route)return; // Route was validated and frozen for this render in document order.
  if(!route.points.length)return; // Historical overlapping boxes retain semantic edge but have no drawable path.
  const a=route.points[0],b=route.points.at(-1),curve=arrowCurve(a,b,o.bend||0);
  if(!curve)return;
  const appearance=inheritedMorphismAppearance(o);
  const hook=visibleArrowheads(appearance.line,appearance.heads)==='hook'?hookTailGeometry(a,b,!!o.swap):null;
  const start=hook?.shaftStart||a;
  const d=`M${start[0].toFixed(2)} ${start[1].toFixed(2)} Q${curve.control[0].toFixed(2)} ${curve.control[1].toFixed(2)} ${b[0].toFixed(2)} ${b[1].toFixed(2)}`;
  item=el('g',{'data-id':o.id,'data-route-status':route.status});
  const path=mk('path',{d,fill:'none'});item.append(path);
  styleDecoratedPath(item,path,appearance.line,mk,visibleArrowheads(appearance.line,appearance.heads));
  decoratedHeads(item,path,visibleArrowheads(appearance.line,appearance.heads),o.style.stroke,o.style.width,true,appearance.line,!!o.swap);
  if(hook)item.append(el('path',{d:hook.d,stroke:o.style.stroke,'stroke-width':o.style.width,fill:'none','stroke-linecap':'round','pointer-events':'none',class:'latex-morphism-hook'}));
  if(doc.settings.showLabels!==false&&o.text){const t=o.labelT??.5,distance=o.labelDistance??17,dx=o.labelDx??0,dy=o.labelDy??0;
   const pos=labelOnQuadratic(a,curve.control,b,t,distance,!!o.swap,dx,dy);
   if(pos){const placed=morphismLabels?.get(o.id),[lx,ly]=placed?[placed.x,placed.y]:pos;
    if(placed?.status==='crowded'){item.setAttribute('data-label-collision','unresolved');
     item.append(el('title',{},'Label collision remains: no clear location among the supported candidates. Adjust the label manually.'));}
    const label=o.textMode==='latex'?latexDisplay(o,lx,ly,15,{anchor:'middle',color:o.style.stroke,exporting})
      :el('text',{'xml:space':'preserve',x:lx,y:ly,'font-size':15,'font-family':o.fontFamily||'Georgia, serif','text-anchor':'middle',fill:o.style.stroke,'paint-order':'stroke','stroke':exporting&&doc.settings.exportTransparent?'none':doc.settings.background,'stroke-width':4,opacity:sty.opacity});
    if(o.textMode!=='latex')appendTextLines(label,o.text,lx,ly,15,{centered:true});
    label.classList.add('morphism-label');
    label.dataset.id=o.id; // Preserve object identity after hoisting labels above other SVG elements.
    labelFrame.labels.push(label);
    if(!exporting&&!o.locked&&tool==='select'){
     // The drawn glyph can contain unpainted holes (e.g. \varphi). A transparent
     // hit box across its real text bounds makes the visible label draggable
     // directly, with no separate circle or exported editing artifact.
     const metrics=o.textMode==='latex'?mathMetrics(o.text,15):null;
     const w=Math.max(12,metrics?.width??Math.min(400,o.text.length*8.5));
     const h=Math.max(16,metrics?.height??18);
     const top=metrics?ly-metrics.ascent:ly-14;
     const hit=el('rect',{x:lx-w/2-4,y:top-4,width:w+8,height:h+8,
      fill:'transparent','pointer-events':'all','data-id':o.id,'data-label-handle':o.id,
      'aria-label':translated('Drag arrow label',uiPrefs.language)});
     hit.style.cursor='move';labelFrame.handles.push(hit);
    }
   }
  }
 }else if(o.type==='implicit'&&o.colorRange===true){
  const region=planarRenderRegion(o);if(!region)return;
  const parameters=functionSliderParameters(doc),condition=compileRegionCondition(o.regionCondition,2);
  const key=plotArtifactKey(o,parameters,doc.settings,view,size,MAX_DOMAIN_PIXELS);
  const {content:uri,limited}=plotCache.get(key,()=>{
   const result=sampleImplicitColors(parseImplicit(o.expr,parameters),region,{resolution:o.resolution??768,mode:o.colorMode??'range',maxEvaluations:MAX_DOMAIN_PIXELS,includes:(x,y)=>inRegion(condition,x,y)});
   if(result.limited)return {content:'',limited:true};
   return {content:rasterPlotUri(result),limited:false};
  });
  if(limited)plotLimitedInScene=true;
  item=rasterRegionImage(region,uri,o.style.opacity);
 }else if(['function','parametric','implicit'].includes(o.type)){
  const {content:path,limited}=curveArtifact(o);
  if(limited)plotLimitedInScene=true;
  item=mk('path',{d:path,fill:'none'});

 }else if(o.type==='vectorField'){
  const region=planarRenderRegion(o);if(!region)return;
  const condition=compileRegionCondition(o.regionCondition,2),options={density:o.density,normalized:o.normalized,maxEvaluations:doc.settings.plotBudget};
  const result=sampleVectorField(parseVectorField(o.xExpr,o.yExpr,functionSliderParameters(doc)),region,options);
  if(result.limited)plotLimitedInScene=true;
  const colored=o.colorRange===true,pattern=o.style.linePattern;
  const magnitudes=colored?result.arrows.map(arrow=>arrow.magnitude):[];
  const low=magnitudes.length?Math.min(...magnitudes):0,high=magnitudes.length?Math.max(...magnitudes):1;
  item=el('g',{opacity:sty.opacity});
  for(const sample of result.arrows){
   if(!segmentInRegion(condition,sample.start,sample.end))continue;
   const a=project(sample.start),b=project(sample.end),len=Math.hypot(b[0]-a[0],b[1]-a[1]);
   if(len<1||!Number.isFinite(len)||len>1e5)continue;
   const arrow=projectedArrow({start:a,end:b,width:sty['stroke-width']});if(!arrow)continue;
   const color=colored?rampColor(sample.magnitude,low,high):sty.stroke;
   const shaft=el('path',{class:'field-arrow-shaft',d:`M${a.join(' ')}L${arrow.shaftEnd.join(' ')}`,stroke:color,'stroke-width':arrow.width,fill:'none','stroke-linecap':'butt'});
   if(pattern==='dashed'||pattern==='dotted'){
    const period=pattern==='dashed'?12:7,on=pattern==='dashed'?7:2;
    shaft.setAttribute('stroke-dasharray',`${on} 5`);
    shaft.setAttribute('stroke-dashoffset',on*.5-Math.hypot(arrow.shaftEnd[0]-a[0],arrow.shaftEnd[1]-a[1])%period);
   }
   item.append(shaft,el('polygon',{class:'field-arrowhead',points:[b,arrow.left,arrow.right].map(p=>p.join(',')).join(' '),fill:color,stroke:'none','pointer-events':'none'}));
  }
 }else if(o.type==='domainColoring'){
  const region=planarRenderRegion(o);if(!region)return;
  const condition=compileRegionCondition(o.regionCondition,2),key=plotArtifactKey(o,functionSliderParameters(doc),doc.settings,view,size,MAX_DOMAIN_PIXELS);
  const {content:uri,limited}=plotCache.get(key,()=>{
   const result=sampleDomainColors(parseComplexExpression(o.expr,functionSliderParameters(doc)),region,{resolution:o.resolution??768,mode:o.colorMode??'phase-modulus',maxEvaluations:MAX_DOMAIN_PIXELS});
   if(result.limited)return {content:'',limited:true};
   if(condition)for(let j=0;j<result.height;j++)for(let i=0;i<result.width;i++){
    const x=region.xMin+(i+.5)*(region.xMax-region.xMin)/result.width,y=region.yMax-(j+.5)*(region.yMax-region.yMin)/result.height;
    if(!inRegion(condition,x,y))result.rgba[(j*result.width+i)*4+3]=0;
   }
   return {content:rasterPlotUri(result),limited:false};
  });
  if(limited)plotLimitedInScene=true;
  item=rasterRegionImage(region,uri,o.style.opacity);
  // Domain coloring is raster content; do not apply the normal stroke/fill style.
 }
 // Apply patterns to all geometric/plot strokes, including exported SVG. Do not
 // alter freehand/morphism paths: those already use richer dedicated pattern logic.
 if(item&&o.style.linePattern&&o.style.linePattern!=='solid'&&!pointObject&&!['freehand','morphism','text','node','domainColoring'].includes(o.type)){
  const dash=o.style.linePattern==='dashed'?'7 5':'2 5';
  const targets=['line','path','polyline','polygon','circle','ellipse'].includes(item.tagName.toLowerCase())?[item]:[...item.querySelectorAll('line,path,polyline,polygon,circle,ellipse')];
  for(const target of targets)if(target.getAttribute('stroke')!=='none'&&!target.closest('defs'))target.setAttribute('stroke-dasharray',dash);
 }
 if(!item)return;finishRenderedObject(svg,item,o,isSel,sty.opacity);
 if(!exporting&&sty.opacity>0&&(['segment','arrow','line','ray','perpBisector','angleBisector','parallelThrough','perpendicularThrough','freehand','polyline','spline','function','parametric','implicit','vectorField','bezier','angle','morphism'].includes(o.type)||o.type==='transformCopy'&&geometricLine(o,resolver))){
  const paths=isRasterPlot(o)?[]:o.type==='vectorField'?[...item.querySelectorAll('path')]:[item.tagName.toLowerCase()==='g'?item.querySelector('path'):item];
  for(const path of paths){if(!path)continue;const hit=path.cloneNode(false);hit.removeAttribute('marker-end');hit.removeAttribute('class');hit.setAttribute('stroke','transparent');hit.setAttribute('stroke-width',Math.max(12,Number(o.style.width)+8));hit.setAttribute('opacity','1');hit.setAttribute('fill','none');hit.dataset.id=o.id;svg.append(hit);}
 }
 // Optional geometric labels follow the referenced world anchors on every redraw.
 // SVG export uses the exact same path; project JSON stores only author text/mode.
 if(doc.settings.showLabels!==false&&sty.opacity>0&&o.displayLabel&&!pointRole(o,id=>resolver.object(id))&&!['node','morphism','text'].includes(o.type)){
  const anchor=labelFrame.anchor(o);
  if(anchor&&anchor.every(Number.isFinite)&&anchor[0]>-250&&anchor[0]<size.w+250&&anchor[1]>-100&&anchor[1]<size.h+100){
   const placed=labelPositions?.get(o.id),mode=o.displayLabelMode||'plain';
   const align=placed?.anchor||(anchor[0]>size.w-40?'end':'start');
   const [x,y]=placed?[placed.x,placed.y]:[anchor[0]+(align==='end'?-9:9),anchor[1]+(anchor[1]<24?20:-10)];
   const label=mode==='latex'?latexDisplay({...o,text:o.displayLabel,textMode:'latex'},x,y,13,{anchor:align,exporting})
    :el('text',{x,y,'text-anchor':align,'font-size':13,'font-family':'Arial, sans-serif',fill:o.style.stroke,opacity:sty.opacity,'pointer-events':'none'},o.displayLabel);
   if(label){label.setAttribute('pointer-events','none');label.classList.add('geometry-display-label');label.setAttribute('aria-label',o.displayLabel);labelFrame.labels.push(label);}
  }
 }
 // Label hit rectangles are raised after ALL objects have rendered, rather
 // than here: subsequent arrow/node strokes could otherwise obscure them.

}
function appendAxisLabel(svg,name,x,y,color){
 if(!Number.isFinite(x)||!Number.isFinite(y))return;
 const t=el('text',{x:Math.max(10,Math.min(size.w-10,x)),y:Math.max(12,Math.min(size.h-5,y)),fill:color,'font-size':13,'font-style':'italic','text-anchor':'middle','pointer-events':'none','data-axis-label':name});t.textContent=name;svg.append(t);
}
function draw3DBase(svg,result,{exporting=false}={}){
 if(!(exporting&&doc.settings.exportTransparent))svg.append(el('rect',{x:0,y:0,width:size.w,height:size.h,fill:doc.settings.background}));
 if(!exporting)drawPageFrame(svg);
 for(const [a,b] of result.gridLines||[])svg.append(el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#a9b3be','stroke-width':.7,opacity:.5,'pointer-events':'none'}));
 for(const [a,b] of result.cube)svg.append(el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:'#97a2af','stroke-width':1,'stroke-dasharray':'4 4','pointer-events':'none'}));
 for(const axis of result.axesLines||[])svg.append(el('line',{x1:axis.from[0],y1:axis.from[1],x2:axis.to[0],y2:axis.to[1],stroke:axis.color,'stroke-width':1.8,'pointer-events':'none'}));
 if(doc.scene3d.options.showLabels!==false)for(const axis of result.axesLines||[])appendAxisLabel(svg,axis.axis,axis.to[0]+8,axis.to[1]-8,axis.color);
}
function face3DFill(face){
 // The hot raster path shades hundreds of thousands of faces per orbit.
 // Avoid RGB array/map allocations while retaining the exact channels and
 // channel arithmetic. Solid colors use a shared shadow-to-highlight ramp.
 const color=face.color;
 const r=parseInt(color.slice(1,3),16),g=parseInt(color.slice(3,5),16),b=parseInt(color.slice(5,7),16);
 if(face.rangeColor){const factor=.38+.62*face.shade;return `rgb(${Math.round(r*factor)},${Math.round(g*factor)},${Math.round(b*factor)})`;}
 if(face.domainColoring){const factor=.74+.26*face.shade;return `rgb(${Math.round(r*factor)},${Math.round(g*factor)},${Math.round(b*factor)})`;}
 const shade=face.shade, gain=.46+.54*shade, lift=.02+.34*shade*shade;
 return `rgb(${Math.round(r*gain+(255-r)*lift)},${Math.round(g*gain+(255-g)*lift)},${Math.round(b*gain+(255-b)*lift)})`;
}
// Neutral mesh ink depends only on the solid base color, never face lighting.
// Both renderers use the same width and alpha; other coloring modes are untouched.
const SOLID_MESH_WIDTH=.45, SOLID_MESH_ALPHA=.24;
function face3DMesh(face,showMesh){
 if(!showMesh||face.rangeColor||face.domainColoring)return null;
 const c=face.color;
 const base=.2126*parseInt(c.slice(1,3),16)+.7152*parseInt(c.slice(3,5),16)+.0722*parseInt(c.slice(5,7),16);
 return base<128?'#ffffff':'#000000';
}
function face3DElement(face,showMesh){
 const points=face.points.map(p=>p.slice(0,2).map(v=>v.toFixed(2)).join(',')).join(' ');
 const mesh=face3DMesh(face,showMesh);
 if(mesh&&face.meshEdges){
  const group=el('g',{'pointer-events':'none'});
  group.append(el('polygon',{points,fill:face3DFill(face),opacity:face.opacity,stroke:'none'}));
  const d=face.meshEdges.map(([a,b])=>`M ${a[0].toFixed(2)} ${a[1].toFixed(2)} L ${b[0].toFixed(2)} ${b[1].toFixed(2)}`).join(' ');
  if(d)group.append(el('path',{d,fill:'none',stroke:mesh,'stroke-width':SOLID_MESH_WIDTH,'stroke-opacity':face.opacity*SOLID_MESH_ALPHA}));
  return group;
 }
 return el('polygon',mesh?{points,fill:face3DFill(face),'fill-opacity':face.opacity,stroke:mesh,'stroke-width':SOLID_MESH_WIDTH,'stroke-opacity':face.opacity*SOLID_MESH_ALPHA,'stroke-linejoin':'round','pointer-events':'none'}:{points,fill:face3DFill(face),opacity:face.opacity,stroke:'none','pointer-events':'none'});
}
function line3DElements(field){
 if(field.paintOutline)return [el('polygon',{class:'field-arrow-3d',points:field.paintOutline.map(p=>p.join(',')).join(' '),fill:field.color,opacity:field.opacity,stroke:'none','pointer-events':'none'})];
 if(field.curve)return [el('line',{x1:field.start[0],y1:field.start[1],x2:field.end[0],y2:field.end[1],stroke:field.color,'stroke-width':field.width,opacity:field.opacity,'pointer-events':'none'})];
 const arrow=projectedArrow(field);if(!arrow)return [];
 const {a,b,width,left,right,shaftEnd}=arrow;
 const group=el('g',{class:'field-arrow-3d',opacity:field.opacity,'pointer-events':'none'});
 group.append(el('line',{x1:a[0],y1:a[1],x2:shaftEnd[0],y2:shaftEnd[1],stroke:field.color,'stroke-width':width,'stroke-linecap':'butt'}),
  el('polygon',{points:[b,left,right].map(p=>p.join(',')).join(' '),fill:field.color,stroke:'none'}));
 return [group];
}
function append3DPrimitive(target,primitive,showMesh){
 if(primitive.kind==='face')target.append(face3DElement(primitive.value,showMesh));
 else for(const child of line3DElements(primitive.value))target.append(child);
}
function spatialCamera(scene){return makeCamera(scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene),scene.options,size.w,size.h);}
const cachedSpatialResolution=createSpatialResolutionCache();
const spatialScalarValues=()=>scalarValues(doc);
function resolveCommittedSpatial(objects){const plots=doc.scene3d.plots;return objects===doc.scene3d.geometry?cachedSpatialResolution(objects,spatialScalarValues(),plots):resolveGeometry3D(objects,spatialScalarValues(),null,plots);}
let spatialDepthFrame=null;
function spatialDepthKey(scene,values=spatialScalarValues()){return JSON.stringify([size.w,size.h,scene,(scene.plots.length||scene.geometry?.some(o=>o.xyzExpr||o.transformParameterExpr||o.radiusExpr||o.fractionExpr))?values:null]);}
function spatialFrameCurrent(){return spatialDepthFrame?.document===doc&&spatialDepthFrame.key===spatialDepthKey(doc.scene3d);}
function spatialProjectionKey(scene){const {yaw,pitch,zoom,projection,fixRegion,fixedBounds}=scene.options;return JSON.stringify([size.w,size.h,yaw,pitch,zoom,projection,fixRegion===true?fixedBounds:scene3DBounds(scene)]);}
function spatialInteractionFramePending(){
 if(doc.scene3d.plots.length||spatialDepthFrame?.hasPlots||doc.scene3d.geometry?.some(o=>o.xyzExpr||o.transformParameterExpr||o.radiusExpr||o.fractionExpr))return !spatialFrameCurrent();
 // Pure geometry can accept rapid successive constructions in the same
 // projection, but never interpret clicks in a retained old camera view.
 return Boolean(spatialDepthFrame&&(spatialDepthFrame.document!==doc||spatialDepthFrame.projectionKey!==spatialProjectionKey(doc.scene3d)));
}
function currentSpatialOcclusion(){return spatialFrameCurrent()?spatialDepthFrame.occluded:()=>false;}
function pickSpatialPlots(x,y){
 if(!spatialFrameCurrent())return [];
 const frame=spatialDepthFrame;
 return projectedPlotHits(frame.plotFaces,frame.plotLines,x,y,doc.scene3d.options.projection==='perspective',frame.occluded);
}
function selectSpatialCandidate(key){
 const entry=spatialSelectionInventory(doc).get(key);
 if(entry)return selectSpatialEntry(entry.kind,entry.id);
}
function pickSpatialPoint(objects,camera,x,y,eligible=()=>true,selection=null,all=false){
 const occluded=currentSpatialOcclusion();
 const resolved=resolveCommittedSpatial(objects);
 const hits=objects.map(o=>({o,xyz:resolved.get(o.id)?.xyz})).filter(h=>h.xyz&&!h.o.hidden&&h.o.opacity!==0&&eligible(h.o)).map(h=>({...h,p:camera.project(h.xyz)})).filter(h=>h.p&&!occluded(h.p)).map(h=>({...h,d:Math.hypot(h.p[0]-x,h.p[1]-y)})).filter(h=>h.d<=Math.max(10,(h.o.pointSize??4)+3)).sort((a,b)=>a.d-b.d||b.p[2]-a.p[2]).map(h=>({...h.o,xyz:h.xyz}));
 if(all)return hits;
 const index=hits.findIndex(h=>h.id===selection?.id);
 return selection?.cycle?hits[(index+1)%hits.length]:index>=0&&['point','pointOnObject','pointOnPlot'].includes(hits[index].type)?hits[index]:hits[0];
}
function pickSpatialMeasurementLabel(objects,x,y){
 if(!spatialFrameCurrent())return;
 const labels=Array.from($('drawing').querySelectorAll('[data-geometry3d-label][data-geometry3d-measurement]')).reverse();
 for(const label of labels){
  const b=label.getBoundingClientRect(), frame=$('drawing').getBoundingClientRect();
  if(x>=b.left-frame.left&&x<=b.right-frame.left&&y>=b.top-frame.top&&y<=b.bottom-frame.top){
   const o=objects.find(o=>o.id===label.getAttribute('data-geometry3d-measurement')&&!o.hidden&&o.opacity!==0&&o.showLabel!==false);if(o)return o;
  }
 }
}
function pickSpatialLabel(objects,x,y){
 if(!spatialFrameCurrent())return;
 const frame=$('drawing').getBoundingClientRect();
 for(const label of Array.from($('drawing').querySelectorAll('[data-geometry3d-label]')).reverse()){
  const b=label.getBoundingClientRect();
  if(b.width>0&&b.height>0&&x>=b.left-frame.left&&x<=b.right-frame.left&&y>=b.top-frame.top&&y<=b.bottom-frame.top){
   const o=objects.find(o=>o.id===label.getAttribute('data-geometry3d-label')&&!o.hidden&&o.opacity!==0&&o.showLabel!==false);if(o)return o;
  }
 }
}
function pickSpatialLinear(objects,camera,bounds,x,y,eligible=()=>true,all=false){
 const resolved=resolveCommittedSpatial(objects),hits=[],occluded=currentSpatialOcclusion();
 for(const o of objects){
  if(o.hidden||o.opacity===0||!eligible(o))continue;
  const shape=resolved.get(o.id),ends=spatialLineEndpoints(shape,bounds);
  const paths=ends?[ends]:spatialMeasurementTool(o.type)&&shape?(shape.anchor?[]:[o.refs.map(id=>resolved.get(id)?.xyz)]):spatialConstructionPaths(o.type,shape,bounds,camera);
  for(const path of paths)for(let i=1;i<path.length;i++){
  const [start,end]=camera.projectPrimitive([path[i-1],path[i]]);if(!start||!end)continue;
  for(const [a,b] of visibleSpatialSegments(occluded,start,end)){
  const dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;
  const t=length?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/length)):0;
  const d=Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
  const depth=camera.perspectiveMode?3.5-1/((1-t)/(3.5-a[2])+t/(3.5-b[2])):a[2]+t*(b[2]-a[2]);
  if(d<=Math.max(7,(o.lineWidth??1.8)/2+3))hits.push({o,d,depth,rank:ends?(shape.domain==='segment'?0:1):['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle'].includes(o.type)?2:3});
  }
  }
 }
 hits.sort((a,b)=>a.rank-b.rank||a.d-b.d||b.depth-a.depth);
 return all?hits.map(h=>h.o):hits[0]?.o;
}
function spatialArrowHead(a,b,occluded=()=>false){
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(!len)return null;
 const h=Math.min(10,len*.4),ux=dx/len,uy=dy/len;
 // The head is screen-space ink at the tip depth, not an extra world-space edge.
 const left=[b[0]-h*ux+h*.45*uy,b[1]-h*uy-h*.45*ux,b[2]],right=[b[0]-h*ux-h*.45*uy,b[1]-h*uy+h*.45*ux,b[2]];
 const parts=[[left,b],[b,right]].map(([u,v])=>visibleSpatialSegments(occluded,u,v));
 if(parts.every((p,i)=>p.length===1&&p[0][0].slice(0,2).every((v,j)=>v===[left,b][i][j])&&p[0][1].slice(0,2).every((v,j)=>v===[b,right][i][j])))return `M${left[0]} ${left[1]}L${b[0]} ${b[1]}L${right[0]} ${right[1]}`;
 return parts.flat().map(([u,v])=>`M${u[0]} ${u[1]}L${v[0]} ${v[1]}`).join(' ');
}
// Display-only mathematical notation; editable expressions and JSON retain ASCII numbers.
function spatialMeasurementText(value){
 const rounded=Number(value.toPrecision(6));
 const [mantissa,exponent]=String(rounded).split('e');
 const base=mantissa.replace('-', '−');
 if(exponent===undefined)return base;
 const superscripts={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
 return base+' × 10'+String(Number(exponent)).split('').map(c=>superscripts[c]).join('');
}
// Measure native SVG text using the same font, without forcing SVG layout on
// detached staging frames. Only move labels whose anchors are on screen.
let spatialLabelMeasureContext;
function planarLabelMetrics(text,mode,fontSize){
 if(mode==='latex'&&mathReady()){try{return mathMetrics(text,fontSize);}catch{/* Render path reports invalid TeX. */}}
 spatialLabelMeasureContext??=document.createElement('canvas').getContext('2d');
 const ctx=spatialLabelMeasureContext;if(!ctx)return undefined;
 ctx.font=`${fontSize}px Arial, sans-serif`;const m=ctx.measureText(text);
 return {width:Math.max(m.width,m.actualBoundingBoxRight||0),advance:m.width,left:Math.max(0,m.actualBoundingBoxLeft||0),right:Math.max(m.width,m.actualBoundingBoxRight||0),ascent:Math.max(fontSize,m.actualBoundingBoxAscent||0),descent:Math.max(fontSize/4,m.actualBoundingBoxDescent||0)};
}
function spatialLabelPosition(p,text,gapX,gapY,italic=false,runs=null,metrics=null){
 const [px,py]=p,x=px+gapX,y=py-gapY;
 if(px<0||px>size.w||py<0||py>size.h)return {x,y};
 spatialLabelMeasureContext??=document.createElement('canvas').getContext('2d');
 const ctx=spatialLabelMeasureContext;if(!ctx)return {x,y};
 let advance=0,left=0,right=0,ascent=12,descent=3;
 for(const run of runs??[{text,italic}]){ctx.font=(run.italic?'italic ':'')+'12px Arial, sans-serif';const m=ctx.measureText(run.text);left=Math.max(left,(m.actualBoundingBoxLeft||0)-advance);right=Math.max(right,advance+Math.max(m.width,m.actualBoundingBoxRight||0));ascent=Math.max(ascent,m.actualBoundingBoxAscent||0);descent=Math.max(descent,m.actualBoundingBoxDescent||0);advance+=m.width;}
 if(metrics){left=0;right=metrics.width;ascent=metrics.ascent;descent=metrics.descent;}
 const fits=right+left+4<=size.w;
 const nextX=fits?Math.max(2+left,Math.min(size.w-2-right,x+right>size.w-2?px-gapX-right:x)):x;
 const nextY=ascent+descent+4<=size.h?Math.max(ascent+2,Math.min(size.h-descent-2,y-ascent<2?py+gapY+ascent:y)):y;
 return {x:nextX,y:nextY,metrics:{width:left+right,advance:metrics?.width??advance,left,right,ascent,descent}};
}
// Single-letter point identifiers are conventional mathematical symbols; all other names stay literal.

const spatialMathIdentifier=name=>/^[A-Za-zα-ωΑ-Ω]$/u.test(name);
// The shared screen-space layout runs once per committed frame, including exports.
const spatialLabelEntries=new WeakMap();
function recordSpatialLabel(target,o,p,position,label){
 const entries=spatialLabelEntries.get(target);if(!entries||!position.metrics)return;
 entries.push({id:o.id,x:p[0],y:p[1],metrics:position.metrics,preferred:[position.x,position.y,'start'],fixed:!!o.labelOffset,label});
}
function settleSpatialLabels(target){
 const entries=spatialLabelEntries.get(target);
 // Placement metadata is frame-local; do not retain label nodes and metrics
 // for the lifetime of the installed SVG group.
 spatialLabelEntries.delete(target);if(!entries?.length)return;
 // Depth sorting is for drawing points, not assigning label priority.
 const layout=layoutPointLabels([...entries].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0),size.w,size.h);
 for(const entry of entries){const next=layout.get(entry.id);if(!next||entry.fixed)continue;
  const [x,y]=entry.preferred;const dx=next.x-x-(next.anchor==='end'?(entry.metrics.advance??entry.metrics.width):next.anchor==='middle'?(entry.metrics.advance??entry.metrics.width)/2:0),dy=next.y-y;
  if(dx||dy){const label=entry.label;label.setAttribute('x',Number(label.getAttribute('x'))+dx);label.setAttribute('y',Number(label.getAttribute('y'))+dy);label.setAttribute('data-auto-label-offset',JSON.stringify([dx,dy]));}
 }
}
function appendSpatialLabel(target,o,p,text,mode,gap,color,exporting,automatic=false){
 if(doc.scene3d.options.showLabels===false||!text||o.showLabel===false||!visibleSegmentLabelAnchor(p,p,size.w,size.h))return;
 // Automatic mathematical point names follow the selected format; arbitrary
 // object names remain literal unless the user explicitly authors a TeX label.
 const isLatex=pointLabelRenderMode(text,mode,automatic)==='latex';
 const italic=automatic&&mode===undefined&&spatialMathIdentifier(text);
 const tex=automatic&&isLatex?automaticMathLabel(text):text;
 let metrics=null;if(isLatex){try{metrics=mathMetrics(tex,12);}catch{/* Renderer handles invalid or not-yet-ready TeX. */}}
 const position=spatialLabelPosition(p,text,gap,gap,italic,null,metrics);
 position.x+=o.labelOffset?.[0]??0;position.y+=o.labelOffset?.[1]??0;
 const label=isLatex?latexDisplay({...o,text:tex,textMode:'latex'},position.x,position.y,12,{color,opacity:o.opacity??1,exporting}):el('text',{'xml:space':'preserve',x:position.x,y:position.y,fill:color,'font-size':12,'font-family':'Arial, sans-serif','font-style':italic?'italic':'normal'},text);
 label.setAttribute('opacity',o.opacity??1);label.setAttribute('data-geometry3d-label',o.id);label.setAttribute('pointer-events','none');label.setAttribute('aria-label',text);target.append(label);recordSpatialLabel(target,o,p,position,label);
}
const spatialDash=(o,fallback)=>({'dashed':'7 5','dotted':'2 5','solid':'none'}[o.linePattern]??fallback);
function drawSpatialMeasurement(svg,o,resolved,camera,occluded,color,preview=false,selected=false,labelTarget=svg,exporting=false){
 const shape=resolved.get(o.id);if(!Number.isFinite(shape?.value))return;
 const positions=shape.measurementPoints??(shape.anchor?[]:o.refs.map(id=>resolved.get(id)?.xyz));if(positions.some(p=>!p))return;
 const anchor=shape.anchor??(o.type==='distanceMeasurement'?positions[0].map((v,i)=>(v+positions[1][i])/2):positions[1]);
 const p=camera.project(anchor);
 const attrs=preview?{'data-geometry3d-relation-preview':'true'}:{'data-geometry3d-measurement':o.id};
 for(let i=1;i<positions.length;i++){
  const [a,b]=camera.projectPrimitive([positions[i-1],positions[i]]);if(a&&b)for(const [u,v] of visibleSpatialSegments(occluded,a,b))svg.append(el('line',{...attrs,x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:color,opacity:o.opacity??1,'stroke-width':(o.lineWidth??1.2)+(selected?1.2:0),'stroke-dasharray':spatialDash(o,'4 3'),'pointer-events':'none'}));
 }
 if(doc.scene3d.options.showLabels!==false&&p&&!occluded(p)&&o.showLabel!==false&&visibleSegmentLabelAnchor(p,p,size.w,size.h)){
  const angle=['angleMeasurement','dihedralAngleMeasurement','linePlaneAngleMeasurement'].includes(o.type);
  const symbol=o.type==='surfaceAreaMeasurement'?'S':o.type==='volumeMeasurement'?'V':'';
  if(o.displayLabel!==undefined){
   if(!o.displayLabel)return;
   const number=Number((angle?shape.value*180/Math.PI:shape.value).toPrecision(6));
   const math=o.displayLabelMode==='latex';
   const numeric=String(number).replace(/e([+-]?\d+)$/,'\\times 10^{$1}');
   const text=math?`${o.displayLabel} = ${numeric}${angle?'^{\\circ}':''}`:`${o.displayLabel} = ${spatialMeasurementText(number)}${angle?'°':''}`;
   appendSpatialLabel(labelTarget,o,p,text,o.displayLabelMode,8,color,exporting);
   const label=labelTarget.lastElementChild;
   if(label?.getAttribute('data-geometry3d-label')===o.id)for(const [key,value] of Object.entries(attrs))label.setAttribute(key,value);
   return;
  }
  // An automatic measurement must honor its stored format too. Keep descriptive
  // names literal, just as automatic point names are kept literal.
  if(o.displayLabelMode==='latex'&&(!o.name||automaticMathLabel(o.name)!==null)){
   const number=Number((angle?shape.value*180/Math.PI:shape.value).toPrecision(6));
   const numeric=String(number).replace(/e([+-]?\d+)$/,'\\times 10^{$1}');
   const text=[o.name?`${automaticMathLabel(o.name)}: `:'',symbol?`${symbol} = `:'',numeric,angle?'^{\\circ}':''].join('');
   appendSpatialLabel(labelTarget,o,p,text,'latex',8,color,exporting);
   const label=labelTarget.lastElementChild;
   if(label?.getAttribute('data-geometry3d-label')===o.id)for(const [key,value] of Object.entries(attrs))label.setAttribute(key,value);
   return;
  }
  const runs=[];
  if(o.name)runs.push({text:o.name,italic:o.displayLabelMode===undefined&&spatialMathIdentifier(o.name)},{text:': '});
  if(symbol)runs.push({text:symbol,italic:true},{text:' = '});
  runs.push({text:spatialMeasurementText(angle?shape.value*180/Math.PI:shape.value)+(angle?'°':'')});
  const text=runs.map(r=>r.text).join('');
  const position=spatialLabelPosition(p,text,8,10,false,runs);position.x+=o.labelOffset?.[0]??0;position.y+=o.labelOffset?.[1]??0;
  const label=el('text',{'xml:space':'preserve',...attrs,'data-geometry3d-label':o.id,'aria-label':text,x:position.x,y:position.y,fill:color,opacity:o.opacity??1,'font-size':12,'font-family':'Arial, sans-serif','pointer-events':'none'});
  for(const run of runs)label.append(el('tspan',{'font-style':run.italic?'italic':'normal'},run.text));
  labelTarget.append(label);recordSpatialLabel(labelTarget,o,p,position,label);
 }
}
// Use identical projected face boundaries for fill and interior picking.
// General concave polygons can split at the near plane; keep their outline-only policy.
function projectSpatialFace(camera,face,type){
 if(!face||face.length<3)return [];
 if(type==='polygon'){const projected=face.map(p=>camera.project(p));return projected.every(Boolean)?projected:[];}
 return camera.projectPrimitive(face);
}
function drawSpatialPoints(svg,scene,exporting=false,occluded=()=>false,values=spatialScalarValues(),plotResult=null){
 if(!scene.geometry?.length&&!plotResult&&!(!exporting&&spatialDraft?.document===doc))return;
 const camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene);
 const hasPreview=!exporting&&spatialGesture?.document===doc&&spatialGesture.preview;
 const objects=hasPreview?(scene.geometry||[]).map(o=>spatialGesture.whole?(spatialGesture.preview.has(o.id)?{...o,xyz:spatialGesture.preview.get(o.id)}:o):o.id===spatialGesture.id?{...o,...(spatialGesture.label?{labelOffset:spatialGesture.preview}:['pointOnObject','pointOnPlot'].includes(o.type)?{parameters:spatialGesture.preview}:{xyz:spatialGesture.preview})}:o):(scene.geometry||[]);
 // The staged frame owns a JSON clone, not the live geometry array.
 // Cache committed snapshots by content; never replace it with preview/export state.
 const resolved=exporting||hasPreview?resolveGeometry3D(objects,values,null,scene.plots):cachedSpatialResolution(objects,values,scene.plots),ink=isBlackCanvas()?'#ffffff':'#000000';
 const labels=document.createDocumentFragment(),fills=document.createDocumentFragment(),strokes=document.createDocumentFragment();
 if(doc.settings.labelPlacement==='avoid')spatialLabelEntries.set(labels,[]);
 const labelAnchors=new Map();
 function rememberAnchor(o,a,b){
  if(!o.displayLabel)return;
  const p=visibleSegmentLabelAnchor(a,b,size.w,size.h);
  if(!p)return;
  const score=Math.hypot(p[0]-size.w/2,p[1]-size.h/2);
  if(score<(labelAnchors.get(o.id)?.score??Infinity))labelAnchors.set(o.id,{p,score});
 }

 for(const o of objects){
  if(o.hidden||o.opacity===0)continue;
  const ends=spatialLineEndpoints(resolved.get(o.id),bounds);if(!ends)continue;
  const [a,b]=camera.projectPrimitive(ends);if(!a||!b)continue;
  const color=o.color??ink,width=(o.lineWidth??1.8)+(!exporting&&spatialSelectionHas(o.id)?1.2:0);
  for(const [start,end] of visibleSpatialSegments(occluded,a,b)){rememberAnchor(o,start,end);strokes.append(el('line',{x1:start[0],y1:start[1],x2:end[0],y2:end[1],stroke:color,opacity:o.opacity??1,'stroke-width':width,'stroke-dasharray':spatialDash(o,'none'),'data-geometry3d-linear':o.id,'pointer-events':'none'}));}
  if(o.type==='arrow'&&camera.project(ends[1])&&!occluded(b)){
   const d=spatialArrowHead(a,b,occluded);if(d)strokes.append(el('path',{d,stroke:color,fill:'none',opacity:o.opacity??1,'stroke-width':width,'data-geometry3d-arrow':o.id,'pointer-events':'none'}));
  }
 }
 for(const o of objects){
  if(o.hidden||o.opacity===0)continue;
  const paths=spatialConstructionPaths(o.type,resolved.get(o.id),bounds,camera);
  if(!paths.length)continue;
  const color=o.color??ink,width=(o.lineWidth??1.8)+(!exporting&&spatialSelectionHas(o.id)?1.2:0);
  // Clip convex boundaries using the same camera operation as plot faces.
  if(spatialFillEnabled(o)&&(['triangle','polygon','crossSection','plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle','sphere','circumsphere'].includes(o.type)||spatialPlaneType(o.type))){
   const vertices=projectSpatialFace(camera,paths[0].slice(0,-1),o.type);
   if(vertices.length>=3&&vertices.every(Boolean))fills.append(el('polygon',{points:vertices.map(p=>`${p[0]},${p[1]}`).join(' '),fill:spatialFillColor(o,ink),'fill-opacity':(spatialPlaneType(o.type)?.07:.12)*(o.opacity??1),stroke:'none','data-geometry3d-fill':o.id,'pointer-events':'none'}));
  }
  const solid=resolved.get(o.id);
  if(spatialFillEnabled(o)&&Object.hasOwn(spatialSolidArity,o.type)){
   const faces=solid.faces.map(face=>projectSpatialFace(camera,face.map(i=>solid.vertices[i]),o.type)).filter(face=>face.length>=3);
   faces.sort((a,b)=>a.reduce((s,p)=>s+p[2],0)/a.length-b.reduce((s,p)=>s+p[2],0)/b.length);
   const curved=['cylinder','cone'].includes(o.type)&&o.fillEnabled===true;
   const group=curved?el('g',{opacity:.12*(o.opacity??1),'pointer-events':'none'}):fills;
   for(const face of faces)group.append(el('polygon',{points:face.map(p=>`${p[0]},${p[1]}`).join(' '),fill:spatialFillColor(o,ink),'fill-opacity':curved?1:.12*(o.opacity??1),stroke:'none','data-geometry3d-fill':o.id,'pointer-events':'none'}));
   if(curved)fills.append(group);
  }
  const commands=[];
  for(const path of paths){let previous=null;for(let i=1;i<path.length;i++){
   const [a,b]=camera.projectPrimitive([path[i-1],path[i]]);if(a&&b)for(const [start,end] of visibleSpatialSegments(occluded,a,b)){rememberAnchor(o,start,end);const connected=o.linePattern&&o.linePattern!=='solid'&&previous&&Math.hypot(previous[0]-start[0],previous[1]-start[1])<1e-6;commands.push(`${connected?'':`M${start[0]} ${start[1]}`}L${end[0]} ${end[1]}`);previous=end;}
  }}
  if(commands.length)strokes.append(el('path',{d:commands.join(' '),fill:'none',stroke:color,opacity:o.opacity??1,'stroke-width':width,'stroke-dasharray':spatialDash(o,'none'),'data-geometry3d-outline':o.id,'pointer-events':'none'}));
 }
 // Translucent construction fills are guides, not opaque occluders.
 // Keep all committed construction ink above them, independent of object order.
 svg.append(fills,strokes);
 for(const o of objects)if(!o.hidden&&o.opacity!==0&&spatialMeasurementTool(o.type))drawSpatialMeasurement(svg,o,resolved,camera,occluded,o.color??ink,false,!exporting&&spatialSelectionHas(o.id),labels,exporting);
 const points=objects.map(o=>({o,p:resolved.get(o.id)?.xyz?camera.project(resolved.get(o.id).xyz):null})).filter(h=>h.p&&!h.o.hidden&&h.o.opacity!==0&&!occluded(h.p)).sort((a,b)=>a.p[2]-b.p[2]);
 for(const {o,p} of points){
  const active=!exporting&&spatialSelectionHas(o.id);
  const radius=o.pointSize??4,color=o.color??ink;
  if(active)svg.append(el('circle',{cx:p[0],cy:p[1],r:radius+3,fill:'none',stroke:ink,'stroke-width':1,'pointer-events':'none'}));
  const pointAttrs={opacity:o.opacity??1,'data-geometry3d-point':o.id,'pointer-events':'none'};
  if(o.pointShape==='cross')svg.append(el('path',{...pointAttrs,d:`M${p[0]-radius} ${p[1]-radius}L${p[0]+radius} ${p[1]+radius}M${p[0]-radius} ${p[1]+radius}L${p[0]+radius} ${p[1]-radius}`,stroke:color,'stroke-width':Math.max(1.5,radius*.34),'stroke-linecap':'round',fill:'none'}));
  else svg.append(el('circle',{...pointAttrs,cx:p[0],cy:p[1],r:radius,fill:o.pointShape==='empty'?'transparent':color,...(o.pointShape==='empty'?{stroke:color,'stroke-width':Math.max(1.5,radius*.30)}:{})}));
  appendSpatialLabel(labels,o,p,o.showLabel===false?'':(o.pointLabel??o.name??''),o.pointLabelMode,radius+4,color,exporting,o.pointLabel===undefined);

 }
 for(const o of objects){const anchor=labelAnchors.get(o.id);if(anchor&&!o.hidden)appendSpatialLabel(labels,o,anchor.p,o.displayLabel,o.displayLabelMode,8,o.color??ink,exporting);}
 if(plotResult&&scene.options.showLabels!==false){
  const eligible=new Map(scene.plots.filter(p=>p.displayLabel&&!p.hidden&&p.opacity>0).map(p=>[p.id,p]));
  const anchors=new Map();
  function consider(id,p){
   if(!eligible.has(id)||!p||!visibleSegmentLabelAnchor(p,p,size.w,size.h))return;
   const score=Math.hypot(p[0]-size.w/2,p[1]-size.h/2);
   if(score>=(anchors.get(id)?.score??Infinity)||occluded(p))return;
   anchors.set(id,{p,score});
  }
  for(const f of plotResult.faces)for(const p of f.points)consider(f.plotId,p);
  for(const l of plotResult.lines){consider(l.plotId,l.start);consider(l.plotId,l.end);}
  for(const [id,{p}] of anchors){const o=eligible.get(id);appendSpatialLabel(labels,{...o,id:`plot:${id}`},p,o.displayLabel,o.displayLabelMode??'latex',8,o.color,exporting);}
 }
 // Same label-last contract as 2D; construction previews remain transient overlays.
 settleSpatialLabels(labels);svg.append(labels);
 if(!exporting&&hoverPickId&&uiPrefs.selectionPreview!==false)for(const node of spatialHoverNodes(svg,hoverPickId))node.classList.add('pick-preview');
 if(!exporting&&spatialDraft?.document===doc){
  if(spatialRelationTool(spatialDraft.mode)){
   const target=spatialDraft.hoverId;
   if((!target&&spatialDraft.hoverPlotId===undefined)||objects.length>=1000)return;
   let parameter;try{if(spatialParameterizedTool(spatialDraft.mode))parameter=numericExpression($('geometry3d-parameter').value);}catch{return;}
   const plotCandidates=spatialPlotSectionTool(spatialDraft.mode)?(...args)=>spatialPlotSectionForTool(spatialDraft.mode,...args):spatialPlotIntersectionCandidates;
   const candidates=spatialDraft.plotId!==undefined?plotCandidates(objects,target,spatialDraft.plotId,spatialScalarValues(),doc.scene3d.plots):spatialDraft.hoverPlotId!==undefined?plotCandidates(objects,spatialDraft.refs[0],spatialDraft.hoverPlotId,spatialScalarValues(),doc.scene3d.plots):spatialToolCandidates(objects,spatialDraft.mode,[...spatialDraft.refs,target],parameter,spatialScalarValues(),doc.scene3d.plots);
   if(objects.length+candidates.length>1000||!candidates.length)return;
   const preview=resolveGeometry3D([...objects,...candidates],spatialScalarValues(),null,doc.scene3d.plots);
   const attrs={stroke:ink,fill:'none','stroke-dasharray':'4 3','stroke-width':1.8,'data-geometry3d-relation-preview':'true','pointer-events':'none'};
   for(const o of candidates){
    if(spatialMeasurementTool(o.type)){drawSpatialMeasurement(svg,o,preview,camera,occluded,ink,true);continue;}
    const shape=preview.get(o.id),p=shape?.xyz&&camera.project(shape.xyz);
    if(p&&!occluded(p))svg.append(el('circle',{...attrs,cx:p[0],cy:p[1],r:5}));
    const ends=spatialLineEndpoints(shape,bounds),paths=ends?[ends]:spatialConstructionPaths(o.type,shape,bounds,camera);
    for(const path of paths)for(let i=1;i<path.length;i++){
     const [a,b]=camera.projectPrimitive([path[i-1],path[i]]);
     if(a&&b)for(const [u,v] of visibleSpatialSegments(occluded,a,b))svg.append(el('line',{...attrs,x1:u[0],y1:u[1],x2:v[0],y2:v[1]}));
    }
   }return;
  }
  if(spatialShapeTools.has(spatialDraft.mode)){
   const vertices=spatialDraft.points.map(p=>p.id?resolved.get(p.id)?.xyz:p.xyz);
   if(vertices.some(p=>!p))return;
   for(const v of vertices){const p=camera.project(v);if(p&&!occluded(p))svg.append(el('circle',{cx:p[0],cy:p[1],r:7,fill:'none',stroke:ink,'stroke-dasharray':'3 2','data-geometry3d-draft':'true','pointer-events':'none'}));}
   const hover=spatialDraft.hover;
   const closing=['polygon','spline'].includes(spatialDraft.mode)&&vertices.length>=3&&hover&&vertices[0].every((v,i)=>v===hover[i]);
   const pending=hover&&!closing?[...vertices,hover]:vertices;
   const previewType=spatialDraft.circumsphere?'circumsphere':closing&&spatialDraft.mode==='spline'?'closedSpline':spatialDraft.mode==='triangleCenter'?'triangle':['rectangle','parallelogram','regularPolygon'].includes(spatialDraft.mode)?'polygon':spatialDraft.mode;
   let shape=spatialDraft.circumsphere?spatialCircumsphere(pending):spatialDraft.circleKind?spatialOrientedCircle(pending,spatialDraft.circleKind):['rectangle','parallelogram'].includes(spatialDraft.mode)?spatialQuadrilateral(pending,spatialDraft.mode):spatialDraft.sides!==undefined?spatialRegularPolygon(pending,spatialDraft.sides):resolveSpatialConstruction(previewType,pending);
   if(shape&&spatialDraft.circleRadius){try{const radius=spatialDraft.circleRadius.radius??evaluateAlgebra(spatialDraft.circleRadius.radiusExpr,spatialScalarValues());shape=Number.isFinite(radius)&&radius>0&&radius<1e9?{...shape,radius}:null;}catch{shape=null;}}
   if(shape&&spatialDraft.mode==='triangleCenter'){
    const center=spatialTriangleCenter(pending,'centroid'),p=center&&camera.project(center.xyz);
    if(p&&!occluded(p))svg.append(el('circle',{cx:p[0],cy:p[1],r:4,fill:ink,'data-geometry3d-center-preview':'true','pointer-events':'none'}));
   }
   const paths=shape?spatialConstructionPaths(previewType,shape,bounds,camera):[pending];
   for(const path of paths)for(let i=1;i<path.length;i++){
    const [a,b]=camera.projectPrimitive([path[i-1],path[i]]);if(a&&b)for(const [u,v] of visibleSpatialSegments(occluded,a,b))svg.append(el('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:ink,'stroke-width':1.8,'stroke-dasharray':'4 3','data-geometry3d-shape-preview':'true','pointer-events':'none'}));
   }return;
  }
  const first=spatialDraft.id?resolved.get(spatialDraft.id)?.xyz:spatialDraft.xyz;
  const p=first&&camera.project(first);if(p&&!occluded(p))svg.append(el('circle',{cx:p[0],cy:p[1],r:7,fill:'none',stroke:ink,'stroke-dasharray':'3 2','data-geometry3d-draft':'true','pointer-events':'none'}));
  const target=spatialDraft.hover;if(!first||!target)return;
  if(spatialDraft.mode==='midpoint'){
   const m=camera.project(first.map((v,i)=>(v+target[i])/2));
   if(m&&!occluded(m))svg.append(el('circle',{cx:m[0],cy:m[1],r:4,fill:'none',stroke:ink,'stroke-dasharray':'3 2','data-geometry3d-midpoint-preview':'true','pointer-events':'none'}));
   return;
  }
  const delta=target.map((v,i)=>v-first[i]),length=Math.hypot(...delta);
  if(!length)return;
  const end=spatialDraft.mode==='segment'&&spatialDraft.length!==undefined?first.map((v,i)=>v+delta[i]/length*spatialDraft.length):target;
  const ends=spatialLineEndpoints({a:first,b:end,d:delta.map(v=>v/length),domain:spatialDraft.mode==='line'?'infinite':spatialDraft.mode==='ray'?'ray':'segment'},bounds);
  if(!ends)return;
  const [a,b]=camera.projectPrimitive(ends);if(!a||!b)return;
  for(const [u,v] of visibleSpatialSegments(occluded,a,b))svg.append(el('line',{x1:u[0],y1:u[1],x2:v[0],y2:v[1],stroke:ink,'stroke-width':1.8,'stroke-dasharray':'4 3','data-geometry3d-preview':'true','pointer-events':'none'}));
  const q=camera.project(target);
  if(q&&!occluded(q)&&spatialDraft.mode==='arrow'){const d=spatialArrowHead(a,b,occluded);if(d)svg.append(el('path',{d,stroke:ink,fill:'none','stroke-width':1.8,'data-geometry3d-preview-arrow':'true','pointer-events':'none'}));}
  if(q&&!occluded(q))svg.append(el('circle',{cx:q[0],cy:q[1],r:4,fill:'none',stroke:ink,'data-geometry3d-preview-end':'true','pointer-events':'none'}));
 }

}
function spatialIsLocked(id){return spatialLockedIds(doc.scene3d?.geometry??[],doc.algebra?.sliders??[],doc.scene3d?.plots??[]).has(id);}
function spatialSelectionIds(){
 if(spatialSelected?.document!==doc)return [];
 const live=new Set((doc.scene3d?.geometry??[]).map(o=>o.id));
 return (spatialSelected.ids??[spatialSelected.id]).filter(id=>live.has(id));
}
function spatialSelectionHas(id){return spatialSelected?.document===doc&&(spatialSelected.ids??[spatialSelected.id]).includes(id);}
function setSpatialSelection(ids,{plots=[],sliders=[]}={}){
 const unique=[...new Set(ids)];spatialSelected=unique.length?{document:doc,id:unique.at(-1),ids:unique}:null;
 setSelectedPlots(plots);setSliderSelection(sliders);render3DList();renderProperties();scheduleRender();
}
function mixedSpatialSelection(){
 const plots=liveSelectedPlots().length,geometry=spatialSelectionIds().length,sliders=liveSelectedSliders().length;
 // Pure multi-geometry selection has its own rigid group-drag semantics.
 return plots>1||sliders>1||(plots>0&&geometry>0)||(sliders>0&&plots+geometry>0);
}
function spatialGeometryPlotKeys(){return [...spatialSelectionIds().map(id=>spatialSelectionKey('geometry',id)),...liveSelectedPlots().map(id=>spatialSelectionKey('plot',id)),...liveSelectedSliders().map(id=>spatialSelectionKey('slider',id))];}
function toggleSpatialEntry(kind,id){
 const inventory=spatialSelectionInventory(doc),key=spatialSelectionKey(kind,id);
 if(!inventory.has(key))return;
 const prior=spatialGeometryPlotKeys();
 const next=spatialSelectionTransition(doc,prior,key,'toggle').map(k=>inventory.get(k));
 const ids=next.filter(e=>e.kind==='geometry').map(e=>e.id);
 spatialSelected=ids.length?{document:doc,id:ids.at(-1),ids}:null;
 setSelectedPlots(next.filter(e=>e.kind==='plot').map(e=>e.id));setSliderSelection(next.filter(e=>e.kind==='slider').map(e=>e.id));
 render3DList();renderProperties();scheduleRender();
}
function toggleSpatialSelection(id){toggleSpatialEntry('geometry',id);}
// Single selection remains exclusive; additive geometry/plot selection is guarded.
function selectSpatialEntry(kind,id){
 const inventory=spatialSelectionInventory(doc);
 const keys=id==null?[]:spatialSelectionTransition(doc,[],spatialSelectionKey(kind,id),'replace');
 if(id!=null&&!keys.length)return false;
 const entry=inventory.get(keys[0]);
 spatialSelected=entry?.kind==='geometry'?{document:doc,id:entry.id,ids:[entry.id]}:null;
 setSelectedPlots(entry?.kind==='plot'?[entry.id]:[]);
 setSliderSelection(entry?.kind==='slider'?[entry.id]:[]);
 selected=null;selectedIds.clear();render3DList();renderProperties();scheduleRender();return true;
}
function selectSpatial(id){return selectSpatialEntry('geometry',id);}

function spatialPlane(){return constructionPlane($('geometry3d-plane').value,numericExpression($('geometry3d-offset').value));}
// Snap only the two free coordinates; the plane offset is an exact constraint.
function snapSpatialPlanePoint(xyz,plane){
 if(!xyz)return null;
 const axis=plane.normal.indexOf(1),free=[0,1,2].filter(i=>i!==axis),values=snapPoint(free.map(i=>xyz[i]),effectiveSnapSettings()),result=[...xyz];
 free.forEach((i,j)=>result[i]=values[j]);result[axis]=plane.origin[axis];
 return result;
}
function snapSpatialAnchor(raw,plane,camera,moving=[]){
 if(!raw)return null;
 const objects=doc.scene3d.geometry??[],excluded=spatialSnapExclusions(objects,moving),resolved=resolveCommittedSpatial(objects),candidates=[];
 if(doc.settings.snapAnchors)for(const o of objects)if(!excluded.has(o.id)&&!o.hidden&&o.opacity!==0){const xyz=resolved.get(o.id)?.xyz;if(xyz)candidates.push(xyz);}
 const occluded=currentSpatialOcclusion(),anchor=nearestSpatialSnap(raw,plane,camera,candidates,occluded);
 if(anchor)return anchor;
 candidates.length=0;
 if(doc.settings.snapObjects){
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  for(const o of objects){if(excluded.has(o.id)||o.hidden||o.opacity===0)continue;
   const shape=resolved.get(o.id);if(!shape)continue;
   if(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle','sphere','circumsphere'].includes(o.type)){candidates.push(...spatialRoundSnap(raw,plane,shape));continue;}
   const ends=spatialLineEndpoints(shape,bounds);
   const paths=ends?[ends]:['triangle','polygon','tetrahedron','cuboid','prism','pyramid','polytope','regularSolid'].includes(o.type)?spatialConstructionPaths(o.type,shape,bounds,camera):[];
   for(const path of paths)for(let i=1;i<path.length;i++)candidates.push(...spatialEdgeSnap(raw,plane,path[i-1],path[i]));
  }
 }
 return nearestSpatialSnap(raw,plane,camera,candidates,occluded)??snapSpatialPlanePoint(raw,plane);
}
function spatialPlanePick(camera,x,y,plane){return snapSpatialAnchor(pointOnConstructionPlane(camera,x,y,plane),plane,camera);}
// Editor-only placement feedback, independent of scene rendering and history.
let spatialPlacementPointer=null;
function clearSpatialPlacement(){spatialPlacementPointer=null;$('drawing').querySelector('[data-spatial-placement]')?.remove();}
function paintSpatialPlacement(svg=$('drawing')){
 svg.querySelector('[data-spatial-placement]')?.remove();
 const mode=$('geometry3d-tool').value;
 if(!in3D()||autoOrbit||cameraDrag||pinch||spatialGesture||!(mode==='point'||spatialLinearTools.has(mode)||spatialShapeTools.has(mode))||spatialInteractionFramePending())return;
 let plane;try{plane=spatialPlane();}catch{return;}
 const scene=doc.scene3d,camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene),axis=plane.normal.indexOf(1),free=[0,1,2].filter(i=>i!==axis),axes=['x','y','z'];
 const corners=[[0,0],[1,0],[1,1],[0,1]].map(bits=>{const p=[...plane.origin];free.forEach((i,j)=>p[i]=bounds[axes[i]+(bits[j]?'Max':'Min')]);return p;});
 const ink=isBlackCanvas()?'#ffffff':'#000000',g=el('g',{'data-spatial-placement':'true','pointer-events':'none','aria-hidden':'true'});
 for(let i=0;i<4;i++){const [a,b]=camera.projectPrimitive([corners[i],corners[(i+1)%4]]);if(a&&b)g.append(el('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:ink,'stroke-width':1,'stroke-opacity':.28,'stroke-dasharray':'5 4'}));}
 const pointer=spatialPlacementPointer;
 if(pointer?.document===doc&&pointer.mode===mode&&pointer.key===spatialProjectionKey(scene)){
  const [x,y]=pointer.xy,hit=pickSpatialPoint(scene.geometry||[],camera,x,y),xyz=hit?.xyz??spatialPlanePick(camera,x,y,plane),p=xyz&&camera.project(xyz);
  if(p&&p[0]>=0&&p[0]<=size.w&&p[1]>=0&&p[1]<=size.h){
   g.append(el('circle',{cx:p[0],cy:p[1],r:6,stroke:ink,fill:'none','stroke-width':1.5,'data-spatial-placement-point':JSON.stringify(xyz)}));
   const label=`(${xyz.map(v=>Number(v.toPrecision(6))).join(', ')})`,right=p[0]+12+label.length*7<size.w;
   g.append(el('text',{x:p[0]+(right?12:-12),y:Math.max(14,Math.min(size.h-5,p[1]-10)),'text-anchor':right?'start':'end','font-size':12,fill:ink,stroke:isBlackCanvas()?'#000':'#fff','stroke-width':3,'paint-order':'stroke','data-spatial-placement-coordinates':'true'},label));
  }
 }
 svg.append(g);
}
function previewSpatialPlacement(e){
 const mode=$('geometry3d-tool').value;
 if(e.pointerType==='touch'||!e.isPrimary||cameraDrag||spatialGesture||pinch){clearSpatialPlacement();return;}
 spatialPlacementPointer={document:doc,mode,key:spatialProjectionKey(doc.scene3d),xy:xyEvent(e)};paintSpatialPlacement();
}
function newSpatialAppearance(o){
 const settings=doc.settings;
 const name=o.name??spatialAutomaticName(o.type,Number(o.id.slice(1)),settings.namingConvention);
 if(!o.name&&(doc.scene3d.geometry??[]).some(item=>item.id!==o.id&&(item.name??item.id).toLowerCase()===name.toLowerCase()))throw Error('Name already in use: '+name);
 const point=spatialPointType(o.type);
 const label=point&&o.pointLabel===undefined&&(o.pointLabelMode??'latex')==='latex'?{pointLabel:newPointLabel((doc.scene3d.geometry??[]).filter(item=>item.id!==o.id),o.name)}:{};
 const display=spatialMeasurementTool(o.type)&&o.displayLabel===undefined&&(o.displayLabelMode??'latex')==='latex'?newGeometryLabel((doc.scene3d.geometry??[]).filter(item=>item.id!==o.id),o.type,o.name):undefined;
 return {...(display===undefined?{}:{displayLabel:display}),...(point?{pointLabelMode:'latex'}:{displayLabelMode:'latex'}),...o,...label,name,color:o.color??settings.stroke,...(spatialFillable(o.type)?{fillColor:o.fillColor??settings.fill,fillEnabled:o.fillEnabled??(['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle','sphere','circumsphere'].includes(o.type)?defaultFillForType(settings,'circle'):o.type==='polygon'?defaultFillForType(settings,'polygon'):spatialFillEnabled(o))}:{}),opacity:o.opacity??Number(settings.opacity),...(spatialPointType(o.type)?{pointSize:o.pointSize??Number(settings.pointSize)}:{lineWidth:o.lineWidth??Number(settings.width)})};
}
function commitSpatialShape(radius=null){
 const draft=spatialDraft;if(draft?.document!==doc||!spatialShapeTools.has(draft.mode))return false;
 const objects=doc.scene3d.geometry||[],resolved=resolveCommittedSpatial(objects);
 const points=draft.points.map(p=>p.id?resolved.get(p.id)?.xyz:p.xyz);
 if(radius===null?!(draft.circumsphere?spatialCircumsphere(points):draft.circleKind?spatialOrientedCircle(points,draft.circleKind):['rectangle','parallelogram'].includes(draft.mode)?spatialQuadrilateral(points,draft.mode):draft.sides!==undefined?spatialRegularPolygon(points,draft.sides):resolveSpatialConstruction(draft.mode==='triangleCenter'?'triangle':draft.mode,points)):draft.mode!=='sphere'||points.length!==1||!points[0]){notice(points.some(p=>!p)?'A defining point is unavailable.':draft.circumsphere&&points.length===4?'Choose four well-separated, noncoplanar points.':radius===null&&points.length===3&&['triangle','triangleCenter','plane','circle','rectangle','parallelogram','circularArc','ellipse','parabola'].includes(draft.mode)&&!draft.circleRadius&&!draft.sides&&!resolveSpatialConstruction('plane',points)?'Choose three noncollinear points.':radius===null&&draft.mode==='sphere'&&points.length===2&&points[0].every((v,i)=>v===points[1][i])?'Construction requires distinct points.':'Choose a valid spatial construction.');return false;}
 if(objects.length+1+draft.points.filter(p=>!p.id).length>1000){notice('Spatial geometry limit reached.');return false;}
 spatialDraft=null;
 const ok=update(()=>{const items=doc.scene3d.geometry??=[];
  const add=o=>{let n=1;while(items.some(item=>item.id===`g${n}`))n++;const id=`g${n}`;items.push(newSpatialAppearance({id,...o}));return id;};
  const refs=draft.points.map(p=>p.id??add({type:'point',xyz:p.xyz}));
  const id=add({type:draft.circumsphere?'circumsphere':['rectangle','parallelogram','regularPolygon'].includes(draft.mode)?'polygon':draft.mode,refs,...(['rectangle','parallelogram'].includes(draft.mode)?{polygonKind:draft.mode}:{}),...(draft.sides===undefined?{}:{sides:draft.sides}),...(draft.mode==='triangleCenter'?{centerKind:'centroid'}:{}),...(draft.circleKind?{circleKind:draft.circleKind,...draft.circleRadius}:{}),...(radius===null?{}:radius)});spatialSelected={document:doc,id};setSelectedPlots([]);setSliderSelection([]);
 });
 if(ok)afterOneConstruction();return ok;
}
const spatialPlaneType=t=>['plane','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane','plotTangentPlane'].includes(t);
const spatialSphereType=t=>['sphere','circumsphere'].includes(t);
const constraintParent=o=>['angleBisector','circumsphere','parallelPlane','perpendicularPlane','tangentPlane','bisectorPlane','plotTangentPlane','segment','line','ray','arrow','plane','circle','sphere','parallelThrough','perpendicularThrough','normalPlane','plotTangent','plotNormal','planeIntersection','planeSphereCircle','sphereSphereCircle','plotSectionCircle','plotSectionSegment'].includes(o.type);
function spatialPointerConstraint(objects,parent,camera,x,y,previous,frameNormal){
 const resolved=resolveCommittedSpatial(objects),shape=resolved.get(parent.id),points=shape?.definingPoints??parent.refs.map(id=>resolved.get(id)?.xyz);
 return spatialConstraintFromRay(parent.type,shape,points,camera.screenRay(x,y),previous,false,frameNormal);
}
// Interior hits are valid only on the displayed plane patch or actual sphere.
function pickSpatialConstraintInterior(objects,camera,bounds,x,y,eligible=()=>true,all=false){
 const resolved=resolveCommittedSpatial(objects),ray=camera.screenRay(x,y),occluded=currentSpatialOcclusion(),hits=[];
 for(const parent of objects){
  if(parent.hidden||parent.opacity===0||!eligible(parent)||!spatialPlaneType(parent.type)&&!spatialSphereType(parent.type))continue;
  const shape=resolved.get(parent.id),points=shape?.definingPoints??parent.refs.map(id=>resolved.get(id)?.xyz);
  const frameNormal=spatialConstraintFrame(parent.type,shape),parameters=spatialConstraintFromRay(parent.type,shape,points,ray,undefined,true,frameNormal);
  const xyz=parameters&&resolveSpatialConstraint(parent.type,shape,points,parameters,frameNormal)?.xyz;
  if(!xyz)continue;
  if(spatialPlaneType(parent.type)&&(!spatialConstructionPaths('plane',shape,bounds,camera).length||xyz.some((v,i)=>v<bounds['xyz'[i]+'Min']-1e-9||v>bounds['xyz'[i]+'Max']+1e-9)))continue;
  const p=camera.project(xyz);if(p&&!occluded(p))hits.push({parent,parameters,frameNormal,depth:p[2]});
 }
 hits.sort((a,b)=>b.depth-a.depth);return all?hits:hits[0];
}
// Filled faces participate in whole-object picking, not point constraints.
function pickSpatialSurface(objects,camera,bounds,x,y,eligible=()=>true,all=false){
 const hits=[],resolved=resolveCommittedSpatial(objects),occluded=currentSpatialOcclusion();
 const analytic=pickSpatialConstraintInterior(objects,camera,bounds,x,y,eligible,true);
 for(const h of analytic)hits.push({o:h.parent,depth:h.depth});
 for(const o of objects){
  if(o.hidden||o.opacity===0||!eligible(o))continue;
  const shape=resolved.get(o.id);if(!shape)continue;
  const faces=Object.hasOwn(spatialSolidArity,o.type)?shape.faces.map(face=>face.map(i=>shape.vertices[i])):['triangle','polygon','crossSection'].includes(o.type)?[shape.vertices]:[];
  for(const face of faces){
   const projected=projectSpatialFace(camera,face,o.type);if(projected.length<3)continue;
   const p=projectedFaceHit(projected,x,y,camera.perspectiveMode);
   if(p&&!occluded(p))hits.push({o,depth:p[2]});
  }
 }
 hits.sort((a,b)=>b.depth-a.depth);return all?hits.map(h=>h.o):hits[0]?.o;
}
const spatialPlotSectionTool=mode=>['intersectionCurve','plotSectionSegment','plotSectionCircle'].includes(mode);
const spatialPlotIntersectionTool=mode=>['intersectionPoints','intersectionCurve','linePlotIntersection','plotSectionSegment','plotSectionCircle'].includes(mode);
const explicitPlotIntersectionTool=mode=>['linePlotIntersection','plotSectionSegment','plotSectionCircle'].includes(mode);
const spatialPlotSectionForTool=(mode,objects,parent,plot,values,plots)=>spatialPlotSectionCandidates(objects,parent,plot,values,plots).filter(o=>mode==='intersectionCurve'||o.type===mode);
const spatialPlotIntersectionParent=(mode,type)=>spatialPlotIntersectionTool(mode)&&spatialRelationAccepts(spatialPlotSectionTool(mode)?'plotSectionSegment':'linePlotIntersection',0,type);
function pickSpatialIntersectionPlot(mode,objects,refs,x,y){
 if(!spatialPlotIntersectionTool(mode)||refs.length>1||refs.length===1&&!spatialPlotIntersectionParent(mode,objects.find(o=>o.id===refs[0])?.type))return;
 const values=spatialScalarValues(),plots=doc.scene3d.plots;
 return pickSpatialPlots(x,y).map(h=>plots.find(p=>p.id===h.id)).find(p=>{const c=p&&recognizeSpatialPlotCarrier(p,values);return c&&(!spatialPlotSectionTool(mode)||(mode==='plotSectionSegment'?c.kind==='plane':mode==='plotSectionCircle'?c.kind==='sphere':['plane','sphere'].includes(c.kind)));});
}
function pickSpatialRelationReference(objects,camera,bounds,x,y,mode,refs=[],plotId){
 const eligible=o=>!refs.includes(o.id)&&(plotId!==undefined?spatialPlotIntersectionParent(mode,o.type):spatialToolAccepts(mode,refs.map(id=>objects.find(p=>p.id===id)?.type),o.type));
 // An explicit hit on an incompatible line or point must not select a surface behind it.
 if(mode==='intersectionPoints'||mode==='intersectionCurve'){
  const available=o=>!refs.includes(o.id);
  const direct=pickSpatialPoint(objects,camera,x,y,available)??pickSpatialLinear(objects,camera,bounds,x,y,available);
  if(direct)return eligible(direct)?direct:undefined;
 }
 return pickSpatialPoint(objects,camera,x,y,eligible)??pickSpatialLinear(objects,camera,bounds,x,y,eligible)??pickSpatialSurface(objects,camera,bounds,x,y,eligible);
}
// Use the planar window/crossing contract with visible projected geometry bounds.
function spatialMarqueeBounds(){
 const svg=$('drawing'),frame=svg.getBoundingClientRect(),rects=new Map(),live=new Map((doc.scene3d.geometry??[]).map(o=>[o.id,o]));
 const attrs=['point','linear','outline','fill','arrow','measurement'];
 for(const node of svg.querySelectorAll(attrs.map(a=>`[data-geometry3d-${a}]`).join(','))){
  const id=attrs.map(a=>node.getAttribute(`data-geometry3d-${a}`)).find(Boolean),o=live.get(id);
  if(!o||o.hidden||o.opacity===0)continue;
  const b=node.getBoundingClientRect();if(!b.width&&!b.height)continue;
  const r={left:Math.max(0,b.left-frame.left),top:Math.max(0,b.top-frame.top),right:Math.min(frame.width,b.right-frame.left),bottom:Math.min(frame.height,b.bottom-frame.top)};
  if(r.left>r.right||r.top>r.bottom)continue;
  const old=rects.get(id);rects.set(id,old?{left:Math.min(old.left,r.left),top:Math.min(old.top,r.top),right:Math.max(old.right,r.right),bottom:Math.max(old.bottom,r.bottom)}:r);
 }return rects;
}
function paintSpatialMarquee(svg){
 svg.querySelector('[data-spatial-marquee]')?.remove();
 const g=spatialGesture;if(!g?.marquee||g.document!==doc)return;
 const [x,y]=g.screenStart,[u,v]=g.end;
 svg.append(el('rect',{class:'selection-marquee','data-spatial-marquee':'true',x:Math.min(x,u),y:Math.min(y,v),width:Math.abs(u-x),height:Math.abs(v-y),'pointer-events':'none'}));
}
function startSpatialGesture(e,x,y){
 const mode=$('geometry3d-tool').value;if(mode==='camera')return false;
 // A retained plot frame can show geometry from a different camera or document.
 // Never interpret a click through a stale depth buffer. Camera navigation remains available.
 if(spatialInteractionFramePending()){notice('Wait for the current 3D view before selecting geometry.');return true;}
 $('drawing').focus();
 const camera=spatialCamera(doc.scene3d),objects=doc.scene3d.geometry||[];
 const cycle=mode==='select'&&(e.ctrlKey||e.metaKey);
 const hit=cycle?null:pickSpatialPoint(objects,camera,x,y,()=>true,mode==='select'?{id:spatialSelected?.document===doc?spatialSelected.id:null,cycle}:null);
 if(cycle||(mode==='select'&&e.pointerType==='touch')){
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  const candidates=[...pickSpatialPoint(objects,camera,x,y,()=>true,null,true),pickSpatialMeasurementLabel(objects,x,y),...pickSpatialLinear(objects,camera,bounds,x,y,()=>true,true),...pickSpatialSurface(objects,camera,bounds,x,y,()=>true,true)].filter(Boolean);
  const ids=[...new Set([...candidates.map(o=>spatialSelectionKey('geometry',o.id)),...pickSpatialPlots(x,y).map(o=>spatialSelectionKey('plot',o.id))])],from=spatialGeometryPlotKeys().at(-1),next=cycleSelection(ids,from);
  if(cycle&&next){selectSpatialCandidate(next);return true;}
  if(!cycle&&ids.length>1)spatialTouchHold={pointerId:e.pointerId,document:doc,ids,from,x,y,at:performance.now(),moved:false};
 }
 if(mode==='select'&&!cycle&&!e.shiftKey){
  const target=pickSpatialLabel(objects,x,y);
  if(target){selectSpatial(target.id);if(spatialIsLocked(target.id))return true;
   spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,id:target.id,label:true,original:target.labelOffset??JSON.parse(Array.from($('drawing').querySelectorAll('[data-geometry3d-label]')).find(n=>n.getAttribute('data-geometry3d-label')===target.id)?.getAttribute('data-auto-label-offset')??'[0,0]'),screenStart:[x,y]};
   try{$('drawing').setPointerCapture(e.pointerId);}catch{}return true;
  }
 }

 if(spatialRelationTool(mode)){
  const refs=spatialDraft?.document===doc&&spatialDraft.mode===mode?spatialDraft.refs:[];
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  const draft=spatialDraft?.document===doc&&spatialDraft.mode===mode?spatialDraft:null;
  const chosen=pickSpatialRelationReference(objects,camera,bounds,x,y,mode,refs,draft?.plotId);
  if(spatialPlotIntersectionTool(mode)){
   const values=spatialScalarValues(),plots=doc.scene3d.plots;
   const eligibleLine=o=>spatialPlotIntersectionParent(mode,o?.type);
   const plot=draft?.plotId===undefined&&!chosen?pickSpatialIntersectionPlot(mode,objects,refs,x,y):null;
   if(plot&&!refs.length){spatialDraft={document:doc,mode,refs:[],plotId:plot.id};selectSpatialEntry('plot',plot.id);return true;}
   const lineId=draft?.plotId!==undefined?(eligibleLine(chosen)?chosen.id:null):refs.length===1&&eligibleLine(objects.find(o=>o.id===refs[0]))?refs[0]:null;
   const plotId=draft?.plotId??plot?.id;
   if(draft?.plotId!==undefined||plotId!==undefined&&refs.length){
    if(!lineId||plotId===undefined){notice('Select a visible object of the type required by this tool.');return true;}
    const candidates=(spatialPlotSectionTool(mode)?(...args)=>spatialPlotSectionForTool(mode,...args):spatialPlotIntersectionCandidates)(objects,lineId,plotId,values,plots);
    if(!candidates.length){notice('Cannot construct from these objects. Try different positions or objects.');return true;}
    if(objects.length+candidates.length>1000){notice('Spatial geometry limit reached.');return true;}
    spatialDraft=null;
    if(update(()=>{for(const candidate of candidates)objects.push(newSpatialAppearance(candidate));spatialSelected={document:doc,id:candidates.at(-1).id};setSelectedPlots([]);setSliderSelection([]);}))afterOneConstruction();return true;
   }
  }
  if(!chosen){notice('Select a visible object of the type required by this tool.');return true;}
  if(explicitPlotIntersectionTool(mode)){if(!refs.length) {spatialDraft={document:doc,mode,refs:[chosen.id]};selectSpatial(chosen.id);}else notice('Select a visible object of the type required by this tool.');return true;}
  const next=[...refs,chosen.id];
  if(next.length<spatialToolArity(mode,objects.find(o=>o.id===next[0])?.type)){spatialDraft={document:doc,mode,refs:next};selectSpatial(chosen.id);return true;}
  let parameter;try{if(spatialParameterizedTool(mode))parameter=numericExpression($('geometry3d-parameter').value);}catch(error){notice(error.message);return true;}
  const candidates=spatialToolCandidates(objects,mode,next,parameter,spatialScalarValues(),doc.scene3d.plots);
  if(!candidates.length){notice('Cannot construct from these objects. Try different positions or objects.');return true;}
  if(objects.length+candidates.length>1000){notice('Spatial geometry limit reached.');return true;}
  spatialDraft=null;
  if(update(()=>{for(const candidate of candidates)objects.push(newSpatialAppearance(candidate));spatialSelected={document:doc,id:candidates.at(-1).id};setSelectedPlots([]);setSliderSelection([]);}))afterOneConstruction();return true;
 }
 if(mode==='pointOnObject'||mode==='pointOnPlot'){
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  let parent=mode==='pointOnPlot'?null:pickSpatialLinear(objects,camera,bounds,x,y,constraintParent);
  let frameNormal=parent&&spatialConstraintFrame(parent.type,resolveCommittedSpatial(objects).get(parent.id));
  let parameters=parent&&spatialPointerConstraint(objects,parent,camera,x,y,undefined,frameNormal);
  if(!parameters&&mode!=='pointOnPlot'){const interior=pickSpatialConstraintInterior(objects,camera,bounds,x,y);parent=interior?.parent;parameters=interior?.parameters;frameNormal=interior?.frameNormal;}
  let plotParent=null;
  if(!parameters){for(const hit of pickSpatialPlots(x,y)){const plot=doc.scene3d.plots.find(p=>p.id===hit.id);if(!spatialPlotPointRanges(plot))continue;const found=findSpatialPlotParameters(plot,spatialScalarValues(),camera,[x,y],{depth:hit.depth,occluded:currentSpatialOcclusion()});if(found){parameters=found;plotParent=plot;break;}}}
  if(!parameters){notice('Rotate the 3D view so the object is visible and not edge-on, then select it.');return true;}
  if(objects.length>=1000){notice('Spatial geometry limit reached.');return true;}
  if(update(()=>{let n=1;while(objects.some(o=>o.id===`g${n}`))n++;const id=`g${n}`;
   (doc.scene3d.geometry??=objects).push(newSpatialAppearance(plotParent?{id,type:'pointOnPlot',plotId:plotParent.id,parameters}:{id,type:'pointOnObject',refs:[parent.id],parameters,...(frameNormal?{frameNormal}:{})}));spatialSelected={document:doc,id};setSelectedPlots([]);setSliderSelection([]);}))afterOneConstruction();return true;
 }
 if(mode==='select'){
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  const target=hit??pickSpatialMeasurementLabel(objects,x,y)??pickSpatialLinear(objects,camera,bounds,x,y)??pickSpatialSurface(objects,camera,bounds,x,y);
  if(e.shiftKey){if(target){toggleSpatialSelection(target.id);return true;}const plot=pickSpatialPlots(x,y)[0];if(plot){toggleSpatialEntry('plot',plot.id);return true;}
   spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,marquee:true,screenStart:[x,y],end:[x,y]};
   try{$('drawing').setPointerCapture(e.pointerId);}catch{}return true;}

  const ids=spatialSelectionIds();
  if(!mixedSpatialSelection()&&target&&ids.length>1&&ids.includes(target.id)){
   const plan=spatialGroupTranslationPlan(objects,ids,doc.algebra?.sliders??[]);if(!plan)return true;
   const anchor=plan.values().next().value,name=$('geometry3d-plane').value,plane=constructionPlane(name,anchor[name==='XY'?2:name==='XZ'?1:0]);
   const start=pointOnConstructionPlane(camera,x,y,plane);if(!start)return true;
   spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,id:target.id,ids,camera,plane,start,screenStart:[x,y],whole:true,plan,original:anchor};
   try{$('drawing').setPointerCapture(e.pointerId);}catch{}return true;
  }
 }
 if(mode==='select'&&hit&&spatialIsLocked(hit.id)){selectSpatial(hit.id);return true;}
 if(mode==='select'&&['pointOnObject','pointOnPlot'].includes(hit?.type)){
  selectSpatial(hit.id);spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,id:hit.id,camera,constrained:true,original:hit.parameters,screenStart:[x,y]};
  try{$('drawing').setPointerCapture(e.pointerId);}catch{}return true;
 }
 // Selection uses existing geometry, not the offset for creating new points.
 if(mode==='select'&&!hit){
  const bounds=doc.scene3d.options.fixRegion===true?doc.scene3d.options.fixedBounds:scene3DBounds(doc.scene3d);
  const target=pickSpatialMeasurementLabel(objects,x,y)??pickSpatialLinear(objects,camera,bounds,x,y)??pickSpatialSurface(objects,camera,bounds,x,y);
  if(!target){const curve=pickSpatialPlots(x,y)[0];if(curve){selectSpatialEntry('plot',curve.id);return true;}}
  if(!target&&e.pointerType==='touch')return false; // Defer clearing selection until a tap or quick orbit is distinguished from a hold.
  selectSpatial(target?.id);if(!target)return false;
  const plan=spatialTranslationPlan(objects,target.id,doc.algebra?.sliders??[]);if(!plan)return true;
  const anchor=plan.values().next().value,name=$('geometry3d-plane').value,plane=constructionPlane(name,anchor[name==='XY'?2:name==='XZ'?1:0]);
  const start=pointOnConstructionPlane(camera,x,y,plane);if(!start)return true;
  spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,id:target.id,camera,plane,start,screenStart:[x,y],whole:true,plan,original:anchor};
  try{$('drawing').setPointerCapture(e.pointerId);}catch{}return true;
 }
 if(mode==='select'&&(hit.type!=='point'||hit.xyzExpr)){selectSpatial(hit.id);return true;}
 let plane;try{const name=$('geometry3d-plane').value;plane=mode==='select'?constructionPlane(name,hit.xyz[name==='XY'?2:name==='XZ'?1:0]):spatialPlane();}catch(error){notice(error.message);return true;}

 if(spatialShapeTools.has(mode)){
  const xyz=hit?.xyz||spatialPlanePick(camera,x,y,plane);
  if(!xyz){notice('Construction plane is edge-on or outside the camera.');return true;}
  if(spatialDraft?.document!==doc||spatialDraft.mode!==mode)spatialDraft={document:doc,mode,points:[]};
  if(mode==='regularPolygon'&&spatialDraft.sides===undefined){const text=localizedPrompt('Number of polygon sides (3–100):','6');if(text===null){spatialDraft=null;return true;}const sides=Number(text);if(!Number.isInteger(sides)||sides<3||sides>100){notice('Regular polygon sides must be 3–100.');spatialDraft=null;return true;}spatialDraft.sides=sides;}
  const points=spatialDraft.points,resolved=resolveCommittedSpatial(objects);
  const same=p=>(p.id&&p.id===hit?.id)||(p.id?resolved.get(p.id)?.xyz:p.xyz)?.every((v,i)=>v===xyz[i]);
  if(mode==='spline'&&points.length>=3&&same(points[0])){spatialDraft.mode='closedSpline';if(!commitSpatialShape()&&spatialDraft)spatialDraft.mode='spline';return true;}
  if(mode==='polygon'&&points.length>=3&&same(points[0])){commitSpatialShape();return true;}
  if(points.some(same)){notice('Choose a distinct point.');return true;}
  if(points.length>=(mode==='polytope'?64:128)){notice(mode==='polytope'?'Polytope point limit reached.':'Polygon vertex limit reached.');return true;}
  points.push({id:hit?.id,xyz:[...xyz]});spatialDraft.hover=null;
  if((spatialDraft.sides!==undefined||!['polygon','polytope','polyline','spline','closedSpline'].includes(mode))&&points.length===(spatialSolidArity[mode]??(mode==='sphere'?(spatialDraft.circumsphere?4:2):mode==='bezier'?4:3))){
   if(!commitSpatialShape()&&spatialDraft)points.pop();
  }scheduleRender();return true;
 }
 if(spatialLinearTools.has(mode)){
  const xyz=hit?.xyz||spatialPlanePick(camera,x,y,plane);
  if(!xyz){notice('Construction plane is edge-on or outside the camera.');return true;}
  const endpoint={id:hit?.id,xyz:[...xyz]};
  if(spatialDraft?.document!==doc||spatialDraft.mode!==mode){spatialDraft={document:doc,mode,...endpoint};scheduleRender();return true;}
  const first=spatialDraft;
  if((first.id&&first.id===endpoint.id)||first.xyz.every((v,i)=>v===xyz[i])){notice('Choose a distinct second point.');return true;}
  if(objects.length+1+Number(!first.id)+Number(!endpoint.id)>1000){notice('Spatial geometry limit reached.');return true;}
  spatialDraft=null;
  if(update(()=>{const items=doc.scene3d.geometry??=[];
   const add=(o)=>{let n=1;while(items.some(item=>item.id===`g${n}`))n++;const id=`g${n}`;items.push(newSpatialAppearance({id,...o}));return id;};
   const ref=p=>p.id&&items.some(o=>o.id===p.id)?p.id:add({type:'point',xyz:p.xyz});
   const id=add({type:mode,refs:[ref(first),ref(endpoint)],...(mode==='midpoint'?first.division??{}:{}),...(mode==='segment'&&first.length!==undefined?{length:first.length}:{})});spatialSelected={document:doc,id};setSelectedPlots([]);setSliderSelection([]);
  }))afterOneConstruction();return true;
 }
 if(hit&&(mode==='point'||hit.type!=='point')){selectSpatial(hit.id);return true;}

 if(hit){const axis=plane.normal.indexOf(1);plane=constructionPlane($('geometry3d-plane').value,hit.xyz[axis]);}
 const start=pointOnConstructionPlane(camera,x,y,plane);if(!start){notice('Construction plane is edge-on or outside the camera.');return true;}
 selectSpatial(hit?.id);
 spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode,id:hit?.id,camera,plane,start,screenStart:[x,y],original:hit?.xyz,preview:hit?.xyz};
 try{$('drawing').setPointerCapture(e.pointerId);}catch{}scheduleRender();return true;
}
// Modifiers are evaluated identically for the preview and the committed Move.
function spatialDragAnchor(g,p,e){
 const raw=g.original.map((v,i)=>v+p[i]-g.start[i]);
 if(e.shiftKey){
  const axes=[0,1,2].filter(i=>!g.plane.normal[i]);
  const axis=axes.reduce((a,b)=>Math.abs(raw[a]-g.original[a])>=Math.abs(raw[b]-g.original[b])?a:b);
  return g.original.map((v,i)=>i===axis?raw[i]:v);
 }
 if(e.altKey)return raw;
 return snapSpatialAnchor(raw,g.plane,g.camera,g.whole?[...g.plan.keys()]:[g.id]);
}
function moveSpatialGesture(e){
 const g=spatialGesture;if(!g||g.pointerId!==e.pointerId)return false;
 if(g.document!==doc||g.scene!==doc.scene3d){spatialGesture=null;return true;}
 if(g.marquee){g.end=xyEvent(e);paintSpatialMarquee($('drawing'));return true;}
 if(g.mode==='select'&&!g.moved){const [x,y]=xyEvent(e);if(Math.hypot(x-g.screenStart[0],y-g.screenStart[1])<=3)return true;g.moved=true;}
 if(g.label){g.preview=labelDragOffset(...g.original,g.screenStart,xyEvent(e));scheduleRender();return true;}
 if(g.constrained){const objects=doc.scene3d.geometry,o=objects.find(o=>o.id===g.id),parent=objects.find(p=>p.id===o?.refs?.[0]);
  if(o?.type==='pointOnPlot'){const plot=doc.scene3d.plots.find(p=>p.id===o.plotId),p=findSpatialPlotParameters(plot,spatialScalarValues(),g.camera,xyEvent(e),{previous:g.preview||g.original,tolerance:16,occluded:currentSpatialOcclusion()});if(p){g.preview=p;scheduleRender();}return true;}
  if(parent){const p=spatialPointerConstraint(objects,parent,g.camera,...xyEvent(e),g.preview||g.original,o.frameNormal);if(p){g.preview=p;scheduleRender();}}return true;}
 const p=pointOnConstructionPlane(g.camera,...xyEvent(e),g.plane);
 if(p&&g.whole){const anchor=spatialDragAnchor(g,p,e);g.preview=spatialTranslatedPoints(g.plan,anchor.map((v,i)=>v-g.original[i]));scheduleRender();return true;}
 if(p&&g.original){g.preview=spatialDragAnchor(g,p,e);scheduleRender();}
 return true;
}
function finishSpatialGesture(e){
 const g=spatialGesture;if(!g||g.pointerId!==e.pointerId)return false;
 spatialGesture=null;if(g.marquee){try{if($('drawing').hasPointerCapture(e.pointerId))$('drawing').releasePointerCapture(e.pointerId);}catch{}$('drawing').querySelector('[data-spatial-marquee]')?.remove();if(e.type==='pointerup'&&g.document===doc&&g.scene===doc.scene3d&&!spatialInteractionFramePending()){const found=windowSelection(spatialMarqueeBounds(),g.screenStart,xyEvent(e));if(found.length)setSpatialSelection([...spatialSelectionIds(),...found]);}return true;}try{if($('drawing').hasPointerCapture(e.pointerId))$('drawing').releasePointerCapture(e.pointerId);}catch{}
 if(e.type==='pointerup'&&g.document===doc&&g.scene===doc.scene3d){
  if(g.mode==='select'&&spatialIsLocked(g.id)){scheduleRender();return true;}
  if(g.label){const o=doc.scene3d.geometry.find(o=>o.id===g.id),next=labelDragOffset(...g.original,g.screenStart,xyEvent(e));if(o&&next&&Math.hypot(...xyEvent(e).map((v,i)=>v-g.screenStart[i]))>3&&next.some((v,i)=>v!==g.original[i])){update(()=>{o.labelOffset=next;});return true;}scheduleRender();return true;}
  if(g.whole){
   const objects=doc.scene3d.geometry,plan=g.ids?spatialGroupTranslationPlan(objects,g.ids,doc.algebra?.sliders??[]):spatialTranslationPlan(objects,g.id,doc.algebra?.sliders??[]);
   const p=pointOnConstructionPlane(g.camera,...xyEvent(e),g.plane);
   if(plan&&p&&Math.hypot(...xyEvent(e).map((v,i)=>v-g.screenStart[i]))>3){const anchor=spatialDragAnchor(g,p,e),next=spatialTranslatedPoints(plan,anchor.map((v,i)=>v-g.original[i]));if(next){update(()=>{for(const o of objects)if(next.has(o.id))o.xyz=next.get(o.id);});return true;}}
   scheduleRender();return true;
  }
  if(g.constrained){const objects=doc.scene3d.geometry,o=objects.find(o=>o.id===g.id),parent=objects.find(p=>p.id===o?.refs?.[0]);
   if(o?.type==='pointOnPlot'){if(Math.hypot(...xyEvent(e).map((v,i)=>v-g.screenStart[i]))>3){const plot=doc.scene3d.plots.find(p=>p.id===o.plotId),p=findSpatialPlotParameters(plot,spatialScalarValues(),g.camera,xyEvent(e),{previous:g.preview||g.original,tolerance:16,occluded:currentSpatialOcclusion()});if(p){update(()=>{o.parameters=p;});return true;}}scheduleRender();return true;}
   if(parent&&Math.hypot(...xyEvent(e).map((v,i)=>v-g.screenStart[i]))>3){const p=spatialPointerConstraint(objects,parent,g.camera,...xyEvent(e),g.preview||g.original,o.frameNormal);if(p){update(()=>{o.parameters=p;});return true;}}scheduleRender();return true;}
  if(g.mode==='select'&&Math.hypot(...xyEvent(e).map((v,i)=>v-g.screenStart[i]))<=3){scheduleRender();return true;}
  const [x,y]=xyEvent(e);
  // A captured creation tap may finish outside the canvas; never create there.
  if(g.mode==='point'&&(x<0||x>size.w||y<0||y>size.h)){scheduleRender();return true;}
  const p=pointOnConstructionPlane(g.camera,x,y,g.plane);
  if(p&&!(e.pointerType==='touch'&&g.mode==='point'&&Math.hypot(x-g.screenStart[0],y-g.screenStart[1])>10)){
   if(g.mode==='point'&&(doc.scene3d.geometry?.length??0)>=1000){notice('Spatial geometry limit reached.');scheduleRender();return true;}
   const ok=update(()=>{
   const objects=doc.scene3d.geometry??=[];
   if(g.mode==='point'){if(objects.length>=1000){notice('Spatial geometry limit reached.');return;}let n=1;while(objects.some(o=>o.id===`g${n}`))n++;const id=`g${n}`;objects.push(newSpatialAppearance({id,type:'point',xyz:snapSpatialAnchor(p,g.plane,g.camera)}));spatialSelected={document:doc,id};setSelectedPlots([]);setSliderSelection([]);}
   else {const o=objects.find(o=>o.id===g.id);if(o?.type==='point'&&!o.xyzExpr)o.xyz=spatialDragAnchor(g,p,e);}
  });if(ok&&g.mode==='point')afterOneConstruction();}else scheduleRender();
 }else scheduleRender();return true;
}
function draw3DScene(svg,{exporting=false}={}){
 const result=project3DScene(doc.scene3d,size.w,size.h,spatialScalarValues());
 draw3DBase(svg,result,{exporting});
 for(const primitive of result.primitives)append3DPrimitive(svg,primitive,doc.scene3d.options.mesh!==false);
 drawSpatialPoints(svg,doc.scene3d,exporting,opaquePointOcclusion(result.faces,size.w,size.h,spatialCamera(doc.scene3d).perspectiveMode),spatialScalarValues(),result);
 plotLimitedInScene=result.limited;
 return result;
}
// Avoid invalidating SVG viewport geometry when only scene content changes.
function syncDrawingSize(svg){
 for(const [name,value] of [['viewBox',`0 0 ${size.w} ${size.h}`],['width',String(size.w)],['height',String(size.h)]]){
  if(svg.getAttribute(name)!==value)svg.setAttribute(name,value);
 }
}
function draw(svg,{exporting=false}={}){
 if(in3D()){syncDrawingSize(svg);draw3DScene(svg,{exporting});return;}
 syncDrawingSize(svg);
 // Complex-plane rasters are a backdrop: grid/axes and all foreground objects must remain legible.
 drawBackground(svg,false,exporting);
 const resolver=createResolver(doc);
 // All visible morphisms use direct routes; never retain unused legacy
 // crossing/rerouting state. The routes also feed labels and exports.
 const morphismRoutes=new Map();
 for(const o of doc.objects){
  if(o.type!=='morphism'||o.hidden||o.style?.opacity===0)continue;
  const from=resolver.object(o.refs[0]),to=resolver.object(o.refs[1]);
  if(!from||!to||from.hidden||to.hidden||from.style?.opacity===0||to.style?.opacity===0)continue;
  const p=resolver.points(o);if(!p.every(Boolean))continue;
  const a=project(p[0]),b=project(p[1]),fb=arrowTargetBox(from),tb=arrowTargetBox(to);
  const route=routeDiagramEdge(a,b,fb,tb,[],'direct',[]);
  morphismRoutes.set(o.id,curveEndpointRoute(a,b,fb,tb,route,o.bend||0));
 }
 // Morphism labels follow their explicit geometric anchor, distance and shifts.
 // No global collision avoidance: preserve deterministic placement and manual edits.
 const computedMorphismLabels=new Map();
 // Frame-local anchors never survive edits, viewport changes or exports.
 const anchors=new Map();
 const labelFrame={labels:[],handles:[],anchor(o){
  if(!anchors.has(o.id))anchors.set(o.id,geometryLabelAnchor(o,resolver));
  return anchors.get(o.id);
 }};
 // Optional screen-space point-label decluttering. Keep the exact same layout
 // in editor and SVG/raster export; never hide labels or change model text.
 let labels=null;
 if(doc.settings.showLabels!==false&&doc.settings.labelPlacement==='avoid'){
  const build=()=>{
   const entries=[];
   for(const o of doc.objects){if(!geometricPoint(o,resolver)||!(o.pointLabel??o.name)||!isObjectVisible(doc,o,resolver.object)||o.style?.opacity===0)continue;
    const p=resolver.at(o.id);if(!p)continue;const [x,y]=project(p);
    if(x < -100||x > size.w+100||y < -100||y > size.h+100)continue;
    entries.push({id:o.id,x,y,text:o.pointLabel??o.name,metrics:planarLabelMetrics(o.pointLabel??((o.pointLabelMode==='latex'?automaticMathLabel(o.name):null)||o.name),pointLabelRenderMode(o.pointLabel??o.name,o.pointLabelMode,o.pointLabel===undefined),12)});
   }
   // Geometry display labels join the same collision budget as point labels;
   // new projects avoid text-to-text overlaps without changing author content.
   for(const o of doc.objects){
    if(!isObjectVisible(doc,o,resolver.object)||o.style?.opacity===0||(!o.displayLabel&&!planarMeasurementTypes.includes(o.type))||(pointRole(o,id=>resolver.object(id))||['node','morphism','text'].includes(o.type)))continue;
    const anchor=labelFrame.anchor(o);
    if(!anchor||!anchor.every(Number.isFinite)||anchor[0]<-100||anchor[0]>size.w+100||anchor[1]<-100||anchor[1]>size.h+100)continue;
    const measurement=planarMeasurementTypes.includes(o.type)?planarAnnotationMeasurement(o,resolver):null;
    if(measurement&&measurement.value===null)continue;
    const text=measurement?planarMeasurementLabel(o,measurement.value,formatMeasurement):o.displayLabel;
    entries.push({id:o.id,x:anchor[0],y:anchor[1],text,metrics:planarLabelMetrics(text,o.displayLabelMode,13)});
   }
   return layoutPointLabels(entries,size.w,size.h);
  };
  // A drag edits anchor coordinates before documentRevision increments, so
  // bypass the cache while a point/node is being moved. All settled document
  // changes, undo/import, viewport changes and resize enter the cache key.
  const key=JSON.stringify([documentRevision,documentGeneration,view.cx,view.cy,view.scale,size.w,size.h,doc.settings.labelPlacement,mathReady()]);
  labels=['point','slider'].includes(drag?.kind)?build():labelCache.get(key,build);
 }
 // Exports may run while an editing gesture is active. Never overwrite the
 // on-screen drag handle's automatic-placement state with export-only layout.
 if(!exporting)currentMorphismLabels=computedMorphismLabels;
 for(const o of doc.objects)if(isRasterPlot(o))renderObject(svg,o,resolver,exporting,labels,computedMorphismLabels,morphismRoutes,labelFrame);
 drawBackground(svg,true,exporting,true);
 for(const o of doc.objects)if(!isRasterPlot(o))renderObject(svg,o,resolver,exporting,labels,computedMorphismLabels,morphismRoutes,labelFrame);
 // Keep labels legible above subsequently painted diagram nodes and routes;
 // preserve the relative order of all authored labels. SVG export uses this
 // same painted order. Only the transparent handles are editor-only.
 for(const label of labelFrame.labels)svg.append(label);
 if(!exporting)drawSliderHandles(svg);
 // Final hit targets are on top of every scene item, including other labels;
 // the actual LaTeX/plain glyphs are not obscured by any invisible stroke hit.
 if(!exporting&&tool==='select')for(const hit of labelFrame.handles)svg.append(hit);
 // Points are picked geometrically at pointerdown. No extra SVG circle per point:
 // avoids doubling the DOM and still selects points beneath later filled polygons.
 if(!exporting){const preview=draftPoints.length?draftPoints:(draftStart?[draftStart]:[]);
  if(preview.length&&hover){
   if(tool==='circleThrough3'&&draftPoints.length===2){
    const circ=circumcircle([...draftPoints,hover]);if(circ){const [cx,cy]=project(circ.center);svg.append(el('circle',{class:'draft-circle',cx,cy,r:circ.radius*view.scale,stroke:doc.settings.stroke,'stroke-width':1.5,'stroke-dasharray':'5 4',fill:'none','pointer-events':'none'}));}
   }else if(tool==='ellipse'&&draftPoints.length===2){
    const f=focalEllipse([...draftPoints,hover]);
    if(f){const [cx,cy]=project([f.cx,f.cy]);svg.append(el('ellipse',{class:'draft-ellipse',cx,cy,rx:f.rx*view.scale,ry:f.ry*view.scale,transform:`rotate(${-f.angle*180/Math.PI} ${cx} ${cy})`,stroke:doc.settings.stroke,'stroke-width':1.5,'stroke-dasharray':'5 4',fill:'none','pointer-events':'none'}));}
    for(const focus of draftPoints){const [x,y]=project(focus);svg.append(el('circle',{cx:x,cy:y,r:4,fill:doc.settings.stroke,'pointer-events':'none'}));}
   }else if(['rectangle','parallelogram'].includes(tool)&&draftPoints.length===2){
    const verts=shapeVerticesFromPoints(tool,[...draftPoints,hover]).map(project);
    if(verts.length)svg.append(el('polygon',{points:verts.map(q=>q.join(',')).join(' '),stroke:doc.settings.stroke,'stroke-width':1.5,'stroke-dasharray':'4 4',fill:'none','pointer-events':'none'}));
   }else{const pts=[...preview,hover].map(project);svg.append(el('polyline',{points:pts.map(p=>p.join(',')).join(' '),stroke:doc.settings.stroke,'stroke-width':1.5,'stroke-dasharray':'4 4',fill:'none','pointer-events':'none'}));}
  }
  // Live feedback uses the same a-priori correction as the committed stroke.
  // Drafts are never added to the document or the export SVG.
  if(drag?.kind==='marquee'){const m=drag;svg.append(el('rect',{class:'selection-marquee',x:Math.min(m.sx,m.ex),y:Math.min(m.sy,m.ey),width:Math.abs(m.ex-m.sx),height:Math.abs(m.ey-m.sy),'pointer-events':'none'}));}
  if(drag?.kind==='freehand'&&drag.path.length>1){
   const mode=freehandShapeMode;
   const {prepared,begin,finish}=mode==='free'?preparedFreehand(drag.path,drag.startAttachment):{prepared:shapeFromStroke(drag.path,mode,freehandRegular)||{path:drag.path,closed:false},begin:null,finish:null};
   const pts=prepared.path.map(project);
   svg.append(el('path',{class:'draft-freehand',d:mode==='free'?freehandCurveSvg(pts,prepared.closed):`M${pts.map(p=>p.join(' ')).join(' L')} Z`,stroke:doc.settings.stroke,'stroke-width':doc.settings.width,opacity:doc.settings.opacity,fill:'none','stroke-linejoin':'round','stroke-miterlimit':3,'stroke-linecap':'round','pointer-events':'none'}));
   for(const target of [begin,finish])if(target){const [x,y]=project(target.world);svg.append(el('circle',{class:'freehand-snap-indicator',cx:x,cy:y,r:7,stroke:'#0d9488','stroke-width':2,fill:'none','pointer-events':'none'}));}
  }
 }
}
// Dense implicit surfaces contain hundreds of thousands of triangles. Rendering
// each triangle as an SVG DOM element can take seconds and retains huge DOMs.
// Preserve the exact projected/ordered mesh for vector export; only the editor
// display is rasterized at device resolution when the primitive count is large.
// Browser SVG DOM cost dominates well before the old 50k-face cutoff.
// Rasterize only the editor viewport at device resolution; export stays native
// full-detail vector, and small mathematical diagrams remain SVG for crispness.
const DENSE_3D_RASTER_THRESHOLD=12000;
function dense3DCanvas(result){
 if(result.primitives.length<DENSE_3D_RASTER_THRESHOLD)return null;
 const canvas=document.createElement('canvas');
 // Device pixels improve edge quality, but bound allocation on large displays.
 const scale=Math.max(1,Math.min(2,window.devicePixelRatio||1,Math.sqrt(6500000/(size.w*size.h))));
 canvas.width=Math.max(1,Math.round(size.w*scale));
 canvas.height=Math.max(1,Math.round(size.h*scale));
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)return null;
 ctx.scale(canvas.width/size.w,canvas.height/size.h);
 return {canvas,ctx};
}
function paint3DCanvasPrimitive(ctx,primitive,paintState,showMesh){
 if(primitive.kind==='face'){
  const f=primitive.value,p=f.points;
  ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);
  // Canvas fill() implicitly closes this triangle; omit a redundant API call.
  ctx.fillStyle=face3DFill(f);if(paintState.alpha!==f.opacity){ctx.globalAlpha=f.opacity;paintState.alpha=f.opacity;}ctx.fill();
  const mesh=face3DMesh(f,showMesh);
  if(mesh&&f.opacity>0){if(f.meshEdges){ctx.beginPath();for(const [a,b] of f.meshEdges){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);}}else ctx.closePath();ctx.strokeStyle=mesh;ctx.lineWidth=SOLID_MESH_WIDTH;ctx.lineJoin='round';ctx.globalAlpha=f.opacity*SOLID_MESH_ALPHA;ctx.stroke();ctx.globalAlpha=f.opacity;}
 }else{
  const f=primitive.value,outline=f.paintOutline??projectedArrow(f)?.outline;if(!outline)return;
  if(paintState.alpha!==f.opacity){ctx.globalAlpha=f.opacity;paintState.alpha=f.opacity;}ctx.fillStyle=f.color;
  ctx.beginPath();ctx.moveTo(outline[0][0],outline[0][1]);
  for(const p of outline.slice(1))ctx.lineTo(p[0],p[1]);
  ctx.closePath();ctx.fill();
 }
}
let renderInfoSource='Ready';
function setRenderInfo(message){renderInfoSource=message;const node=$('render-info'),text=translated(message,uiPrefs.language);if(node.textContent!==text)node.textContent=text;node.classList.toggle('plot-limit',message.includes('PLOT LIMIT:'));}
// Rendering stays cooperative, but a 16 ms animation-frame wait between each
// off-screen batch makes high-detail implicit scenes feel stalled. Only complete
// scenes become visible, so cancellable event-loop tasks are appropriate here.
// MessageChannel continuations avoid the nested setTimeout 4 ms throttle
// during entirely offscreen 3D work. Each message yields back to the browser;
// closing its ports safely cancels work when another scene supersedes it.
function scheduleSceneWork(callback){
 if(typeof MessageChannel==='undefined'){
  const timer=setTimeout(callback,0);
  return ()=>clearTimeout(timer);
 }
 const channel=new MessageChannel();
 let pending=true;
 channel.port1.onmessage=()=>{
  if(!pending)return;
  pending=false;channel.port1.close();channel.port2.close();callback();
 };
 channel.port2.postMessage(null);
 return ()=>{pending=false;channel.port1.close();channel.port2.close();};
}
let sceneRenderEpoch=0,sceneRenderTimer=null,sceneRenderTask=null,sceneRenderPending=false,orbitRenderQueued=false;
function cancelSceneRender(){
 sceneRenderPending=false;orbitRenderQueued=false;
 ++sceneRenderEpoch;
 if(sceneRenderTimer){sceneRenderTimer();sceneRenderTimer=null;}
 if(sceneRenderTask){sceneRenderTask.cancel();sceneRenderTask=null;}
}
function removeSpatialOperand(){
 const draft=spatialDraft;if(draft?.document!==doc)return;
 if(draft.points?.length>1)draft.points.pop();else if(draft.refs?.length>1)draft.refs.pop();else spatialDraft=null;
 if(spatialDraft){spatialDraft.hover=null;spatialDraft.hoverId=null;spatialDraft.hoverPlotId=undefined;}
 clearSpatialPlacement();scheduleRender();
}
function render(){
 const zoomText=`${Number((100*(in3D()?doc.scene3d.options.zoom:view.scale/48)).toPrecision(3))}%`;
 if($('zoom-reset').textContent!==zoomText)$('zoom-reset').textContent=zoomText;
 const parameterMode=$('geometry3d-tool').value;
 $('geometry3d-parameter-field').hidden=!spatialParameterizedTool(parameterMode);
 $('geometry3d-parameter-label').textContent=parameterMode==='rotatedPoint'?'Angle (rad)':'Scale factor';
 const surfaceDraft=in3D()&&spatialDraft?.document===doc&&['normalPlane','tangentPlane'].includes(spatialDraft.mode)&&spatialDraft.refs?.length===1&&spatialToolCandidates(doc.scene3d.geometry,spatialDraft.mode,spatialDraft.refs,undefined,spatialScalarValues(),doc.scene3d.plots).length>0;
 const spatialFinish=$('geometry3d-finish'),polygonDraft=in3D()&&spatialDraft?.document===doc&&['polygon','polytope','polyline','spline','closedSpline'].includes(spatialDraft.mode);
 const sphereRadiusDraft=in3D()&&spatialDraft?.document===doc&&spatialDraft.mode==='sphere'&&spatialDraft.points.length===1;
 const circleMethodDraft=in3D()&&spatialDraft?.document===doc&&spatialDraft.mode==='circle'&&spatialDraft.points.length===1;
 const regularDraft=polygonDraft&&spatialDraft.mode==='polygon'&&spatialDraft.points.length===1;
 const lengthDraft=in3D()&&spatialDraft?.document===doc&&spatialDraft.mode==='segment';
 const spatialDivisionDraft=in3D()&&spatialDraft?.document===doc&&spatialDraft.mode==='midpoint';
 spatialFinish.textContent=translated(circleMethodDraft?'Circle method':surfaceDraft?'Use plotted surface':lengthDraft?'Set length':regularDraft?'Regular polygon':spatialDivisionDraft?'Set fraction':sphereRadiusDraft?'Sphere method':spatialDraft?.mode==='polytope'?'Finish polytope':['polyline','spline','closedSpline'].includes(spatialDraft?.mode)?'Finish curve':'Finish polygon',uiPrefs.language);
 spatialFinish.hidden=!circleMethodDraft&&!surfaceDraft&&!lengthDraft&&!regularDraft&&!spatialDivisionDraft&&!sphereRadiusDraft&&(!polygonDraft||spatialDraft.sides!==undefined||spatialDraft.points.length<(spatialDraft.mode==='polytope'?4:spatialDraft.mode==='polyline'?2:3));
 if(!spatialFinish.hidden&&!circleMethodDraft&&!surfaceDraft&&!lengthDraft&&!regularDraft&&!sphereRadiusDraft&&!spatialDivisionDraft){
  const resolved=resolveCommittedSpatial(doc.scene3d.geometry||[]);
  spatialFinish.disabled=!resolveSpatialConstruction(spatialDraft.mode,spatialDraft.points.map(p=>p.id?resolved.get(p.id)?.xyz:p.xyz));
 }else spatialFinish.disabled=false;
 const draft=in3D()&&spatialDraft?.document===doc?spatialDraft:null;
 const count=draft?((draft.points?.length??draft.refs?.length??1)+(draft.plotId!==undefined?1:0)):0;
 const variable=polygonDraft,minimum=draft?.mode==='polytope'?4:draft?.mode==='polyline'?2:3;
 const total=draft?(draft.circumsphere?4:explicitPlotIntersectionTool(draft.mode)?2:variable?minimum:spatialToolArity(draft.mode,(doc.scene3d.geometry??[]).find(o=>o.id===draft.refs?.[0])?.type)||(spatialLinearTools.has(draft.mode)||draft.mode==='sphere'?2:spatialSolidArity[draft.mode]??3)):0;
 const progress=$('geometry3d-progress');
 progress.hidden=!count;$('geometry3d-back').hidden=!count;
 const message=!count?'':variable?`${count} points selected (minimum ${minimum})`:`${count} of ${total} operands selected`;
 const detail=variable&&count>=minimum&&spatialFinish.disabled?'Choose additional or different points.':'';
 const progressText=[message,detail].filter(Boolean).map(t=>translated(t,uiPrefs.language)).join(' · ');
 if(progress.textContent!==progressText)progress.textContent=progressText;

 const finish=$("finish-construction"),circleRadiusDraft=tool==='circle'&&!!draftStart,divisionDraft=tool==='midpoint'&&!!draftStart,planarLengthDraft=tool==='segment'&&!!draftStart,fixedAngleDraft=tool==='angle'&&draftPoints.length===2,hideFinish=in3D()||!(fixedAngleDraft||planarLengthDraft||divisionDraft||circleRadiusDraft||(tool==='polyline'&&draftPoints.length>=2)||(['spline','polygon','closedSpline'].includes(tool)&&draftPoints.length>=3));if(finish.hidden!==hideFinish)finish.hidden=hideFinish;
 finish.textContent=translated(fixedAngleDraft?'Set angle':planarLengthDraft?'Set length':divisionDraft?'Set fraction':circleRadiusDraft?'Circle method':'Finish construction',uiPrefs.language);
 if(frame){cancelAnimationFrame(frame);frame=0;}
 cancelSceneRender();
 const start=performance.now(),svg=$('drawing');plotLimitedInScene=false;
 if(!in3D()){
  spatialDepthFrame=null;svg.replaceChildren();draw(svg);lastRender=performance.now()-start;
  setRenderInfo(`${panelObjectCount()} objects · ${Math.round(lastRender*10)/10} ms${plotLimitedInScene?' · PLOT LIMIT: zoom in or reduce Detail':''}`);
  return;
 }
 // Keep the previous complete scene visible while building the next frame.
 // A camera move, a new document, or a mode switch invalidates every pending
 // sample and DOM batch. Exports always use the independent synchronous path.
 const epoch=sceneRenderEpoch;
 const snapshotValues=spatialScalarValues(),snapshotDocument=doc,snapshot=clone(doc.scene3d),interactive=!!(cameraDrag||autoOrbit)&&uiPrefs.fast3DOrbit!==false;
 sceneRenderTask=create3DProjectionTask(snapshot,size.w,size.h,{interactive,parameters:snapshotValues});
 sceneRenderPending=true;
 const snapshotObjectCount=panelObjectCount();
 // Auto-orbit retains the completed frame status while building the next frame.
 if(!autoOrbit)setRenderInfo(`${snapshotObjectCount} 3D objects · rendering…`);
 const paintResult=result=>{
  if(epoch!==sceneRenderEpoch)return;
  sceneRenderTask=null;
  syncDrawingSize(svg);
  // Stage an entire frame off-DOM. Painting chunks directly into the visible
  // SVG caused black/white flicker and dramatic apparent lighting changes
  // (front faces appeared only after hundreds of earlier, farther faces).
  const staged=el('g');draw3DBase(staged,result);
  plotLimitedInScene=result.limited;
  const raster=dense3DCanvas(result);
  let next=0;const paintState={alpha:1};
  const paint=()=>{
   sceneRenderTimer=null;if(epoch!==sceneRenderEpoch)return;
   const fragment=raster?null:document.createDocumentFragment();
   // Bound each UI slice; rasterization avoids thousands of SVG nodes while
   // keeping the same face shading, opacity and painter order as vector export.
   // A short time budget preserves pointer/cancellation responsiveness;
   // a larger raster batch avoids excessive scheduling gaps on dense meshes.
   const deadline=performance.now()+(raster?10:7);
   const end=Math.min(result.primitives.length,next+(raster?6000:250));
   for(;next<end;next++){
    if(raster)paint3DCanvasPrimitive(raster.ctx,result.primitives[next],paintState,snapshot.options.mesh!==false);
    else append3DPrimitive(fragment,result.primitives[next],snapshot.options.mesh!==false);
    if((next&63)===63&&performance.now()>=deadline){next++;break;}
   }
   if(fragment)staged.append(fragment);
   if(next<result.primitives.length)sceneRenderTimer=scheduleSceneWork(paint);
   else{
    if(raster){
     // Atomic image installation. Keep the previous SVG intact until encode
     // succeeds; canvas allocation failure uses the existing vector route.
     raster.ctx.globalAlpha=1;
     staged.append(el('image',{x:0,y:0,width:size.w,height:size.h,href:raster.canvas.toDataURL('image/png'),preserveAspectRatio:'none','pointer-events':'none','data-3d-raster':'true'}));
     raster.canvas.width=0;raster.canvas.height=0;
    }
    // One atomic replacement: no half-lit or partly missing 3D scene.
    const occluded=snapshot.plots.length?opaquePointOcclusion(result.faces,size.w,size.h,spatialCamera(snapshot).perspectiveMode):()=>false;
    drawSpatialPoints(staged,snapshot,false,occluded,snapshotValues,result);
    spatialDepthFrame={document:snapshotDocument,key:spatialDepthKey(snapshot,snapshotValues),projectionKey:spatialProjectionKey(snapshot),hasPlots:Boolean(snapshot.plots.length),occluded,plotFaces:result.faces,plotLines:result.lines};
    svg.replaceChildren(staged);paintSpatialMarquee(svg);paintSpatialPlacement(svg);sceneRenderPending=false;
    if(!$('export-menu').hidden)setupExport();lastRender=performance.now()-start;
    setRenderInfo(`${snapshotObjectCount} 3D objects · ${Math.round(lastRender)} ms${interactive?(autoOrbit?' · orbit preview':' · drag preview'):''}${plotLimitedInScene?' · PLOT LIMIT: reduce Detail or hide plots':''}`);
    if(orbitRenderQueued){orbitRenderQueued=false;scheduleRender();}
   }
  };
  paint();
 };
 const compute=()=>{
  sceneRenderTimer=null;if(epoch!==sceneRenderEpoch)return;
  try{const state=sceneRenderTask.step(7);
   if(state.done)paintResult(state.result);
   // Yield to the event loop, not a full display refresh: sampled partial
   // geometry is never painted onscreen. cancelSceneRender clears this timer.
   else sceneRenderTimer=scheduleSceneWork(compute);
  }catch(e){
   // Do not destroy the last complete scene when a new mesh fails; the user
   // must still be able to orbit, edit or remove the offending expression.
   sceneRenderTask?.cancel();sceneRenderTask=null;sceneRenderPending=false;
   setRenderInfo('3D rendering failed · previous view preserved');
   notice('3D rendering failed: '+e.message);
  }
 };
 compute();
}
function scheduleRender(fromPlayback=false){
 // Finish pending animation frames before sampling the latest live state.
 // Ordinary edits still invalidate the old snapshot.
 if(in3D()&&(cameraDrag||autoOrbit||fromPlayback===true)&&sceneRenderPending){orbitRenderQueued=true;return;}
 if(!frame)frame=requestAnimationFrame(render);
}
function currentObject(o){return get(doc,o.id)===o;}
// The object list is a fixed-height window. Thousands of objects should not
// construct thousands of DOM rows on every selection or imported document.
const LIST_ROW_HEIGHT=45,LIST_OVERSCAN=10;
let listedObjects=[],objectMenuContext=null;
function closeObjectMenu({restoreFocus=false}={}){
 const context=objectMenuContext,menu=$('object-action-menu');if(!context)return;
 objectMenuContext=null;menu.hidden=true;menu.replaceChildren();
 if(context.trigger.isConnected)context.trigger.setAttribute('aria-expanded','false');
 if(restoreFocus)focusObjectMenu(context);
}
const OBJECT_ACTION_PATHS={
 Hide:'<path d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7"/><path d="M9.9 5.2a10.9 10.9 0 0 1 2.1-.2c4.9 0 8.9 4.7 10 7a15 15 0 0 1-3.6 4.5M6 6.1C3.8 7.7 2.6 10 2 12c1.1 2.3 5.1 7 10 7 1.5 0 2.9-.4 4.1-1.1"/>',
 Show:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 Lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 Unlock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0"/>',
 Delete:'<path d="M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7M14 10v7"/>'
};
function focusObjectMenu(context){
 const root=$(context.root||'objects'),key=context.key||'id';
 const row=[...root.querySelectorAll('.object')].find(r=>r.dataset[key]===context.id);
 (row?.querySelector('.object-menu-toggle')||$('object-search')).focus();
}
function openSharedObjectMenu(trigger,{id,name,root='objects',key='id',valid,actions}){
 if(objectMenuContext?.trigger===trigger){closeObjectMenu({restoreFocus:true});return;}
 closeObjectMenu();if(!valid())return;
 const menu=$('object-action-menu'),generation=documentGeneration,context={id,root,key,trigger,generation};
 objectMenuContext=context;trigger.setAttribute('aria-expanded','true');
 menu.setAttribute('aria-label',`${translated('Object actions',uiPrefs.language)}: ${name}`);
 for(const [action,label,callback,disabled=false,reason=label] of actions){
  const button=document.createElement('button');button.type='button';button.dataset.action=action;button.setAttribute('role','menuitem');
  const inherited=reason.startsWith('Locked by')||reason.startsWith('Locked · Also locked by');
  const description=inherited?`${translated(label,uiPrefs.language)} · ${translated(reason,uiPrefs.language)}`:translated(disabled||reason.startsWith('Delete ·')?reason:label,uiPrefs.language);button.title=description;button.setAttribute('aria-label',description);button.dataset.tooltip=description;button.disabled=disabled;
  button.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OBJECT_ACTION_PATHS[label]}</svg>`;
  button.onclick=()=>{const ok=objectMenuContext===context&&generation===documentGeneration&&valid();closeObjectMenu();if(!ok){notice('The object changed. Reopen its menu.');return;}callback();focusObjectMenu(context);};menu.append(button);
 }
 menu.hidden=false;const r=trigger.getBoundingClientRect(),w=menu.offsetWidth,h=menu.offsetHeight;
 menu.style.left=`${Math.max(6,Math.min(innerWidth-w-6,r.right-w))}px`;
 const below=r.bottom+3,above=r.top-h-3;
 menu.style.top=`${Math.max(6,Math.min(innerHeight-h-6,below+h<=innerHeight-6?below:above>=6?above:below))}px`;
 menu.querySelector('button:not(:disabled)')?.focus();
}
function lockSources(o,spatial){return spatial?spatialLockSources(doc.scene3d.geometry,o.id,doc.algebra?.sliders??[],doc.scene3d.plots):planarLockSources(doc,o.id,lockedAxisIds).map(n=>AXIS_OBJECTS[n]?.name??n);}
function lockExplanation(o,spatial){
 const sources=lockSources(o,spatial);
 if(!sources.length)return 'Locked — unlock in the three-dot menu.';
 return `${o.locked?'Locked · Also locked by':'Locked by'} ${sources.join(', ')}`;
}
function deletionExplanation(objects,targets,locked,spatial){
 const blocked=objects.filter(o=>targets.has(o.id)&&locked.has(o.id));
 if(blocked.length){const names=[...new Set(blocked.flatMap(o=>[...(o.locked?[o.name??o.id]:[]),...lockSources(o,spatial)]))];return names.some(n=>n==='x-axis'||n==='y-axis')?`Deletion blocked by ${names.join(', ')}`:names.length?`Unlock ${names.join(', ')} first`:'Unlock dependents before deleting.';}
 const count=objects.filter(o=>targets.has(o.id)).length-1;
 return count>0?`Delete · ${count} dependent object${count===1?'':'s'}`:'Delete';
}
function openObjectMenu(o,trigger){
 const change=fn=>update(()=>{if(!currentObject(o))throw Error('Stale object control.');fn();},{preservePlayback:true});
 openSharedObjectMenu(trigger,{id:o.id,name:o.name,valid:()=>!in3D()&&currentObject(o),actions:[
 ['visibility',o.hidden?'Show':'Hide',()=>update(()=>{o.hidden=!o.hidden;})],
 ['lock',o.locked?'Unlock':'Lock',()=>change(()=>{o.locked=!o.locked;}),false,objectEffectivelyLocked(o.id)?lockExplanation(o,false):'Lock'],
 ['delete','Delete',()=>deleteObject(o.id),anyObjectLocked(affected(doc,o.id)),deletionExplanation(doc.objects,affected(doc,o.id),lockedObjectIds(doc,lockedAxisIds),false)]]});
}
// Touch/pen drag grips use pointer capture rather than native HTML drag/drop.
function touchReorder(grip,source,findTarget,commit){
 let pointer=null,target=null,startY=0,moved=false;
 const clear=()=>{target?.classList.remove('object-drop-target');target=null;source.classList.remove('object-dragging');pointer=null;};
 const locate=e=>{const next=findTarget(document.elementFromPoint(e.clientX,e.clientY));if(next===target)return;target?.classList.remove('object-drop-target');target=next;if(target&&target!==source)target.classList.add('object-drop-target');};
 grip.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||pointer!==null||!e.isPrimary)return;e.preventDefault();e.stopPropagation();pointer=e.pointerId;startY=e.clientY;moved=false;grip.setPointerCapture(pointer);source.classList.add('object-dragging');});
 grip.addEventListener('pointermove',e=>{if(e.pointerId!==pointer)return;if(Math.abs(e.clientY-startY)>6)moved=true;if(moved)locate(e);});
 grip.addEventListener('pointerup',e=>{if(e.pointerId!==pointer)return;if(moved)locate(e);const dest=target,changed=moved;clear();if(changed&&dest&&dest!==source){const b=dest.getBoundingClientRect();commit(dest,e.clientY<b.top+b.height/2);}});
 for(const name of ['pointercancel','lostpointercapture'])grip.addEventListener(name,e=>{if(e.pointerId===pointer)clear();});
 grip.addEventListener('dragstart',e=>{if(pointer!==null)e.preventDefault();});
}
let activeObjectDrag=null;
function addObjectOrderGrip(row,id,dimension){
 const grip=document.createElement('button');grip.type='button';grip.className='object-order-grip';grip.draggable=true;
 grip.textContent='⠿';grip.title=translated('Drag to reorder; Alt+Up/Down',uiPrefs.language);
 grip.setAttribute('aria-label',`${translated('Drag to reorder; Alt+Up/Down',uiPrefs.language)}: ${dimension==='3d'?'3D ':''}${id}`);
 grip.onclick=event=>event.stopPropagation();
 const key=dimension==='spatial'?'spatialId':dimension==='3d'?'plot3d':'id';
 const itemsFor=()=>dimension==='spatial'?doc.scene3d.geometry:dimension==='3d'?doc.scene3d.plots:doc.objects;
 touchReorder(grip,row,node=>{const dest=node?.closest('.object');return dest?.parentElement===row.parentElement&&dest.dataset[key]?dest:null;},(dest,before)=>update(()=>reorderVisible(itemsFor(),id,dest.dataset[key],before)));
 grip.addEventListener('dragstart',event=>{
  activeObjectDrag={id,dimension};event.dataTransfer?.setData('text/plain',id);
  if(event.dataTransfer)event.dataTransfer.effectAllowed='move';
  row.classList.add('object-dragging');
 });
 grip.addEventListener('dragend',()=>{
  activeObjectDrag=null;document.querySelectorAll('.object-drop-target,.object-dragging').forEach(node=>node.classList.remove('object-drop-target','object-dragging'));
 });
 grip.onkeydown=event=>{
  if(!event.altKey||!['ArrowUp','ArrowDown'].includes(event.key))return;
  event.preventDefault();event.stopPropagation();
  const up=event.key==='ArrowUp',items=itemsFor();
  if(!items.some(o=>o.id===id))return;
  const changed=update(()=>shiftVisible(itemsFor(),id,up));
  if(changed)requestAnimationFrame(()=>{
   const selector=dimension==='spatial'?null:dimension==='3d'?`#objects-3d .object[data-plot3d="${id}"] .object-order-grip`:dimension==='algebra2d'?`#algebra-list .object[data-id="${id}"] .object-order-grip`:`#objects .object[data-id="${id}"] .object-order-grip`;
   const target=selector?document.querySelector(selector):[...$('objects-3d').querySelectorAll('[data-spatial-id]')].find(node=>node.dataset.spatialId===id)?.querySelector('.object-order-grip');
   target?.focus({preventScroll:true});
  });
 };
 row.addEventListener('dragover',event=>{
  if(!activeObjectDrag||activeObjectDrag.dimension!==dimension||activeObjectDrag.id===id)return;
  event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect='move';row.classList.add('object-drop-target');
 });
 row.addEventListener('dragleave',event=>{if(!row.contains(event.relatedTarget))row.classList.remove('object-drop-target');});
 row.addEventListener('drop',event=>{
  row.classList.remove('object-drop-target');
  const dragging=activeObjectDrag;activeObjectDrag=null;
  if(!dragging||dragging.dimension!==dimension||dragging.id===id)return;
  event.preventDefault();event.stopPropagation();
  const bounds=row.getBoundingClientRect(),before=event.clientY<bounds.top+bounds.height/2;
  update(()=>reorderVisible(itemsFor(),dragging.id,id,before));
 });
 return grip;
}
// Search aliases are independent of the current UI language.
function objectSearchMatches(filter,...terms){return !filter||terms.flatMap(term=>[String(term??''),translated(String(term??''),'zh')]).join(' ').toLowerCase().includes(filter);}
function panelObjectCount(){return (in3D()?(doc.scene3d?.plots?.length??0)+(doc.scene3d?.geometry?.length??0):doc.objects.length)+(doc.algebra?.sliders?.length??0);}
function spatialListRowKey(row){return row.dataset.spatialId!==undefined?`geometry:${row.dataset.spatialId}`:row.dataset.plot3d!==undefined?`plot:${row.dataset.plot3d}`:`slider:${row.dataset.slider}`;}
function focusSpatialListRow(key){const row=[...$('objects-3d').querySelectorAll('.object')].find(r=>spatialListRowKey(r)===key);row?.focus();}
let spatialListWindow=null;
function spatialListRange(count,scroll,height){return count<=120?[0,count]:[Math.max(0,Math.min(count,Math.floor(scroll/LIST_ROW_HEIGHT)-LIST_OVERSCAN)),Math.min(count,Math.ceil((scroll+Math.max(90,height))/LIST_ROW_HEIGHT)+LIST_OVERSCAN)];}
function render3DList({resetScroll=false}={}){
 closeObjectMenu();const root=$('objects-3d');root.hidden=false;const previousScroll=resetScroll?0:root.scrollTop;root.replaceChildren();$('object-count').textContent=String(panelObjectCount());
 $('objects').hidden=true;const filter=objectInputMode==='find'?($('object-search').value||'').trim().toLowerCase():'',showHidden=$('show-hidden').checked;
 if(!doc.scene3d){spatialListWindow=null;return;}
 const geometry=doc.scene3d.geometry||[],typeNames=new Map([...$('geometry3d-tool').options].map(o=>[o.value,o.textContent]));
 const plotEntries=[...doc.scene3d.plots].reverse().filter(p=>(showHidden||!p.hidden)&&objectSearchMatches(filter,p.name,translatedGeneratedPlotName(p.name,p.kind,'zh'),p.kind,({surface3d:'Surface',parametric3d:'Parametric surface',parametricCurve3d:'Parametric curve',implicit3d:'Implicit surface',vector3d:'Vector field',domain3d:'Domain coloring'})[p.kind],p.a,p.b,p.c));
 const sliderEntries=[...(doc.algebra?.sliders??[])].reverse().filter(s=>(showHidden||s.visible)&&objectSearchMatches(filter,s.name,s.value,'Slider'));
 const geometryEntries=[...geometry].reverse().filter(o=>(showHidden||!o.hidden)&&objectSearchMatches(filter,o.name||o.id,o.type,typeNames.get(o.type),spatialLegacyToolNames[o.type]));
 const entries=[...plotEntries.map(p=>({kind:'plot',id:p.id})),...sliderEntries.map(s=>({kind:'slider',id:s.name})),...geometryEntries.map(o=>({kind:'geometry',id:o.id}))];
 const count=entries.length,scroll=Math.min(previousScroll,Math.max(0,count*LIST_ROW_HEIGHT-root.clientHeight)),[first,last]=spatialListRange(count,scroll,root.clientHeight);
 spatialListWindow={count,first,last};
 const spacer=n=>{if(n<=0)return;const el=document.createElement('div');el.className='list-spacer';el.style.height=n*LIST_ROW_HEIGHT+'px';el.setAttribute('aria-hidden','true');root.append(el);};
 const windowed=(items,offset)=>items.slice(Math.max(0,first-offset),Math.max(0,last-offset));
 spacer(first);
 for(const plot of windowed(plotEntries,0)){
  const row=document.createElement('div');row.className='object';row.dataset.plot3d=String(plot.id);row.dataset.locked=plot.locked?'true':'false';
  if(plot.hidden)row.classList.add('hidden');if(selectedPlotIds.includes(plot.id))row.classList.add('selected');
  const info=document.createElement('div');info.className='object-label';const name=document.createElement('strong');name.textContent=translatedGeneratedPlotName(plot.name,plot.kind,uiPrefs.language);name.title=name.textContent;info.append(name);
  row.onclick=e=>{if(e.shiftKey||e.ctrlKey||e.metaKey)toggleSpatialEntry('plot',plot.id);else selectSpatialEntry('plot',plot.id);};
  const actions=[];function action(label,callback,disabled=false){actions.push([label==='Delete'?'delete':label==='Lock'||label==='Unlock'?'lock':'visibility',label,callback,disabled,'Unlock the 3D plot before deleting.']);}
  const objectIcon=document.createElement('span');objectIcon.className='glyph';
  objectIcon.innerHTML=plotGlyphSvg(plot.kind);
  row.prepend(addObjectOrderGrip(row,plot.id,'3d'),objectIcon);
  row.append(info);
  action(plot.hidden?'Show':'Hide',()=>update(()=>{const live=doc.scene3d.plots.find(p=>p.id===plot.id);if(!live)throw Error('3D plot changed.');live.hidden=!live.hidden;}));
  action(plot.locked?'Unlock':'Lock',()=>update(()=>{const live=doc.scene3d.plots.find(p=>p.id===plot.id);if(!live)throw Error('3D plot changed.');live.locked=!live.locked;}));
  action('Delete',()=>deleteSpatialPlot(plot.id),plot.locked===true);
  appendObjectMenuTrigger(row,name.textContent,trigger=>openSharedObjectMenu(trigger,{id:plot.id,name:name.textContent,root:'objects-3d',key:'plot3d',valid:()=>in3D()&&doc.scene3d.plots.includes(plot),actions}));
  row.tabIndex=0;row.setAttribute('role','listitem');row.onkeydown=e=>{if(e.target===row&&['Enter',' '].includes(e.key)){e.preventDefault();if(e.shiftKey||e.ctrlKey||e.metaKey)toggleSpatialEntry('plot',plot.id);else selectSpatialEntry('plot',plot.id);}};
  root.append(row);
 }
 const lockedGeometry=spatialLockedIds(geometry,doc.algebra?.sliders??[],doc.scene3d.plots),blockedGeometry=createDependencyGraph(geometry).ancestors([...lockedGeometry]);
 for(const item of windowed(sliderEntries,plotEntries.length)){
  root.append(createSliderRow(item));
 }
 for(const o of windowed(geometryEntries,plotEntries.length+sliderEntries.length)){
  const row=document.createElement('div');row.className='object';row.dataset.spatialId=o.id;row.dataset.locked=lockedGeometry.has(o.id)?'true':'false';
  if(o.hidden)row.classList.add('hidden');if(spatialSelectionHas(o.id))row.classList.add('selected');
  const icon=document.createElement('span');icon.className='glyph';icon.innerHTML=spatialGlyphSvg(spatialObjectGlyphAliases[o.type]??o.type);
  const info=document.createElement('div');info.className='object-label';const name=document.createElement('strong');name.textContent=o.name||o.id;name.title=name.textContent;info.append(name);row.append(addObjectOrderGrip(row,o.id,'spatial'),icon,info);
  row.onclick=e=>{if(e.shiftKey||e.ctrlKey||e.metaKey)toggleSpatialSelection(o.id);else selectSpatial(o.id);};
  const blocked=blockedGeometry.has(o.id);
  const actions=[[o.hidden?'Show':'Hide',live=>{live.hidden=!live.hidden;}],[o.locked?'Unlock':'Lock',live=>{live.locked=!live.locked;}]].map(([label,callback])=>[
   label==='Lock'||label==='Unlock'?'lock':'visibility',label,()=>update(()=>{if(!doc.scene3d.geometry.includes(o))throw Error('Spatial object changed.');clearDraft();callback(o);},{preservePlayback:label==='Lock'||label==='Unlock'}),false]);
  appendObjectMenuTrigger(row,o.name||o.id,trigger=>{
   const menuActions=actions.map(action=>action[0]==='lock'&&spatialIsLocked(o.id)?[...action,lockExplanation(o,true)]:action);
   menuActions.push(['delete','Delete',()=>deleteSpatialGeometry(o.id),blocked,deletionExplanation(geometry,createDependencyGraph(geometry).descendants([o.id]),lockedGeometry,true)]);
   openSharedObjectMenu(trigger,{id:o.id,name:o.name||o.id,root:'objects-3d',key:'spatialId',valid:()=>in3D()&&doc.scene3d.geometry.includes(o),actions:menuActions});
  });
  row.tabIndex=0;row.setAttribute('role','listitem');row.onkeydown=e=>{if(e.target===row&&['Enter',' '].includes(e.key)){e.preventDefault();if(e.shiftKey||e.ctrlKey||e.metaKey)toggleSpatialSelection(o.id);else selectSpatial(o.id);}};
  root.append(row);
 }
 spacer(count-last);
 const rows=[...root.querySelectorAll('.object')];
 for(const [index,row] of rows.entries()){
  row.setAttribute('aria-posinset',String(first+index+1));row.setAttribute('aria-setsize',String(count));
  const activate=row.onkeydown;row.onkeydown=e=>{
   if(e.target!==row)return;
   if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
    e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?count-1:Math.max(0,Math.min(count-1,first+index+(e.key==='ArrowDown'?1:-1)));
    const target=entries[next],key=`${target.kind}:${target.id}`,top=next*LIST_ROW_HEIGHT;
    if(top<root.scrollTop)root.scrollTop=top;else if(top+LIST_ROW_HEIGHT>root.scrollTop+root.clientHeight)root.scrollTop=top+LIST_ROW_HEIGHT-root.clientHeight;
    selectSpatialEntry(target.kind,target.id);focusSpatialListRow(key);
   }else if(['Enter',' '].includes(e.key)){const key=spatialListRowKey(row);activate?.(e);focusSpatialListRow(key);}
  };
 }
 if(!count){const empty=document.createElement('p');empty.className='subtle empty-objects';empty.textContent=translated(doc.scene3d.plots.length||geometry.length||(doc.algebra?.sliders?.length??0)?'No matches':'No objects',uiPrefs.language);root.append(empty);}
 root.scrollTop=scroll;
}
let objectInputMode='algebra'; // Both dimensions share Algebra / Find.
let unifiedSliderRows=[];
function renderList({resetScroll=false}={}){
 if(in3D()){render3DList({resetScroll});return;}
 $('objects').hidden=false;$('objects-3d').hidden=true;
 closeObjectMenu();
 const wrapper=$('objects');
 $('object-count').textContent=String(panelObjectCount());
 const filter=objectInputMode==='find'?($('object-search')?.value||'').toLowerCase().trim():'',showHidden=$('show-hidden').checked;
 // Build the name index once. Search descriptions with many live references must
 // not call an O(scene-size) lookup for every name in every row.
 const nameById=new Map(doc.objects.map(o=>[o.id,o.name]));
 const visibilityIndex=new Map(doc.objects.map(o=>[o.id,o]));
 const planarSearchTypes=new Map(Object.values(toolGroups).flat());
 listedObjects=[...doc.objects].reverse().filter(o=>
  (showHidden||isObjectVisible(doc,o,id=>visibilityIndex.get(id)))&&objectSearchMatches(filter,o.name,desc(o,nameById),o.type,planarSearchTypes.get(o.type)));
 const previous=resetScroll?0:wrapper.scrollTop;
 renderListWindow();
 wrapper.scrollTop=previous;
 // Programmatic scroll position restoration may change the visible range.
 renderListWindow();
}
// Use one authoritative SVG for Geometry/Diagram tools and their Objects-list
// rows. Plotting modes have dimension-specific glyphs where mathematics differs.
// Axes for y=f(x), a closed 8-shaped parameter trace, two implicit level
// components, a circulating vector field, and colored phase sectors.
const PLOTTING_GLYPHS=Object.freeze({
 surface3d:'<path d="M2.57 11.57Q6.00 3.86 9.43 16.71 M2.57 11.57Q8.57 19.71 14.57 7.29"/><path d="M8.57 14.57Q12.00 6.86 15.43 19.71 M6.00 9.00Q12.00 17.14 18.00 4.72" stroke-opacity=".35"/><path d="M14.57 7.29Q18.00 -0.42 21.43 12.43 M9.43 16.71Q15.43 24.85 21.43 12.43"/>',
 implicit3d:'<ellipse cx="12" cy="12" rx="7.71" ry="9.43"/><ellipse cx="12" cy="12" rx="7.71" ry="3.43" stroke-opacity=".35"/><ellipse cx="12" cy="12" rx="3.43" ry="9.43" stroke-opacity=".35"/>',
 parametric3d:'<ellipse cx="12" cy="4.71" rx="7.71" ry="3"/><path d="M4.29 4.71V18.86M19.71 4.71V18.86"/><path d="M12 7.71V21.86" stroke-opacity=".35"/><path d="M4.29 18.86A7.71 3 0 0 0 19.71 18.86"/><path stroke-opacity=".35" d="M4.29 12A7.71 3 0 0 0 19.71 12"/>',
 parametricCurve3d:'<path d="M18.86 3.43 C18.86 4.94 15.59 6.35 12.00 6.83 C8.41 7.30 5.14 6.84 5.14 6.29 C5.14 5.73 8.41 5.27 12.00 5.75 C15.59 6.22 18.86 7.64 18.86 9.14 C18.86 10.65 15.59 12.07 12.00 12.54 C8.41 13.02 5.14 12.56 5.14 12.00 C5.14 11.44 8.41 10.98 12.00 11.46 C15.59 11.93 18.86 13.35 18.86 14.86 C18.86 16.36 15.59 17.78 12.00 18.25 C8.41 18.73 5.14 18.27 5.14 17.71 C5.14 17.16 8.41 16.70 12.00 17.17 C15.59 17.65 18.86 19.06 18.86 20.57"/>',
 function:'<path d="M3 19H22M5 22V2" stroke-width="1.3" stroke-opacity=".35"/><path d="M4 16C7 18 8 6 12 7S16 17 21 5"/>',
 parametric:'<path d="M13.15 11.51C13.15 11.47 13.15 11.33 13.14 11.23C13.12 11.14 13.10 11.04 13.06 10.95C13.02 10.85 12.97 10.75 12.91 10.66C12.84 10.57 12.77 10.48 12.68 10.40C12.60 10.32 12.50 10.25 12.39 10.18C12.28 10.12 12.17 10.06 12.04 10.02C11.92 9.98 11.78 9.94 11.64 9.93C11.50 9.91 11.36 9.91 11.21 9.92C11.06 9.93 10.91 9.96 10.76 10.00C10.62 10.05 10.46 10.11 10.32 10.19C10.18 10.26 10.04 10.36 9.91 10.47C9.78 10.58 9.65 10.70 9.54 10.84C9.44 10.98 9.33 11.14 9.25 11.30C9.17 11.47 9.10 11.64 9.05 11.83C9.00 12.02 8.96 12.21 8.95 12.41C8.93 12.61 8.94 12.82 8.97 13.03C8.99 13.23 9.04 13.44 9.11 13.65C9.18 13.85 9.27 14.05 9.38 14.25C9.50 14.44 9.63 14.63 9.78 14.80C9.94 14.97 10.11 15.13 10.30 15.28C10.49 15.42 10.70 15.55 10.92 15.66C11.15 15.76 11.38 15.85 11.63 15.92C11.87 15.98 12.13 16.02 12.39 16.04C12.65 16.05 12.93 16.04 13.19 16.01C13.46 15.97 13.73 15.90 13.99 15.81C14.25 15.72 14.51 15.60 14.76 15.46C15.00 15.32 15.24 15.14 15.46 14.95C15.68 14.76 15.88 14.54 16.06 14.30C16.24 14.06 16.41 13.80 16.54 13.52C16.68 13.24 16.79 12.95 16.87 12.64C16.95 12.34 17.00 12.02 17.02 11.70C17.05 11.37 17.04 11.04 16.99 10.71C16.95 10.39 16.87 10.05 16.77 9.73C16.66 9.41 16.52 9.09 16.35 8.79C16.17 8.49 15.97 8.20 15.74 7.93C15.51 7.67 15.24 7.42 14.96 7.19C14.67 6.97 14.36 6.77 14.03 6.60C13.70 6.44 13.35 6.30 12.99 6.19C12.62 6.09 12.24 6.02 11.86 5.99C11.48 5.96 11.08 5.96 10.69 6.01C10.30 6.05 9.91 6.14 9.52 6.26C9.14 6.38 8.76 6.54 8.41 6.73C8.05 6.93 7.70 7.16 7.38 7.43C7.06 7.69 6.76 8.00 6.49 8.32C6.23 8.65 5.98 9.01 5.78 9.39C5.58 9.77 5.41 10.18 5.28 10.60C5.15 11.02 5.06 11.46 5.01 11.91C4.97 12.35 4.96 12.81 5.00 13.26C5.04 13.71 5.13 14.17 5.26 14.61C5.39 15.06 5.56 15.50 5.78 15.92C5.99 16.33 6.25 16.74 6.55 17.11C6.84 17.49 7.18 17.84 7.55 18.16C7.92 18.47 8.33 18.76 8.75 19.00C9.18 19.25 9.65 19.45 10.12 19.61C10.59 19.77 11.10 19.89 11.60 19.95C12.10 20.02 12.62 20.04 13.14 20.00C13.65 19.97 14.18 19.89 14.68 19.76C15.19 19.62 15.70 19.44 16.17 19.21C16.65 18.98 17.12 18.70 17.55 18.37C17.98 18.05 18.39 17.68 18.76 17.27C19.13 16.87 19.46 16.42 19.75 15.94C20.04 15.47 20.28 14.96 20.48 14.43C20.67 13.90 20.82 13.34 20.91 12.78C20.99 12.22 21.03 11.63 21.01 11.06C20.99 10.48 20.92 9.89 20.78 9.32C20.65 8.75 20.46 8.18 20.22 7.64C19.98 7.10 19.68 6.57 19.33 6.08C18.99 5.58 18.35 4.92 18.15 4.69"/>',
 implicit:'<path d="M12 12C-2 -5 -2 29 12 12C26 -5 26 29 12 12Z"/>',
 vectorField:'<g transform="translate(5 5) rotate(-135)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(12 5) rotate(-90)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(19 5) rotate(-45)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(5 12) rotate(180)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(19 12) rotate(0)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(5 19) rotate(135)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(12 19) rotate(90)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g><g transform="translate(19 19) rotate(45)" stroke-width="1.3"><path d="M-2.7 0H2.7M0.9 -1.8L2.7 0L0.9 1.8"/></g>',
 domainColoring:'<path d="M12 12L12 3A9 9 0 0 1 19.79 7.5Z" fill="#D84A4A" stroke="none"/><path d="M12 12L19.79 7.5A9 9 0 0 1 19.79 16.5Z" fill="#D79A00" stroke="none"/><path d="M12 12L19.79 16.5A9 9 0 0 1 12 21Z" fill="#3BAA5C" stroke="none"/><path d="M12 12L12 21A9 9 0 0 1 4.21 16.5Z" fill="#1F9FA0" stroke="none"/><path d="M12 12L4.21 16.5A9 9 0 0 1 4.21 7.5Z" fill="#4B78D9" stroke="none"/><path d="M12 12L4.21 7.5A9 9 0 0 1 12 3Z" fill="#B54FC8" stroke="none"/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5" fill="var(--surface)" stroke="none"/>'
});
const PLOT3D_GLYPH_SOURCE=Object.freeze({vector3d:'vectorField',domain3d:'domainColoring'});
function plotGlyphSvg(type){
 const source=PLOT3D_GLYPH_SOURCE[type]||type;
 if(!Object.hasOwn(PLOTTING_GLYPHS,source))throw Error('No plotting glyph for mode: '+type);
 return `<svg viewBox="-1.5 -1.5 27 27" aria-hidden="true">${PLOTTING_GLYPHS[source]}</svg>`;
}
const TRANSFORM_GLYPH_TOOL=Object.freeze({reflect:'reflection',rotate:'rotation',translate:'translation',dilate:'dilation',invert:'circleInversion'});
const planarObjectGlyphAliases=Object.freeze({circleThrough3:'circle',intersection:'circleIntersection',fixedLength:'segment',fixedAngle:'angle',circleCircleIntersection:'circleIntersection',generalIntersection:'circleIntersection',circleDiameter:'circle',closedSpline:'spline'});
const spatialObjectGlyphAliases=Object.freeze({closedSpline:'spline',lineIntersection:'intersectionPoints',linePlaneIntersection:'intersectionPoints',planeIntersection:'intersectionCurve',lineSphereIntersection:'intersectionPoints',lineCircleIntersection:'intersectionPoints',planeSphereCircle:'intersectionCurve',sphereSphereCircle:'intersectionCurve',circleCircleIntersection:'intersectionPoints',plotNormal:'normalPlane',plotTangentPlane:'tangentPlane',circumsphere:'sphere',dihedralAngleMeasurement:'angleMeasurement',linePlaneAngleMeasurement:'angleMeasurement',reflectedPoint:'reflection',axialReflection:'reflection',pointReflection:'reflection',pointOnPlot:'pointOnObject',linePlotIntersection:'intersectionPoints',plotSectionSegment:'intersectionCurve',plotSectionCircle:'intersectionCurve'});
function objectGlyphTool(o){
 if(o.type==='transformCopy')return TRANSFORM_GLYPH_TOOL[o.transform]||null;
 const type=planarObjectGlyphAliases[o.type]??o.type;
 return Object.hasOwn(glyph,type)?type:null;
}
function toolGlyphSvg(type){
 if(!Object.hasOwn(glyph,type))throw Error('No SVG icon for tool: '+type);
 return `<svg viewBox="-1.5 -1.5 27 27" aria-hidden="true">${glyph[type]}</svg>`;
}
function navigateToObject(id){
 if(!id||!get(doc,id))return;
 if($('object-search').value&&!listedObjects.some(o=>o.id===id)){
  $('object-search').value='';renderList({resetScroll:false});
 }
 if(document.body.classList.contains('left-collapsed')){$('left-collapse').click();}
 if(document.body.classList.contains('mobile-left-open')===false&&window.matchMedia(MOBILE_LAYOUT_QUERY).matches){$('left-collapse').click();}
 const index=listedObjects.findIndex(o=>o.id===id);
 if(index!==-1)focusListIndex(index);
}
function renderListWindow(){
 if(in3D())return;
 const wrapper=$('objects'),count=listedObjects.length,sliderRows=unifiedSliderRows.filter(row=>{const slider=doc.algebra?.sliders?.find(item=>item.name===row.dataset.slider);return slider&&( $('show-hidden').checked||slider.visible )&&(objectInputMode!=='find'||objectSearchMatches(($('object-search').value||'').toLowerCase().trim(),slider.name,slider.value,'Slider'));}),sliderHeight=sliderRows.length*LIST_ROW_HEIGHT,scroll=Math.max(0,wrapper.scrollTop-sliderHeight),height=Math.max(90,wrapper.clientHeight);
 const visibilityIndex=new Map(doc.objects.map(o=>[o.id,o])),lockedIds=lockedObjectIds(doc,lockedAxisIds);
 const first=Math.min(count,Math.max(0,Math.floor(scroll/LIST_ROW_HEIGHT)-LIST_OVERSCAN));
 const last=Math.min(count,Math.ceil((scroll+height)/LIST_ROW_HEIGHT)+LIST_OVERSCAN);
 const fragment=document.createDocumentFragment();
 function spacer(px){const e=document.createElement('div');e.className='list-spacer';e.style.height=px+'px';e.setAttribute('aria-hidden','true');return e;}
 if(first)fragment.append(spacer(first*LIST_ROW_HEIGHT));
 for(let i=first;i<last;i++){
  const o=listedObjects[i],row=document.createElement('div');row.tabIndex=0;row.className='object'+(selectedIds.has(o.id)||o.id===selected?' selected':'')+(!isObjectVisible(doc,o,id=>visibilityIndex.get(id))?' hidden':'');row.dataset.id=o.id;row.dataset.locked=lockedIds.has(o.id)?'true':'false';row.setAttribute('role','listitem');row.setAttribute('aria-posinset',String(i+1));row.setAttribute('aria-setsize',String(count));
  const objectIcon=document.createElement('span');objectIcon.className='glyph';
  const toolGlyph=objectGlyphTool(o);
  if(toolGlyph)objectIcon.innerHTML=toolGlyphSvg(toolGlyph);
  else if(Object.hasOwn(PLOTTING_GLYPHS,o.type))objectIcon.innerHTML=plotGlyphSvg(o.type);
  else throw Error('Missing matching Objects-list icon for '+o.type);
  row.append(addObjectOrderGrip(row,o.id,'2d'),objectIcon);
  const label=document.createElement('span');label.className='object-label';const strong=document.createElement('strong');strong.textContent=o.name;strong.title=o.name;label.append(strong);row.append(label);
  appendObjectMenuTrigger(row,o.name,trigger=>openObjectMenu(o,trigger));
  row.onclick=e=>{if(currentObject(o)){if(e.ctrlKey||e.metaKey||e.shiftKey)selectToggle(o.id);else select(o.id);}};
  row.onkeydown=e=>{
   if(e.target!==row||!currentObject(o))return;
   if(e.key==='Enter'||e.key===' '){e.preventDefault();if(e.ctrlKey||e.metaKey||e.shiftKey)selectToggle(o.id);else select(o.id);focusListIndex(i);}
   else if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
    e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?count-1:Math.min(count-1,Math.max(0,i+(e.key==='ArrowDown'?1:-1)));
    select(listedObjects[next].id);focusListIndex(next);
   }
  };fragment.append(row);
 }
 if(last<count)fragment.append(spacer((count-last)*LIST_ROW_HEIGHT));
 if(!count&&!sliderRows.length){const empty=document.createElement('p');empty.className='subtle empty-objects';empty.textContent=translated(doc.objects.length?'No matches':'No objects',uiPrefs.language);fragment.append(empty);}
 wrapper.replaceChildren(...sliderRows,fragment);
}

function focusListIndex(index){
 const wrapper=$('objects'),o=listedObjects[index];if(!o)return;
 const top=unifiedSliderRows.filter(row=>row.parentElement===$('objects')).length*LIST_ROW_HEIGHT+index*LIST_ROW_HEIGHT,bottom=top+LIST_ROW_HEIGHT;
 if(top<wrapper.scrollTop)wrapper.scrollTop=top;
 else if(bottom>wrapper.scrollTop+wrapper.clientHeight)wrapper.scrollTop=Math.max(0,bottom-wrapper.clientHeight);
 renderListWindow();
 const target=[...wrapper.querySelectorAll('.object')].find(row=>row.dataset.id===o.id);
 target?.focus();
}
function numericEditor(input){
 if(input.type!=='number')return input;
 input.type='text';configureMathInput(input);input.dataset.numericExpression='true';
 return input;
}
function numericOptions(input){
 return {min:input.hasAttribute('min')?Number(input.min):-Infinity,
 max:input.hasAttribute('max')?Number(input.max):Infinity,
 integer:input.getAttribute('step')==='1'&&!['scene3d-yaw','scene3d-pitch'].includes(input.id)};
}
function spatialBulkObjects(){
 const ids=new Set(spatialSelectionIds()),locked=spatialLockedIds(doc.scene3d?.geometry??[],doc.algebra?.sliders??[],doc.scene3d?.plots??[]);
 const geometry=(doc.scene3d?.geometry??[]).filter(o=>ids.has(o.id)).map(o=>({id:spatialSelectionKey('geometry',o.id),sourceId:o.id,family:'geometry',locked:locked.has(o.id),type:o.type,style:{stroke:o.color??canvasForeground(),fill:spatialFillColor(o,canvasForeground()),opacity:o.opacity??1,width:o.lineWidth??1.8,pointSize:o.pointSize??4,pointShape:o.pointShape??'solid',linePattern:o.linePattern??(spatialMeasurementTool(o.type)?'dashed':'solid')}}));
 const plots=new Set(liveSelectedPlots()),sliders=new Set(liveSelectedSliders());
 return [...geometry,...(doc.scene3d?.plots??[]).filter(p=>plots.has(p.id)).map(p=>({id:spatialSelectionKey('plot',p.id),sourceId:p.id,family:'plot',locked:!!p.locked,solidEnabled:plotState(p).solidEnabled,widthMax:plotCapability(p).widthMax,style:{stroke:p.color,opacity:p.opacity,width:p.lineWidth??1.5,linePattern:p.linePattern??'solid'}})),...(doc.algebra?.sliders??[]).filter(s=>sliders.has(s.name)).map(s=>({id:spatialSelectionKey('slider',s.name),sourceId:s.name,family:'slider',locked:!!s.locked,style:{}}))];
}
function invertEditorSelection(){
 const spatial=in3D(),entries=invertedEditorSelection(doc,spatial?3:2,spatial?spatialGeometryPlotKeys():planarSelectionKeys());
 const ids=kind=>entries.filter(e=>e.kind===kind).map(e=>e.id);
 if(spatial)setSpatialSelection(ids('geometry'),{plots:ids('plot'),sliders:ids('slider')});
 else{setSliderSelection(ids('slider'));setSelection(ids('geometry'),null,{preserveSliders:true});}
}
function planarSelectionKeys(){return [...activeSelection().map(o=>spatialSelectionKey('geometry',o.id)),...liveSelectedSliders().map(id=>spatialSelectionKey('slider',id))];}
function planarBulkObjects(){
 const locked=lockedObjectIds(doc,lockedAxisIds),sliders=new Set(liveSelectedSliders());
 return [...activeSelection().map(o=>({id:spatialSelectionKey('geometry',o.id),sourceId:o.id,family:'geometry',item:o,locked:locked.has(o.id),style:{...o.style,pointShape:o.style.pointShape??'solid',linePattern:o.style.linePattern??'solid'}})),...(doc.algebra?.sliders??[]).filter(s=>sliders.has(s.name)).map(s=>({id:spatialSelectionKey('slider',s.name),sourceId:s.name,family:'slider',locked:!!s.locked,style:{stroke:s.color??'#2563eb',opacity:s.opacity??1}}))];
}
function planarBulkCompatible(objects,property){
 const geometry=new Set(compatibleObjects(objects.filter(o=>o.family==='geometry').map(o=>o.item),property,id=>get(doc,id)).map(o=>o.id));
 return objects.filter(o=>o.family==='slider'?['stroke','opacity'].includes(property):geometry.has(o.sourceId));
}
function renderBulkProperties(root,objects,spatial=false){
 const compatible=spatial?spatialCompatibleObjects:planarBulkCompatible;
 const editable=objects.filter(o=>!o.locked),locked=objects.length-editable.length;
 const header=document.createElement('div');header.className='bulk-heading';
 header.setAttribute('role','status');header.textContent=uiPrefs.language==='zh'?`已选 ${objects.length} 个 · 未锁定 ${editable.length} 个 · 锁定 ${locked} 个`:`${objects.length} selected · ${editable.length} unlocked · ${locked} locked`;
 root.append(header);
 const generation=documentGeneration,ids=objects.map(o=>o.id);
 const inventory=()=>editorSelectionInventory(doc,spatial?3:2);
 const assertSelection=()=>{
  const live=inventory(),keys=new Set(spatial?spatialGeometryPlotKeys():planarSelectionKeys());
  if(documentGeneration!==generation||in3D()!==spatial||keys.size!==ids.length||ids.some(id=>!keys.has(id)||!live.has(id)))throw Error('Selection changed while editing.');
  return live;
 };
 // One lock transaction and one stale-selection guard in both dimensions.
 const actions=document.createElement('div');actions.className='style-controls-grid bulk-action-grid';
 for(const lock of [true,false]){
  const button=document.createElement('button');button.type='button';button.textContent=translated(lock?'Lock':'Unlock',uiPrefs.language);
  const current=inventory();button.disabled=!ids.some(id=>!!current.get(id)?.item.locked!==lock);
  button.onclick=()=>{
   update(()=>{const live=assertSelection();for(const id of ids)live.get(id).item.locked=lock;},{preservePlayback:true});
   // Structural actions change control applicability; do not retain the focused stale inspector.
   renderProperties();
  };
  actions.append(button);
 }
 const invert=document.createElement('button');invert.type='button';invert.textContent=translated('Invert selection',uiPrefs.language);invert.onclick=()=>{try{assertSelection();invertEditorSelection();}catch(error){notice(error.message);}};actions.append(invert);
 root.append(actions);

 const edit=(property,value,bounds=null)=>update(()=>{
  if(bounds&&(!finite(value)||value<bounds.min||value>bounds.max))throw Error(`${bounds.label}: ${bounds.min}–${bounds.max}.`);
  const live=assertSelection(),targets=compatible(spatial?spatialBulkObjects():planarBulkObjects(),property);
  if(!targets.length)throw Error('No editable objects for this style.');
  if(property==='width'&&targets.some(o=>value>(o.widthMax??100)))throw Error('Width exceeds a selected object limit.');
  for(const {id,family} of targets){
   const obj=live.get(id).item;
   if(spatial||family==='slider'){
    obj[({stroke:'color',fill:'fillColor',width:'lineWidth'})[property]??property]=value;
    if(property==='fill')obj.fillEnabled=true;
   }else{
    obj.style[property]=value;
    if(property==='fill'&&obj.type!=='node'){obj.style.fillEnabled=true;if(obj.type==='ellipse')obj.ellipseFilled=true;}
   }
  }
 });
 const grid=document.createElement('div');grid.className='style-controls-grid';grid.setAttribute('role','group');grid.setAttribute('aria-label','Selected objects appearance');
 const slot=(name)=>{const e=document.createElement('div');e.className='style-slot style-'+name;grid.append(e);return e;};
 function addColor(property,label){
  if(!compatible(objects,property).length)return;
  const target=slot(property.toLowerCase()),value=commonValue(compatible(objects,property),property);
  const control=field(target,label,value||compatible(objects,property)[0].style[property],'color',v=>edit(property,v));
  if(value===null)control.closest('label').dataset.mixed='true';
  appendColorSwatches(target,{scope:spatial?'bulk3d':'bulk',property,apply:v=>edit(property,v)});
 }
 function addNumber(property,label,min,max,step){
  if(!compatible(objects,property).length)return;
  const target=slot(property.toLowerCase()),value=commonValue(compatible(objects,property),property);
  const control=field(target,label,value===null?'':value,'number',v=>edit(property,v,{min,max,label}),{min,max,step});
  if(value===null){control.placeholder=translated('Mixed',uiPrefs.language);control.dataset.mixed='true';}
 }
 function addChoice(property,label,choices){
  const targets=compatible(objects,property);if(!targets.length)return;
  const value=commonValue(targets,property);
  propertyChoice(root,label,[...(value==null?[['','Mixed']]:[]),...choices],value??'',v=>v!==''&&edit(property,v)).parentElement.classList.add('appearance-choice-field');
 }
 addChoice('pointShape','Point style',[['solid','Solid'],['empty','Empty'],['cross','Cross']]);
 addChoice('linePattern','Line style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']]);
 addColor('stroke',!spatial&&objects.every(o=>o.family==='slider')?'Color':'Stroke');addColor('fill','Fill');
 addNumber('opacity','Opacity',0,1,.05);addNumber('width','Width',.1,compatible(objects,'width').reduce((max,o)=>Math.min(max,o.widthMax??100),100),.5);
 addNumber('pointSize','Size',1,100,1);
 if(!grid.querySelector('.style-fill'))grid.classList.add('stroke-only-grid');
 if(grid.childElementCount)root.append(grid);
}
// Plot bounds are a single atomic edit: Enter commits all axes, while a double
// click on any axis caption prepares symmetric bounds without persisting drafts.
// Keep the 2D historical ±1e6 range; the 3D engine intentionally has ±1e4.
function parse2DRegionBound(source){
 const value=r50ParseExpr(String(source),[])({});
 if(!Number.isFinite(value)||Math.abs(value)>1e6)throw Error('2D region value must be finite and within ±1,000,000.');
 return value;
}
function renderProperties3D(root){
 root.classList.add('properties-3d');
 if(mixedSpatialSelection()||spatialSelectionIds().length>1){renderBulkProperties(root,spatialBulkObjects(),true);localizeUI(root,uiPrefs.language);return;}
 if(selectedSlider){const item=doc.algebra?.sliders.find(s=>s.name===selectedSlider);if(item){renderSliderProperties(root,item);localizeUI(root,uiPrefs.language);return;}setSliderSelection([]);}
 const spatial=spatialSelected?.document===doc&&doc.scene3d?.geometry?.find(o=>o.id===spatialSelected.id);
 if(spatial){
  const generation=documentGeneration;
  const edit=(fn,appearance=false)=>update(()=>{const live=doc.scene3d?.geometry?.find(o=>o.id===spatial.id);if(generation!==documentGeneration||spatialSelected?.document!==doc||spatialSelected.id!==spatial.id||!in3D()||mixedSpatialSelection()||spatialSelectionIds().length!==1||!live||(!appearance&&spatialIsLocked(live.id)))throw Error('Spatial object changed or locked.');clearDraft();fn(live);});
  const editAppearance=fn=>edit(fn,true);
  propertyName(root,{...spatial,name:spatial.name||spatial.id},()=>doc.scene3d.geometry.map(o=>({...o,name:o.name||o.id})),edit);
  const labelKey=spatialPointType(spatial.type)?'pointLabel':'displayLabel',labelModeKey=labelKey+'Mode';
  const defaultLabel=spatialPointType(spatial.type)||spatialMeasurementTool(spatial.type)?spatial.name??'':'';
  labelEditor(root,{mode:spatial[labelModeKey]??'plain',value:spatial.showLabel===false?'':(spatial[labelKey]??defaultLabel),
   changeMode:v=>editAppearance(o=>{if(v==='latex'&&o.showLabel!==false&&o[labelKey])validateLatexInput(o[labelKey]);o[labelModeKey]=v;}),
   changeValue:v=>editAppearance(o=>{if(o[labelModeKey]==='latex'&&v)validateLatexInput(v);o[labelKey]=v;delete o.showLabel;})});
  const definition=spatialConstructionExpression(doc,spatial,{fullPrecision:false});
  if(definition!==null){
   const input=field(root,'Expression',definition,'text',value=>{
    const previous=doc.scene3d.geometry.find(o=>o.id===spatial.id)?.plotId;
    const ok=edit(o=>applySpatialConstructionExpression(doc,o.id,value));
    if(ok!==false&&spatial.type==='pointOnPlot'&&doc.scene3d.geometry.find(o=>o.id===spatial.id)?.plotId!==previous)renderProperties();
    return ok;
   });
   input.classList.add('construction-expression-editor');input.dataset.spatialExpressionId=spatial.id;addConstructionReference(input,spatial);
   if(spatial.type==='point')expressionPrecision(input,{readExact:()=>{const live=doc.scene3d.geometry.find(o=>o.id===spatial.id);return live?spatialConstructionExpression(doc,live):null;},sync:synchronizeConstructionExpression});
   input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.isComposing){event.preventDefault();event.stopPropagation();input.blur();}});
  }
  const shape=resolveCommittedSpatial(doc.scene3d.geometry).get(spatial.id),xyz=shape?.xyz;
  if(spatialPointType(spatial.type)){
   const coords=coordinateGrid(root,3);
   for(const [i,axis] of ['x','y','z'].entries()){
    const read=()=>{const live=doc.scene3d.geometry.find(o=>o.id===spatial.id);return live?.xyzExpr?.[i]??resolveCommittedSpatial(doc.scene3d.geometry).get(spatial.id)?.xyz?.[i]??'—';};
    const input=coordinateInput(coords,axis,{read,format:displayCoordinate,editable:spatial.type==='point'&&!spatial.transform&&Boolean(xyz||spatial.xyzExpr),expression:Boolean(spatial.xyzExpr)});
    if(!input.disabled)input.addEventListener('input',()=>{
     const expression=root.querySelector('.construction-expression-editor');
     const live=doc.scene3d.geometry.find(o=>o.id===spatial.id);
     if(!expression||document.activeElement===expression||!live||live.type!=='point'||live.transform)return;
     const values=[...(live.xyzExpr??live.xyz)];
     try{const text=input.value.trim();if(!text)return;values[i]=live.xyzExpr?text:numericExpression(text);expression.value=`(${values.map(displayCoordinate).join(', ')})`;}catch{/* Keep the last valid draft. */}
    });
    input.onchange=()=>{const previous=read();const text=input.value.trim();if(text===String(previous)){synchronizeConstructionExpression();return;}
     try{const ok=edit(o=>{if(o.xyzExpr){const next=[...o.xyzExpr];next[i]=text;applySpatialConstructionExpression(doc,o.id,`(${next.join(', ')})`);}else{o.xyz[i]=numericExpression(text);}});if(ok===false)input.value=displayCoordinate(previous);else input.value=displayCoordinate(read());}
     catch(error){notice(error.message);input.value=displayCoordinate(previous);}
     finally{synchronizeConstructionExpression();}
    };
   }
  }
  if(spatial.type==='triangleCenter'&&!spatial.transform)propertyChoice(root,'Center',SPATIAL_CENTER_KINDS.map(kind=>[kind,kind.startsWith('excenter')?'Excenter '+kind.at(-1):kind[0].toUpperCase()+kind.slice(1)]),spatial.centerKind,v=>edit(o=>{o.centerKind=v;}));
  if(spatialParameterizedTool(spatial.transform??spatial.type)&&spatial.transformParameterExpr===undefined)field(root,(spatial.transform??spatial.type)==='rotatedPoint'?'Angle (rad)':'Scale factor',spatial.transformParameter,'number',v=>edit(o=>{o.transformParameter=v;}),{precision:true});
  const constraintFields=values=>{if(values.length!==2)return root;const group=document.createElement('div');group.className='compact-numeric-grid spatial-constraint-grid';root.append(group);return group;};
  if(spatial.type==='pointOnPlot'){const parent=doc.scene3d.plots.find(p=>p.id===spatial.plotId),labels=spatialPlotConstraintLabels(parent);
   measurementField(root,'Plot ID',spatial.plotId).value=String(spatial.plotId);
   const fields=constraintFields(spatial.parameters);
   for(const [i,value] of spatial.parameters.entries())field(fields,labels[i],value,'number',v=>edit(o=>{const p=[...o.parameters];p[i]=v;if(!compileSpatialPlotPoint(doc.scene3d.plots.find(plot=>plot.id===o.plotId),spatialScalarValues())?.(p))throw Error('Invalid constraint parameter.');o.parameters=p;}),{precision:true});
  }
  if(spatial.type==='pointOnObject'){
   const parent=doc.scene3d.geometry.find(o=>o.id===spatial.refs[0]);
   if(spatialSphereType(parent?.type)){
    const angles=sphereConstraintAngles(spatial.parameters);
    const fields=constraintFields(angles);
    for(const [i,value] of angles.entries())field(fields,['Azimuth (rad)','Elevation (rad)'][i],value,'number',v=>edit(o=>{const a=sphereConstraintAngles(o.parameters);a[i]=v;const p=sphereConstraintDirection(...a);if(!p)throw Error('Invalid spherical angles.');o.parameters=p;}),{precision:true});
   }
   else {const fields=constraintFields(spatial.parameters);for(const [i,value] of spatial.parameters.entries())field(fields,['plotSectionCircle','circle','planeSphereCircle','sphereSphereCircle'].includes(parent?.type)?'Angle (rad)':spatialPlaneType(parent?.type)?['U','V'][i]:'Parameter',value,'number',v=>edit(o=>{const p=[...o.parameters];p[i]=v;if(!validSpatialConstraint(parent.type,p,o.frameNormal))throw Error('Invalid constraint parameter.');o.parameters=p;}),{precision:true});}
  }
  if(spatial.type==='polygon'&&!spatial.transform&&spatial.sides!==undefined)field(root,'Number of sides',spatial.sides,'number',v=>edit(o=>{if(!Number.isInteger(v)||v<3||v>100)throw Error('Regular polygon sides must be 3–100.');o.sides=v;}),{step:1,min:3,max:100});
  if(spatial.type==='regularSolid'&&!spatial.transform)propertyChoice(root,'Solid type',[['tetrahedron','Tetrahedron'],['cube','Cube'],['octahedron','Octahedron'],['dodecahedron','Dodecahedron'],['icosahedron','Icosahedron']],spatial.solidKind??'icosahedron',v=>edit(o=>{o.solidKind=v;}));
  if(['polytope','regularSolid'].includes(spatial.type)&&shape)for(const [label,value] of [['Vertices',shape.vertices.length],['Edges',shape.edges.length],['Faces',shape.faces.length]])measurementField(root,label,value);
  for(const [label,value] of spatialPropertyMeasurements(spatial.type,shape)){
   measurementField(root,label,value);
  }
 if(spatial.type==='bezier'){const row=document.createElement('label');row.className='check compact-property-check';const check=document.createElement('input');check.type='checkbox';check.checked=shape?.closed===true;check.disabled=spatialIsLocked(spatial.id);check.setAttribute('aria-label','Closed curve');check.onchange=()=>{if(edit(live=>{live.closed=check.checked;})!==false)renderProperties();};row.append(check,document.createTextNode(' Closed curve'));root.append(row);}
  if(spatialPointType(spatial.type))propertyChoice(root,'Point style',[['solid','Solid'],['empty','Empty'],['cross','Cross']],spatial.pointShape??'solid',v=>editAppearance(o=>{o.pointShape=v;})).parentElement.classList.add('appearance-choice-field');
  else if(spatialAppearanceApplicable(spatial.type,'linePattern'))propertyChoice(root,'Line style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']],spatial.linePattern??(spatialMeasurementTool(spatial.type)?'dashed':'solid'),v=>editAppearance(o=>{o.linePattern=v;})).parentElement.classList.add('appearance-choice-field');
  const {slot,finish}=appearanceGroup(root,{compact:!spatialFillable(spatial.type),legacyClass:spatialFillable(spatial.type)?'':'spatial-appearance-grid'});
  colorControls(slot('stroke'),{label:'Stroke',value:spatial.color??(isBlackCanvas()?'#ffffff':'#000000'),scope:'geometry3d',property:'color',apply:v=>editAppearance(o=>{o.color=v;})});
  if(spatialFillable(spatial.type))colorControls(slot('fill'),{label:'Fill',value:spatialFillColor(spatial,canvasForeground()),scope:'geometry3d',property:'fill',apply:v=>editAppearance(o=>{o.fillColor=v;o.fillEnabled=true;})});
  const appearance=appearanceCapabilities({point:spatialPointType(spatial.type),opacity:true});
  if(appearance.opacity)opacityControl(slot('opacity'),spatial.opacity??1,v=>editAppearance(o=>{o.opacity=v;}));
  if(appearance.size)field(slot('pointsize'),'Size',spatial.pointSize??4,'number',v=>editAppearance(o=>{o.pointSize=v;}),{min:1,max:100,step:1});
  if(spatialAppearanceApplicable(spatial.type,'width'))widthControl(slot('width'),spatial.lineWidth??1.8,v=>editAppearance(o=>{o.lineWidth=v;}),100);
  finish();localizeUI(root,uiPrefs.language);return;
 }
 const selectedPlot=doc.scene3d?.plots.find(p=>p.id===selected3d);if(!selectedPlot)return;
 const generation=documentGeneration;
 const edit=(fn,appearance=false)=>update(()=>{const live=doc.scene3d?.plots.find(p=>p.id===selectedPlot.id);if(generation!==documentGeneration||!live||!in3D()||mixedSpatialSelection()||selected3d!==selectedPlot.id||(!appearance&&live.locked))throw Error('3D plot changed or locked while editing.');fn(live);});
 const editAppearance=fn=>edit(fn,true);
 propertyName(root,selectedPlot,()=>doc.scene3d.plots,edit);
 labelEditor(root,{mode:selectedPlot.displayLabelMode??'latex',value:selectedPlot.displayLabel??'',
  changeMode:v=>editAppearance(p=>{if(v==='latex'&&p.displayLabel)validateLatexInput(p.displayLabel);p.displayLabelMode=v;}),
  changeValue:v=>editAppearance(p=>{if((p.displayLabelMode??'latex')==='latex'&&v)validateLatexInput(v);p.displayLabel=v;})});
 const parametric=['parametric3d','parametricCurve3d'].includes(selectedPlot.kind);
 const coordinateMode=selectedPlot.coordinateSystem??'cartesian';
 if(parametric)propertyChoice(root,'Coordinate system',[['cartesian','Cartesian'],['cylindrical','Cylindrical'],['spherical','Spherical']],coordinateMode,next=>{
  if(next===coordinateMode)return true;
  if(!localizedConfirm('Change coordinate system? Existing expressions will be interpreted in the new coordinates.'))return false;
  const result=edit(p=>{p.coordinateSystem=next;parse3D(p,null,false,spatialScalarValues());});if(result!==false)renderProperties();return result;
 });
 const parameter=selectedPlot.kind==='parametricCurve3d'?'t':'u, v';
 const components=coordinateMode==='cylindrical'?['r','θ','z']:coordinateMode==='spherical'?['ρ','θ','φ']:['x','y','z'];
 const componentLabels=parametric?components.map(c=>`${c}(${parameter})`):selectedPlot.kind==='domain3d'?['F(z)']:selectedPlot.kind==='surface3d'?['f(x, y)']:selectedPlot.kind==='implicit3d'?['F(x, y, z)']:['X(x, y, z)','Y(x, y, z)','Z(x, y, z)'];
 for(const [i,label] of componentLabels.entries()){const key=['a','b','c'][i];field(root,label,selectedPlot[key],'text',value=>edit(p=>{p[key]=value;parse3D(p,null,false,spatialScalarValues());}));}
 if(selectedPlot.kind==='parametricCurve3d')parameterRanges(root,['tMin','tMax'],selectedPlot,parse3DRangeExpression,edit);
 if(selectedPlot.kind==='parametric3d')parameterRanges(root,['uMin','uMax','vMin','vMax'],selectedPlot,parse3DRangeExpression,edit);
 drawingRegion(root,selectedPlot.bounds,{dimension:3,parseBound:parse3DRangeExpression,commit:bounds=>edit(p=>{p.bounds=bounds;if(doc.scene3d.options.fixRegion===true)doc.scene3d.options.fixedBounds={...bounds};}),conditionValue:selectedPlot.regionCondition,conditionCommit:value=>edit(p=>{p.regionCondition=value;})});
 if(selectedPlot.kind==='vector3d')vectorOptions(root,selectedPlot,edit,plotCapability(selectedPlot).densityMax);
 if(selectedPlot.kind==='domain3d'){
  propertyChoice(root,'Height represents',[['modulus','Modulus |F(z)|'],['argument','Argument arg F(z)']],selectedPlot.heightMode,next=>{const ok=edit(p=>{const was=p.heightMode;p.heightMode=next;
   if(was==='modulus'&&next==='argument'&&p.bounds.zMin===0){p.bounds.zMin=-Math.PI;p.bounds.zMax=Math.PI;}
   else if(was==='argument'&&next==='modulus'&&Math.abs(p.bounds.zMin+Math.PI)<1e-9&&Math.abs(p.bounds.zMax-Math.PI)<1e-9){
    const f=parseComplexExpression(p.a,spatialScalarValues());let max=0;for(let j=0;j<=6;j++)for(let i=0;i<=6;i++){
     const x=p.bounds.xMin+(p.bounds.xMax-p.bounds.xMin)*i/6,y=p.bounds.yMin+(p.bounds.yMax-p.bounds.yMin)*j/6;
     try{const h=Math.hypot(...f(x,y));if(Number.isFinite(h)&&h<=1e4)max=Math.max(max,h);}catch{}
    }p.bounds.zMin=0;p.bounds.zMax=Math.max(4,Math.min(1e4,Math.ceil(max*1.05)));
   }
  });if(ok!==false)renderProperties();return ok;});
 }
 if(['parametricCurve3d','vector3d'].includes(selectedPlot.kind))propertyChoice(root,'Line style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']],selectedPlot.linePattern??'solid',v=>editAppearance(p=>{p.linePattern=v;})).parentElement.classList.add('appearance-choice-field');
 if(selectedPlot.kind==='domain3d'&&!selectedPlot.colorRange)propertyChoice(root,'Color scheme',[...DOMAIN_COLOR_SCHEMES,['solid','Single color']],selectedPlot.colorMode,value=>{const ok=editAppearance(p=>{if(!plotState(p).paletteEnabled)throw Error('Disable Color range first.');p.colorMode=value;});if(ok!==false)renderProperties();return ok;},!plotState(selectedPlot).paletteEnabled);
 if(selectedPlot.kind!=='domain3d'||selectedPlot.colorRange)propertyChoice(root,'Color scheme',IMPLICIT_COLOR_SCHEMES,selectedPlot.rangePalette??'range',value=>editAppearance(p=>{if(!p.colorRange)throw Error('Enable Color range first.');p.rangePalette=value;}),!selectedPlot.colorRange).parentElement.title=selectedPlot.colorRange?'':'Enable Color range first.';
 const {slot,finish}=appearanceGroup(root);
 const apply=v=>editAppearance(p=>{if(!plotState(p).solidEnabled)throw Error('This color scheme uses automatic colors.');p.color=v;});
 colorControls(slot('stroke'),{label:plotCapability(selectedPlot).widthMax?'Stroke':'Fill',value:selectedPlot.color,scope:'plot3d',property:'color',disabled:!plotState(selectedPlot).solidEnabled,apply});
 opacityControl(slot('opacity'),selectedPlot.opacity,v=>editAppearance(p=>{p.opacity=v;}));
 if(plotCapability(selectedPlot).widthMax)widthControl(slot('width'),selectedPlot.lineWidth??1.5,v=>editAppearance(p=>{p.lineWidth=v;}),plotCapability(selectedPlot).widthMax);
 propertyCheck(slot('color-range'),'Color range',selectedPlot.colorRange,checked=>{const ok=editAppearance(p=>{p.colorRange=checked;});if(ok!==false)renderProperties();return ok;});
 finish();
 localizeUI(root,uiPrefs.language);
}
function renderNewFreehandControls(root){
 const header=document.createElement('h3');header.textContent='Free curve';root.append(header);
 const grid=document.createElement('div');grid.className='freehand-shape-grid';root.append(grid);
 const choice=(title,value,options,change)=>{
  const l=document.createElement('label');l.className='field';l.textContent=title;
  const s=document.createElement('select');s.setAttribute('aria-label',title);
  for(const [key,caption]of options){const opt=document.createElement('option');opt.value=key;opt.textContent=translated(caption,uiPrefs.language);s.append(opt);}
  s.value=value;s.onchange=()=>{change(s.value);renderProperties();};l.append(s);grid.append(l);
 };
 choice('Shape',freehandShapeMode,SHAPE_CHOICES,v=>freehandShapeMode=v);
 const l=document.createElement('label');l.className='check freehand-regular-check';
 const cb=document.createElement('input');cb.type='checkbox';cb.checked=freehandRegular;cb.onchange=()=>freehandRegular=cb.checked;
 l.append(cb,document.createTextNode(' Regular'));grid.append(l);
 const shaped=freehandShapeMode!=='free';
 choice('Line style',shaped&&!SHAPE_LINE_CHOICES.some(([v])=>v===freehandLine)?'solid':freehandLine,shaped?SHAPE_LINE_CHOICES:LINE_CHOICES,v=>freehandLine=v);
 choice('Arrowheads',shaped?'none':visibleArrowheads(freehandLine,freehandHeads),FREE_CURVE_HEAD_CHOICES,v=>freehandHeads=v);
 const arrow=grid.querySelector('select[aria-label="Arrowheads"]');arrow.disabled=shaped;
}
// A lock propagates through every transitive geometric dependency without
// modifying descendants' own lock flags. Independently locked children stay locked
// when their parent is unlocked. Algebra expressions can depend on named sliders.
function sliderAffected(name){return sliderDependents(doc,name);}
const lockedAxisIds=Object.values(AXIS_OBJECTS).filter(o=>o.locked).map(o=>o.id);
function objectEffectivelyLocked(id){return effectivelyLocked(doc,id,lockedAxisIds);}
function anyObjectLocked(ids){const locked=lockedObjectIds(doc,lockedAxisIds);return [...ids].some(id=>locked.has(id));}
function selectSlider(name){if(in3D())return selectSpatialEntry('slider',name);selected=null;selectedIds.clear();spatialSelected=null;setSelectedPlots([]);setSliderSelection([name]);renderAlgebra();renderList();renderProperties();scheduleRender();}
function togglePlanarSlider(name){
 if(!doc.algebra?.sliders.some(s=>s.name===name))return;
 setSliderSelection(toggleIds(liveSelectedSliders(),name));renderAlgebra();renderList();renderProperties();scheduleRender();
}
// A slider's semantic definition is independent of its Name, like every other
// Properties Expression. Do not store a second formula that could go stale.
function sliderExpression(slider){
 return `Slider(${[slider.min,slider.max,slider.step,slider.value,slider.playSpeed??1,slider.playMode??'periodic'].join(', ')})`;
}
function parseSliderExpression(source){
 const match=String(source).trim().match(/^Slider\s*\((.*)\)$/i);
 if(!match)throw Error('Use Slider(min, max[, step, value, speed, mode]).');
 const args=splitAlgebraArguments(match[1]);
 if(args.length<2||args.length>6||args.some(a=>!a.trim()))throw Error('Slider requires 2–6 nonempty arguments.');
 let mode='periodic';
 if(args.length===6){mode=args.pop().trim().replace(/^["']|["']$/g,'').toLowerCase();if(!SLIDER_PLAY_MODES.includes(mode))throw Error('Slider mode must be periodic, oscillatory, or once.');}
 const numbers=args.map(arg=>evaluateAlgebra(arg));
 return {min:numbers[0],max:numbers[1],step:numbers[2]??0.1,value:numbers[3]??numbers[0],playSpeed:numbers[4]??1,playMode:mode};
}
function addConstructionReference(input,object,slider=false){
 const link=document.createElement('a');link.className='property-expression-reference';
 const spatial=in3D(),type=object.type;
 const aliases=spatial?{
  pointOnPlot:'pointOnObject',lineIntersection:'intersectionPoints',linePlaneIntersection:'intersectionPoints',lineSphereIntersection:'intersectionPoints',lineCircleIntersection:'intersectionPoints',circleCircleIntersection:'intersectionPoints',linePlotIntersection:'intersectionPoints',planeIntersection:'intersectionCurve',planeSphereCircle:'intersectionCurve',sphereSphereCircle:'intersectionCurve',plotSectionSegment:'intersectionCurve',plotSectionCircle:'intersectionCurve',dihedralAngleMeasurement:'angleMeasurement',linePlaneAngleMeasurement:'angleMeasurement',plotNormal:'normalPlane',circumsphere:'sphere',closedSpline:'spline',plotTangentPlane:'tangentPlane',reflectedPoint:'reflection',axialReflection:'reflection',pointReflection:'reflection'
 }:{intersection:'circleIntersection',circleCircleIntersection:'circleIntersection',generalIntersection:'circleIntersection',fixedLength:'segment',fixedAngle:'angle',circleThrough3:'circle'};
 const transform=spatial?({reflectedPoint:'reflection',axialReflection:'reflection',pointReflection:'reflection'}[object.transform]??object.transform):type==='transformCopy'?({translate:'translation',rotate:'rotation',reflect:'reflection',dilate:'dilation',invert:'circleInversion'}[object.transform]):null;
 const tool=transform||(spatial&&type==='polygon'?(object.polygonKind??(object.sides!==undefined?'regularPolygon':'polygon')):aliases[type]??type);
 const expressionSection=slider?'slider-construction-parameters':!spatial&&['function','implicit','parametric','vectorField','domainColoring'].includes(type)?'plots2d':!spatial&&['node','morphism','text'].includes(type)?'semantic-expression-reference':null;
 link.href=expressionSection?'expression-reference.html?v=round31931256615146384710518366676#'+expressionSection:'geometry-reference.html?v=round31931256615146384710518366676#'+(spatial?'spatial':'planar')+'-'+tool+'-tool';link.target='_blank';link.rel='noopener';
 link.textContent=translated('Reference',uiPrefs.language);
 const field=input.closest('label');
 const heading=document.createElement('span');heading.className='property-expression-heading';
 const caption=document.createElement('span');caption.textContent=field.dataset.propertyLabel;
 input.setAttribute('aria-label',field.dataset.propertyLabel);
 field.firstChild.remove();heading.append(caption);field.before(heading);heading.append(link);
 field.classList.add('property-expression-input');
}
function renderSliderProperties(root,item){
 const generation=documentGeneration,spatial=in3D();
 const edit=(fn,{rebase=false,appearance=false}={})=>{
  // Editing one slider must not terminate the independent playback of its peers.
  // Split the shared animation undo boundary at this ordinary document edit.
  const ok=update(()=>{const live=doc.algebra?.sliders.find(s=>s.name===item.name);if(generation!==documentGeneration||!live||selectedSlider!==item.name||in3D()!==spatial||(spatial?mixedSpatialSelection():planarSelectionKeys().length>1)||(!appearance&&live.locked))throw Error('Slider changed or locked.');fn(live);},{preservePlayback:true});
  if(ok!==false&&rebase){const live=doc.algebra?.sliders.find(s=>s.name===selectedSlider);const state=playingSliders.get(live?.name);if(state){state.startValue=live.value;state.elapsed=0;}}
  return ok;
 };

 field(root,'Name',item.name,'text',v=>{
  if(playingSliders.has(item.name))stopSliderPlayback(item.name,{refresh:false});
  const ok=edit(live=>{
   if(!validSliderName(v)||doc.objects.some(o=>o.name===v)||(doc.scene3d?.geometry??[]).some(o=>o.name===v||o.id===v)||doc.algebra.sliders.some(x=>x!==live&&x.name===v))throw Error('Invalid or duplicate slider name.');
   const old=live.name,mapping=new Map([[old,v]]);for(const o of doc.objects){if(o.xyExpr)o.xyExpr=o.xyExpr.map(f=>remapScalarNames(f,mapping));if(o.measureExpr)for(const k of Object.keys(o.measureExpr))o.measureExpr[k]=remapScalarNames(o.measureExpr[k],mapping);if(['function','implicit','domainColoring'].includes(o.type)&&o.expr)o.expr=o.expr.replace(new RegExp('\\b'+old+'\\b','g'),v);
    if(['parametric','vectorField'].includes(o.type))for(const key of ['xExpr','yExpr','rExpr'])if(o[key])o[key]=o[key].replace(new RegExp('\\b'+old+'\\b','g'),v);}for(const o of doc.scene3d?.geometry??[]){if(o.xyzExpr)o.xyzExpr=o.xyzExpr.map(f=>remapScalarNames(f,mapping));if(o.transformParameterExpr!==undefined)o.transformParameterExpr=remapScalarNames(o.transformParameterExpr,mapping);if(o.radiusExpr!==undefined)o.radiusExpr=remapScalarNames(o.radiusExpr,mapping);if(o.fractionExpr!==undefined)o.fractionExpr=remapScalarNames(o.fractionExpr,mapping);}for(const p of doc.scene3d?.plots??[])remapSpatialPlot(p,Object.keys(spatialScalarValues()),mapping,Object.keys(spatialScalarValues()).map(n=>n===old?v:n));live.name=v;setSliderSelection([v]);
  });
  return ok;
 });
 const expressionInput=field(root,'Expression',sliderExpression(item),'text',value=>edit(live=>{
  Object.assign(live,parseSliderExpression(value));
 },{rebase:true}));
 expressionInput.classList.add('construction-expression-editor','slider-expression-editor');addConstructionReference(expressionInput,item,true);
 const range=document.createElement('div');range.className='slider-range-grid';root.append(range);
 for(const [key,label] of [['min','Minimum'],['max','Maximum'],['step','Step'],['value','Value']])field(range,label,item[key],'number',v=>edit(live=>{live[key]=v;if(key!=='value')live.value=Math.max(live.min,Math.min(live.max,live.value));},{rebase:true}));
 const playback=document.createElement('div');playback.className='slider-playback-grid';root.append(playback);
 propertyChoice(playback,'Play mode',SLIDER_PLAY_MODES.map(value=>[value,value==='periodic'?'Periodic':value==='oscillatory'?'Oscillatory':'Once']),item.playMode??'periodic',v=>edit(live=>{live.playMode=v;},{rebase:true}));
 field(playback,'Speed (cycles/s)',item.playSpeed??1,'number',v=>edit(live=>{if(v<.05||v>10)throw Error('Speed must be between 0.05 and 10 cycles/s.');live.playSpeed=v;},{rebase:true}),{min:.05,max:10});localizeUI(playback,uiPrefs.language);
 const valueTrack=document.createElement('div');valueTrack.className='slider-property-track';root.append(valueTrack);
 const valueInput=document.createElement('input');valueInput.className='slider-property-value-range';valueInput.type='range';valueInput.min=String(item.min);valueInput.max=String(item.max);valueInput.step=String(item.step);valueInput.value=String(item.value);valueInput.setAttribute('aria-label',translated('Slider value',uiPrefs.language)+' '+item.name);valueTrack.append(valueInput);
 let sliderBefore=null;
 const startTrackEdit=()=>{
  if(sliderBefore!==null)return;
  // Direct manipulation pauses only the slider being dragged. Other independent
  // sliders continue; split their shared undo session before this gesture.
  if(playingSliders.has(item.name))stopSliderPlayback(item.name,{refresh:false});
  if(playingSliders.size){const boundary=JSON.stringify(doc);if(playbackBefore!==null&&playbackBefore!==boundary)recordUndo(playbackBefore);playbackBefore=boundary;}
  sliderBefore=JSON.stringify(doc);
 };
 valueInput.onpointerdown=startTrackEdit;valueInput.onkeydown=startTrackEdit;
 valueInput.oninput=()=>{
  startTrackEdit();const before=JSON.stringify(doc);
  try{const live=doc.algebra?.sliders.find(s=>s.name===item.name);if(!live||live.locked||documentGeneration!==generation)throw Error('Slider changed or locked.');live.value=Number(valueInput.value);recalculateAlgebra(doc,{recoverUndefined:true});validateDoc(doc);expressionInput.value=sliderExpression(live);documentRevision++;const row=[...document.querySelectorAll(in3D()?'#objects-3d [data-slider]':'#objects [data-slider], #algebra-list [data-slider]')].find(el=>el.dataset.slider===live.name);const label=row?.querySelector('.algebra-entry-label');if(label)label.textContent=live.name+' = '+Number(live.value.toPrecision(7));renderList();scheduleRender();}
  catch(error){doc=JSON.parse(before);valueInput.value=String(doc.algebra?.sliders.find(s=>s.name===item.name)?.value??item.value);notice(error.message);renderList();scheduleRender();}
 };
 valueInput.onchange=()=>{commitEdit(sliderBefore);sliderBefore=null;if(playingSliders.size)playbackBefore=JSON.stringify(doc);renderAlgebra();renderProperties();};

 // Keep the live track next to its definition in both dimensions.
 root.insertBefore(valueTrack,range);
 // Spatial sliders have no canvas representation.
 if(in3D())return;
 const appearance=document.createElement('div');appearance.className='style-controls-grid stroke-only-grid slider-appearance-grid';appearance.setAttribute('role','group');appearance.setAttribute('aria-label','Slider appearance');root.append(appearance);
 const colorSlot=document.createElement('div');colorSlot.className='style-slot style-stroke';appearance.append(colorSlot);colorControls(colorSlot,{label:'Color',value:item.color??'#2563eb',scope:'slider',property:'stroke',apply:v=>edit(live=>{live.color=v;},{appearance:true})});
 const opacitySlot=document.createElement('div');opacitySlot.className='style-slot style-opacity';appearance.append(opacitySlot);opacityControl(opacitySlot,item.opacity??1,v=>edit(live=>{live.opacity=v;},{appearance:true}));
 const border=document.createElement('label');border.className='check';const borderInput=document.createElement('input');borderInput.type='checkbox';borderInput.checked=item.border!==false;borderInput.onchange=()=>edit(live=>{live.border=borderInput.checked;},{appearance:true});const borderText=document.createElement('span');borderText.textContent='Show border';border.append(borderInput,borderText);border.classList.add('slider-border-control');opacitySlot.append(border);
}
function renderProperties(){
 const root=$('properties');
 // Rebuilding a property control must not jump the mobile Properties pane
 // (or its enclosing panel) back to the top. Preserve all scroll owners.
 const scrollOwners=[];
 const pageScroll=document.scrollingElement;
 for(let node=root;node;node=node.parentElement){
  if(node.scrollHeight>node.clientHeight+1||node.scrollWidth>node.clientWidth+1)
   scrollOwners.push([node,node.scrollTop,node.scrollLeft]);
 }
 if(pageScroll&&!scrollOwners.some(([node])=>node===pageScroll))scrollOwners.push([pageScroll,pageScroll.scrollTop,pageScroll.scrollLeft]);
 try{renderPropertiesContent();}finally{
  for(const [node,top,left] of scrollOwners){node.scrollTop=top;node.scrollLeft=left;}
 }

 let locked=false,explanation="Locked — unlock in the three-dot menu.";
 if(in3D()?(mixedSpatialSelection()||spatialSelectionIds().length>1):planarSelectionKeys().length>1)return;
 if(selectedSlider){locked=!!doc.algebra?.sliders.find(s=>s.name===selectedSlider)?.locked;}
 else if(in3D()&&!mixedSpatialSelection()&&spatialSelectionIds().length<=1){
  const o=spatialSelected?.document===doc&&doc.scene3d?.geometry?.find(o=>o.id===spatialSelected.id);
  if(o){locked=spatialIsLocked(o.id);if(locked)explanation=lockExplanation(o,in3D());}
  else locked=!!doc.scene3d?.plots.find(p=>p.id===selected3d)?.locked;
 }else if(!in3D()&&activeSelection().length<=1){
  const o=activeSelection()[0]||get(doc,selected);if(o){locked=objectEffectivelyLocked(o.id);if(locked)explanation=lockExplanation(o,in3D());}
 }
 if(!locked)return;
 for(const control of root.querySelectorAll('input,select,textarea,button')){
  const appearance=control.closest('.style-slot,.appearance-choice-field')||control.closest('[data-property-label="Color scheme"]')||(!selectedSlider&&control.closest('[data-property-label="Label"],[data-property-label="Label format"]')&&(in3D()||!['text','node','morphism'].includes((activeSelection()[0]||get(doc,selected))?.type)));
  if(selectedSlider?control.closest('.slider-appearance-grid'):appearance)continue;
  if(control.matches('textarea,input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=button])'))control.readOnly=true;
  else control.disabled=true;
 }
 const note=document.createElement('p');note.className='subtle lock-explanation';note.textContent=translated(explanation,uiPrefs.language);root.prepend(note);
}
function renderPropertiesContent(){
 syncSelectedObjectFillControls();
 if(in3D()){const root=$('properties');root.replaceChildren();renderProperties3D(root);return;}

 const root=$('properties');root.classList.remove('properties-3d');root.replaceChildren();
 const objects=activeSelection();
 if(planarSelectionKeys().length>1){renderBulkProperties(root,planarBulkObjects());localizeUI(root,uiPrefs.language);return;}
 if(selectedSlider){const item=doc.algebra?.sliders.find(s=>s.name===selectedSlider);if(item){renderSliderProperties(root,item);localizeUI(root,uiPrefs.language);return;}setSliderSelection([]);}
 const o=objects[0]||get(doc,selected);
 if(!o){if(tool==='freehand'){renderNewFreehandControls(root);localizeUI(root,uiPrefs.language);}return;}
 // IMPORTANT: never mutate a captured object. Failed validation, undo and imports
 // replace the document and make the old object reference stale. Resolve by ID in
 // every transaction, preventing false-success edits that silently do nothing.
 const editorGeneration=documentGeneration;
 const edit=(fn,appearance=false)=>update(()=>{const live=get(doc,o.id);
  if(editorGeneration!==documentGeneration||!live||live.type!==o.type||(!appearance&&objectEffectivelyLocked(live.id))||in3D()||selected!==o.id||activeSelection().length!==1||selectedSlider)throw Error('Object changed while editing. Please reselect it.');
  fn(live);
 });
 const editAppearance=fn=>edit(fn,true);
 // Name is the first editable property for every selected geometry object.
 propertyName(root,o,()=>doc.objects,edit);
 // Identity and display label precede the name-free construction expression.
 const renderConstructionExpression=()=>{
  const definition=constructionExpression(doc,o);
  if(definition===null)return;
  const algebraInput=field(root,'Expression',definition,'text',value=>edit(live=>applyConstructionExpression(doc,live.id,value)));
  algebraInput.classList.add('construction-expression-editor');
  algebraInput.dataset.objectId=o.id;addConstructionReference(algebraInput,o);
  if(['point','text','node'].includes(o.type)){
   // Focus exposes exact stored coordinates. Never write the rounded view back
   // merely because focus moved away; field() tracks the accepted value.
   expressionPrecision(algebraInput,{readExact:()=>{const live=get(doc,o.id);return live?constructionExpression(doc,live,{fullPrecision:true}):null;},sync:synchronizeConstructionExpression});
  }

  if(o.edgeOf){algebraInput.readOnly=true;const owner=get(doc,o.edgeOf);const reason=owner?`This edge belongs to ${owner.name}. Edit that object to change the edge.`:'Derived side: edit the parent construction to change this edge.';algebraInput.title=translated(reason,uiPrefs.language);algebraInput.closest('label').title=algebraInput.title;}
 };
 if(pointRole(o,id=>get(doc,id))||!['node','morphism','text'].includes(o.type)){
  const point=pointRole(o,id=>get(doc,id)),key=point?'pointLabel':'displayLabel',modeKey=key+'Mode';
  labelEditor(root,{mode:o[modeKey]||'plain',value:o[key]??(point?o.name:''),
   changeMode:v=>editAppearance(live=>{if(v==='latex'&&live[key])validateLatexInput(live[key]);live[modeKey]=v;}),
   changeValue:v=>editAppearance(live=>{if(live[modeKey]==='latex'&&v)validateLatexInput(v);live[key]=v;})});
 }
 if(['text','node','morphism'].includes(o.type))labelEditor(root,{mode:o.textMode||'plain',value:o.text,multiline:true,
  changeMode:v=>edit(live=>{if(v==='latex')validateLatexInput(live.text);live.textMode=v;}),
  changeValue:v=>edit(live=>{if(live.textMode==='latex')validateLatexInput(v);live.text=v;})});
 // Plots have dedicated mathematical inputs; retain constructor support outside Properties.
 if(!['function','parametric','implicit','vectorField','domainColoring'].includes(o.type))renderConstructionExpression();
 if(o.measureExpr?.amount!==undefined)field(root,'Transformation amount',o.measureExpr.amount,'text',value=>edit(live=>bindMeasurement(doc,live,'amount',value)));
 if(o.type==='triangleCenter')propertyChoice(root,'Center',CENTER_KINDS.map(kind=>[kind,kind.startsWith('excenter')?'Excenter '+kind.at(-1):kind[0].toUpperCase()+kind.slice(1)]),o.centerKind,v=>edit(live=>{live.centerKind=v;}));
 if(['point','node','text'].includes(o.type)){
  const coords=coordinateGrid(root,2);for(let i=0;i<2;i++){
   const read=()=>{const live=get(doc,o.id);return live?.xyExpr?.[i]??live?.xy?.[i]??o.xy[i];};
   const input=coordinateInput(coords,i?'y':'x',{read,format:displayCoordinate,expression:o.type==='point'&&Boolean(o.xyExpr)});
   // Coordinate text is not committed until change/blur. While it is being
   // edited, preview a *valid* coordinate in Expression so the two Properties
   // controls never visibly disagree. Do not mutate the document or history
   // during typing; the existing transactional onchange remains authoritative.
   if(o.type==='point')input.addEventListener('input',()=>{
    const expression=root.querySelector('.construction-expression-editor');
    if(!expression||document.activeElement===expression)return;
    const live=get(doc,o.id);if(!live||live.type!=='point')return;
    const values=[...(live.xyExpr||live.xy)];
    try{
     const candidate=input.value.trim();
     if(live.xyExpr){if(!candidate)return;values[i]=candidate;}
     else values[i]=numericExpression(candidate);
     if(values.some(value=>value===undefined||value===null))return;
     expression.value=`(${values.map(displayCoordinate).join(', ')})`;
    }catch{/* Incomplete/invalid input is not a mathematical expression. */}
   });
   input.onchange=()=>{
    const current=get(doc,o.id),previous=String(current?.xyExpr?.[i]??current?.xy?.[i]??o.xy[i]);const text=input.value.trim();
    if(text===previous){synchronizeConstructionExpression();return;}
    if(o.type==='point'&&current?.xyExpr){
     const ok=edit(live=>{const next=[...live.xyExpr];next[i]=text;live.xyExpr=next;});
     if(ok===false)input.value=previous;else input.value=String(get(doc,o.id)?.xyExpr?.[i]??text);
     return;
    }
    let v;try{v=numericExpression(text);}catch(error){notice(error.message);input.value=previous;synchronizeConstructionExpression();return;}
    if(Object.is(v,current?.xy?.[i])){input.value=displayCoordinate(v);synchronizeConstructionExpression();return;}
    const ok=edit(live=>{const before=clone(doc);live.xy[i]=v;guardAnchorMove(before,doc,live.id);});input.value=ok===false?displayCoordinate(Number(previous)):displayCoordinate(get(doc,o.id)?.xy?.[i]??o.xy[i]);
   };
  }
 }
 if(['text','node','morphism'].includes(o.type)&&o.textMode!=='latex'){
  propertyChoice(root,'Font', [['Georgia, serif','Serif'],['Arial, sans-serif','Sans-serif'],['Consolas, monospace','Monospace'],['Verdana, sans-serif','Verdana'],['Trebuchet MS, sans-serif','Trebuchet'],['Palatino Linotype, serif','Palatino'],['Times New Roman, serif','Times']],o.fontFamily||(o.type==='text'?'Arial, sans-serif':'Georgia, serif'),v=>edit(live=>{live.fontFamily=v;}));
 }
 if(['text','node'].includes(o.type)){
  const row=o.type==='node'?document.createElement('div'):root;
  if(o.type==='node'){row.className='node-font-row';root.append(row);}
  field(row,'Font size',o.fontSize||18,'number',v=>edit(live=>{if(!finite(v)||v<5||v>200)throw Error('Font size must be 5–200.');live.fontSize=v;}),{min:5,max:200,step:1});
  if(o.type==='node'){const border=document.createElement('label');border.className='check compact-property-check';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!o.nodeBorder;cb.onchange=()=>edit(live=>live.nodeBorder=cb.checked);border.append(cb,document.createTextNode(' Node border'));row.append(border);}
 }
 if(o.type==='freehand'){
  const shape=o.curveShape||'free';
  const grid=document.createElement('div');grid.className='freehand-shape-grid';root.append(grid);
  const buildChoice=(title,value,options,apply)=>{
   const label=document.createElement('label');label.className='field';if(title==='Line style'||title==='Arrowheads')label.classList.add('appearance-choice-field');label.append(document.createTextNode(title));
   const select=document.createElement('select');select.setAttribute('aria-label',title);
   for(const [key,caption]of options){const option=document.createElement('option');option.value=key;option.textContent=translated(caption,uiPrefs.language);select.append(option);}
   select.value=value;select.onchange=()=>apply(select.value);label.append(select);grid.append(label);return select;
  };
  const shapeSelect=buildChoice('Shape',shape,SHAPE_CHOICES,next=>{freehandShapeMode=next;
   const current=get(doc,o.id),raw=current?.rawPath||current?.path;
   const prepared=next==='free'&&current?.rawPath?{path:current.rawPath,closed:false}:shapeFromStroke(raw,next,current?.curveRegular!==false);
   if(!prepared){shapeSelect.value=current?.curveShape||'free';notice('Draw a larger closed stroke for this shape.');return;}
   if(edit(live=>{live.curveShape=next;live.path=prepared.path;live.closed=prepared.closed;
    if(next!=='free')live.rawPath=raw.map(p=>p.slice());else delete live.joinStyle;
   })!==false)renderProperties();
  });
  const regularLabel=document.createElement('label');regularLabel.className='check freehand-regular-check';
  const regularCheckbox=document.createElement('input');regularCheckbox.type='checkbox';regularCheckbox.checked=o.curveRegular!==false;
  regularCheckbox.onchange=()=>{freehandRegular=regularCheckbox.checked;
   const current=get(doc,o.id),raw=current?.rawPath||current?.path;
   const prepared=current?.curveShape&&current.curveShape!=='free'?shapeFromStroke(raw,current.curveShape,regularCheckbox.checked):null;
   if(edit(live=>{live.curveRegular=regularCheckbox.checked;if(prepared){live.path=prepared.path;live.closed=true;}})===false)regularCheckbox.checked=!regularCheckbox.checked;
  };
  regularLabel.append(regularCheckbox,document.createTextNode(' Regular'));grid.append(regularLabel);
  const isShape=shape!=='free',line=o.curveLine||'solid';
  buildChoice('Line style',isShape&&!SHAPE_LINE_CHOICES.some(([v])=>v===line)?'solid':line,isShape?SHAPE_LINE_CHOICES:LINE_CHOICES,next=>{freehandLine=next;
   if(editAppearance(live=>{live.curveLine=next;})!==false)renderProperties();
  });
  const heads=o.curveHeads||o.curveArrows||'none';
  const headSelect=buildChoice('Arrowheads',isShape?'none':visibleArrowheads(line,FREE_CURVE_HEAD_CHOICES.some(([v])=>v===heads)?heads:'none'),FREE_CURVE_HEAD_CHOICES,next=>{freehandHeads=next;editAppearance(live=>{live.curveHeads=next;});});
  headSelect.disabled=isShape;
  headSelect.title=isShape?'Arrows are unavailable for ellipses and polygons.':'';
 }
 if(o.type==='morphism'){
  const appearance=inheritedMorphismAppearance(o);
  const morphStyleGrid=document.createElement('div');morphStyleGrid.className='compact-properties-grid';root.append(morphStyleGrid);
  const morphChoice=(title,value,options,key)=>{const label=document.createElement('label');label.className='field appearance-choice-field';label.textContent=title;const choice=document.createElement('select');choice.setAttribute('aria-label',title);
   for(const [id,caption] of options){const option=document.createElement('option');option.value=id;option.textContent=caption;choice.append(option);}
   choice.value=value;choice.onchange=()=>{const next=choice.value;if(editAppearance(live=>{live[key]=next;})===false)return;
    if(key==='morphismLine')renderProperties();
   };label.append(choice);morphStyleGrid.append(label);};
  morphChoice('Line style',appearance.line,LINE_CHOICES,'morphismLine');
  morphChoice('Arrowheads',visibleArrowheads(appearance.line,appearance.heads),['double','wavy'].includes(appearance.line)?HEAD_CHOICES.slice(0,4):HEAD_CHOICES,'morphismHeads');

  const pair=document.createElement('div');pair.className='property-check-number-pair';root.append(pair);
  const side=document.createElement('label');side.className='check compact-property-check';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!o.swap;
  cb.onchange=()=>edit(live=>{live.swap=cb.checked;});side.append(cb,document.createTextNode(' Swap side'));pair.append(side);
  field(pair,'Bend',o.bend||0,'number',v=>edit(live=>{if(!finite(v)||Math.abs(v)>5)throw Error('Bend range: −5 to 5.');live.bend=v;}),{min:-5,max:5,step:.1});

  const numericGrid=document.createElement('div');numericGrid.className='compact-numeric-grid diagram-numeric-grid';numericGrid.setAttribute('role','group');numericGrid.setAttribute('aria-label','Arrow label positioning');root.append(numericGrid);
  field(numericGrid,'Label position',o.labelT??.5,'number',v=>edit(live=>{if(!finite(v)||v<.05||v>.95)throw Error('Label position must be 0.05–0.95.');live.labelT=v;}),{min:.05,max:.95,step:.05});
  field(numericGrid,'Label distance (px)',o.labelDistance??17,'number',v=>edit(live=>{if(!finite(v)||v<0||v>200)throw Error('Label distance must be 0–200 px.');live.labelDistance=v;}),{min:0,max:200,step:1});
  field(numericGrid,'Label shift X (px)',o.labelDx??0,'number',v=>edit(live=>{if(!finite(v)||Math.abs(v)>300)throw Error('Label shift must be between −300 and 300 px.');live.labelDx=v;}),{min:-300,max:300,step:1});
  field(numericGrid,'Label shift Y (px)',o.labelDy??0,'number',v=>edit(live=>{if(!finite(v)||Math.abs(v)>300)throw Error('Label shift must be between −300 and 300 px.');live.labelDy=v;}),{min:-300,max:300,step:1});
 }
 if(o.type==='function')field(root,'f(x)',o.expr,'text',v=>edit(live=>{parseExpression(v,functionSliderParameters(doc));live.expr=v;}));
 if(o.type==='parametric'){
  // Legacy documents may use u, v or the historical split u/v scheme.
  // Present t consistently, converting both expressions only when edited.
  const toT=(expr,axis,parameter)=>parameter?renameCurveParameter(expr,parameter,'t',Object.keys(functionSliderParameters(doc))):renameCurveParameter(expr,axis==='x'?'u':'v','t',Object.keys(functionSliderParameters(doc)));
  const xText=toT(o.xExpr,'x',o.parameter),yText=toT(o.yExpr,'y',o.parameter);
  const change=(axis,value)=>edit(live=>{
   const x=axis==='x'?value:toT(live.xExpr,'x',live.parameter);
   const y=axis==='y'?value:toT(live.yExpr,'y',live.parameter);
   parseParametric(x,y,'t',functionSliderParameters(doc));live.xExpr=x;live.yExpr=y;live.parameter='t';
  });
  const coordinateMode=o.polar===true?'polar':'cartesian';
  propertyChoice(root,'Coordinate system',[['cartesian','Cartesian'],['polar','Polar']],coordinateMode,next=>{
   if(next===coordinateMode)return true;
   const result=edit(live=>{live.polar=next==='polar';if(live.polar)live.rExpr??='1';});
   if(result!==false)renderProperties();return result;
  });
  if(o.polar){
   field(root,'r(t)',o.rExpr??'1','text',v=>edit(live=>{r50ParseExpr(v,['t',...Object.keys(functionSliderParameters(doc)).filter(name=>name!=='t')]);live.rExpr=v;}));

  }else{
  field(root,'x(t)',xText,'text',v=>change('x',v));
  field(root,'y(t)',yText,'text',v=>change('y',v));
  }
  parameterRanges(root,['tMin','tMax'],o,parse2DRegionBound,edit);
 }
 if(o.type==='implicit')field(root,'F(x, y)',o.expr,'text',v=>edit(live=>{parseImplicit(v,functionSliderParameters(doc));live.expr=v;}));
 if(o.type==='vectorField'){
  field(root,'X(x, y)',o.xExpr,'text',v=>edit(live=>{parseVectorField(v,live.yExpr,functionSliderParameters(doc));live.xExpr=v;}));
  field(root,'Y(x, y)',o.yExpr,'text',v=>edit(live=>{parseVectorField(live.xExpr,v,functionSliderParameters(doc));live.yExpr=v;}));
 }
 if(o.type==='domainColoring'){
  field(root,'F(z)',o.expr,'text',v=>edit(live=>{parseComplexExpression(v,functionSliderParameters(doc));live.expr=v;}));
 }
 if(plotCapability(o).region){
  drawingRegion(root,o.region??{},{dimension:2,parseBound:parse2DRegionBound,disabled:!plotState(o).regionEnabled,conditionValue:o.regionCondition,commit:region=>edit(live=>{live.region=validatePlanarBounds(region);}),conditionCommit:value=>edit(live=>{live.regionCondition=value;})});
 }

 if(o.type==='vectorField')vectorOptions(root,o,edit,plotCapability(o).densityMax);
 if(o.type==='regularPolygon')field(root,'Number of sides',o.sides,'number',v=>edit(live=>{if(!Number.isInteger(v)||v<3||v>100)throw Error('Regular polygon sides must be 3–100.');resizeRegularPolygon(doc,live.id,v);}),{step:1,min:3,max:100});
 for(const [label,value] of planarPropertyMeasurements(o,createResolver(doc)))measurementField(root,label,value);
 if(o.type==='bezier'){const row=document.createElement('label');row.className='check compact-property-check';const check=document.createElement('input');check.type='checkbox';check.checked=o.closed===true;check.setAttribute('aria-label','Closed curve');check.onchange=()=>{if(edit(live=>{live.closed=check.checked;})!==false)renderProperties();};row.append(check,document.createTextNode(' Closed curve'));root.append(row);}
 // Compact appearance controls reuse the existing transaction handlers. Keep
 // fill absent for ineligible types and preserve the existing field order.
 // Keep pattern/point shape on the same horizontal grid as Label format.
 // Freehand and morphisms retain their existing specialized Line style selectors.
 if(pointRole(o,id=>get(doc,id)))propertyChoice(root,'Point style',[['solid','Solid'],['empty','Empty'],['cross','Cross']],o.style.pointShape||'solid',v=>editAppearance(live=>{live.style.pointShape=v;})).parentElement.classList.add('appearance-choice-field');
 else if(planarLinePatternApplicable(o,id=>get(doc,id)))propertyChoice(root,'Line style',[['solid','Solid'],['dashed','Dashed'],['dotted','Dotted']],o.style.linePattern||'solid',v=>editAppearance(live=>{live.style.linePattern=v;})).parentElement.classList.add('appearance-choice-field');
 if(o.type==='domainColoring'){
  propertyChoice(root,'Color scheme',DOMAIN_COLOR_SCHEMES,o.colorMode||'phase-modulus',v=>editAppearance(live=>{live.colorMode=v;}));
  field(root,'Resolution',o.resolution??768,'number',v=>edit(live=>{live.resolution=v;}),{min:MIN_RASTER_RESOLUTION,max:MAX_DOMAIN_RESOLUTION,step:1});
 }
 if(o.type==='implicit'){
  propertyChoice(root,'Color scheme',[...IMPLICIT_COLOR_SCHEMES,...(o.colorMode==='heat'?[['heat','Heat map (legacy)']]:[])],o.colorMode||'range',v=>editAppearance(live=>{if(!plotState(live).paletteEnabled)throw Error('Enable Color range first.');live.colorMode=v;}),!plotState(o).paletteEnabled).parentElement.title=plotState(o).paletteEnabled?'':'Enable Color range first.';
  const resolution=field(root,'Resolution',o.resolution??768,'number',v=>edit(live=>{if(!plotState(live).paletteEnabled)throw Error('Enable Color range first.');live.resolution=v;}),{min:MIN_RASTER_RESOLUTION,max:MAX_DOMAIN_RESOLUTION,step:1});resolution.disabled=!plotState(o).paletteEnabled;if(resolution.disabled)resolution.parentElement.title=resolution.title='Enable Color range first.';
 }
 const {slot:styleSlot,finish:finishAppearance}=appearanceGroup(root);
 const rasterFill=isRasterPlot(o);
 const appearance=appearanceCapabilities({point:!!pointRole(o,id=>get(doc,id)),raster:rasterFill,fill:planarAppearanceApplicable(o,'fill',id=>get(doc,id)),opacity:true,range:!!plotCapability(o).range});
 const supportsRange=appearance.range;
 const colorProperty=rasterFill?'fill':'stroke',strokeSlot=styleSlot('stroke');
 const {picker,swatches}=colorControls(strokeSlot,{label:rasterFill?'Fill':'Stroke',value:o.style[colorProperty],scope:'object',property:colorProperty,disabled:!plotState(o).solidEnabled,apply:v=>editAppearance(live=>{if(!plotState(live).solidEnabled)throw Error('This color scheme uses automatic colors.');live.style[colorProperty]=v;})});
 if(appearance.fill){
  const fillSlot=styleSlot('fill');
  colorControls(fillSlot,{label:'Fill',value:o.style.fill,scope:'object',property:'fill',apply:v=>editAppearance(live=>{live.style.fill=v;if(live.type!=='node'){live.style.fillEnabled=true;if(live.type==='ellipse')live.ellipseFilled=true;}})});
  // Fill enable defaults are configured by shape type under New object style.
 }
 opacityControl(styleSlot('opacity'),o.style.opacity,v=>editAppearance(live=>{live.style.opacity=v;}));
 if(planarAppearanceApplicable(o,'width',id=>get(doc,id)))widthControl(styleSlot('width'),o.style.width,v=>editAppearance(live=>{live.style.width=v;}),100);
 if(supportsRange){
  propertyCheck(styleSlot('color-range'),'Color range',o.colorRange,checked=>{const ok=editAppearance(live=>{live.colorRange=checked;});if(ok!==false){if(o.type==='implicit')renderProperties();else{picker.disabled=checked;picker.parentElement.title=swatches.title=translated(checked?'This color scheme uses automatic colors.':'',uiPrefs.language);for(const button of swatches.querySelectorAll('button'))button.disabled=checked;}}return ok;});
 }
 if(appearance.size)field(styleSlot('pointsize'),'Size',o.style.pointSize??doc.settings.pointSize,'number',v=>editAppearance(live=>{if(!finite(v)||v<1||v>100)throw Error('Point size must be 1–100.');live.style.pointSize=v;}),{step:1,min:1,max:100});
 finishAppearance();
 localizeUI(root,uiPrefs.language);
 const actions=document.createElement('div');actions.className='props-actions';
 const up=document.createElement('button');up.textContent='Bring forward';up.onclick=()=>edit(live=>{const n=doc.objects.indexOf(live);if(n>=0&&n<doc.objects.length-1)doc.objects.splice(n,2,doc.objects[n+1],live);});
 const down=document.createElement('button');down.textContent='Send backward';down.onclick=()=>edit(live=>{const n=doc.objects.indexOf(live);if(n>0)doc.objects.splice(n-1,2,live,doc.objects[n-1]);});
 actions.append(down,up);root.append(actions);localizeUI(root,uiPrefs.language);
}
function drawSliderHandles(svg){
 for(const item of doc.algebra?.sliders??[]){if(!item.visible)continue;
  const [x,y]=project(item.xy),width=148,ratio=(item.value-item.min)/(item.max-item.min);
  const group=el('g',{'data-slider-control':item.name,opacity:item.opacity??1});
  if(item.border!==false)group.append(el('rect',{x:x-9,y:y-25,width:width+18,height:47,rx:7,fill:doc.settings.background,stroke:'#94a3b8','stroke-width':1,opacity:.94,'pointer-events':'none'}));
  group.append(el('text',{x,y:y-8,fill:canvasControlForeground(),'font-size':12,'pointer-events':'none'},`${item.name} = ${Number(item.value.toPrecision(7))}`));
  group.append(el('line',{x1:x,x2:x+width,y1:y+10,y2:y+10,stroke:'#64748b','stroke-width':3,'stroke-linecap':'round','pointer-events':'none'}));
  group.append(el('circle',{cx:x+width*ratio,cy:y+10,r:8,fill:item.color??'#2563eb',stroke:canvasControlForeground(),'stroke-width':2,'data-slider-handle':item.name,style:'cursor:ew-resize;touch-action:none'}));
  svg.append(group);
 }
}
function openAlgebraActions(name,trigger){
 const item=doc.algebra?.sliders.find(s=>s.name===name);if(!item)return;
 openSharedObjectMenu(trigger,{id:name,name,root:in3D()?'objects-3d':'objects',key:'slider',valid:()=>doc.algebra.sliders.includes(item),actions:[
 ['visibility',item.visible?'Hide':'Show',()=>update(()=>{item.visible=!item.visible;})],
 ['lock',item.locked?'Unlock':'Lock',()=>update(()=>{item.locked=!item.locked;},{preservePlayback:true})],
 ['delete','Delete',()=>deleteSlider(name)]]});
}
function deleteSlider(name){const reason=spatialSliderDeletionReason(doc,name);if(reason){notice(reason);return;}const slider=doc.algebra?.sliders.find(s=>s.name===name);if(!slider)return;
 const ids=sliderAffected(name);if(slider.locked||anyObjectLocked(ids)){notice('Unlock slider and dependent objects before deleting.');return;}
 const objects=clone(doc.objects.filter(o=>ids.has(o.id))),saved=clone(slider),sliderNames=doc.algebra.sliders.map(s=>s.name);
 if(update(()=>{doc.algebra.sliders=doc.algebra.sliders.filter(s=>s.name!==name);doc.objects=doc.objects.filter(o=>!ids.has(o.id));setSliderSelection(liveSelectedSliders());})){
  trash=trash.map(entry=>(entry.spatialSliders?.some(s=>s.name===name)||trashUsesExternalSlider(entry,name,sliderNames))?{...entry,detachedDependencies:true}:entry);
  trash.unshift({at:Date.now(),objects,sliders:[saved]});trash=trash.slice(0,20);persistTrash();
 }
}
// The Algebra list shares the same item model and glyphs as the Objects list.
// Slider order is independent of geometry order; both are persisted in the document.
let activeAlgebraSliderDrag=null;
function algebraSliderGrip(row,name){
 const grip=document.createElement('button');grip.type='button';grip.className='object-order-grip';grip.draggable=true;grip.textContent='⠿';
 grip.title=translated('Drag to reorder; Alt+Up/Down',uiPrefs.language);grip.setAttribute('aria-label',translated('Drag to reorder',uiPrefs.language)+': '+name);
 grip.onclick=e=>e.stopPropagation();
 touchReorder(grip,row,node=>{const dest=node?.closest('.object[data-slider]');return dest?.parentElement===row.parentElement?dest:null;},(dest,before)=>update(()=>{const list=doc.algebra.sliders,from=list.findIndex(x=>x.name===name),to=list.findIndex(x=>x.name===dest.dataset.slider);if(from<0||to<0)return;const [moving]=list.splice(from,1);list.splice(list.findIndex(x=>x.name===dest.dataset.slider)+(before?1:0),0,moving);}));
 grip.ondragstart=e=>{activeAlgebraSliderDrag=name;e.dataTransfer?.setData('text/plain',name);if(e.dataTransfer)e.dataTransfer.effectAllowed='move';row.classList.add('object-dragging');};
 grip.ondragend=()=>{activeAlgebraSliderDrag=null;document.querySelectorAll('.object-drop-target,.object-dragging').forEach(el=>el.classList.remove('object-drop-target','object-dragging'));};
 grip.onkeydown=e=>{if(!e.altKey||!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();e.stopPropagation();const up=e.key==='ArrowUp';if(update(()=>{const list=doc.algebra.sliders,index=list.findIndex(x=>x.name===name),target=index+(up?1:-1);if(index>=0&&target>=0&&target<list.length)[list[index],list[target]]=[list[target],list[index]];})){requestAnimationFrame(()=>[...document.querySelectorAll(in3D()?'#objects-3d [data-slider]':'#objects [data-slider], #algebra-list [data-slider]')].find(r=>r.dataset.slider===name)?.querySelector('.object-order-grip')?.focus());}};
 row.ondragover=e=>{if(!activeAlgebraSliderDrag||activeAlgebraSliderDrag===name)return;e.preventDefault();row.classList.add('object-drop-target');};
 row.ondragleave=e=>{if(!row.contains(e.relatedTarget))row.classList.remove('object-drop-target');};
 row.ondrop=e=>{row.classList.remove('object-drop-target');const source=activeAlgebraSliderDrag;activeAlgebraSliderDrag=null;if(!source||source===name)return;e.preventDefault();e.stopPropagation();const b=row.getBoundingClientRect();update(()=>{const list=doc.algebra.sliders,from=list.findIndex(x=>x.name===source);if(from<0)return;const [moving]=list.splice(from,1),target=list.findIndex(x=>x.name===name);list.splice(target+(e.clientY<b.top+b.height/2?1:0),0,moving);});};
 return grip;
}
function appendObjectMenuTrigger(row,label,callback){const button=document.createElement('button');button.type='button';button.className='object-menu-toggle';button.textContent='⋯';button.title=translated('Object actions',uiPrefs.language);button.setAttribute('aria-label',translated('Object actions',uiPrefs.language)+': '+label);button.setAttribute('aria-haspopup','menu');button.setAttribute('aria-controls','object-action-menu');button.setAttribute('aria-expanded','false');button.onclick=e=>{e.stopPropagation();callback(button);};button.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();callback(button);}};row.append(button);return button;}
function createSliderRow(item){
  const row=document.createElement('div');row.className='object algebra-object-row'+(selectedSliderIds.includes(item.name)?' selected':'')+(!item.visible?' hidden':'');row.dataset.slider=item.name;row.dataset.locked=item.locked?'true':'false';row.tabIndex=0;row.setAttribute('role','listitem');
  row.append(algebraSliderGrip(row,item.name));
  const icon=document.createElement('span');icon.className='glyph slider-algebra-glyph';icon.innerHTML=`<svg viewBox="-1.5 -1.5 27 27" aria-hidden="true">${glyph.slider}</svg>`;row.append(icon);
  const info=document.createElement('span');info.className='object-label';const name=document.createElement('strong');name.className='algebra-entry-label';name.textContent=item.name+' = '+Number(item.value.toPrecision(7));name.title=name.textContent;info.append(name);row.append(info);
  const play=document.createElement('button');play.type='button';play.className='slider-play-toggle';play.textContent=playingSliders.has(item.name)?'⏸':'▶';play.title=translated(playingSliders.has(item.name)?'Pause slider':'Play slider',uiPrefs.language);play.setAttribute('aria-label',play.title+' '+item.name);play.disabled=item.locked||!item.visible;if(play.disabled){play.title=translated(item.locked?'Unlock the slider to play it.':'Show the slider to play it.',uiPrefs.language);play.setAttribute('aria-label',play.title+' '+item.name);row.title=play.title;}play.onclick=e=>{e.stopPropagation();toggleSliderPlayback(item.name);};row.append(play);
  appendObjectMenuTrigger(row,item.name,btn=>openAlgebraActions(item.name,btn));
  const activate=e=>{if(e.shiftKey||e.ctrlKey||e.metaKey){if(in3D())toggleSpatialEntry('slider',item.name);else togglePlanarSlider(item.name);}else selectSlider(item.name);};
  row.onclick=e=>{if(e.target.closest('button'))return;activate(e);};row.onkeydown=e=>{if(e.target===row&&(e.key==='Enter'||e.key===' ')){e.preventDefault();activate(e);if(!in3D())[...$('objects').querySelectorAll('[data-slider]')].find(r=>r.dataset.slider===item.name)?.focus();}};return row;
}
function renderAlgebra(){
 const wrapper=$('algebra-list');if(!wrapper)return;
 const previousScroll=wrapper.scrollTop;wrapper.replaceChildren();
 for(const item of [...(doc.algebra?.sliders??[])].reverse()){
  wrapper.append(createSliderRow(item));
 }
 wrapper.scrollTop=previousScroll;
 unifiedSliderRows=[...wrapper.querySelectorAll('[data-slider]')];
 if($('objects')&&!in3D())renderListWindow();
}

function renderAll(){renderAlgebra();renderList();renderProperties();render();syncSettings();localizeUI(document.documentElement,uiPrefs.language);}
function select(id){setSelection(id?[id]:[],id);}
function clearDraft(){spatialTouchHold=null;clearSpatialPlacement();spatialDraft=null;draftMeasure=null;draftStart=null;draftPoints=[];draftNode=null;draftReference=null;hover=null;pendingTouchTap=null;}
const toolInstructions={
 segment:'Click two points, or choose Set length after the first point.',circle:'Click center and point, or choose Circle method after the first point.',
 plotTangent:'Choose a plot-constrained point, or a point followed by a circle.',plotNormal:'Choose an intrinsic point on a plot.',
 pointOnObject:'Click an existing line, circle or curve; then click the desired constrained position.',
 tangentCircle:'Click an external point, then a circle. Both tangents are constructed.',
 circularArc:'Click start, a point on the arc, and end.',
 parabola:'Click focus point, then a directrix line.',hyperbola:'Click two foci, then a point on the hyperbola.',
 generalIntersection:'Click two different curves to construct their crossings.',
 reflection:'Click a geometric object, then a mirror line.',
 circleInversion:'Choose an object, then an inversion circle. The circle center has no image.',
 rotation:'Click a geometric object, then a center; enter the rotation angle (degrees).',
 translation:'Click an object, then a translation start and end point.',
 dilation:'Click a geometric object, then a center; enter a scale factor.',
 locus:'Click a dependent point, then a point constrained to an object.',
 fixedLength:'Click the start point; enter a length, then choose its direction. Drag the endpoint to rotate.',
 fixedAngle:'Choose a reference ray point and vertex, then enter an angle; drag the point on the resulting ray.',
 triangleCenter:'Click three noncollinear triangle vertices; center kind can be changed in Properties.',perpendicularFoot:'Click a source point, then a straight line, ray or segment; the foot remains dynamically attached.',angleBisector:'Click three points; the second point is the vertex of the angle.',parallelThrough:'Click a point, then a straight line, segment, or ray.',perpendicularThrough:'Click a point, then a straight line, segment, or ray.',intersection:'Click two crossing straight objects.',circleIntersection:'Choose two geometric objects; all finite intersections are created.',midpoint:'Click two points for the midpoint, or choose Set fraction after the first point.',ray:'Click the start, then the direction point.',perpBisector:'Click two points; the bisector stays perpendicular as they move.',circleDiameter:'Click two opposite ends of a diameter.',circleThrough3:'Click three noncollinear points.',triangle:'Click three vertices.',quadrilateral:'Click four vertices.',spline:'Click at least three points; Enter finishes, or click the first point to close.',closedSpline:'Click at least three points; click the starting point to close smoothly.',select:'Drag objects to move; drag empty canvas to pan. Shift-drag empty canvas selects a rectangle.',pan:'Drag the canvas.',polygon:'Click vertices; click the starting point to close.',polyline:'Click vertices; Enter finishes.',bezier:'Click four control points.',angle:'Click three points (vertex second), or choose Set angle after two points.',freehand:'Drag to draw a free curve.',morphism:'Click source and target nodes.',regularPolygon:'Click center, then a vertex.',slider:'Click the canvas to place a slider. Drag its handle to update dependent geometry.',node:'Click the canvas to add a node.',ellipse:'Click the first focus, second focus, then a point on the ellipse.',rectangle:'Click an edge start, edge end, then a point indicating perpendicular height.',parallelogram:'Click three consecutive vertices.'};
function updateModeLabel(t){
 const label=toolGroups['basic-tools'].concat(toolGroups['construction-tools'],toolGroups['diagram-tools']).find(([id])=>id===t)?.[1]||t;
 const localized=translated(label,uiPrefs.language),help=translated(toolInstructions[t]||'Click the canvas.',uiPrefs.language);
 const mode=$('mode-label');mode.textContent=localized;mode.removeAttribute('title');mode.removeAttribute('tabindex');
 mode.setAttribute('aria-label',localized+': '+help);
 $('drawing').setAttribute('aria-label',translated('Interactive mathematical drawing canvas',uiPrefs.language)+' · '+localized+': '+help);
}
// Grid snapping for diagram work is a temporary interaction mode, not a
// document setting. A focused selected node/arrow also activates it in Move.
// Do not treat selection of other geometric objects as diagram focus.
function diagramSnapFocus(){
 return !in3D()&&(['node','morphism','text'].includes(tool)||
  (tool==='select'&&[...selectedIds].some(id=>['node','morphism'].includes(get(doc,id)?.type))));
}
function syncDiagramSnapFocus(announce=false){
 const next=diagramSnapFocus()?true:null,previous=gridSnapOverride;
 gridSnapOverride=next;
 const input=$('snap');if(input){input.checked=next??doc.settings.snap;input.disabled=next===true;input.closest('label').title=translated(next===true?'Grid snapping temporarily enabled for diagram editing.':'',uiPrefs.language);}
 if(announce&&previous!==next){
  notice(next===true?'Grid snapping temporarily enabled for diagram editing.':'Grid snapping restored to your saved setting.');
 }
}
function selectTool(t){
 if(in3D())return;
 if(!TOOLS.includes(t))return;
 if(drag)cancelDrag();setHoverPick(null);lastMoveCanvasTap=null;tool=t;clearDraft();$('drawing').dataset.tool=t;
 syncDiagramSnapFocus(true);
 document.querySelectorAll('[data-tool-choice]').forEach(b=>{const active=b.dataset.toolChoice===t;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active?'true':'false');});
 // A drawing tool needs its creation options, not the previously selected object's editor.
 // Keep the freehand preset across tool switches, but reveal it when entering this tool.
 if(t==='freehand'&&selectedIds.size){select(null);}
 updateModeLabel(t);renderProperties();scheduleRender();
}
function populateTools(){
 const geometryTargets=new Map(),root=$('construction-tools');
 // Stable nested IDs permit preferences to survive a translated UI.
 for(const group of geometryCategories){
  const section=document.createElement('section');section.className='geometry-subgroup';
  section.dataset.geometryGroup=group.id;section.dataset.sectionId='geometry-'+group.id;
  const heading=document.createElement('h4');heading.textContent=group.title;heading.dataset.sectionTitle=group.title;
  const grid=document.createElement('div');grid.className='toolgrid';
  section.append(heading,grid);root.append(section);
  for(const id of group.tools)geometryTargets.set(id,grid);
 }
 for(const [id,group]of Object.entries(toolGroups))for(const [type,label]of group){
  const parent=['construction-tools','transform-tools'].includes(id)?geometryTargets.get(type):$(id);
  if(!parent&&id==='construction-tools'&&['circleDiameter','circleThrough3','generalIntersection','intersection','circleCircleIntersection','closedSpline','fixedLength','fixedAngle'].includes(type))continue;
  if(!parent)throw new Error('Missing Geometry category for '+type);
  const button=document.createElement('button');button.className='tool';button.dataset.toolChoice=type;
  button.title=label+(shortcutForTool[type]?' ('+shortcutForTool[type]+')':'');button.setAttribute('aria-label',label);
  if(shortcutForTool[type])button.setAttribute('aria-keyshortcuts',shortcutForTool[type]);
  // Keep SVG paths unchanged outside explicitly authorized glyphs. Extra viewBox
  // breathing room prevents stroke and control-dot clipping at tile edges.
  button.innerHTML=`${toolGlyphSvg(type)}<span>${label}</span>`;
  if(['construction-tools','transform-tools'].includes(id))button.dataset.advancedGeometry=String(!ESSENTIAL_GEOMETRY.has(type));
  button.onclick=()=>selectTool(type);parent.append(button);
 }
 for(const group of geometryCategories){const grid=geometryTargets.get(group.tools[0]);for(const type of group.tools)grid.append(grid.querySelector(`[data-tool-choice="${type}"]`));}
 selectTool('select');
}
function syncGeometryVisibility(){
 // Round 44: every Geometry tool is permanently available; no essential subset.
 for(const button of document.querySelectorAll('[data-advanced-geometry]'))button.hidden=false;
}
function polarParametric(o){
 const params=functionSliderParameters(doc);
 const r=r50ParseExpr(o.rExpr,['t',...Object.keys(params).filter(name=>name!=='t')]);
 return t=>{const radius=r({...params,t});return Number.isFinite(radius)
  ?[radius*Math.cos(t),radius*Math.sin(t)]:[NaN,NaN];};
}
function syncPlotModeControl(){
 const plotInput=$('command'),plotY=$('command-y'),plotZ=$('command-z'),mode=$('plot-mode').value,symbol=$('parameter-symbol'),three=in3D();
 const preview=$('plot-mode-preview');
 if(preview){preview.hidden=false;preview.innerHTML=plotGlyphSvg(mode);preview.title=$('plot-mode').selectedOptions[0]?.textContent||mode;}
 const multiple=['parametric','vectorField','parametric3d','parametricCurve3d','vector3d'].includes(mode);
 plotY.hidden=!multiple;plotZ.hidden=!three||!['parametric3d','parametricCurve3d','vector3d'].includes(mode);
 symbol.value='t';symbol.hidden=true;
 const placeholders={function:'sin(x)',parametric:`cos(${symbol.value})`,implicit:'x^2+y^2=1',vectorField:'-y',domainColoring:'z^2+1',domain3d:'z^2+1',surface3d:'sin(x)*cos(y)',parametric3d:'cos(u)*sin(v)',parametricCurve3d:'cos(t)',implicit3d:'x^2+y^2+z^2=4',vector3d:'-y'};
 plotInput.placeholder=placeholders[mode]||'Expression';plotY.placeholder=['parametric','parametricCurve3d'].includes(mode)?`sin(${symbol.value})`:mode==='vectorField'?'x':mode==='parametric3d'?'sin(u)*sin(v)':'x';
 plotZ.placeholder=mode==='parametricCurve3d'?'t/3-pi':mode==='parametric3d'?'cos(v)':'z';
 const inputLabels={function:['Function or construction command'],implicit:['F(x, y) ='],
  parametric:['x(t) =','y(t) ='],vectorField:['X(x, y) =','Y(x, y) ='],domainColoring:['F(z) ='],
  surface3d:['f(x, y) ='],parametric3d:['x(u, v) =','y(u, v) =','z(u, v) ='],
  parametricCurve3d:['x(t) =','y(t) =','z(t) ='],implicit3d:['F(x, y, z) ='],
  vector3d:['X(x, y, z) =','Y(x, y, z) =','Z(x, y, z) ='],domain3d:['F(z) =']};
 const labels=inputLabels[mode]??[];
 [plotInput,plotY,plotZ].forEach((input,index)=>input.setAttribute('aria-label',translated(labels[index]??['Function or construction command','Second component','Third component'][index],uiPrefs.language)));
}
// Auto orbit is a single camera edit, never a stream of history entries.
function syncAutoOrbitButton(){
 const button=$('auto-orbit'),active=!!autoOrbit;
 $('auto-orbit-controls').hidden=!in3D();button.setAttribute('aria-pressed',String(active));
 const label='Automatic rotation';
 button.title=label;button.setAttribute('aria-label',label);
 localizeUI(button.parentElement,uiPrefs.language);
}
function stopAutoOrbit(){
 if(!autoOrbit)return;
 const session=autoOrbit;autoOrbit=null;
 cancelAnimationFrame(autoOrbitFrame);autoOrbitFrame=0;orbitRenderQueued=false;
 if(doc===session.document){commitEdit(session.before);$('scene3d-yaw').value=String(Number(doc.scene3d.options.yaw.toFixed(2)));}
 syncAutoOrbitButton();render();
}
function autoOrbitTick(now){
 if(!autoOrbit)return;
 if(!in3D()||doc!==autoOrbit.document||document.hidden){stopAutoOrbit();return;}
 const elapsed=now-autoOrbit.started;
 // Advance the live camera even when slider playback has queued a frame.
 // scheduleRender coalesces requests without cancelling the pending snapshot.
 if(elapsed>0){
  const options=doc.scene3d.options;
  options.yaw=((autoOrbit.yaw+elapsed*autoOrbitSpeed/1000+180)%360+360)%360-180;
  $('scene3d-yaw').value=String(Number(options.yaw.toFixed(2)));
  scheduleRender();
 }
 autoOrbitFrame=requestAnimationFrame(autoOrbitTick);
}
function toggleAutoOrbit(){
 if(autoOrbit){stopAutoOrbit();return;}
 if(!in3D()||cameraDrag||document.hidden)return;
 setHoverPick(null);autoOrbit={document:doc,before:JSON.stringify(doc),yaw:doc.scene3d.options.yaw,started:performance.now()};
 syncAutoOrbitButton();autoOrbitFrame=requestAnimationFrame(autoOrbitTick);
}
const COMMON_SETTINGS_BINDINGS=[['naming-convention','namingConvention'],['snap-objects','snapObjects'],['freehand-close','freehandClose'],['correction','correction'],['plot-budget','plotBudget'],['implicit-grid','implicitGrid'],['polygon-sides','polygonSides'],['snap-step','snapStep'],['snap','snap'],['snap-anchors','snapAnchors'],['grid','grid'],['axes','showAxes'],['show-labels','showLabels'],['label-placement','labelPlacement'],['default-stroke','stroke'],['default-fill','fill'],['default-width','width'],['point-size','pointSize'],['default-opacity','opacity'],['page','page'],['export-region','exportRegion'],['export-scale','exportScale'],['export-width','exportWidth'],['export-padding','exportPadding'],['export-transparent','exportTransparent']];
// Keep the actual planar sampling algorithm and the spatial mesh independent.
const SPATIAL_SETTINGS_BINDINGS=[['scene3d-projection','projection'],['scene3d-detail','detail'],['scene3d-yaw','yaw'],['scene3d-pitch','pitch'],['scene3d-opacity','opacity'],['scene3d-cube','cube'],['scene3d-mesh','mesh']];
function sync3DInterface(){
 const enabled=in3D();$('auto-pan').checked=enabled?uiPrefs.autoSpatialNavigation===true:uiPrefs.autoPan!==false;syncAutoOrbitButton();document.documentElement.classList.toggle('three-d',enabled);$('scene3d-enable').checked=enabled;
 $('objects').hidden=enabled;$('objects-3d').hidden=!enabled;
 $('scene3d-fix-region').checked=doc.scene3d?.options.fixRegion===true;
 const options=doc.scene3d?.options;
 if(options)$('scene3d-quality').value=plotDetailPreset(options,3);
 if(enabled&&options){$('grid').checked=options.grid;$('axes').checked=options.axes;$('show-labels').checked=options.showLabels!==false;}
 if(options)for(const [id,key] of SPATIAL_SETTINGS_BINDINGS){
  const input=$(id);if(input.type==='checkbox')input.checked=options[key];else input.value=['yaw','pitch'].includes(key)&&Number.isFinite(options[key])?String(Number(options[key].toFixed(2))):options[key];
 }
 const select=$('plot-mode'),prior=select.value,desired=enabled?
  [['surface3d','Function'],['parametricCurve3d','Parametric curve'],['parametric3d','Parametric surface'],['implicit3d','Implicit surface'],['vector3d','Vector field'],['domain3d','Domain coloring']]:
  [['function','Function'],['parametric','Parametric'],['implicit','Implicit'],['vectorField','Vector field'],['domainColoring','Domain coloring']];
 if(select.options.length!==desired.length||[...select.options].some((e,i)=>e.value!==desired[i][0])){
  select.replaceChildren();for(const [value,label] of desired){const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option);}
  select.value=desired.some(([key])=>key===prior)?prior:desired[0][0];
  select.dispatchEvent(new Event('input'));
 }
 localizeUI(select,uiPrefs.language);
 syncPlotModeControl();
 $('mode-label').textContent=translated(enabled?'3D':'Select · drag points to edit',uiPrefs.language);
}
function syncSettings(){
 syncSelectedObjectFillControls();
 for(const [id,k]of COMMON_SETTINGS_BINDINGS){
  const input=$(id);if(!input)continue;if(input.type==='checkbox')input.checked=!!doc.settings[k];else input.value=doc.settings[k]??(k==='exportWidth'?0:k==='exportPadding'?12:'');
 }
 $('plot-quality').value=plotDetailPreset(doc.settings,2);
 sync3DInterface();
 syncDiagramSnapFocus();
 syncExportSettingHints();
 // Legacy `settings.modules` is preserved in v1 project files, but no longer
 // hides a tool: section disclosure is independent, local interface state.
 // A drawing preset owns the common construction defaults too. Without these
 // checks the UI says "General" after the user has customized anchor snapping,
 // polygon sides or point-label visibility. Page/export/theme are independent.
 const matching=Object.entries(PRESETS).find(([name,preset])=>Object.entries(preset).every(([k,v])=>doc.settings[k]===((k==='stroke'||k==='fill')&&isBlackCanvas()?'#ffffff':v))
  &&Object.entries(PRESET_MODULES[name]).every(([k,v])=>doc.settings.modules[k]===v)
  &&doc.settings.snapAnchors===true&&doc.settings.snapObjects===true&&doc.settings.polygonSides===6&&doc.settings.labelPlacement==='avoid');
 syncColorSwatches();
 $('preset').value=matching?.[0]||'Custom';
 syncBackgroundButtons();
}
function syncExportSettingHints(){
 const scale=$('export-scale'),padding=$('export-padding'),region=$('export-region'),page=region.querySelector('option[value="page"]');
 scale.disabled=doc.settings.exportWidth>0;
 padding.disabled=doc.settings.exportRegion!=='content';
 page.disabled=doc.settings.page==='infinite';
 for(const [control,reason] of [[scale,scale.disabled?'Set Raster width to 0 to choose Resolution.':''],[padding,padding.disabled?'Choose Content under Image bounds to enable Crop padding.':''],[region,page.disabled?'Choose a finite Canvas size to enable Page bounds.':'']]){
  control.closest('label').title=translated(reason,uiPrefs.language);
  control.title=translated(reason,uiPrefs.language);
 }
 page.title=region.title;
}
// Fill is an attribute of the current selected object, not a new-object default.
// An existing document's per-type defaults remain untouched for JSON compatibility.
function syncSelectedObjectFillControls(){
 const checkbox=$('new-fill-enabled');if(!checkbox)return;
 if(in3D()){const o=spatialSelected?.document===doc&&doc.scene3d?.geometry?.find(o=>o.id===spatialSelected.id);checkbox.disabled=mixedSpatialSelection()||spatialSelectionIds().length>1||!o||!spatialFillable(o.type);checkbox.checked=!!o&&spatialFillEnabled(o);checkbox.title=translated(!o||mixedSpatialSelection()||spatialSelectionIds().length>1||!spatialFillable(o.type)?'Select one closed fillable object to change its fill.':'',uiPrefs.language);checkbox.closest('label').title=checkbox.title;return;}
 const objects=activeSelection();
 const o=!in3D()&&!selectedSlider&&objects.length===1?objects[0]:null;
 const eligible=!!o&&fillableClosedShape(o,{object:id=>get(doc,id)});
 checkbox.disabled=!eligible;
 checkbox.checked=eligible?shapeFillEnabled(o):false;
 checkbox.title=translated(!eligible?'Select one closed fillable object to change its fill.':
  '',uiPrefs.language);checkbox.closest('label').title=checkbox.title;
}
function setupSettings(){
 const fillEnabled=$('new-fill-enabled');
 if(fillEnabled)fillEnabled.onchange=()=>{
  if(in3D()){const o=spatialSelected?.document===doc&&doc.scene3d?.geometry?.find(o=>o.id===spatialSelected.id);if(!mixedSpatialSelection()&&spatialSelectionIds().length===1&&o&&spatialFillable(o.type))update(()=>{o.fillEnabled=fillEnabled.checked;});syncSelectedObjectFillControls();return;}
  const objects=activeSelection(),o=!in3D()&&!selectedSlider&&objects.length===1?objects[0]:null;
  if(!o||!fillableClosedShape(o,{object:id=>get(doc,id)})){
   syncSelectedObjectFillControls();return;
  }
  const enabled=fillEnabled.checked;
  if(!update(()=>{
   const live=get(doc,o.id);
   if(!live)throw Error('The selection has changed. Select the objects again.');
   live.style.fillEnabled=enabled;
   if(live.type==='ellipse')live.ellipseFilled=enabled;
  }))syncSelectedObjectFillControls();
 };

 for(const property of ['stroke','fill']){
  const target=$('default-color-swatches-'+property);
  appendColorSwatches(target,{scope:'default',property,apply:hex=>update(()=>{doc.settings[property]=hex;})});
 }

 const preset=$('preset');for(const name of [...Object.keys(PRESETS),'Custom']){const option=document.createElement('option');option.value=name;option.textContent=name;if(name==='Custom')option.disabled=true;preset.append(option);}
 preset.value='General';preset.onchange=()=>{if(preset.value!=='Custom')update(()=>{if(doc.settings.pointSize!==PRESETS[preset.value].pointSize)preserveInheritedPointSizes(doc);Object.assign(doc.settings,clone(PRESETS[preset.value]));setCanvasBackground(doc.settings.background);doc.settings.modules={...PRESET_MODULES[preset.value]};doc.settings.snapAnchors=true;doc.settings.snapObjects=true;doc.settings.polygonSides=6;doc.settings.labelPlacement='avoid';});};
 for(const [id,k]of COMMON_SETTINGS_BINDINGS){
  if(!$(id))continue;$(id).onchange=()=>{
   const input=$(id);let value;
   try{value=input.type==='checkbox'?input.checked:input.dataset.numericExpression==='true'?numericExpression(input.value,numericOptions(input)):(['exportScale','exportWidth','exportPadding','plotBudget'].includes(k)?Number(input.value):input.value);}
   catch(error){notice(error.message);syncSettings();return;}
   const current=in3D()&&['grid','showAxes','showLabels'].includes(k)?doc.scene3d.options[k==='showAxes'?'axes':k]:doc.settings[k];
   if(Object.is(current,value)){syncSettings();return;}
   update(()=>{
   if(k==='pointSize'&&value!==doc.settings.pointSize)preserveInheritedPointSizes(doc);
   if(in3D()&&['grid','showAxes','showLabels'].includes(k)){doc.scene3d.options[k==='showAxes'?'axes':k]=value;return;}
   doc.settings[k]=value;
   if(k==='page'&&value==='infinite'&&doc.settings.exportRegion==='page')doc.settings.exportRegion='viewport';
  },['exportRegion','exportScale','exportWidth','exportPadding','exportTransparent'].includes(k)?{refreshList:false,renderCanvas:false}:{});
  };
 }
 $('plot-quality').onchange=()=>{if(in3D())return;const preset=$('plot-quality').value;if(preset!=='custom')update(()=>applyPlotDetailPreset(doc.settings,2,preset));else $('plot-budget').focus();};
 $('scene3d-quality').onchange=()=>{if(!in3D())return;const preset=$('scene3d-quality').value;if(preset!=='custom')update(()=>applyPlotDetailPreset(doc.scene3d.options,3,preset));else $('scene3d-detail').focus();};
 for(const [id,key] of SPATIAL_SETTINGS_BINDINGS){
  $(id).onchange=()=>{
   if(!in3D()||!doc.scene3d)return;
   const node=$(id);let value;
   try{value=node.type==='checkbox'?node.checked:node.dataset.numericExpression==='true'?numericExpression(node.value,numericOptions(node)):node.value;}
   catch(error){notice(error.message);node.value=String(doc.scene3d.options[key]);return;}
   // A committed numeric field fires change again when a later button is
   // pressed (blur). Rebuilding the 3D list on that pointerdown detached the
   // target Lock/Delete button before pointerup and silently lost the click.
   if(Object.is(doc.scene3d.options[key],value))return;
   // Camera angles change projection, not object rows or their controls.
   update(()=>{doc.scene3d.options[key]=value;},{refreshList:!['yaw','pitch'].includes(key)});
  };
 }
 for(const id of ['background'])$(id).onclick=()=>update(()=>setCanvasBackground(canvasForeground()));
 $('scene3d-fix-region').onchange=()=>{
  if(!in3D()||!doc.scene3d)return;
  const enabled=$('scene3d-fix-region').checked;
  update(()=>set3DFixRegion(doc.scene3d,enabled));
 };
 $('scene3d-enable').onchange=()=>{setHoverPick(null);const state=$('scene3d-enable').checked;const success=update(()=>{if(state&&!doc.scene3d)doc.scene3d=newScene3D();doc.settings.plot3dEnabled=state;setSelectedPlots([]);spatialSelected=null;selected=null;selectedIds.clear();setSliderSelection(selectedSlider?[selectedSlider]:[]);});if(success){sync3DInterface();const panel=$('panel-sections');panel.scrollTop=panel.scrollHeight;const outer=panel.closest('.rightpanel');if(outer)outer.scrollTop=outer.scrollHeight;}};
 const theme=$('theme'), headerTheme=$('header-theme');
 function applyTheme(value,persist=false){theme.value=value;document.documentElement.dataset.theme=value;refreshThemeButton();if(persist)safeStorageSet('shaoda-theme',value);}
 function refreshThemeButton(){const dark=theme.value==='dark',zh=uiPrefs.language==='zh';const label=zh?(dark?'切换至浅色主题':'切换至深色主题'):(dark?'Switch to light theme':'Switch to dark theme');headerTheme.firstElementChild.firstElementChild.setAttribute('d',dark?'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1':'M20.5 14A8.7 8.7 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z');headerTheme.title=label;headerTheme.setAttribute('aria-label',label);}
 applyTheme(initialSiteTheme());theme.onchange=()=>applyTheme(theme.value,true);headerTheme.onclick=()=>applyTheme(theme.value==='dark'?'light':'dark',true);
 window.addEventListener('storage',e=>{if(e.key===null||e.key==='shaoda-theme')applyTheme(initialSiteTheme());});
 window.addEventListener('suite-language-change',refreshThemeButton);
}
// Build a spatial index only once per settled document and viewport. During
// pointer drag, source anchors may be temporarily mutable, but the index is not
// used until the gesture commits/cancels and its revision/generation changes.
let hoverPickId=null;
let anchorCache=null,anchorCacheKey='';
function currentAnchorIndex(){
 const key=JSON.stringify([documentRevision,documentGeneration,doc.objects.length,view.cx,view.cy,view.scale,size.w,size.h]);
 if(!anchorCache||anchorCacheKey!==key){anchorCache=createAnchorIndex(doc,createResolver(doc),view,size);anchorCacheKey=key;}
 return anchorCache;
}
function hitTestPoint(sx,sy){return currentAnchorIndex().hit(sx,sy)?.id||null;}
/** Shared semantic hit order used by selection, hover and constructions.
 * A tool-specific predicate filters incompatible objects before ranking.
 */
function geometryHitCandidates(e,sx,sy,accept=()=>true){
 const svg=$('drawing');
 const elements=[e.target?.closest?.('[data-id]')?.dataset.id,
  ...document.elementsFromPoint(e.clientX,e.clientY).map(node=>{
   const target=node.closest?.('[data-id]');return target&&svg.contains(target)?target.dataset.id:null;
  })];
 return rankGeometryHits({anchors:currentAnchorIndex().hits(sx,sy),elements,
  getObject:id=>get(doc,id),accept,visible:o=>!o.hidden&&o.style?.opacity!==0});
}
function geometryHit(e,sx,sy,accept=()=>true){return geometryHitCandidates(e,sx,sy,accept)[0]||null;}
// In Move mode, retain the chosen movable object while it remains under the pointer.
function moveHit(e,sx,sy){
 const hits=geometryHitCandidates(e,sx,sy),o=selected&&get(doc,selected);
 if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&o&&hits.includes(o.id)&&!objectEffectivelyLocked(o.id)&&!o.xyExpr&&['point','node','text','pointOnObject','freehand'].includes(o.type))return o.id;
 return hits[0]||null;
}
/** Preview the same semantic target used by a click, not merely the top SVG layer. */
function hoverPick(e,sx,sy){
 if(drag||in3D())return null;
 const anchor=hitTestPoint(sx,sy),resolver=createResolver(doc);
 const point=get(doc,anchor),pointValid=point&&!point.hidden&&point.style?.opacity!==0&&geometricPoint(point,resolver);
 const mode=tool;
 if(planarMeasurementTypes.includes(mode)&&mode!=='distanceMeasurement')return constructionHit(e,o=>planarMeasurementAccepts(mode,o));
 if(mode==='select')return moveHit(e,sx,sy);
 if(mode==='pan')return geometryHit(e,sx,sy);
 if(mode==='plotTangent')return draftReference?constructionHit(e,o=>!!geometricCircle(o,resolver)):geometryHit(e,sx,sy,o=>!!geometricPoint(o,resolver));
 if(mode==='plotNormal')return geometryHit(e,sx,sy,o=>o.type==='pointOnObject'&&o.constraintMode==='plotParameter'&&!!resolver.at(o.id));
 if(mode==='pointOnObject'&&!draftReference)return geometryHit(e,sx,sy,o=>['function','parametric'].includes(o.type)||r50SourceShape(o,resolver,70).length>=2);
 if(['reflection','rotation','translation','dilation','circleInversion','tangentCircle','parabola','locus','generalIntersection'].includes(mode)){
  if(!draftReference){
   if(pointValid)return point.id;
   if(['tangentCircle','parabola','locus'].includes(mode))return null;
   return constructionHit(e);
  }
  if(mode==='translation')return pointValid?point.id:null;
  const accept=['circleInversion','tangentCircle'].includes(mode)?o=>!!geometricCircle(o,resolver):
   ['reflection','parabola'].includes(mode)?o=>!!geometricLine(o,resolver):
   mode==='locus'?o=>o.type==='pointOnObject':
   mode==='generalIntersection'?o=>o.id!==draftReference&&r50SourceShape(o,resolver,80).length>0:
   o=>!!geometricPoint(o,resolver);
  if(['rotation','dilation'].includes(mode)&&pointValid&&point.id!==draftReference)return point.id;
  const id=constructionHit(e,accept);return id!==draftReference?id:null;
 }
 if(['parallelThrough','perpendicularThrough','perpendicularFoot'].includes(mode)&&!draftReference)return pointValid?point.id:null;
 if(['parallelThrough','perpendicularThrough','perpendicularFoot','intersection','circleIntersection','circleCircleIntersection'].includes(mode)){
  const accept=mode==='circleCircleIntersection'?o=>!!geometricCircle(o,resolver):
   mode==='circleIntersection'?o=>o.id!==draftReference&&!!(geometricLine(o,resolver)||geometricCircle(o,resolver)||r50SourceShape(o,resolver,80).length):
   o=>!!geometricLine(o,resolver);
  return constructionHit(e,accept);
 }
 return null;
}
function spatialHoverNodes(svg,id){return [...svg.querySelectorAll('[data-geometry3d-point],[data-geometry3d-outline],[data-geometry3d-fill],[data-geometry3d-label],[data-geometry3d-measurement],[data-geometry3d-linear],[data-geometry3d-arrow]')].filter(node=>[...node.attributes].some(a=>a.name.startsWith('data-geometry3d-')&&a.value===String(id)));}
function setHoverPick(id,point){
 if(uiPrefs.selectionPreview===false)id=null;
 if(!point&&hoverPickId===id&&(!id||$('drawing').querySelector('.pick-preview')))return;
 const svg=$('drawing');
 svg.querySelector('[data-plot-pick-preview]')?.remove();
 if(id&&point)svg.append(el('circle',{cx:point[0],cy:point[1],r:5,fill:'none',stroke:'#7e66df','stroke-width':1.5,'pointer-events':'none','data-plot-pick-preview':'true'}));
 for(const node of svg.querySelectorAll('.pick-preview'))node.classList.remove('pick-preview');
 hoverPickId=id;
 if(id)for(const node of in3D()?spatialHoverNodes(svg,id):[...svg.querySelectorAll('[data-id]')].filter(n=>n.dataset.id===id))node.classList.add('pick-preview');
}

/** Ctrl-click cycles all visible hit candidates. The geometric point index
 * supplies anchors even when a later filled polygon covers their SVG circles;
 * elementsFromPoint supplies overlapping non-point SVG hit targets.
 * No scene scan is performed per click.
 */
function stackedSelection(e,sx,sy){
 const indexHits=currentAnchorIndex().hits(sx,sy),svg=$('drawing');
 const domHits=document.elementsFromPoint(e.clientX,e.clientY).map(node=>{
  const element=node.closest?.('[data-id]');return element&&svg.contains(element)?element.dataset.id:null;
 }).filter(Boolean);
 const candidates=rankGeometryHits({anchors:indexHits,elements:domHits,
  getObject:id=>get(doc,id),visible:object=>!object.hidden&&object.style?.opacity!==0});
 return cycleSelection(candidates,selected);
}
function nearestAnchor(pt,excluded=null){
 if(!doc.settings.snapAnchors)return null;
 const [sx,sy]=project(pt);return currentAnchorIndex().nearest(sx,sy,12,excluded);
}
/** Resolve all existing anchors *before* adding any new vertex in one gesture.
 * Otherwise the first newly inserted anchor can capture the second vertex,
 * collapsing a valid short segment/circle into a self-reference. */
function makeRefs(pts){
 // One resolver and a snapshot of candidates; never allow newly added points
 // inside this gesture to influence any other vertex's snap decision.
 // Screen-space lookup uses the *settled* pre-gesture anchor index: none
 // of the points inserted below can accidentally capture a later vertex.
 // A strict 12px threshold retains legacy edge-of-snap behavior.
 const anchors=doc.settings.snapAnchors?currentAnchorIndex():null;
 const existing=pts.map(pt=>{
  if(!anchors)return null;
  const [sx,sy]=project(pt),near=anchors.nearest(sx,sy,12);
  return near&&Math.hypot(sx-near.x,sy-near.y)<12?near.id:null;
 });
 return pts.map((pt,i)=>existing[i]||addPoint(doc,pt).id);
}
function makeFocalEllipseRefs(pts){
 // Geometry and snapping must agree. Snapshot existing anchors first, and
 // fall back to the exact requested coordinates for a third point if snapping
 // it would collapse an otherwise valid ellipse onto the focal segment.
 const anchors=doc.settings.snapAnchors?currentAnchorIndex():null;
 const snapped=pts.map(pt=>{
  if(!anchors)return null;
  const [sx,sy]=project(pt),near=anchors.nearest(sx,sy,12);
  return near&&Math.hypot(sx-near.x,sy-near.y)<12?near.id:null;
 });
 const at=id=>get(doc,id)&&position(doc,id);
 let resolved=pts.map((pt,i)=>snapped[i]?(at(snapped[i])||pt):pt);
 // Do not merge two genuinely distinct foci simply because the second
 // click falls inside the existing-anchor snapping radius.
 if(Math.hypot(resolved[0][0]-resolved[1][0],resolved[0][1]-resolved[1][1])*view.scale<1&&
    Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])*view.scale>=1){
  snapped[1]=null;resolved=pts.map((pt,i)=>snapped[i]?(at(snapped[i])||pt):pt);
 }
 if(!focalEllipse(resolved)&&focalEllipse(pts)){
  // Third-point snap takes priority for correction; never alter selected foci.
  snapped[2]=null;
 }
 return pts.map((pt,i)=>snapped[i]||addPoint(doc,pt).id);
}
function checkNewRefs(type,refs){
 // Reject new collapsed edges while leaving imported legacy v1 projects intact.
 const resolver=createResolver(doc),p=refs.map(id=>resolver.at(id));checkNewGeometry(type,p);
 if(['polygon','polyline','spline'].includes(type)){
  const pairs=type==='polygon'?[...refs,refs[0]]:refs;
  for(let i=1;i<pairs.length;i++)if(pairs[i]===pairs[i-1])throw Error('Construction has a repeated consecutive vertex.');
 }
}
function addTwoPoint(type,a,b){return update(()=>{checkNewGeometry(type,[a,b]);const refs=makeRefs([a,b]);checkNewRefs(type,refs);selected=append(doc,{type,refs}).id;});}
function finishDraft(){
 const mins={rectangle:3,parallelogram:3,polygon:3,polyline:2,spline:3,closedSpline:3,bezier:4,angle:3,angleBisector:3,circularArc:3,hyperbola:3,triangleCenter:3,circleThrough3:3,triangle:3,quadrilateral:4};if(!mins[tool]||draftPoints.length<mins[tool]){notice('Add more vertices before finishing.');return;}
 const pts=clone(draftPoints),type=tool,storedType=['triangle','quadrilateral'].includes(type)?'polygon':type==='closedSpline'?'spline':type;
 try{checkNewGeometry(storedType,pts);}catch(e){notice(e.message);if(['rectangle','parallelogram'].includes(type))draftPoints.pop();scheduleRender();return;}
 const ok=update(()=>{
  let refs=makeRefs(pts);
  // A previously existing point near the cursor may be exactly collinear
  // even though the raw third click is not. Prefer the actual click there.
  if(type==='circleThrough3'&&!circumcircle(refs.map(id=>position(doc,id)))&&circumcircle(pts)){
   // Replace the last snapped reference, then if needed the earlier snaps.
   for(let i=refs.length-1;i>=0&&!circumcircle(refs.map(id=>position(doc,id)));i--){
    const actual=position(doc,refs[i]);
    if(actual&&Math.hypot(actual[0]-pts[i][0],actual[1]-pts[i][1])>1e-9)refs[i]=addPoint(doc,pts[i]).id;
   }
  }
  // If the third click is near a point on the first-edge line, snapping
  // can make a valid slanted rectangle/parallelogram degenerate. Keep the
  // raw third click in that case instead of silently discarding the figure.
  if(['rectangle','parallelogram'].includes(type)){
   try{checkNewRefs(storedType,refs);}catch(error){
    if(refs[2]!==null){refs[2]=addPoint(doc,pts[2]).id;}
   }
  }
  if(['circularArc','hyperbola','triangleCenter'].includes(type)){
   if(!circumcircle(pts)&&['circularArc','triangleCenter'].includes(type))throw Error('Choose noncollinear points.');
   if(type==='hyperbola')checkNewGeometry(type,refs.map(id=>position(doc,id)));
  }else checkNewRefs(storedType,refs);
  if(type==='closedSpline'&&refs[0]===refs.at(-1))throw Error('Closed spline cannot duplicate the first vertex.');
  selected=append(doc,{type:storedType,refs,...(type==='triangleCenter'?{centerKind:'centroid'}:{}),...(type==='closedSpline'?{closed:true}:{})}).id;
  if(storedType==='polygon')appendPolygonEdges(doc,selected);
  if(['rectangle','parallelogram'].includes(storedType))appendDerivedShapeEdges(doc,selected);
 });
 if(ok){draftPoints=[];afterOneConstruction();scheduleRender();}
}
function correctedPath(path){return smoothPath(path,doc.settings.correction,view.scale);}
function freehandAttachment(world){
 return doc.settings.freehandClose==='near'&&doc.settings.snapObjects===true
  ?nearestFreehandAttachment(world,doc.objects,createResolver(doc),view.scale):null;
}
function preparedFreehand(path,startAttachment=null){
 const corrected=correctedPath(path);
 if(doc.settings.freehandClose==='near'&&corrected.length>=2){
  const begin=startAttachment||freehandAttachment(path[0]);
  const finish=freehandAttachment(path.at(-1));
  if(begin)corrected[0]=begin.world;
  if(finish)corrected[corrected.length-1]=finish.world;
  return {prepared:closeFreehandStroke(corrected,'near',view.scale),begin,finish};
 }
 return {prepared:closeFreehandStroke(corrected,doc.settings.freehandClose,view.scale),begin:null,finish:null};
}
/** Point-to-object attraction is opt-in per document and coordinate-only.
 * Filter the moving point AND all of its dependents: otherwise a moving point
 * can snap to geometry whose coordinates it is itself changing. */
function objectPointAttachment(world,excluded=null){
 if(doc.settings.snapObjects!==true)return null;
 const candidates=excluded?doc.objects.filter(o=>!excluded.has(o.id)):doc.objects;
 return nearestFreehandAttachment(world,candidates,createResolver(doc),view.scale,10);
}
function effectiveSnapSettings(){return gridSnapOverride===null?doc.settings:{...doc.settings,snap:gridSnapOverride};}
function constructionPoint(world,excludeId=null){
 // Cache the dependency exclusion for a continuous drag. A point cannot attach
 // to itself or to a moving segment/ellipse that refers to that same point.
 const excluded=excludeId?(drag?.id===excludeId&&drag.excluded?drag.excluded:affected(doc,excludeId)):null;
 const anchor=nearestAnchor(world,excluded);
 if(anchor)return anchor.world;
 const attached=objectPointAttachment(world,excluded);
 return attached?attached.world:snapPoint(world,effectiveSnapSettings());
}
function constructionVertex(world){
 const anchor=nearestAnchor(world);if(anchor)return anchor.world;
 const attached=objectPointAttachment(world);
 return attached?attached.world:snapPoint(world,effectiveSnapSettings());
}
function afterOneConstruction(){if(in3D()){if(uiPrefs.autoSpatialNavigation===true)selectSpatialTool('select');}else if(uiPrefs.autoPan!==false)selectTool('pan');}
// Two canvas contacts own the gesture until both fingers have lifted.
function pinchGeometry(){
 const [a,b]=touchContacts.values();if(!a||!b)return null;
 return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.hypot(a[0]-b[0],a[1]-b[1])};
}
function cancelCameraDrag(){
 if(!cameraDrag)return;
 const before=cameraDrag;cameraDrag=null;orbitRenderQueued=false;
 const o=doc.scene3d.options;o.yaw=before.yaw;o.pitch=before.pitch;
 try{if($('drawing').hasPointerCapture(before.pointerId))$('drawing').releasePointerCapture(before.pointerId);}catch{}
 scheduleRender();
}
// Uncommitted spatial interactions must never consume document history.
function cancelSpatialInteraction(){
 if(spatialGesture){finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});return true;}
 if(cameraDrag){cancelCameraDrag();return true;}
 if(pinch?.mode3d){finishPinch(true);blockCancelledTouch();return true;}
 if(pendingTouchTap?.spatial){pendingTouchTap=null;blockCancelledTouch();clearDraft();scheduleRender();return true;}
 if(spatialDraft){clearDraft();scheduleRender();return true;}
 return false;
}
// Planar touch previews, like spatial ones, must roll back before tool changes.
function cancelPlanarTouchPreview(){
 if(in3D()||(!pinch&&!pendingTouchTap))return false;
 finishPinch(true);blockCancelledTouch();clearDraft();scheduleRender();return true;
}
function cancelCanvasInteraction(){
 if(in3D())return cancelSpatialInteraction();
 if(cancelPlanarTouchPreview())return true;
 if(drag){cancelDrag();blockCancelledTouch();clearDraft();scheduleRender();return true;}
 if(draftStart||draftPoints.length||draftNode||draftReference||draftMeasure!==null){clearDraft();scheduleRender();return true;}
 return false;
}
function interruptTouch(){
 touchBlocked=true;pendingTouchTap=null;lastMoveCanvasTap=null;spatialTouchHold=null;
 if(drag)cancelDrag();
 cancelCameraDrag();
 if(spatialGesture){finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});}
 if(spatialDraft||draftStart||draftPoints.length||draftNode||draftReference){clearDraft();scheduleRender();}
}
// A cancellation owns the remaining contacts until they lift. A subsequent
// move from the same fingers must not silently begin another pinch transaction.
function blockCancelledTouch(){touchBlocked=touchContacts.size>0;touchPinchSuppressed=touchBlocked;}
function startPinch(){
 if(touchPinchSuppressed)return;
 const g=pinchGeometry();if(!g||g.d<1)return;
 pinch={...g,document:doc,mode3d:in3D(),scale:in3D()?doc.scene3d.options.zoom:view.scale,anchor:unproject(g.x,g.y),cx:view.cx,cy:view.cy};
}
function movePinch(){
 if(!pinch||touchContacts.size!==2||pinch.document!==doc||pinch.mode3d!==in3D())return;
 const g=pinchGeometry();if(!g||g.d<1)return;
 const factor=g.d/pinch.d;
 if(pinch.mode3d){doc.scene3d.options.zoom=Math.max(.25,Math.min(5,pinch.scale*factor));}
 else{view.scale=Math.max(1e-12,Math.min(1000,pinch.scale*factor));view.cx=pinch.anchor[0]-(g.x-size.w/2)/view.scale;view.cy=pinch.anchor[1]+(g.y-size.h/2)/view.scale;}
 scheduleRender();
}
function finishPinch(cancel=false){
 const session=pinch;pinch=null;
 if(!session||session.document!==doc)return;
 if(!session.mode3d){if(cancel){view.scale=session.scale;view.cx=session.cx;view.cy=session.cy;scheduleRender();}return;}
 const o=doc.scene3d.options,next=o.zoom;o.zoom=session.scale;
 if(!cancel&&next!==session.scale)update(()=>{o.zoom=next;},{refreshList:false});else scheduleRender();
}
function pointerDown(e){
 clearSpatialPlacement();
 if(!$('tikzcd-dialog').hidden||!$('export-menu').hidden)return;
 if(e.pointerType==='touch'){
  if(!touchContacts.size){touchPinchSuppressed=false;spatialTouchHold=null;}
  touchContacts.set(e.pointerId,xyEvent(e));
  if(touchContacts.size>1||!e.isPrimary||touchBlocked){
   if(!touchBlocked){interruptTouch();if(touchContacts.size===2)startPinch();}
   else if(touchContacts.size>2)finishPinch();
   for(const id of touchContacts.keys()){try{$('drawing').setPointerCapture(id);}catch{}}
   e.preventDefault();return;
  }
 }
 if(!in3D()&&e.button===0&&e.isPrimary&&!drag){
  const [sx,sy]=xyEvent(e),handle=e.target.closest?.('[data-slider-handle]');
  // A hover repaint can replace the SVG circle between pointermove and down.
  // Match the knob geometrically as well; never rely on a stale DOM target.
  const candidate=handle?.getAttribute('data-slider-handle')||[...(doc.algebra?.sliders??[])].reverse().find(item=>{
   if(!item.visible)return false;
   const [x,y]=project(item.xy),knob=x+148*(item.value-item.min)/(item.max-item.min);
   return Math.hypot(sx-knob,sy-y-10)<=11;
  })?.name;
  const sliderBody=e.target.closest?.('[data-slider-control]')?.getAttribute('data-slider-control')||[...(doc.algebra?.sliders??[])].reverse().find(item=>{
   if(!item.visible)return false;
   const [x,y]=project(item.xy),knob=x+148*(item.value-item.min)/(item.max-item.min);
   // The handle always wins, even if another slider overlaps the body.
   return sx>=x-9&&sx<=x+157&&sy>=y-25&&sy<=y+22&&Math.hypot(sx-knob,sy-y-10)>11;
  })?.name;
  const name=candidate||(['select','pan'].includes(tool)?sliderBody:null);
  if(name&&doc.algebra?.sliders.some(s=>s.name===name&&s.visible&&!s.locked)){
   stopAllSliderPlayback();
   const item=doc.algebra.sliders.find(s=>s.name===name);
   drag={kind:candidate?'slider':'slider-position',pointerId:e.pointerId,name,before:JSON.stringify(doc),startX:sx,sx,sy,value:item.value,xy:[...item.xy]};
   try{$('drawing').setPointerCapture(e.pointerId);}catch{}
   e.preventDefault();return;
  }
 }
 if(in3D()){if(e.button!==0||cameraDrag||spatialGesture)return;setHoverPick(null);stopAutoOrbit();const [x,y]=xyEvent(e);if(e.pointerType==='touch'&&spatialConstructionTool($('geometry3d-tool').value)){pendingTouchTap={pointerId:e.pointerId,sx:x,sy:y,spatial:true,document:doc,mode:$('geometry3d-tool').value};try{$('drawing').setPointerCapture(e.pointerId);}catch{}return;}if(startSpatialGesture(e,x,y))return;cameraDrag={pointerId:e.pointerId,x,y,yaw:doc.scene3d.options.yaw,pitch:doc.scene3d.options.pitch,touchMarqueeAt:e.pointerType==='touch'&&$('geometry3d-tool').value==='select'?performance.now():null};orbitRenderQueued=false;if(sceneRenderPending)cancelSceneRender();try{$('drawing').setPointerCapture(e.pointerId);}catch{}return;}

 if(!$('tikzcd-dialog').hidden||!$('export-menu').hidden)return;
 if(e.button!==0||!e.isPrimary||drag)return;const [sx,sy]=xyEvent(e),world=unproject(sx,sy),pt=['select','pan'].includes(tool)?world:tool==='point'?constructionPoint(world):constructionVertex(world);
 $('drawing').focus();hover=pt;setHoverPick(null);
 if(e.pointerType==='touch'&&!['select','pan','freehand'].includes(tool)){
  pendingTouchTap={pointerId:e.pointerId,sx,sy,moved:false,hitId:e.target.closest?.('[data-id]')?.dataset.id||null};
  try{$('drawing').setPointerCapture(e.pointerId);}catch{}
  return;
 }
 if(tool==='select'){
  // A canvas repaint can retarget browser dblclick to the SVG root.
  // Match consecutive real pointer-down hits on the same object instead.
  // A selected morphism's label handle has priority over point and path hits.
  // This must be checked before the generic overlapping-object selection logic.
  const labelId=e.target.closest('[data-label-handle]')?.getAttribute('data-label-handle');
  const actualHit=labelId||moveHit(e,sx,sy);
  const touchHits=e.pointerType==='touch'&&!labelId?geometryHitCandidates(e,sx,sy):[];
  const overlapHold=touchHits.length>1?{ids:touchHits,from:touchHits.includes(selected)?selected:actualHit,at:performance.now(),moved:false}:null;
  const now=performance.now(),previous=lastMoveCanvasTap;
  const plainClick=!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey;
  const doubleHit=plainClick&&actualHit&&previous?.id===actualHit&&
    now-previous.at<500&&Math.hypot(sx-previous.x,sy-previous.y)<=9;
  lastMoveCanvasTap=plainClick&&actualHit?{id:actualHit,at:now,x:sx,y:sy}:null;
  if(doubleHit){
   lastMoveCanvasTap=null;
   // Defer point navigation until release: a fast select-then-drag shares
   // the same second pointerdown as a double-click. Do not swallow that drag.
   const point=get(doc,actualHit);
   if(point&&!point.hidden&&!objectEffectivelyLocked(point.id)&&!point.xyExpr&&['point','node','text','pointOnObject'].includes(point.type)){
    select(actualHit);
    drag={kind:'point',pointerId:e.pointerId,id:actualHit,before:JSON.stringify(doc),
     sx,sy,moved:false,excluded:affected(doc,actualHit),doubleNavigate:true,overlapHold};
    try{$('drawing').setPointerCapture(e.pointerId);}catch{}
    e.preventDefault();return;
   }
   // Other objects have no point-drag gesture; navigate immediately.
   select(actualHit);
   if(overlapHold){drag={kind:'selected-object',pointerId:e.pointerId,id:actualHit,sx,sy,doubleNavigate:true,overlapHold};try{$('drawing').setPointerCapture(e.pointerId);}catch{}}
   else navigateToObject(actualHit);
   e.preventDefault();return;
  }
  const labelObject=labelId&&get(doc,labelId);
  if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&labelObject?.type==='morphism'&&!labelObject.locked&&labelObject.text){
   if(selected!==labelId)select(labelId);
   const automatic=labelObject.labelAvoid!==false?currentMorphismLabels.get(labelId):null;
   drag={kind:'label',pointerId:e.pointerId,id:labelId,before:JSON.stringify(doc),
    sx,sy,offsetX:(labelObject.labelDx??0)+(automatic?.dx??0),
    offsetY:(labelObject.labelDy??0)+(automatic?.dy??0),wasAuto:labelObject.labelAvoid!==false};
   try{$('drawing').setPointerCapture(e.pointerId);}catch{}
   return;
  }
  const id=actualHit;setHoverPick(null);
  if(e.altKey){drag={kind:'pan',pointerId:e.pointerId,sx,sy,cx:view.cx,cy:view.cy};}
  else if(id&&(e.ctrlKey||e.metaKey||e.shiftKey)){
   // Preserve overlapping-object cycling with Ctrl; Shift targets the topmost hit.
   selectToggle((e.ctrlKey||e.metaKey)?stackedSelection(e,sx,sy)||id:id);
  }else if(!id){
   drag=(e.shiftKey||e.ctrlKey||e.metaKey)&&e.pointerType!=='touch'
    ?{kind:'marquee',pointerId:e.pointerId,sx,sy,ex:sx,ey:sy,additive:true}
    :{kind:'pan',pointerId:e.pointerId,sx,sy,cx:view.cx,cy:view.cy,emptyMove:true,touchMarqueeAt:e.pointerType==='touch'?performance.now():null};
  }else{
   select(id);
   const o=get(doc,id);if(o&&!o.hidden&&!objectEffectivelyLocked(o.id)&&!o.xyExpr&&['point','node','text','pointOnObject'].includes(o.type))drag={kind:'point',pointerId:e.pointerId,id,before:JSON.stringify(doc),sx,sy,moved:false,excluded:affected(doc,id)};
   else if(o?.type==='freehand'&&!objectEffectivelyLocked(o.id))drag={kind:'freehand-move',pointerId:e.pointerId,id,before:JSON.stringify(doc),sx,sy,path:o.path.map(p=>[...p]),rawPath:o.rawPath?.map(p=>[...p])};
  }
  if(overlapHold&&plainClick){if(!drag)drag={kind:'selected-object',pointerId:e.pointerId,id:actualHit,sx,sy};drag.overlapHold=overlapHold;}
 }else if(tool==='pan'){
  const id=uiPrefs.autoPan!==false?geometryHit(e,sx,sy):null;
  const obj=id&&get(doc,id);
  if(obj&&!obj.hidden&&!objectEffectivelyLocked(obj.id)&&!obj.xyExpr)drag={kind:'pan-object-pending',pointerId:e.pointerId,sx,sy,cx:view.cx,cy:view.cy,id};
  else drag={kind:'pan',pointerId:e.pointerId,sx,sy,cx:view.cx,cy:view.cy};
 }
 else if(tool==='freehand'){drag={kind:'freehand',pointerId:e.pointerId,path:[world],startAttachment:freehandAttachment(world)};}
 else performConstructionTap(e,pt);
 if(drag)try{$('drawing').setPointerCapture(e.pointerId);}catch{}
}
function constructionScalar(field,spatial){
 const radius=field==='radius',text=localizedPrompt(radius?'Radius (units)':'Division fraction (0–1)',radius?'2':'0.5');
 if(text===null)return null;
 try{
  const expression=text.trim(),values=scalarValues(doc),value=evaluateAlgebra(expression,values);
  if(!Number.isFinite(value)||(radius?(value<=0||(spatial?value>=1e9:value>1e6)):(value<0||value>1)))throw Error(radius?'Invalid circle radius.':'Invalid segment division fraction.');
  const dynamic=spatialFormulaNames([expression],values).size>0;
  return spatial?(dynamic?{[field+'Expr']:expression}:{[field]:value}):{[field]:value,...(dynamic?{measureExpr:{[field]:expression}}:{})};
 }catch(error){notice(error.message);return null;}
}
function r50Number(message,defaultValue,convert=1){
 const text=localizedPrompt(message,String(defaultValue));if(text===null)return null;
 let value;try{value=r50ParseExpr(text,[])({})*convert;}catch(error){notice(error.message);return null;}
 if(!finite(value)){notice('Enter a finite parameter.');return null;}return value;
}
/** Canvas can repaint during hover before pointerdown; the event target may
 * be the background even while a visible curve is under the pointer. Resolve
 * from the live SVG hit stack as a fallback. Never match unrelated UI nodes. */
function constructionHit(e,accept=()=>true){
 const [sx,sy]=xyEvent(e);
 const candidates=geometryHitCandidates(e,sx,sy,accept);
 if(candidates.length)return candidates[0];
 // Legacy synthetic guide hits remain a fallback, never override real geometry.
 if(e.constructionHitId){const o=get(doc,e.constructionHitId);if(o&&accept(o))return o.id;}
 if(doc.settings.showAxes&&!in3D()){
  const [zx,zy]=project([0,0]),axes=[];
  if(Math.abs(sy-zy)<=7)axes.push('axis-x');
  if(Math.abs(sx-zx)<=7)axes.push('axis-y');
  if(draftReference&&axes.length===2&&axes[0]===draftReference)axes.reverse();
  for(const id of axes){const o=get(doc,id);if(o&&accept(o))return id;}
 }
 return null;
}
function r50ObjectTap(e,pt){
 const resolver=createResolver(doc),[sx,sy]=xyEvent(e);
 const hit=constructionHit(e,tool==='pointOnObject'&&!draftReference?o=>['function','parametric','implicit'].includes(o.type)||r50SourceShape(o,resolver,70).length>=2:()=>true),obj=get(doc,hit);
 const pointId=geometryHit(e,sx,sy,o=>!!geometricPoint(o,resolver));
 const pointHit=get(doc,pointId);
 const mode=tool==='plotTangent'?'tangentCircle':tool;
 if(mode==='pointOnObject'){
  if(!draftReference){if(!obj||(!['function','parametric','implicit'].includes(obj.type)&&r50SourceShape(obj,createResolver(doc),70).length<2)){notice('Choose a valid existing geometric object.');return;}draftReference=obj.id;scheduleRender();return;}
  const source=get(doc,draftReference),resolver=createResolver(doc);if(!source){clearDraft();return;}
  if(['function','parametric','implicit'].includes(source.type)){
   const parameter=pickPlanarPlotParameter(source,pt,functionSliderParameters(doc));
   if(parameter===null){notice('Choose a point on the selected object.');return;}
   if(update(()=>{selected=append(doc,{type:'pointOnObject',refs:[source.id],parameter,constraintMode:'plotParameter'}).id;validateDoc(doc,{requireDefined:[selected]});})){clearDraft();afterOneConstruction();}scheduleRender();return;
  }
  const path=r50SourceShape(source,resolver,120),line=resolver.line(source);
  const snapped=projectToCurve(pt,path,geometricCircle(source,resolver)||source.type==='ellipse');
  if(!snapped){notice('Choose a point on the selected object.');return;}
  // Unbounded lines need a world-distance, not projection on a 15/30-unit
  // drawing sample. Persist this separately so legacy parameter stays valid.
  const distance=line&&line.domain!=='segment'?
   Math.max(line.domain==='ray'?0:-1e9,Math.min(1e9,(pt[0]-line.a[0])*line.d[0]+(pt[1]-line.a[1])*line.d[1])):null;
  if(update(()=>{selected=append(doc,{type:'pointOnObject',refs:[source.id],parameter:Math.max(0,Math.min(1,snapped.parameter)),...(distance!==null?{distance}:{})}).id;validateDoc(doc,{requireDefined:[selected]});})){clearDraft();afterOneConstruction();}scheduleRender();return;
 }
 if(['tangentCircle','parabola','reflection','rotation','translation','dilation','circleInversion','locus','generalIntersection'].includes(mode)){
  if(!draftReference){
   const needsPoint=['tangentCircle','parabola','locus'].includes(mode);
   // The rendered SVG stack is not the semantic picking order. At a point
   // marker crossed by a line/curve, the marker must win when the first
   // transformation operand can be a point (even when the SVG line is on top).
   // The point index measures screen-space distance to visible anchors; it is
   // independent of object z-order and does not require changing the drawing.
   // For a curve-only second operand, the referencePredicate below still
   // selects the curve, so a nearby point cannot steal that click.
   const pointFirst=needsPoint||['reflection','rotation','translation','dilation','circleInversion'].includes(mode);
   const source=pointFirst?(pointHit||obj):(obj||pointHit);
   if(!source||needsPoint&&!geometricPoint(source,resolver)){
    notice(needsPoint?'Click the center of an existing point marker (not the curve or a preview).':'Choose an existing geometric object.');return;
   }
   draftReference=source.id;draftPoints=[];scheduleRender();return;
  }
  const first=get(doc,draftReference);if(!first){clearDraft();return;}
  if(mode==='translation'){
   if(!geometricPoint(pointHit,resolver)){notice('Choose an existing translation point.');return;}
   if(!draftPoints.length){draftPoints.push(pointHit.id);scheduleRender();return;}
   if(update(()=>{selected=append(doc,{type:'transformCopy',refs:[first.id,draftPoints[0],pointHit.id],transform:'translate',amount:0}).id;})){clearDraft();afterOneConstruction();}return;
  }
  const referencePredicate=['tangentCircle','circleInversion'].includes(mode)
   ?o=>geometricCircle(o,resolver)
   :['parabola','reflection'].includes(mode)?o=>geometricLine(o,resolver)
   :mode==='locus'?o=>o.type==='pointOnObject'
   :mode==='generalIntersection'?o=>o.id!==first.id&&r50SourceShape(o,resolver,80).length>=1
   :o=>geometricPoint(o,resolver);
  const ref=['rotation','dilation'].includes(mode)?pointHit||get(doc,constructionHit(e,referencePredicate))
   :get(doc,constructionHit(e,referencePredicate));
  if(!ref||ref.id===first.id){notice('Choose a different supporting object.');return;}
  if(mode==='tangentCircle'){
   if(!geometricCircle(ref,resolver)){notice('Choose a circle.');return;}
   const r=createResolver(doc);const feet=circleTangents(r.at(first.id),r.circle(ref));
   if(!feet.length){notice('The point must lie on or outside the circle.');return;}
   if(update(()=>{for(const branch of feet.length===1?[-1]:[-1,1])selected=append(doc,{type:'tangentCircle',refs:[first.id,ref.id],branch}).id;})){constructionEmphasis.clear();constructionEmphasis.add(first.id);constructionEmphasis.add(ref.id);clearDraft();afterOneConstruction();}return;
  }
  if(mode==='parabola'){
   if(!geometricLine(ref,resolver)){notice('Choose a valid directrix line.');return;}
   if(update(()=>{selected=append(doc,{type:'parabola',refs:[first.id,ref.id]}).id;})){clearDraft();afterOneConstruction();}return;
  }
  if(mode==='locus'){
   if(ref.type!=='pointOnObject'||!affected(doc,ref.id).has(first.id)){notice('Choose a point on another object whose movement changes the first point.');return;}
   if(update(()=>{selected=append(doc,{type:'locus',refs:[first.id,ref.id]}).id;})){clearDraft();afterOneConstruction();}return;
  }
  if(mode==='generalIntersection'){
   const r=createResolver(doc);let roots;
   try{roots=generalCrossings(first,ref,r,160,{preserveBranches:true});}catch(error){notice(error.message);return;}
   if(!roots.some(Boolean)){notice('No sampled crossing was found. Try another pair of curves.');return;}
   if(update(()=>{for(let i=0;i<roots.length;i++)if(roots[i])selected=append(doc,{type:'generalIntersection',refs:[first.id,ref.id],rootIndex:i}).id;})){constructionEmphasis.clear();constructionEmphasis.add(first.id);constructionEmphasis.add(ref.id);clearDraft();afterOneConstruction();}return;
  }
  if(mode==='circleInversion'){
   if(!geometricCircle(ref,resolver)){notice('Choose an inversion circle.');return;}
   const proposed={type:'transformCopy',refs:[first.id,ref.id],transform:'invert',amount:0};
   if(!r50Shape(proposed,createResolver(doc),96).some(p=>p&&p.every(Number.isFinite))){notice('This inversion has no finite geometry (the circle center has no image).');return;}
   if(update(()=>{selected=append(doc,proposed).id;})){clearDraft();afterOneConstruction();}return;
  }
  const transform={reflection:'reflect',rotation:'rotate',dilation:'dilate'}[mode];
  if(transform==='reflect'&&!geometricLine(ref,resolver)){notice('Choose a mirror line.');return;}
  if(transform!=='reflect'&&!geometricPoint(ref,resolver)){notice('Choose a center point.');return;}
  const amount=transform==='rotate'?r50Number('Rotation angle in degrees',90,Math.PI/180):transform==='dilate'?r50Number('Dilation factor',2):0;
  if(amount===null||transform==='dilate'&&Math.abs(amount)<1e-9)return;
  if(update(()=>{selected=append(doc,{type:'transformCopy',refs:[first.id,ref.id],transform,amount}).id;})){clearDraft();afterOneConstruction();}return;
 }
}
function appendFixedAngle(a,pt,value){
 const refs=makeRefs([a,pt]),angle=append(doc,{type:'fixedAngle',refs,angle:value});
 const radius=Math.hypot(a[0]-pt[0],a[1]-pt[1]);
 selected=append(doc,{type:'pointOnObject',refs:[angle.id],parameter:Math.min(1,Math.max(.02,radius/30)),constraintMode:'angleRay',distance:radius}).id;
}
function performConstructionTap(e,pt){
 if(planarMeasurementTypes.includes(tool)){
  if(tool==='distanceMeasurement'){
   if(!draftStart){draftStart=pt;scheduleRender();return;}
   const start=draftStart;
   if(update(()=>{selected=append(doc,{type:tool,refs:makeRefs([start,pt])}).id;})){clearDraft();afterOneConstruction();}
  }else{
   const id=constructionHit(e,o=>planarMeasurementAccepts(tool,o));
   if(!id){notice('Choose a valid existing geometric object.');return;}
   if(update(()=>{selected=append(doc,{type:tool,refs:[id]}).id;})){clearDraft();afterOneConstruction();}
  }
  scheduleRender();return;
 }
 if(tool==='plotTangent'){
  const r=createResolver(doc);
  if(!draftReference){
   const id=constructionHit(e,o=>o.type==='pointOnObject'&&o.constraintMode==='plotParameter'&&!!r.at(o.id));
   if(id){if(update(()=>{selected=append(doc,{type:'plotTangent',refs:[id]}).id;validateDoc(doc,{requireDefined:[selected]});})){clearDraft();afterOneConstruction();}return;}
  }
  r50ObjectTap(e,pt);return;
 }
 if(tool==='plotNormal'){
  const resolver=createResolver(doc),id=constructionHit(e,o=>o.type==='pointOnObject'&&o.constraintMode==='plotParameter'&&!!resolver.at(o.id));
  if(!id){notice('Choose a point created on a plot using Point on object.');return;}
  if(update(()=>{selected=append(doc,{type:tool,refs:[id]}).id;validateDoc(doc,{requireDefined:[selected]});})){clearDraft();afterOneConstruction();}return;
 }

 if(tool==='slider'){update(()=>createSlider(doc,nextSliderName(),{xy:unproject(...xyEvent(e))}));return;}
 if(['pointOnObject','tangentCircle','parabola','generalIntersection','reflection','rotation','translation','dilation','circleInversion','locus'].includes(tool)){r50ObjectTap(e,pt);return;}
 if(tool==='point'){const ok=update(()=>selected=addPoint(doc,pt).id);if(ok)afterOneConstruction();}
 else if(['parallelThrough','perpendicularThrough','perpendicularFoot','intersection','circleIntersection','circleCircleIntersection'].includes(tool)){
  const [sx,sy]=xyEvent(e);
  // A nearby anchor takes priority for the first point; straight objects
  // are selected from the SVG hit-path, not by their label or object order.
  const resolver=createResolver(doc);
  const hit=constructionHit(e,tool==='circleCircleIntersection'?o=>geometricCircle(o,resolver)
   :tool==='circleIntersection'?o=>o.id!==draftReference&&(geometricLine(o,resolver)||geometricCircle(o,resolver)||r50SourceShape(o,resolver,80).length)
   :tool==='intersection'||draftReference?o=>geometricLine(o,resolver):()=>true);
  const clicked=get(doc,hit),line=clicked&&resolver.line(clicked);
  if(tool==='circleCircleIntersection'){
   const candidate=clicked&&geometricCircle(clicked,resolver)?clicked:null;
   if(!candidate){notice('Choose an existing circle.');return;}
   if(!draftReference){draftReference=candidate.id;scheduleRender();return;}
   const first=get(doc,draftReference);
   if(!first||first.id===candidate.id){notice('Choose a different circle.');return;}
   const ok=update(()=>{
    const resolver=createResolver(doc);
    const roots=intersectCircles(resolver.circle(first),resolver.circle(candidate));
    if(![roots.minus,roots.plus].some(p=>p&&[first,candidate].every(o=>planarPlotAdmits(o,p))))throw Error('These circles do not intersect on their selected domains.');
    for(const branch of roots.tangent?[-1]:[-1,1])if([first,candidate].every(o=>planarPlotAdmits(o,branch===-1?roots.minus:roots.plus)))
     selected=append(doc,{type:'circleCircleIntersection',refs:[first.id,candidate.id],branch}).id;
   });
   if(ok){clearDraft();afterOneConstruction();}scheduleRender();return;
  }
  if(tool==='circleIntersection'){
   const candidate=clicked;
   if(!candidate){notice('Choose an existing geometric object.');return;}
   if(!draftReference){draftReference=candidate.id;scheduleRender();return;}
   const first=get(doc,draftReference);
   if(!first||first.id===candidate.id){notice('Choose a different source object.');return;}
   const lineObject=geometricLine(first,resolver)?first:geometricLine(candidate,resolver)?candidate:null;
   const circleObject=geometricCircle(first,resolver)?first:geometricCircle(candidate,resolver)?candidate:null;
   const bothLines=geometricLine(first,resolver)&&geometricLine(candidate,resolver);
   const bothCircles=geometricCircle(first,resolver)&&geometricCircle(candidate,resolver);
   const ok=update(()=>{
    const r=createResolver(doc);
    if(bothLines){
     if(![first,candidate].every(o=>planarPlotAdmits(o,intersectStraightLines(r.line(first),r.line(candidate)))))throw Error('These straight objects do not cross on their selected domains.');
     selected=append(doc,{type:'intersection',refs:[first.id,candidate.id]}).id;
    }else if(bothCircles){
     const roots=intersectCircles(r.circle(first),r.circle(candidate));
     if(![roots.minus,roots.plus].some(p=>p&&[first,candidate].every(o=>planarPlotAdmits(o,p))))throw Error('These circles do not cross on their selected domains.');
     for(const branch of roots.tangent?[-1]:[-1,1])if([first,candidate].every(o=>planarPlotAdmits(o,branch===-1?roots.minus:roots.plus)))
      selected=append(doc,{type:'circleCircleIntersection',refs:[first.id,candidate.id],branch}).id;
    }else if(lineObject&&circleObject&&lineObject.id!==circleObject.id){
     const roots=intersectLineCircle(r.line(lineObject),r.circle(circleObject));
     if(!roots.minus&&!roots.plus)throw Error('These objects have no intersection in their selected domains.');
     const branches=(roots.tangent?[roots.minus?-1:1]:[-1,1]).filter(branch=>[lineObject,circleObject].every(o=>planarPlotAdmits(o,branch===-1?roots.minus:roots.plus)));
     if(!branches.length)throw Error('These objects have no intersection in their selected domains.');
     for(const branch of branches)selected=append(doc,{type:'circleIntersection',refs:[lineObject.id,circleObject.id],branch}).id;
    }else{
     const roots=generalCrossings(first,candidate,r,160,{preserveBranches:true});
     if(!roots.some(Boolean))throw Error('No intersection was found.');
     for(let i=0;i<roots.length;i++)if(roots[i])selected=append(doc,{type:'generalIntersection',refs:[first.id,candidate.id],rootIndex:i}).id;
    }
   });
   if(ok){constructionEmphasis.clear();constructionEmphasis.add(first.id);constructionEmphasis.add(candidate.id);clearDraft();afterOneConstruction();}scheduleRender();return;
  }
  if(tool==='intersection'){
   if(!line){notice('Choose a straight line, ray or segment.');return;}
   if(!draftReference){draftReference=clicked.id;scheduleRender();return;}
   if(draftReference===clicked.id){notice('Choose a different straight object.');return;}
   const first=draftReference;
   const ok=update(()=>{
    const r=createResolver(doc),a=r.line(first),b=r.line(clicked.id);
    if(!a||!b||![get(doc,first),clicked].every(o=>planarPlotAdmits(o,intersectStraightLines(a,b))))throw Error('No unique intersection: lines may be parallel or segments/rays may not cross.');
    selected=append(doc,{type:'intersection',refs:[first,clicked.id]}).id;
   });
   if(ok){clearDraft();afterOneConstruction();}scheduleRender();return;
  }
  if(!draftReference){
   const id=hitTestPoint(sx,sy),anchor=id&&get(doc,id);
   // If there is no existing point, the first tap defines a new free point,
   // but it is inserted only on successful completion in one undo step.
   draftReference=geometricPoint(anchor,createResolver(doc))?id:'new';
   draftStart=draftReference==='new'?pt:position(doc,draftReference);
   scheduleRender();return;
  }
  if(!line){notice('Choose an existing straight line, segment or ray.');return;}
  const id=draftReference,at=draftStart;
  const ok=update(()=>{
   const pointId=id==='new'?addPoint(doc,at).id:id;
   const resolver=createResolver(doc);
   if(!resolver.at(pointId)||!resolver.line(clicked.id))throw Error('Source point or line is invalid.');
   selected=append(doc,{type:tool,refs:[pointId,clicked.id]}).id;
  });
  if(ok){clearDraft();afterOneConstruction();}scheduleRender();return;
 }
 else if(tool==='ellipse'){
  const [sx,sy]=xyEvent(e),raw=unproject(sx,sy);
  // A 12px point snap can otherwise collapse a nearby second focus or pull
  // the third click onto the line between foci. Use the actual tap only when
  // it makes a mathematically valid construction and is not a duplicate tap.
  let vertex=pt;
  if(draftPoints.length===1&&Math.hypot(vertex[0]-draftPoints[0][0],vertex[1]-draftPoints[0][1])<1e-9&&Math.hypot(raw[0]-draftPoints[0][0],raw[1]-draftPoints[0][1])*view.scale>=3)vertex=raw;
  if(draftPoints.length===2&&!focalEllipse([...draftPoints,vertex])&&focalEllipse([...draftPoints,raw]))vertex=raw;
  if(draftPoints.length===1&&Math.hypot(vertex[0]-draftPoints[0][0],vertex[1]-draftPoints[0][1])*view.scale<1){notice('Choose a second focus away from the first.');return;}
  draftPoints.push(vertex);
  if(draftPoints.length===3){const pts=clone(draftPoints);const ok=update(()=>{checkNewGeometry('ellipse',pts);const refs=makeFocalEllipseRefs(pts);checkNewRefs('ellipse',refs);selected=append(doc,{type:'ellipse',refs,ellipseFilled:defaultFillForType(doc.settings,'ellipse')}).id;});if(ok){draftPoints=[];afterOneConstruction();}else draftPoints.pop();}
  scheduleRender();
 }else if(['segment','arrow','line','ray','perpBisector','midpoint','circle','circleDiameter','regularPolygon','fixedLength','fixedAngle'].includes(tool)){
  if(!draftStart){
   if(tool==='fixedLength'){
    const length=r50Number('Fixed length',3);
    if(length===null)return;
    if(length<=1e-8||length>1e6){notice('Length must be positive and at most 1000000.');return;}
    draftMeasure=length;
   }
   draftStart=pt;scheduleRender();
  }else{const a=draftStart;draftStart=null;if(['fixedLength','fixedAngle'].includes(tool)){
   const value=tool==='fixedLength'?draftMeasure:r50Number('Angle in degrees',60,Math.PI/180);
   draftMeasure=null;
   if(value===null||value===undefined)return;
   if(Math.hypot(a[0]-pt[0],a[1]-pt[1])<1e-8){notice('Choose a different point to define the direction.');return;}
   if(update(()=>{
    if(tool==='fixedLength'){
     const start=makeRefs([a])[0];
     // Private guide: dragging the displayed endpoint turns the segment
     // without unexpectedly moving an existing shared construction point.
     const guide=append(doc,{type:'point',xy:pt,hidden:true,locked:true}).id;
     const line=append(doc,{type:'fixedLength',refs:[start,guide],length:value});
     selected=append(doc,{type:'pointOnObject',refs:[line.id],parameter:1}).id;
    }else{
     appendFixedAngle(a,pt,value);
    }
   }))afterOneConstruction();
  }else if(tool==='circleDiameter')update(()=>{
    checkNewGeometry('circle',[a,pt]);const refs=makeRefs([a,pt]);checkNewRefs('circle',refs);
    const center=append(doc,{type:'midpoint',refs}).id;
    selected=append(doc,{type:'circle',refs:[center,refs[0]]}).id;
   })&&afterOneConstruction();else if(tool==='regularPolygon'){const sidesText=localizedPrompt('Number of polygon sides (3–100):',String(doc.settings.polygonSides||6));if(sidesText===null)return;const sides=Number(sidesText);if(!Number.isInteger(sides)||sides<3||sides>100){notice('Regular polygon sides must be 3–100.');return;}update(()=>{if(Math.hypot(a[0]-pt[0],a[1]-pt[1])<1e-9)throw Error('Choose a different vertex from the center.');const refs=makeRefs([a,pt]);checkNewRefs('regularPolygon',refs);selected=append(doc,{type:'regularPolygon',refs,sides}).id;appendDerivedShapeEdges(doc,selected);})&&afterOneConstruction();}else if(tool==='midpoint'&&draftMeasure!==null){const definition=draftMeasure;draftMeasure=null;if(update(()=>{checkNewGeometry(tool,[a,pt]);const refs=makeRefs([a,pt]);checkNewRefs(tool,refs);selected=append(doc,{type:tool,refs,...definition}).id;}))afterOneConstruction();}else if(addTwoPoint(tool,a,pt))afterOneConstruction();}
 }else if(['rectangle','parallelogram','polygon','polyline','bezier','angle','angleBisector','triangleCenter','circularArc','hyperbola','triangle','quadrilateral','circleThrough3','spline','closedSpline'].includes(tool)){
  if(['polygon','spline','closedSpline'].includes(tool)&&draftPoints.length>=3&&Math.hypot(...[pt[0]-draftPoints[0][0],pt[1]-draftPoints[0][1]])*view.scale<=12){const previous=tool;if(tool==='spline')tool='closedSpline';try{finishDraft();}finally{if(previous==='spline'&&tool==='closedSpline')tool=previous;}return;}
  if(draftPoints.length===0||Math.hypot(pt[0]-draftPoints.at(-1)[0],pt[1]-draftPoints.at(-1)[1])>1e-8)draftPoints.push(pt);
  if((['rectangle','parallelogram'].includes(tool)&&draftPoints.length===3)||(tool==='bezier'&&draftPoints.length===4)||(['angle','angleBisector','circularArc','hyperbola','triangleCenter'].includes(tool)&&draftPoints.length===3)||(tool==='circleThrough3'&&draftPoints.length===3)||(tool==='triangle'&&draftPoints.length===3)||(tool==='quadrilateral'&&draftPoints.length===4))finishDraft();else scheduleRender();
 }else if(tool==='freehand'){drag={kind:'freehand',pointerId:e.pointerId,path:[world],startAttachment:freehandAttachment(world)};}
 else if(tool==='text'||tool==='node'){
  const label=localizedPrompt(tool==='node'?'Diagram label (LaTeX):':'Text (LaTeX):');
  if(label!==null&&label.trim()){const limit=tool==='node'?1000:2000;if(label.length>limit)notice(`Label exceeds ${limit} characters. Nothing was added.`);else if(update(()=>{
   let text=label;const textMode='latex';
   if(tool==='text'){
    const wrapped=label.trim().match(/^\$([^$]+)\$$/s)||label.trim().match(/^\\\(([\s\S]+)\\\)$/);
    if(wrapped)text=wrapped[1];
   }
   if(textMode==='latex')validateLatexInput(text);
   selected=append(doc,{type:tool,xy:pt,text,textMode,fontSize:tool==='node'?17:18}).id;
  }))afterOneConstruction();}
 }else if(tool==='morphism'){
  const id=e.target.closest('[data-id]')?.dataset.id,node=get(doc,id);
  if(node?.type!=='node'){notice('Choose a diagram node.');return;}
  if(!draftNode){draftNode=id;draftStart=node.xy;scheduleRender();}
  else{const start=draftNode;draftNode=null;draftStart=null;if(start!==id){const label=localizedPrompt('Morphism label (LaTeX):','');if(label!==null){if(label.length>1000)notice('Morphism label exceeds 1000 characters. Nothing was added.');else update(()=>{if(label.trim())validateLatexInput(label);selected=append(doc,{type:'morphism',refs:[start,id],text:label,textMode:'latex',bend:0,swap:false,routing:'direct',labelDistance:10,style:{stroke:doc.settings.stroke,fill:doc.settings.fill,width:1,opacity:doc.settings.opacity}}).id;})&&afterOneConstruction();}}}
 }
}
function r50MoveConstrained(o,world){
 if(!o||o.type!=='pointOnObject')return;
 const source=get(doc,o.refs?.[0]);if(!source)return;
 if(o.constraintMode==='plotParameter'){const t=pickPlanarPlotParameter(source,world,functionSliderParameters(doc),o.parameter);if(t!==null)o.parameter=t;return;}
 if(source.type==='fixedLength'&&o.parameter===1){
  const guide=get(doc,source.refs?.[1]),anchor=position(doc,source.refs?.[0]);
  if(guide?.type==='point'&&guide.hidden&&anchor&&Math.hypot(world[0]-anchor[0],world[1]-anchor[1])>1e-6){guide.xy=[...world];return;}
 }
 if(source.type==='fixedAngle'&&o.constraintMode==='angleRay'){
  const r=createResolver(doc),[guide,vertex]=r.points(source);
  if(!guide||!vertex)return;
  const d=[guide[0]-vertex[0],guide[1]-vertex[1]],length=Math.hypot(...d);
  if(length<1e-9)return;
  const a=Math.atan2(d[1],d[0])+source.angle;
  const dist=(world[0]-vertex[0])*Math.cos(a)+(world[1]-vertex[1])*Math.sin(a);
  if(Number.isFinite(dist)&&Math.abs(dist)<1e9)o.distance=Math.max(0,dist);return;
 }
 const resolver=createResolver(doc),line=resolver.line(source);
 if(line&&line.domain!=='segment'){
  const distance=(world[0]-line.a[0])*line.d[0]+(world[1]-line.a[1])*line.d[1];
  if(Number.isFinite(distance)&&Math.abs(distance)<1e9)o.distance=line.domain==='ray'?Math.max(0,distance):distance;
  return;
 }
 const projected=projectToCurve(world,r50SourceShape(source,resolver,120),['circle','circleThrough3','ellipse'].includes(source.type));
 if(projected)o.parameter=projected.parameter;
}
function moveSpatialCamera(e){
 const [x,y]=xyEvent(e);const o=doc.scene3d.options;o.yaw=Math.max(-180,Math.min(180,cameraDrag.yaw-(x-cameraDrag.x)*.32));o.pitch=Math.max(-89,Math.min(89,cameraDrag.pitch+(y-cameraDrag.y)*.28));
}
// Use the same release and preview computation. The pointer may begin a few
// pixels off the knob centre; a stationary tap must not quantize its value.
function applyCanvasSliderValue(item,gesture,sx){
 if(!Number.isFinite(sx))throw Error('Invalid slider pointer position.');
 const delta=sx-gesture.startX;
 if(delta===0){item.value=gesture.value;return;}
 const raw=gesture.value+(item.max-item.min)*delta/148;
 item.value=Number(Math.max(item.min,Math.min(item.max,Math.round((raw-item.min)/item.step)*item.step+item.min)).toPrecision(12));
}
function pointerMove(e){
 if(e.pointerType==='touch'&&touchBlocked){if(touchContacts.has(e.pointerId)){touchContacts.set(e.pointerId,xyEvent(e));if(!pinch&&touchContacts.size===2)startPinch();if(pinch)movePinch();}return;}
 if(e.pointerType==='touch'&&touchContacts.has(e.pointerId))touchContacts.set(e.pointerId,xyEvent(e));
 if(in3D()){if(spatialTouchHold?.pointerId===e.pointerId){const [x,y]=xyEvent(e);if(Math.hypot(x-spatialTouchHold.x,y-spatialTouchHold.y)>3)spatialTouchHold.moved=true;}previewSpatialPlacement(e);if(cameraDrag||spatialGesture||e.pointerType==='touch')setHoverPick(null);if(pendingTouchTap?.spatial&&pendingTouchTap.pointerId===e.pointerId){const [x,y]=xyEvent(e);if(Math.hypot(x-pendingTouchTap.sx,y-pendingTouchTap.sy)>10)pendingTouchTap.moved=true;return;}if(moveSpatialGesture(e))return;if(cameraDrag?.pointerId===e.pointerId){
  const g=cameraDrag,[x,y]=xyEvent(e);
  if(g.touchMarqueeAt!=null){
   if(Math.hypot(x-g.x,y-g.y)<=4)return;
   const held=performance.now()-g.touchMarqueeAt>=550;g.touchMarqueeAt=null;
   if(held&&!spatialInteractionFramePending()){
    cameraDrag=null;spatialGesture={document:doc,scene:doc.scene3d,pointerId:e.pointerId,mode:'select',marquee:true,screenStart:[g.x,g.y],end:[x,y]};paintSpatialMarquee($('drawing'));return;
   }
   selectSpatial(null);
  }
  moveSpatialCamera(e);scheduleRender();}else if(spatialDraft?.document===doc&&spatialInteractionFramePending()){
  spatialDraft.hoverId=null;spatialDraft.hoverPlotId=undefined;spatialDraft.hover=null;
 }else if(spatialDraft?.document===doc&&spatialRelationTool(spatialDraft.mode)){
  const [x,y]=xyEvent(e),scene=doc.scene3d,camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene);
  spatialDraft.hoverId=pickSpatialRelationReference(scene.geometry||[],camera,bounds,x,y,spatialDraft.mode,spatialDraft.refs,spatialDraft.plotId)?.id;
  spatialDraft.hoverPlotId=spatialDraft.plotId===undefined&&!spatialDraft.hoverId&&spatialDraft.refs.length===1?pickSpatialIntersectionPlot(spatialDraft.mode,scene.geometry||[],spatialDraft.refs,x,y)?.id:undefined;
  scheduleRender();
 }else if(spatialDraft?.document===doc){
  const [x,y]=xyEvent(e),camera=spatialCamera(doc.scene3d),hit=pickSpatialPoint(doc.scene3d.geometry||[],camera,x,y);
  let target=hit?.xyz||null;try{target??=spatialPlanePick(camera,x,y,spatialPlane());}catch{}
  spatialDraft.hover=target;scheduleRender();
 }else if(!autoOrbit&&e.pointerType!=='touch'&&$('geometry3d-tool').value==='select'&&uiPrefs.selectionPreview!==false&&!spatialInteractionFramePending()){
  const [x,y]=xyEvent(e),scene=doc.scene3d,objects=scene.geometry||[],camera=spatialCamera(scene),bounds=scene.options.fixRegion===true?scene.options.fixedBounds:scene3DBounds(scene);
  const target=pickSpatialLabel(objects,x,y)??pickSpatialPoint(objects,camera,x,y)??pickSpatialMeasurementLabel(objects,x,y)??pickSpatialLinear(objects,camera,bounds,x,y)??pickSpatialSurface(objects,camera,bounds,x,y);
  const plot=target?null:pickSpatialPlots(x,y)[0];setHoverPick(target?.id??(plot?`plot:${plot.id}`:null),plot?.point);
 }else setHoverPick(null);return;}

 if(e.pointerType==='touch') {
  if(touchBlocked)return;
  if(pendingTouchTap?.pointerId===e.pointerId){
   const [tx,ty]=xyEvent(e);if(Math.hypot(tx-pendingTouchTap.sx,ty-pendingTouchTap.sy)>10)pendingTouchTap.moved=true;
   return;
  }
 }
 // Secondary touch/stylus devices must not replace the active pointer's hover
 // coordinates or alter construction previews while another pointer is captured.
 if(e.isPrimary===false||(drag&&drag.pointerId!==e.pointerId))return;
 const [sx,sy]=xyEvent(e),world=unproject(sx,sy);
 if(drag?.overlapHold&&Math.hypot(sx-drag.sx,sy-drag.sy)>3)drag.overlapHold.moved=true;
 if(drag?.kind==='slider-position'){
  const item=doc.algebra?.sliders.find(s=>s.name===drag.name);
  if(item){const dx=(sx-drag.sx)/view.scale,dy=-(sy-drag.sy)/view.scale;
   const newXY=snapPoint([drag.xy[0]+dx,drag.xy[1]+dy],effectiveSnapSettings());
   if(newXY.every(v=>Number.isFinite(v)&&Math.abs(v)<=1e6)){
    item.xy=newXY;documentRevision++;scheduleRender();
   }
  }
  return;
 }
 if(drag?.kind==='slider'){const item=doc.algebra?.sliders.find(s=>s.name===drag.name);if(item){const before=JSON.stringify(doc);try{applyCanvasSliderValue(item,drag,sx);recalculateAlgebra(doc,{recoverUndefined:true});validateDoc(doc);documentRevision++;}catch(err){doc=JSON.parse(before);notice(err.message);}scheduleRender();}return;}
 if(!drag)setHoverPick(hoverPick(e,sx,sy));
 hover=(drag||tool==='select'||tool==='pan')?world:tool==='point'?constructionPoint(world):constructionVertex(world);$('coords').textContent=`x ${(Math.abs(world[0])<.005?0:world[0]).toFixed(2)} · y ${(Math.abs(world[1])<.005?0:world[1]).toFixed(2)}`;
 if(lastMoveCanvasTap&&drag&&Math.hypot(sx-drag.sx,sy-drag.sy)>9)lastMoveCanvasTap=null;
 if(drag?.kind==='pan-object-pending'&&Math.hypot(sx-drag.sx,sy-drag.sy)>4){
  const pending=drag,obj=get(doc,pending.id);
  drag=null;selectTool('select');select(pending.id);
  if(obj&&['point','node','text','pointOnObject'].includes(obj.type))drag={kind:'point',pointerId:e.pointerId,id:pending.id,before:JSON.stringify(doc),sx:pending.sx,sy:pending.sy,moved:true,excluded:affected(doc,pending.id)};
  else if(obj?.type==='freehand'&&!objectEffectivelyLocked(obj.id))drag={kind:'freehand-move',pointerId:e.pointerId,id:pending.id,before:JSON.stringify(doc),sx:pending.sx,sy:pending.sy,path:obj.path.map(p=>[...p]),rawPath:obj.rawPath?.map(p=>[...p])};
  else drag={kind:'selected-object',pointerId:e.pointerId,id:pending.id};
 }
 // In Move mode, a stationary hold on empty canvas followed by a drag
 // is the touch equivalent of Shift-marquee. A quick drag remains a pan.
 if(drag?.kind==='pan'&&drag.touchMarqueeAt!=null&&Math.hypot(sx-drag.sx,sy-drag.sy)>4){
  if(performance.now()-drag.touchMarqueeAt>=550){
   view.cx=drag.cx;view.cy=drag.cy;
   drag={kind:'marquee',pointerId:drag.pointerId,sx:drag.sx,sy:drag.sy,ex:sx,ey:sy,additive:true};
  }else drag.touchMarqueeAt=null;
 }
 if(drag?.kind==='marquee'){drag.ex=sx;drag.ey=sy;}
 if(drag?.kind==='pan'){view.cx=drag.cx-(sx-drag.sx)/view.scale;view.cy=drag.cy+(sy-drag.sy)/view.scale;}
 else if(drag?.kind==='point'){
  if(Math.hypot(sx-drag.sx,sy-drag.sy)>3)drag.moved=true;
  if(drag.moved){const o=get(doc,drag.id);if(o){if(o.type==='pointOnObject')r50MoveConstrained(o,world);else o.xy=o.type==='point'?constructionPoint(world,drag.id):snapPoint(world,effectiveSnapSettings());}}
 }
 else if(drag?.kind==='freehand-move'){
  const obj=get(doc,drag.id),dx=(sx-drag.sx)/view.scale,dy=-(sy-drag.sy)/view.scale;
  if(obj){obj.path=drag.path.map(p=>[p[0]+dx,p[1]+dy]);if(drag.rawPath)obj.rawPath=drag.rawPath.map(p=>[p[0]+dx,p[1]+dy]);}
 }
 else if(drag?.kind==='label'){
  const offset=labelDragOffset(drag.offsetX,drag.offsetY,[drag.sx,drag.sy],[sx,sy]);
  const o=get(doc,drag.id);
  if(offset&&o?.type==='morphism'&&Math.hypot(sx-drag.sx,sy-drag.sy)>=2){
   [o.labelDx,o.labelDy]=offset;if(drag.wasAuto)o.labelAvoid=false;
  }
 }
 else if(drag?.kind==='freehand'){
  const last=drag.path.at(-1);
  if(drag.path.length<9900&&Math.hypot(world[0]-last[0],world[1]-last[1])>0.8/view.scale)drag.path.push(world);
 }
 if(drag||draftStart||draftPoints.length)scheduleRender();
}
function cancelDrag(){
 const abandoned=drag;
 if(['point','label','freehand-move','slider','slider-position'].includes(abandoned?.kind)){doc=JSON.parse(abandoned.before);documentGeneration++;}
 if(abandoned?.kind==='pan'){view.cx=abandoned.cx;view.cy=abandoned.cy;}
 drag=null;
 if(abandoned){try{if($('drawing').hasPointerCapture(abandoned.pointerId))$('drawing').releasePointerCapture(abandoned.pointerId);}catch{}}
 renderAll();
}
function pointerUp(e){
 if(e?.pointerType==='touch'&&touchBlocked){
  if(e.type==='lostpointercapture'&&$('drawing').hasPointerCapture(e.pointerId))return;
  if(touchContacts.has(e.pointerId)){
   if(pinch&&e.type==='pointerup'){touchContacts.set(e.pointerId,xyEvent(e));movePinch();}
   finishPinch(e.type!=='pointerup');touchContacts.delete(e.pointerId);
   if(e.type!=='pointerup')blockCancelledTouch();
   if(touchContacts.size===2)startPinch();
  }
  if(!touchContacts.size)touchBlocked=false;
  return;
 }
 if(e?.pointerType==='touch'&&in3D()){const active=touchContacts.delete(e.pointerId);const hold=spatialTouchHold;spatialTouchHold=null;if(active&&hold?.pointerId===e.pointerId&&hold.document===doc&&$('geometry3d-tool').value==='select'&&e.type==='pointerup'&&!hold.moved&&performance.now()-hold.at>=550&&Math.hypot(...xyEvent(e).map((v,i)=>v-[hold.x,hold.y][i]))<=3){if(spatialGesture?.pointerId===e.pointerId)finishSpatialGesture({pointerId:e.pointerId,type:'pointercancel'});selectSpatialCandidate(cycleSelection(hold.ids,hold.from));return;}const tap=pendingTouchTap;if(tap?.spatial&&tap.pointerId===e.pointerId){pendingTouchTap=null;const [x,y]=xyEvent(e);if(e.type==='pointerup'&&!tap.moved&&x>=0&&x<=size.w&&y>=0&&y<=size.h&&Math.hypot(x-tap.sx,y-tap.sy)<=10&&tap.document===doc&&tap.mode===$('geometry3d-tool').value){startSpatialGesture(e,x,y);if(spatialGesture?.pointerId===e.pointerId)finishSpatialGesture(e);}return;}}
 if(spatialGesture?.pointerId===e.pointerId){finishSpatialGesture(e);return;}
 if(in3D()){if(cameraDrag?.pointerId===e.pointerId){if(e.type==='pointerup'){const g=cameraDrag,[x,y]=xyEvent(e);if(g.touchMarqueeAt!=null&&Math.hypot(x-g.x,y-g.y)<=4){selectSpatial(null);}else moveSpatialCamera(e);}const before=cameraDrag;cameraDrag=null;orbitRenderQueued=false;try{if($('drawing').hasPointerCapture(e.pointerId))$('drawing').releasePointerCapture(e.pointerId);}catch{}const o=doc.scene3d.options,nextYaw=o.yaw,nextPitch=o.pitch;o.yaw=before.yaw;o.pitch=before.pitch;if(e.type==='pointerup')update(()=>{o.yaw=nextYaw;o.pitch=nextPitch;});else scheduleRender();}return;}

 if(e?.pointerType==='touch'){
  const tap=pendingTouchTap?.pointerId===e.pointerId?pendingTouchTap:null;
  if(tap)pendingTouchTap=null;
  touchContacts.delete(e.pointerId);
  const blocked=touchBlocked;
  if(!touchContacts.size)touchBlocked=false;
  if(tap){
   try{if($('drawing').hasPointerCapture(e.pointerId))$('drawing').releasePointerCapture(e.pointerId);}catch{}
   if(e.type==='pointerup'&&!blocked&&!tap.moved){
    const [x,y]=xyEvent(e),world=unproject(x,y);
    if(x>=0&&x<=size.w&&y>=0&&y<=size.h&&Math.hypot(x-tap.sx,y-tap.sy)<=10&&world.every(finite)){hover=world;performConstructionTap({clientX:e.clientX,clientY:e.clientY,target:e.target,constructionHitId:tap.hitId},tool==='point'?constructionPoint(world):constructionVertex(world));scheduleRender();}
   }
   return;
  }
  if(blocked)return;
 }
 if(!drag||e?.pointerId!==undefined&&e.pointerId!==drag.pointerId)return;
 if(e?.type==='pointercancel'||e?.type==='lostpointercapture'){cancelDrag();return;}
 const completed=drag;drag=null;
 const hold=completed.overlapHold;
 if(hold&&!hold.moved&&performance.now()-hold.at>=550&&Math.hypot(xyEvent(e)[0]-completed.sx,xyEvent(e)[1]-completed.sy)<=3){
  lastMoveCanvasTap=null;
  // Restore any sub-threshold freehand movement; selection itself is not an edit.
  if(completed.kind==='freehand-move'){drag=completed;cancelDrag();}
  select(cycleSelection(hold.ids,hold.from));return;
 }
 if(completed.kind==='selected-object'&&completed.doubleNavigate&&!hold?.moved&&Math.hypot(xyEvent(e)[0]-completed.sx,xyEvent(e)[1]-completed.sy)<=3)navigateToObject(completed.id);
 if(completed.kind==='slider'||completed.kind==='slider-position'){try{if(completed.kind==='slider-position'){const moved=doc.algebra?.sliders.find(s=>s.name===completed.name);if(moved){const [endX,endY]=xyEvent(e);moved.xy=snapPoint([completed.xy[0]+(endX-completed.sx)/view.scale,completed.xy[1]-(endY-completed.sy)/view.scale],effectiveSnapSettings());}}else{const item=doc.algebra?.sliders.find(s=>s.name===completed.name);if(item)applyCanvasSliderValue(item,completed,xyEvent(e)[0]);}recalculateAlgebra(doc,{recoverUndefined:true});validateDoc(doc);commitEdit(completed.before);renderAlgebra();renderList();renderProperties();scheduleRender();}catch(err){doc=JSON.parse(completed.before);notice(err.message);renderAll();}return;}
 if(lastMoveCanvasTap&&['point','label','pan','marquee'].includes(completed.kind)&&Math.hypot(xyEvent(e)[0]-completed.sx,xyEvent(e)[1]-completed.sy)>9)lastMoveCanvasTap=null;
 // Browser pointerup is authoritative: the last position is not guaranteed to
 // have been preceded by a pointermove (pen hardware, coalesced pointer events).
 const [endX,endY]=xyEvent(e),released=unproject(endX,endY);
 if(completed.kind==='pan'&&completed.emptyMove&&Math.hypot(endX-completed.sx,endY-completed.sy)<=4)select(null);
 if(completed.kind==='pan'&&released.every(finite)){
  // The final pointer-up position may not have had a preceding pointermove.
  view.cx=completed.cx-(endX-completed.sx)/view.scale;
  view.cy=completed.cy+(endY-completed.sy)/view.scale;
 }
 if(completed.kind==='marquee'){
  const canvas=$('drawing').getBoundingClientRect(),rects=new Map();
  for(const node of $('drawing').querySelectorAll('[data-id].clickable')){
   const id=node.dataset.id,o=get(doc,id);
   if(!o||o.hidden||o.style?.opacity===0)continue;
   const b=node.getBoundingClientRect();if(!b.width&&!b.height)continue;
   const local={left:b.left-canvas.left,top:b.top-canvas.top,right:b.right-canvas.left,bottom:b.bottom-canvas.top};
   const old=rects.get(id);
   rects.set(id,old?{left:Math.min(old.left,local.left),top:Math.min(old.top,local.top),right:Math.max(old.right,local.right),bottom:Math.max(old.bottom,local.bottom)}:local);
  }
  const found=windowSelection(rects,[completed.sx,completed.sy],[endX,endY]);
  if(found.length||Math.hypot(endX-completed.sx,endY-completed.sy)>4){
   const next=completed.additive?new Set([...selectedIds,...found]):new Set(found);
   setSelection(next,found.at(-1)||selected,{preserveSliders:completed.additive});
  }else if(!completed.additive)select(null);
 }
 if(completed.kind==='label'){
  const before=completed.before,o=get(doc,completed.id);
  const offset=labelDragOffset(completed.offsetX,completed.offsetY,[completed.sx,completed.sy],[endX,endY]);
  if(o?.type==='morphism'&&offset&&Math.hypot(endX-completed.sx,endY-completed.sy)>=2){
   [o.labelDx,o.labelDy]=offset;if(completed.wasAuto)o.labelAvoid=false;
  }
  try{validateDoc(doc);}catch(err){doc=JSON.parse(before);documentGeneration++;notice('Label move rejected: '+err.message);renderAll();return;}
  commitEdit(before);
  renderList();renderProperties();
 }
 if(completed.kind==='point'){
  if(completed.doubleNavigate&&!completed.moved&&Math.hypot(endX-completed.sx,endY-completed.sy)<=3)navigateToObject(completed.id);
  const moved=get(doc,completed.id);
  if(moved&&released.every(finite)&&(completed.moved||Math.hypot(endX-completed.sx,endY-completed.sy)>3)){if(moved.type==='pointOnObject')r50MoveConstrained(moved,released);else moved.xy=moved.type==='point'?constructionPoint(released,completed.id):snapPoint(released,effectiveSnapSettings());}
  const before=completed.before;
  try{validateDoc(doc);guardAnchorMove(JSON.parse(before),doc,completed.id);}catch(err){doc=JSON.parse(before);documentGeneration++;notice('Move rejected: '+err.message);renderAll();return;}
  commitEdit(before);
  renderList();renderProperties();
 }
 if(completed.kind==='freehand-move'){
  const obj=get(doc,completed.id),before=completed.before;
  if(obj&&released.every(finite)){const dx=(endX-completed.sx)/view.scale,dy=-(endY-completed.sy)/view.scale;
   obj.path=completed.path.map(p=>[p[0]+dx,p[1]+dy]);
   if(completed.rawPath)obj.rawPath=completed.rawPath.map(p=>[p[0]+dx,p[1]+dy]);
  }
  try{validateDoc(doc);}catch(err){doc=JSON.parse(before);documentGeneration++;notice('Move rejected: '+err.message);renderAll();return;}
  commitEdit(before);
  renderList();renderProperties();
 }
 if(completed.kind==='freehand'){
  if(released.every(finite)){
   const last=completed.path.at(-1);
   if(Math.hypot(last[0]-released[0],last[1]-released[1])>1e-10)completed.path.push(released);
  }
  const mode=freehandShapeMode,prepared=mode==='free'?preparedFreehand(completed.path,completed.startAttachment).prepared:shapeFromStroke(completed.path,mode,freehandRegular);
  if(prepared){const {path,closed,joinStyle}=prepared;
   if(path.length>=2){const start=path[0];const meaningful=closed||path.some(p=>Math.hypot(p[0]-start[0],p[1]-start[1])*view.scale>2);
    if(meaningful&&update(()=>selected=append(doc,{type:'freehand',path,closed,curveShape:mode,curveRegular:freehandRegular,curveLine:mode==='free'||SHAPE_LINE_CHOICES.some(([v])=>v===freehandLine)?freehandLine:'solid',curveHeads:mode==='free'?freehandHeads:'none',...(mode!=='free'?{rawPath:completed.path}:{}),...(joinStyle?{joinStyle}:{})}).id)){afterOneConstruction();if(tool==='freehand')select(null);}}}
 }
 scheduleRender();
}
function onWheel(e){if(in3D()){e.preventDefault();const zoom=doc.scene3d.options.zoom,delta=Math.exp(-Math.max(-200,Math.min(200,e.deltaY))*.0013);update(()=>{doc.scene3d.options.zoom=Math.max(.25,Math.min(5,zoom*delta));},{refreshList:false});return;}
if(!$('tikzcd-dialog').hidden||!$('export-menu').hidden)return;e.preventDefault();if(drag)cancelDrag();const [x,y]=xyEvent(e),before=unproject(x,y),wheelPixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?Math.max(1,size.h):1),factor=Math.exp(-Math.max(-200,Math.min(200,wheelPixels))*.0013);view.scale=Math.max(1e-12,Math.min(1000,view.scale*factor));const after=unproject(x,y);view.cx+=before[0]-after[0];view.cy+=before[1]-after[1];scheduleRender();}
function fit(){if(in3D()){update(()=>{doc.scene3d.options.zoom=1;});return;}

 if(drag)cancelDrag();
 const result=fitSceneView(doc,createResolver(doc),size);
 view={cx:result.cx,cy:result.cy,scale:result.scale};
 if(result.clipped)notice('Some fixed-size labels cannot fit this viewport. Enlarge the canvas or reduce font size.');
 render();
}
function deleteObject(id){
 if(!get(doc,id))return;
 const targets=affected(doc,id);
 if(anyObjectLocked(targets)){notice(deletionExplanation(doc.objects,targets,lockedObjectIds(doc,lockedAxisIds),false));return;}
 const removed=clone(doc.objects.filter(o=>targets.has(o.id)));
 const ok=update(()=>{remove(doc,id);if(selected&&targets.has(selected))selected=null;});
 if(ok&&removed.length){trash.unshift({at:Date.now(),objects:removed});trash=trash.slice(0,20);persistTrash();notice(`Deleted ${removed.length} objects. Restore them under Recently Deleted.`);}
}
function deleteSelected(){
 const keys=planarSelectionKeys();if(!keys.length)return false;
 const plan=planarDeletionPlan(doc,keys,{externalPlanarLocks:lockedAxisIds,onBlocked:notice});
 if(!plan)return false;
 const sliderNames=(doc.algebra?.sliders??[]).map(s=>s.name);
 const removed=clone(doc.objects.filter(o=>plan.planar.has(o.id))),removedSliders=clone((doc.algebra?.sliders??[]).filter(s=>plan.sliders.has(s.name)));
 const ok=update(()=>{
  doc.objects=doc.objects.filter(o=>!plan.planar.has(o.id));
  if(plan.sliders.size)doc.algebra.sliders=doc.algebra.sliders.filter(s=>!plan.sliders.has(s.name));
  selected=null;selectedIds.clear();setSliderSelection([]);
 });
 if(ok){
  if(plan.sliders.size)trash=trash.map(entry=>(entry.spatialSliders?.some(s=>plan.sliders.has(s.name))||[...plan.sliders].some(name=>trashUsesExternalSlider(entry,name,sliderNames)))?{...entry,detachedDependencies:true}:entry);
  trash.unshift({at:Date.now(),objects:removed,...(removedSliders.length?{sliders:removedSliders}:{})});trash=trash.slice(0,20);persistTrash();notice(`Deleted ${removed.length+removedSliders.length} objects. Restore them under Recently Deleted.`);
 }
 return ok;
}
let copied2DObjects=null,paste2DCount=0,copiedSpatialObjects=null;
function spatialClipboardSelection(){return spatialGeometryPlotKeys().length>0;}
function captureSpatialClipboard(){const sliders=liveSelectedSliders();return sliders.length?captureEditorClipboard(doc,3,{geometry:spatialSelectionIds(),plots:liveSelectedPlots(),sliders}):captureSpatialMixedSelection(doc,spatialSelectionIds(),liveSelectedPlots());}
function pasteSpatialClipboard(snapshot){
 if(!snapshot)return false;
 const names=new Set();
 const ok=update(()=>{const {geometry:ids,plots,sliders=[]}=snapshot.version===3?pasteEditorClipboard(doc,snapshot,{parameterNames:names}):pasteSpatialMixedSelection(doc,snapshot,{parameterNames:names});spatialSelected=ids.length?{document:doc,id:ids.at(-1),ids}:null;setSelectedPlots(plots);setSliderSelection(sliders);});
 if(ok&&names.size)notice('Pasted using destination sliders: '+[...names].sort().join(', '));
 return ok;
}
function copySelectedObjects(){
 if(in3D())return false;
 if(liveSelectedSliders().length){try{copied2DObjects=captureEditorClipboard(doc,2,{geometry:activeSelection().map(o=>o.id),sliders:liveSelectedSliders()});paste2DCount=0;notice('Copied selected objects and sliders.');return true;}catch(error){notice(error.message);return false;}}
 const selection=activeSelection();if(!selection.length)return false;
 copied2DObjects=captureObjectSelection(doc,selection.map(o=>o.id));paste2DCount=0;
 notice(`Copied ${selection.length} selected object(s) and ${copied2DObjects.objects.length-selection.length} defining dependency object(s).`);return true;
}
function cutSelectedObjects(){
 if(in3D())return false;
 if(liveSelectedSliders().length){
  const plan=planarDeletionPlan(doc,planarSelectionKeys(),{externalPlanarLocks:lockedAxisIds,onBlocked:notice});
  if(!plan)return false;
  try{const snapshot=captureEditorClipboard(doc,2,{geometry:[...plan.planar],sliders:[...plan.sliders]});if(!deleteSelected())return false;copied2DObjects=snapshot;paste2DCount=0;notice('Cut selected objects and sliders.');return true;}catch(error){notice(error.message);return false;}
 }
 const roots=activeSelection();if(!roots.length)return false;
 const toRemove=createDependencyGraph(doc.objects).descendants(roots.map(o=>o.id));
 if(anyObjectLocked(toRemove)){notice(deletionExplanation(doc.objects,toRemove,lockedObjectIds(doc,lockedAxisIds),false));return false;}
 // Include all descendants because deleting a parent also deletes dependent
 // constructions. Cutting must never silently lose those constructions.
 const snapshot=captureObjectSelection(doc,doc.objects.filter(o=>toRemove.has(o.id)).map(o=>o.id));
 const removed=clone(doc.objects.filter(o=>toRemove.has(o.id)));
 const ok=update(()=>{doc.objects=doc.objects.filter(o=>!toRemove.has(o.id));selected=null;selectedIds.clear();});
 if(!ok)return false;
 copied2DObjects=snapshot;paste2DCount=0;
 trash.unshift({at:Date.now(),objects:removed});trash=trash.slice(0,20);persistTrash();
 notice(`Cut ${roots.length} selected object(s) and ${removed.length-roots.length} dependent object(s).`);return true;
}
function selectPastedPlanar(result){setSliderSelection(result.sliders);setSelection(result.geometry,result.geometry.at(-1),{preserveSliders:true});}
function duplicateSelectedObjects(){
 if(in3D())return false;
 if(liveSelectedSliders().length){let snapshot,result;try{snapshot=captureEditorClipboard(doc,2,{geometry:activeSelection().map(o=>o.id),sliders:liveSelectedSliders()});}catch(error){notice(error.message);return false;}const ok=update(()=>{result=pasteEditorClipboard(doc,snapshot,{offset:.5});});if(ok){selectPastedPlanar(result);notice('Duplicated selected objects and sliders.');}return ok;}
 const roots=activeSelection();if(!roots.length)return false;
 // Duplicate uses a temporary snapshot; it must not replace an earlier Copy
 // selection, or increment that clipboard's repeated-paste offset.
 let snapshot,pasted=[];
 try{snapshot=captureObjectSelection(doc,roots.map(o=>o.id));}
 catch(error){notice(error.message);return false;}
 const ok=update(()=>{pasted=pasteObjectSelection(doc,snapshot,{offset:0.5});});
 if(ok){setSelection(pasted,pasted.at(-1));notice(`Duplicated ${pasted.length} selected object(s) with ${snapshot.objects.length-pasted.length} defining dependency object(s).`);}
 return ok;
}
function pasteSelectedObjects({inPlace=false}={}){
 if(in3D()||!copied2DObjects)return false;
 let pasted=[];
 const next=paste2DCount+1;
 if(copied2DObjects.version===3){let result;const ok=update(()=>{result=pasteEditorClipboard(doc,copied2DObjects,{offset:inPlace?0:.5*next});});if(ok){if(!inPlace)paste2DCount=next;selectPastedPlanar(result);notice('Pasted selected objects and sliders.');}return ok;}
 const ok=update(()=>{pasted=pasteObjectSelection(doc,copied2DObjects,{offset:inPlace?0:0.5*next});});
 if(ok){if(!inPlace)paste2DCount=next;setSelection(pasted,pasted.at(-1));notice(`Pasted ${pasted.length} selected object(s) with ${copied2DObjects.objects.length-pasted.length} defining dependency object(s)${inPlace?' in place':''}.`);}
 return ok;
}
// Structural references in a deletion snapshot must not bind to reused IDs
// after replacing the project. Keep the entry, and let undo restore its context.
function deleteSpatialPlot(id){return deleteSpatialSelection([spatialSelectionKey('plot',id)]);}
function deleteSpatialGeometry(id){return deleteSpatialSelection((Array.isArray(id)?id:[id]).map(key=>spatialSelectionKey('geometry',key)));}
// One mutation and one restoration entry. Sliders with live spatial dependents
// are conservatively rejected by preflight; planar dependents join the transaction.
function deleteSpatialSelection(keys){
 const plan=spatialDeletionPlan(doc,keys,{externalPlanarLocks:lockedAxisIds,onBlocked:notice});
 if(!plan)return false;
 const objects=doc.scene3d?.geometry??[],plots=doc.scene3d?.plots??[],targets=plan.geometry;
 const removed=clone(objects.filter(o=>targets.has(o.id))),removedPlots=clone(plots.filter(o=>plan.plots.has(o.id)));
 const ancestors=createDependencyGraph(objects).ancestors([...targets]);
 const dependencies=clone(objects.filter(o=>ancestors.has(o.id)&&!targets.has(o.id)));
 const plotDependencies=clone(plots.filter(p=>!plan.plots.has(p.id)&&[...removed,...dependencies].some(o=>o.plotId===p.id)));
 const names=new Set();for(const o of [...removed,...dependencies])for(const name of spatialFormulaNames([...(o.xyzExpr??[]),...(o.transformParameterExpr===undefined?[]:[o.transformParameterExpr]),...(o.radiusExpr===undefined?[]:[o.radiusExpr]),...(o.fractionExpr===undefined?[]:[o.fractionExpr])],{},true))names.add(name);
 for(const p of [...plotDependencies,...removedPlots])for(const n of spatialPlotParameterNames(p,(doc.algebra?.sliders??[]).map(s=>s.name)))if(!plan.sliders.has(n))names.add(n);
 const spatialSliders=clone((doc.algebra?.sliders??[]).filter(s=>names.has(s.name)));
 const sliderNames=(doc.algebra?.sliders??[]).map(s=>s.name);
 const removedSliders=clone((doc.algebra?.sliders??[]).filter(s=>plan.sliders.has(s.name))),removedPlanar=clone(doc.objects.filter(o=>plan.planar.has(o.id)));
 if(!update(()=>{clearDraft();doc.scene3d.geometry=objects.filter(o=>!targets.has(o.id));doc.scene3d.plots=plots.filter(o=>!plan.plots.has(o.id));doc.objects=doc.objects.filter(o=>!plan.planar.has(o.id));if(plan.sliders.size)doc.algebra.sliders=doc.algebra.sliders.filter(s=>!plan.sliders.has(s.name));setSliderSelection(liveSelectedSliders());const remaining=spatialSelectionIds();spatialSelected=remaining.length?{document:doc,id:remaining.at(-1),ids:remaining}:null;setSelectedPlots(liveSelectedPlots());}))return false;
 trash=trash.map(entry=>(entry.spatialDependencies?.some(o=>targets.has(o.id))||entry.spatialPlotDependencies?.some(p=>plan.plots.has(p.id))||entry.spatialSliders?.some(s=>plan.sliders.has(s.name))||[...plan.sliders].some(name=>trashUsesExternalSlider(entry,name,sliderNames)))?{...entry,detachedDependencies:true}:entry);
 trash.unshift({at:Date.now(),objects:removedPlanar,sliders:removedSliders,geometry3d:removed,plots3d:removedPlots,spatialDependencies:dependencies,spatialSliders,spatialPlotDependencies:plotDependencies});trash=trash.slice(0,20);persistTrash();return true;
}
function trashUsesExternalSlider(entry,name,sliderNames){
 // Old local trash snapshots may contain malformed expression fields. Treat
 // these as unsafe dependencies rather than aborting an already committed edit.
 try{return !(entry.sliders??[]).some(s=>s.name===name)&&entry.objects.some(o=>usesSlider(o,name,[...new Set([...sliderNames,...(entry.sliders??[]).map(s=>s.name),name])]));}
 catch{return true;}
}
function detachTrashDependencies(previousDoc=doc){
 const sliderNames=new Set([...(previousDoc.algebra?.sliders??[]),...(doc.algebra?.sliders??[])].map(s=>s.name));
 trash=trash.map(entry=>{
  const ids=new Set(entry.objects.map(o=>o.id));
  return entry.geometry3d?.length||[...sliderNames].some(name=>trashUsesExternalSlider(entry,name,sliderNames))||entry.objects.some(o=> (o.refs!==undefined&&!Array.isArray(o.refs)) || objectDependencies(o).some(id=>!ids.has(id)&&!Object.hasOwn(AXIS_OBJECTS,id)))
   ?{...entry,detachedDependencies:true}:entry;
 });
 persistTrash();
}
function persistTrash(){
 try{localStorage.setItem(TRASH,JSON.stringify(trash));}catch(e){notice('Recently Deleted could not be saved. Export a JSON backup.');}
 renderTrash();
}
function renderTrash(rootId='trash-items'){
 const root=$(rootId);if(!root)return;
 root.replaceChildren();if($('trash-count'))$('trash-count').textContent=String(trash.length);if($('algebra-trash-count'))$('algebra-trash-count').textContent=String(trash.filter(e=>e.sliders?.length||e.objects?.length).length);
 for(const entry of trash){
  if(rootId==='algebra-trash-items'&&!entry.objects.length&&!entry.sliders?.length)continue;
  const row=document.createElement('div');row.className='trash-row';
  const title=document.createElement('span');title.className='trash-names';
  const plots3d=Array.isArray(entry.plots3d)?entry.plots3d:[];
  const savedSliders=Array.isArray(entry.sliders)?entry.sliders:[];
  const geometry3d=entry.geometry3d??[];
  const names=[...entry.objects,...plots3d,...geometry3d,...savedSliders].map(o=>typeof o.name==='string'&&o.name.trim()?o.name.trim():o.id).filter(Boolean);
  title.textContent=`${plots3d.length||geometry3d.length?'3D · ':''}${names.join(', ')||translated(`${entry.objects.length} object(s)`,uiPrefs.language)} · ${new Date(entry.at).toLocaleString()}`;
  title.title=names.join(', ');
  const button=document.createElement('button');button.textContent='Restore';
  button.onclick=()=>{
   if(storageConflict){notice('Resolve the other-tab conflict before restoring.');return;}
   // A detached button must never restore a different entry occupying its old index.
   const source=entry,index=trash.indexOf(source);if(index<0){notice('Restore blocked: deletion entry changed.');return;}
   // Restore transaction validates the complete mixed snapshot before publishing.
   const ok=update(()=>restoreDeletedEntry(doc,source));
   if(ok){const liveIndex=trash.indexOf(source);if(liveIndex>=0)trash.splice(liveIndex,1);persistTrash();}
  };
  row.append(title,button);root.append(row);
 }
 if(rootId==='trash-items')renderTrash('algebra-trash-items');
}
// Local wall-clock timestamp, created only when an actual download starts.
// Consistent across Save and every supported Export format.
function datedExportName(extension,kind=''){
 const now=new Date(),pad=n=>String(n).padStart(2,'0');
 const suffix=`${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
 return `mathillustrator${kind?'-'+kind:''}_${suffix}.${extension}`;
}
function datedProjectName(){return datedExportName('json');}
function download(blob,name){
 const u=URL.createObjectURL(blob);let a,started=false;
 try{a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();started=true;}
 finally{try{a?.remove();}finally{if(started)setTimeout(()=>URL.revokeObjectURL(u),3000);else URL.revokeObjectURL(u);}}
}
async function svgString(signature){
 const svg=el('svg',{xmlns:NS,width:size.w,height:size.h,viewBox:`0 0 ${size.w} ${size.h}`});
 const {limited}=isolatedRenderStatus(()=>plotLimitedInScene,value=>{plotLimitedInScene=value;},()=>draw(svg,{exporting:true}));
 if(limited)throw Error('Plot evaluation budget exceeded. Image export is disabled for this incomplete view; narrow the viewport, lower plot detail, or simplify the expression.');
 if(doc.settings.exportRegion==='page'&&doc.settings.page!=='infinite'){
  const r=pageRect(size,doc.settings.page);svg.setAttribute('viewBox',`${r.x} ${r.y} ${r.width} ${r.height}`);
  svg.setAttribute('width',r.width);svg.setAttribute('height',r.height);
 }
 if(doc.settings.exportRegion==='content'){
  const probe=svg.cloneNode(true);
  // Both scene renderers paint the opaque canvas as their first child.
  if(!doc.settings.exportTransparent)probe.firstElementChild?.remove();
  const crop=await probeExportBounds(probe,doc.settings.exportPadding??12,signature);
  if(!crop)throw Error('No visible content to crop.');
  svg.setAttribute('viewBox',`${crop.x} ${crop.y} ${crop.width} ${crop.height}`);
  svg.setAttribute('width',crop.width);svg.setAttribute('height',crop.height);
 }
 return {text:new XMLSerializer().serializeToString(svg),width:Number(svg.getAttribute('width')),height:Number(svg.getAttribute('height'))};
}
/** Export only the scene the user requested, never a stale render from before an edit.
 * The signature covers document edits, view changes and resize. A delayed SVG
 * decode or toBlob must not emit an unrelated image after a later user action.
 */
let exportAbortToken=0;
function captureImageExportState(){return imageExportState(doc,view,size,documentRevision,documentGeneration,exportAbortToken);}
function exportSignature(){return captureImageExportState().signature;}
function assertExportFresh(signature){
 if(exportSignature()!==signature)throw Error('Image export canceled: the illustration, viewport or export dialog changed during rendering. Export again.');
}
function awaitExportStage(register,label,timeoutMs=15000){
 return new Promise((resolve,reject)=>{
  let done=false;
  const finish=(error,value)=>{if(done)return;done=true;clearTimeout(timer);if(error)reject(error);else resolve(value);};
  const timer=setTimeout(()=>finish(Error(label+' timed out. No file was downloaded.')),timeoutMs);
  try{register(v=>finish(null,v),err=>finish(err instanceof Error?err:Error(String(err))));}catch(e){finish(e);}
 });
}
async function probeExportBounds(svg,padding,signature){
 const w=Number(svg.getAttribute('width')),h=Number(svg.getAttribute('height'));
 const {width,height}=rasterExportDimensions(w,h,1);
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));
 let canvas;
 try{
  const img=new Image();
  await awaitExportStage((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('Crop probe rasterization failed.'));img.src=url;},'Crop probe');
  assertExportFresh(signature);
  canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw Error('Canvas 2D unavailable.');
  ctx.drawImage(img,0,0,width,height);
  return paintedCropBounds(ctx.getImageData(0,0,width,height).data,width,height,w,h,padding);
 }finally{if(canvas){canvas.width=0;canvas.height=0;}URL.revokeObjectURL(url);}
}
async function exportImage(type,{returnBlob=false}={}){
 const {signature,background,factor,width:requestedWidth,transparent}=captureImageExportState(),result=await svgString(signature);
 assertExportFresh(signature);
 if(type==='svg'){download(new Blob([result.text],{type:'image/svg+xml;charset=utf-8'}),datedExportName('svg'));return;}
 if(type==='jpeg'&&transparent)throw Error('JPEG cannot represent transparency. Turn off transparent export or choose PNG/WebP/SVG.');
 const {width,height}=rasterExportDimensions(result.width,result.height,factor,requestedWidth);
 const src=URL.createObjectURL(new Blob([result.text],{type:'image/svg+xml;charset=utf-8'}));
 let can;
 try{
  const img=new Image();
  await awaitExportStage((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error('SVG rasterization failed.'));img.src=src;},'SVG rasterization');
  assertExportFresh(signature);
  can=document.createElement('canvas');can.width=width;can.height=height;
  const ctx=can.getContext('2d');if(!ctx)throw Error('Canvas 2D unavailable.');
  // Match exact rounded output dimensions, including fractional A4/Letter crop
  // lengths; multiplying by `factor` can leave an unintended edge pixel.
  ctx.setTransform(width/result.width,0,0,height/result.height,0,0);
  if(!transparent){ctx.fillStyle=background;ctx.fillRect(0,0,result.width,result.height);}
  ctx.drawImage(img,0,0,result.width,result.height);
  const mime={png:'image/png',jpeg:'image/jpeg',webp:'image/webp'}[type];
  const blob=await awaitExportStage((resolve,reject)=>can.toBlob(v=>v?resolve(v):reject(Error(type.toUpperCase()+' encoding failed.')),mime,.94),'Raster encoding');
  assertExportFresh(signature);
  if(blob.type!==mime)throw Error(type.toUpperCase()+' export is unsupported by this browser.');
  if(returnBlob)return blob;
  download(blob,datedExportName(type==='jpeg'?'jpg':type));
 }finally{
  // Release the temporary raster backing store on success, failure or cancellation.
  if(can){can.width=0;can.height=0;}
  URL.revokeObjectURL(src);
 }
}
function latexEscape(s){const map={'\\':'\\textbackslash{}','#':'\\#','$':'\\$','%':'\\%','&':'\\&','_':'\\_','{':'\\{','}':'\\}'};map['^']='\\textasciicircum{}';map['~']='\\textasciitilde{}';return [...String(s)].map(c=>map[c]||c).join('');}
const texPoint=tikzPoint;
function canTikz(){
 // Screen-space collision-avoidance offsets cannot be represented by the
 // restricted world-space TikZ point-label exporter. Never silently revert.
 if(doc.objects.some(o=>!o.hidden&&o.style?.opacity!==0&&['parallelThrough','perpendicularThrough','perpendicularFoot','intersection','circleIntersection','circleCircleIntersection'].includes(o.type)))return false;
 if(doc.settings.labelPlacement==='avoid'&&doc.objects.some(o=>!o.hidden&&o.style?.opacity!==0&&['point','midpoint'].includes(o.type)))return false;
 if(tikzGeometryIssue(doc))return false;
 // Plain-text TikZ targets pdfLaTeX: reject unsupported Unicode/control labels
 // rather than enabling an export which cannot be compiled reliably.
 // TeX collapses leading/trailing and repeated spaces even when SVG preserves them.
 const safeText=s=>typeof s==='string'&&/^[\x20-\x7e]*$/.test(s)&&!/(^ | $| {2,})/.test(s);
 return doc.objects.every(o=>o.hidden||o.style?.opacity===0||(
  (!o.displayLabel)&&(!['point','midpoint','intersection','circleIntersection','circleCircleIntersection','perpendicularFoot','pointOnObject','generalIntersection','triangleCenter'].includes(o.type)||!(o.pointLabel??o.name)||(!(o.pointLabel&&o.pointLabelMode==='latex')&&safeText(o.pointLabel??o.name)))&&
  (!['text','node','morphism'].includes(o.type)||(o.textMode!=='latex'&&safeText(o.text)))&&
  (o.type!=='node'||layoutNodeLabel(o.text,o.fontSize||17).lines.length===1)&&(o.type!=='morphism'||(o.arrowStyle===undefined||o.arrowStyle==='solid')&&(o.routing??'direct')==='direct'&&(o.labelT??.5)===.5&&(o.labelDistance??17)===17&&(o.labelDx??0)===0&&(o.labelDy??0)===0&&(!o.labelAvoid||!o.text))&&['point','midpoint','segment','arrow','line','circle','ellipse','rectangle','parallelogram','polygon','polyline','bezier','angle','regularPolygon','freehand','text','node','morphism'].includes(o.type)&&(o.type!=='freehand'||false)&&(o.type!=='morphism'||o.hidden||o.refs.every(id=>get(doc,id)?.type==='node'&&!get(doc,id)?.hidden&&get(doc,id)?.style?.opacity!==0))));}
function asTikz(){
 if(!canTikz())throw Error('TikZ export is unavailable for a visible unsupported object or label. Use SVG or JSON instead.');
 const lines=['\\begin{tikzpicture}[x=1cm,y=1cm,line cap=round,line join=round]'],resolver=createResolver(doc);
 const rgb=color=>`{rgb,255:red,${parseInt(color.slice(1,3),16)};green,${parseInt(color.slice(3,5),16)};blue,${parseInt(color.slice(5,7),16)}}`;
 for(const o of doc.objects){if(o.hidden||o.style?.opacity===0)continue;
  const style=`draw=${rgb(o.style.stroke)},line width=${(o.style.width*.75).toFixed(4)}pt,opacity=${o.style.opacity}${o.style.linePattern==='dashed'?',dashed':o.style.linePattern==='dotted'?',dotted':''}`;
  const fillOpts=shapeFillEnabled(o)?`,fill=${rgb(o.style.fill)},fill opacity=${((o.type==='ellipse'?.20:.24)*o.style.opacity).toFixed(3)}`:',fill=none';
  const p=resolver.points(o);if(['point','midpoint','intersection','circleIntersection','circleCircleIntersection','perpendicularFoot','pointOnObject','generalIntersection','triangleCenter'].includes(o.type)){
   const xy=resolver.at(o.id);if(!xy)continue;
   const radiusPt=(o.style.pointSize??doc.settings.pointSize)*.75;
   if(o.style.pointShape==='empty')lines.push(`\\draw[${style}] ${texPoint(xy)} circle (${radiusPt.toFixed(3)}pt);`);
   else if(o.style.pointShape==='cross'){
    const r=radiusPt/28.45274;
    lines.push(`\\draw[${style}] ${texPoint([xy[0]-r,xy[1]-r])} -- ${texPoint([xy[0]+r,xy[1]+r])};`);
    lines.push(`\\draw[${style}] ${texPoint([xy[0]-r,xy[1]+r])} -- ${texPoint([xy[0]+r,xy[1]-r])};`);
   }else lines.push(`\\fill[fill=${rgb(o.style.stroke)},opacity=${o.style.opacity}] ${texPoint(xy)} circle (${radiusPt.toFixed(3)}pt);`);
   if(o.pointLabel??o.name)lines.push(`\\node[above right,opacity=${o.style.opacity}] at ${texPoint(xy)} {${latexEscape(o.pointLabel??o.name)}};`);
  }else if(['segment','arrow','line'].includes(o.type)&&p.length===2&&p.every(Boolean)){
   let [a,b]=p;if(o.type==='line'){const d=[b[0]-a[0],b[1]-a[1]],len=Math.hypot(...d);if(!len)continue;const k=100/len;a=[a[0]-d[0]*k,a[1]-d[1]*k];b=[b[0]+d[0]*k,b[1]+d[1]*k];}
   lines.push(`\\draw[${style}${o.type==='arrow'?',->':''}] ${texPoint(a)} -- ${texPoint(b)};`);
  }else if(o.type==='circle'){
   const c=resolver.circle(o);if(!c)continue;lines.push(`\\draw[${style}${fillOpts}] ${texPoint(c.center)} circle (${c.radius.toFixed(5)}cm);`);
   }else if(o.type==='ellipse'&&p.length===3&&p.every(Boolean)){
   const f=focalEllipse(p);if(!f)continue;
   const angle=(f.angle*180/Math.PI).toFixed(5);
   lines.push(`\\begin{scope}[shift={${texPoint([f.cx,f.cy])}},rotate=${angle}]`);
   lines.push(`\\draw[${style},${fillOpts.slice(1)}] (0,0) ellipse (${f.rx.toFixed(5)}cm and ${f.ry.toFixed(5)}cm);`);
   lines.push('\\end{scope}');
  }else if(o.type==='ellipse'&&p.length===2&&p.every(Boolean)){
   const cx=(p[0][0]+p[1][0])/2,cy=(p[0][1]+p[1][1])/2,rx=Math.abs(p[1][0]-p[0][0])/2,ry=Math.abs(p[1][1]-p[0][1])/2;
   if(rx<1e-9||ry<1e-9)lines.push(`\\draw[${style}] ${texPoint(p[0])} -- ${texPoint(p[1])};`);
   else lines.push(`\\draw[${style},${fillOpts.slice(1)}] ${texPoint([cx,cy])} ellipse (${rx.toFixed(5)}cm and ${ry.toFixed(5)}cm);`);
  }else if(['rectangle','parallelogram'].includes(o.type)&&p.every(Boolean)){
   const vertices=shapeVerticesFromPoints(o.type,p);if(vertices.length)lines.push(`\\draw[${style},${fillOpts.slice(1)}] ${vertices.map(texPoint).join(' -- ')} -- cycle;`);
  }else if(['polygon','polyline'].includes(o.type)&&p.every(Boolean)){
   lines.push(`\\draw[${style}${o.type==='polygon'?fillOpts:''}] ${p.map(texPoint).join(' -- ')}${o.type==='polygon'?' -- cycle':''};`);
  }else if(o.type==='regularPolygon'&&p.length===2&&p.every(Boolean)){
   const vertices=regularPolygonVertices(p[0],p[1],o.sides);if(vertices.length)lines.push(`\\draw[${style},${fillOpts.slice(1)}] ${vertices.map(texPoint).join(' -- ')} -- cycle;`);
  }else if(o.type==='bezier'&&p.length===4&&p.every(Boolean)){
   lines.push(`\\draw[${style}${o.closed?fillOpts:''}] ${texPoint(p[0])} .. controls ${texPoint(p[1])} and ${texPoint(p[2])} .. ${texPoint(p[3])}${o.closed?` .. controls ${texPoint(bezierClosure(p)[1])} and ${texPoint(bezierClosure(p)[2])} .. ${texPoint(p[0])} -- cycle`:''};`);
  }else if(o.type==='angle'&&p.length===3&&p.every(Boolean)){
   // TikZ pic angle annotation: 3-point geometry is preserved but physical screen radius is approximated.
   const [a,b,c]=p,r=26/48,one=Math.atan2(a[1]-b[1],a[0]-b[0]),two=Math.atan2(c[1]-b[1],c[0]-b[0]);let d=(two-one+Math.PI*2)%(Math.PI*2);if(d>Math.PI)d-=2*Math.PI;
   lines.push(`\\draw[${style}] ${texPoint([b[0]+r*Math.cos(one),b[1]+r*Math.sin(one)])} arc (${(one*180/Math.PI).toFixed(5)}:${((one+d)*180/Math.PI).toFixed(5)}:${r}cm);`);
  }else if(o.type==='freehand'&&o.path.length>1){
   const chosen=o.path;
   const pattern={dashed:',dashed',dotted:',dotted'}[o.curveLine]||'';
   const arrows=o.curveShape&&o.curveShape!=='free'?'':{end:',->',both:',<->'}[o.curveHeads||o.curveArrows]||'';
   lines.push(`\\draw[${style}${pattern}${arrows}${fillableClosedShape(o)?fillOpts:''}] ${chosen.map(texPoint).join(' -- ')}${o.closed?' -- cycle':''};`);
  }else if(o.type==='text')lines.push(`\\node[anchor=west,text=${rgb(o.style.stroke)},opacity=${o.style.opacity}] at ${texPoint(o.xy)} {${latexEscape(o.text)}};`);
  else if(o.type==='node')lines.push(`\\node[${o.nodeBorder?`draw=${rgb(o.style.stroke)},rounded corners,`:''}inner sep=5pt,opacity=${o.style.opacity}] (mi${o.id}) at ${texPoint(o.xy)} {${latexEscape(o.text)}};`);
  else if(o.type==='morphism')continue;
 }
 for(const o of doc.objects){if(o.hidden||o.style?.opacity===0||o.type!=='morphism')continue;
  const a=resolver.object(o.refs[0]),b=resolver.object(o.refs[1]);if(!a||!b||a.hidden||b.hidden||a.style?.opacity===0||b.style?.opacity===0)continue;
  const style=`draw=${rgb(o.style.stroke)},line width=${(o.style.width*.75).toFixed(4)}pt,opacity=${o.style.opacity}`;
  const label=o.text?` node[${o.swap?'below':'above'}] {${latexEscape(o.text)}}`:'';
  lines.push(`\\draw[${style},->] (mi${a.id}) to${o.bend?`[bend ${o.bend>=0?'left':'right'}=${Math.min(80,Math.abs(o.bend)*35).toFixed(1)}]`:''}${label} (mi${b.id});`);
 }
 lines.push('\\end{tikzpicture}');return lines.join('\n');
}
function rasterSupported(type){
 try{
  const c=document.createElement('canvas');
  return !!c.toBlob&&c.toDataURL('image/'+type,.8).startsWith('data:image/'+type);
 }catch{return false;}
}
// Start clipboard.write during the click's transient activation, not after rasterization.
async function copyIllustration(){
 let resolveBlob,rejectBlob;
 const pending=new Promise((resolve,reject)=>{resolveBlob=resolve;rejectBlob=reject;});
 pending.catch(()=>{});
 const item=new ClipboardItem({'image/png':pending});
 const write=navigator.clipboard.write([item]);
 const render=exportImage('png',{returnBlob:true}).then(resolveBlob,rejectBlob);
 // Keep exportBusy set until rasterization has released its resources, even
 // when the clipboard rejects immediately (for example, permission denied).
 const [written,encoded]=await Promise.allSettled([write,pending,render]);
 if(encoded.status==='rejected')throw encoded.reason;
 if(written.status==='rejected')throw written.reason;
 notice('Copied to clipboard.');
}
function exportPointCoordinates(){
 const spatial=in3D(),resolver=spatial?resolveCommittedSpatial(doc.scene3d.geometry):createResolver(doc);
 const points=(spatial?doc.scene3d.geometry:doc.objects).filter(o=>spatial?spatialPointType(o.type):geometricPoint(o,resolver)).map(o=>({name:o.name,coordinates:spatial?resolver.get(o.id)?.xyz:resolver.at(o.id)}));
 download(new Blob(['\uFEFF',pointCoordinatesCsv(points,spatial?3:2)],{type:'text/csv;charset=utf-8'}),datedExportName('csv','points'));
}
let exportBusy=false;
function setupExport(){
 const ready=!plotLimitedInScene&&!sceneRenderPending;
 const diagramReason=(()=>{if(in3D())return 'tikz-cd is available only in 2D.';try{exportTikzCd(doc);return '';}catch(error){return error.message;}})();
 const opts=[['SVG','svg',ready],['PNG','png',ready&&rasterSupported('png')],['JPEG','jpeg',ready&&!doc.settings.exportTransparent&&rasterSupported('jpeg')],['WebP','webp',ready&&rasterSupported('webp')],['tikz-cd','tikzcd',!diagramReason],['JSON','json',true],['CSV','pointsCsv',true],['Copy','copyImage',ready&&rasterSupported('png')&&typeof ClipboardItem==='function'&&typeof navigator.clipboard?.write==='function']];
 const root=$('export-options');root.replaceChildren();for(const [name,type,supported]of opts){
  const b=document.createElement('button');b.textContent=name;b.disabled=!supported||exportBusy;b.title=supported?(type==='copyImage'?'Copy image':type==='pointsCsv'?'Point coordinates (CSV)':'Export current illustration'):type==='tikzcd'?diagramReason:sceneRenderPending?'Wait for 3D rendering to finish':plotLimitedInScene?'Reduce plot detail or simplify the plot before exporting.':type==='jpeg'&&doc.settings.exportTransparent?'JPEG cannot preserve transparency; choose PNG, WebP or SVG.':type==='copyImage'?'Image copying is unavailable in this browser or context.':'This image format is unavailable in this browser.';
  b.onclick=async()=>{if(exportBusy)return;exportBusy=true;for(const other of root.querySelectorAll('button'))other.disabled=true;try{
    if(['svg','png','jpeg','webp'].includes(type))await exportImage(type);
    else if(type==='copyImage')await copyIllustration();
    else if(type==='pointsCsv')exportPointCoordinates();
    else if(type==='json')download(new Blob([JSON.stringify(doc,null,2)],{type:'application/json'}),datedProjectName());
    else if(type==='tikz')download(new Blob([asTikz()],{type:'text/plain'}),datedExportName('tex'));
    else if(type==='tikzcd')download(new Blob([exportTikzCd(doc)],{type:'text/plain'}),datedExportName('tex','tikzcd'));
    $('export-menu').hidden=true;$('export-backdrop').hidden=true;$('export-open').focus();
   }catch(e){notice(e.message);}finally{exportBusy=false;if(!$('export-menu').hidden)setupExport();}};root.append(b);
 }
 localizeUI(root,uiPrefs.language);
}
/** Keep keyboard focus inside an open overlay, including Shift+Tab from its
 * first control. Background keyboard commands are separately suppressed.
 * Export options can be disabled dynamically while a raster encode is active.
 */
function trapDialogTab(e,overlay){
 if(e.key!=='Tab')return;
 const eligible=[...overlay.querySelectorAll('button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),a[href]')].filter(node=>node.getClientRects().length);
 if(!eligible.length){e.preventDefault();overlay.focus();return;}
 const first=eligible[0],last=eligible.at(-1),active=document.activeElement;
 if(e.shiftKey&&(active===first||!overlay.contains(active))){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&(active===last||!overlay.contains(active))){e.preventDefault();first.focus();}
}
function savePrefs(){try{localStorage.setItem('mathillustrator-layout-v1',JSON.stringify({...uiPrefs,language:undefined}));}catch{notice('Layout preferences could not be saved.');}}
function setupInterface(){
 try{const prefs=JSON.parse(localStorage.getItem('mathillustrator-layout-v1')||'{}');if(prefs&&typeof prefs==='object')uiPrefs={...uiPrefs,...prefs};}catch{}
 uiPrefs.language=window.readSuitePreference('language');
 // Retire preferences whose controls no longer exist; do not persist stale toggles.
 for(const key of ['showCoordinates','reduceMotion','essentialGeometry','showTooltips','autoDiagramLabels'])delete uiPrefs[key];
 const fontMap={system:'system-ui, sans-serif',serif:'Georgia, serif',sans:'Arial, sans-serif',mono:'Consolas, monospace',verdana:'Verdana, sans-serif',trebuchet:'Trebuchet MS, sans-serif',palatino:'Palatino Linotype, serif',times:'Times New Roman, serif'};
 $('ui-font').value=fontMap[uiPrefs.font]?uiPrefs.font:'system';document.documentElement.style.setProperty('--ui-font',fontMap[$('ui-font').value]);
 $('ui-font').onchange=()=>{uiPrefs.font=$('ui-font').value;document.documentElement.style.setProperty('--ui-font',fontMap[uiPrefs.font]);savePrefs();};
 $('auto-pan').checked=in3D()?uiPrefs.autoSpatialNavigation===true:uiPrefs.autoPan!==false;$('auto-pan').onchange=()=>{uiPrefs[in3D()?'autoSpatialNavigation':'autoPan']=$('auto-pan').checked;savePrefs();};
 for(const [id,key] of [['selection-preview','selectionPreview'],['fast-3d-orbit','fast3DOrbit']]){
  const input=$(id);input.checked=uiPrefs[key]!==false;input.onchange=()=>{uiPrefs[key]=input.checked;savePrefs();if(key==='fast3DOrbit')scheduleRender();else setHoverPick(null);};
 }
 function applyLanguage(){closeObjectMenu();document.documentElement.lang=uiPrefs.language==='zh'?'zh-CN':'en';document.documentElement.dataset.lang=uiPrefs.language;window.dispatchEvent(new Event('suite-language-change'));localizeUI(document.documentElement,uiPrefs.language);updateModeLabel(tool);syncPlotModeControl();renderProperties();setRenderInfo(renderInfoSource);$('autosave-info').textContent=translated(saveStatusSource,uiPrefs.language);syncSelectedObjectFillControls();syncExportSettingHints();syncDiagramSnapFocus();if(!$('export-menu').hidden)setupExport();}
 $('ui-language').value=uiPrefs.language==='zh'?'zh':'en';
 const languageSwitch=$('ui-language');
 languageSwitch.title='Click once to switch English / 中文';
 languageSwitch.addEventListener('pointerdown',event=>{if(event.button===0){event.preventDefault();}});
 languageSwitch.addEventListener('click',event=>{if(event.detail!==0){languageSwitch.value=languageSwitch.value==='zh'?'en':'zh';languageSwitch.dispatchEvent(new Event('change',{bubbles:true}));}});
 languageSwitch.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();languageSwitch.value=languageSwitch.value==='zh'?'en':'zh';languageSwitch.dispatchEvent(new Event('change',{bubbles:true}));}});
 syncGeometryVisibility();
 // The docked Properties disclosure is exclusively owned by setupPropertiesLayout.
 // A second click handler here used to toggle the pane back open immediately.
 // Only interface preferences change on disclosure/reorder: no undo entry, no
 // project mutation, no imported `settings.modules` rewrite, no lost selection.
 const palette=$('panel-sections'),settingsContent=$('settings-sections');
 const toolSections=[...palette.children].filter(e=>e.classList.contains('toolgroup'));
 const settingSections=[...settingsContent.children].filter(e=>e.classList.contains('controls'));
 const geometrySections=[...$('construction-tools').children].filter(e=>e.classList.contains('geometry-subgroup'));
 const settingsGroup=palette.querySelector(':scope > .settings-collection');
 const spatialGeometrySections=[...$('geometry3d-palette').children].filter(e=>e.classList.contains('geometry-subgroup'));
 const allSections=[...toolSections,...settingSections,...geometrySections,...spatialGeometrySections,settingsGroup];
 for(const [i,e] of allSections.entries()){
  e.dataset.sectionId=e.dataset.sectionId||e.id||e.querySelector(':scope > h3')?.textContent.trim().toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-+|-+$/g,'')||String(i);
 }
 const validIds=new Set(allSections.map(e=>e.dataset.sectionId));
 if(!uiPrefs.collapsed||typeof uiPrefs.collapsed!=='object'||Array.isArray(uiPrefs.collapsed))uiPrefs.collapsed={};
 // Retain legacy group IDs where possible. Merged groups use the first saved
 // position; an explicit surviving collapse preference wins over an alias.
 const aliases={curves:'circles-conics','points-lines':'basic-points',polygons:'polygons-centers'};
 if(Array.isArray(uiPrefs.geometryGroups))uiPrefs.geometryGroups=[...new Set(uiPrefs.geometryGroups.filter(id=>typeof id==='string').map(id=>aliases[id]??id))];
 for(const [oldId,newId] of Object.entries(aliases)){
  const oldKey='geometry-'+oldId,newKey='geometry-'+newId;
  if(!Object.hasOwn(uiPrefs.collapsed,newKey)&&Object.hasOwn(uiPrefs.collapsed,oldKey))uiPrefs.collapsed[newKey]=uiPrefs.collapsed[oldKey];
  delete uiPrefs.collapsed[oldKey];
 }
 // The former spatial Shapes & Surfaces group was split. Preserve its
 // disclosure state for the new circle group, without overriding saved state.
 if(![1,2,3,4,5].includes(uiPrefs.geometryRegistryVersion)){
  if(!Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-circle')&&Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-triangle'))uiPrefs.collapsed['spatial-geometry-circle']=uiPrefs.collapsed['spatial-geometry-triangle'];
  uiPrefs.geometryRegistryVersion=1;
 }
 // Split the former merged circle/curve group, preserving its saved position and disclosure.
 if(![2,3,4,5].includes(uiPrefs.geometryRegistryVersion)){
  const groups=uiPrefs.geometryGroups;
  if(Array.isArray(groups)&&groups.includes('circles-conics')&&!groups.includes('curves-loci'))groups.splice(groups.indexOf('circles-conics')+1,0,'curves-loci');
  if(!Object.hasOwn(uiPrefs.collapsed,'geometry-curves-loci')&&Object.hasOwn(uiPrefs.collapsed,'geometry-circles-conics'))uiPrefs.collapsed['geometry-curves-loci']=uiPrefs.collapsed['geometry-circles-conics'];
  uiPrefs.geometryRegistryVersion=2;
 }
 // Preserve the saved location and disclosure of split groups.
 if(![3,4,5].includes(uiPrefs.geometryRegistryVersion)){
  for(const [key,prefix,oldId,newId,before] of [['geometryGroups','geometry-','lines-constructions','basic-lines',true],['geometryGroups','geometry-','circles-conics','conics',false],['spatialGeometryGroups','spatial-geometry-','circle','conics',false]]){
   const groups=uiPrefs[key];if(Array.isArray(groups)&&groups.includes(oldId)&&!groups.includes(newId))groups.splice(groups.indexOf(oldId)+(before?0:1),0,newId);
   if(!Object.hasOwn(uiPrefs.collapsed,prefix+newId)&&Object.hasOwn(uiPrefs.collapsed,prefix+oldId))uiPrefs.collapsed[prefix+newId]=uiPrefs.collapsed[prefix+oldId];
  }
  uiPrefs.geometryRegistryVersion=3;
 }
 if(![4,5].includes(uiPrefs.geometryRegistryVersion)){
  const groups=uiPrefs.spatialGeometryGroups;
  if(Array.isArray(groups)&&groups.includes('polyline')&&!groups.includes('splines'))groups.splice(groups.indexOf('polyline')+1,0,'splines');
  if(!Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-splines')&&Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-polyline'))uiPrefs.collapsed['spatial-geometry-splines']=uiPrefs.collapsed['spatial-geometry-polyline'];
  uiPrefs.geometryRegistryVersion=4;
 }
 if(uiPrefs.geometryRegistryVersion!==5){
  const groups=uiPrefs.spatialGeometryGroups;
  if(Array.isArray(groups)&&groups.includes('segment')&&!groups.includes('parallelThrough'))groups.splice(groups.indexOf('segment')+1,0,'parallelThrough');
  if(!Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-parallelThrough')&&Object.hasOwn(uiPrefs.collapsed,'spatial-geometry-segment'))uiPrefs.collapsed['spatial-geometry-parallelThrough']=uiPrefs.collapsed['spatial-geometry-segment'];
  uiPrefs.geometryRegistryVersion=5;
 }
 // Old and malformed order entries cannot move settings out of the group.
 if(Array.isArray(uiPrefs.sections)){
  // Round 12 included a trailing dash in Plotting's generated preference key.
  const preferred=uiPrefs.sections.slice(0,100).map(id=>id==='plotting-'?'plotting':id);
  for(const siblings of [toolSections,settingSections]){
   const parent=siblings[0]?.parentElement;if(!parent)continue;
   const ordered=[];
   for(const id of preferred){const section=siblings.find(e=>e.dataset.sectionId===id);if(section&&!ordered.includes(section))ordered.push(section);}
   // New groups were not present in older preferences; append them after the
   // user's explicitly ordered groups rather than placing them first.
   for(const section of siblings)if(!ordered.includes(section))ordered.push(section);
   for(const section of ordered)parent.append(section);
  }
 }
 if(!uiPrefs.sections?.includes('spatial-basic-tools'))palette.insertBefore($('spatial-basic-tools'),$('spatial-geometry-tools'));
 // Geometry subgroups have their own order, never intermingled with settings or tools.
 for(const [sections,key,root] of [[geometrySections,'geometryGroups',$('construction-tools')],[spatialGeometrySections,'spatialGeometryGroups',$('geometry3d-palette')]]){
  if(!Array.isArray(uiPrefs[key]))continue;
  const ordered=[];
  for(const id of uiPrefs[key].slice(0,40)){const section=sections.find(e=>e.dataset.geometryGroup===id);if(section&&!ordered.includes(section))ordered.push(section);}
  for(const section of sections)if(!ordered.includes(section))ordered.push(section);
  for(const section of ordered)root.append(section);
 }
 palette.append(settingsGroup);
 function saveOrder(){uiPrefs.sections=[...palette.children,...settingsContent.children].filter(e=>validIds.has(e.dataset.sectionId)&&e!==settingsGroup).map(e=>e.dataset.sectionId);for(const [key,root] of [['geometryGroups',$('construction-tools')],['spatialGeometryGroups',$('geometry3d-palette')]])uiPrefs[key]=[...root.children].filter(e=>e.classList.contains('geometry-subgroup')).map(e=>e.dataset.geometryGroup);savePrefs();}
 let dragged=null,dropTarget=null;
 function clearDropTarget(){if(!dropTarget)return;dropTarget.classList.remove('section-drop-target','section-drop-before','section-drop-after');dropTarget=null;}
 function moveSection(e,shift){
  const parent=e.parentElement,kind=e.classList.contains('toolgroup')?'toolgroup':e.classList.contains('geometry-subgroup')?'geometry-subgroup':'controls';
  const siblings=[...parent.children].filter(node=>node!==settingsGroup&&node.classList.contains(kind)&&getComputedStyle(node).display!=='none');
  const index=siblings.indexOf(e),other=siblings[index+shift];if(!other)return;
  parent.insertBefore(e,shift<0?other:other.nextSibling);
  if(parent===palette)palette.append(settingsGroup);
  saveOrder();
 }
 function addDisclosure(section,reorderable){
  const id=section.dataset.sectionId,heading=section.querySelector(':scope > h3, :scope > h4');
  const name=heading.dataset.sectionTitle||heading.firstChild?.textContent.trim()||heading.textContent.trim();
  let body=section.querySelector(':scope > .settings-sections');
  if(!body){body=document.createElement('div');body.className='section-body';while(heading.nextSibling)body.append(heading.nextSibling);section.append(body);}
  body.id=body.id||`section-body-${id}`;
  heading.classList.add('section-heading');
  const toggle=document.createElement('button');toggle.type='button';toggle.className='section-toggle';
  toggle.setAttribute('aria-controls',body.id);
  const arrow=document.createElement('span');arrow.className='section-chevron';arrow.setAttribute('aria-hidden','true');
  const title=document.createElement('span');title.textContent=name;toggle.append(arrow,title);
  heading.replaceChildren(toggle);
  function updateDisclosure(){
   const collapsed=uiPrefs.collapsed[id]===true;
   body.hidden=collapsed;arrow.textContent=collapsed?'▸':'▾';toggle.setAttribute('aria-expanded',String(!collapsed));
   const prefix=translated(collapsed?'Expand section':'Collapse section',uiPrefs.language);
   toggle.setAttribute('aria-label',`${prefix}: ${translated(name,uiPrefs.language)}`);
   toggle.title=toggle.getAttribute('aria-label');
  }
  toggle.onclick=()=>{uiPrefs.collapsed[id]=!(uiPrefs.collapsed[id]===true);updateDisclosure();savePrefs();};
  section.refreshDisclosure=updateDisclosure;
  updateDisclosure();
  if(!reorderable)return;
  const grip=document.createElement('button');grip.type='button';grip.className='section-drag-handle';grip.draggable=true;grip.textContent='⠿';
  heading.append(grip);
  function updateGrip(){grip.title=translated('Drag to reorder; Alt+Up/Down',uiPrefs.language);grip.setAttribute('aria-label',`${translated('Reorder section',uiPrefs.language)}: ${translated(name,uiPrefs.language)}`);}
  section.refreshGrip=updateGrip;updateGrip();
  touchReorder(grip,section,node=>{const dest=node?.closest('.toolgroup,.controls,.geometry-subgroup');return dest?.parentElement===section.parentElement&&dest!==settingsGroup?dest:null;},(dest,before)=>{const parent=section.parentElement;parent.insertBefore(section,before?dest:dest.nextSibling);if(parent===palette)palette.append(settingsGroup);saveOrder();});
  grip.addEventListener('dragstart',event=>{
   clearDropTarget();dragged=section;section.classList.add('moving');event.dataTransfer.effectAllowed='move';
   event.dataTransfer.setData('text/plain',id);event.stopPropagation();
  });
  grip.addEventListener('dragend',()=>{section.classList.remove('moving');dragged=null;clearDropTarget();});
  grip.addEventListener('keydown',event=>{
   if(!event.altKey||!['ArrowUp','ArrowDown'].includes(event.key))return;
   event.preventDefault();moveSection(section,event.key==='ArrowUp'?-1:1);grip.focus();
  });
  section.addEventListener('dragover',event=>{
   if(!dragged||dragged===section||dragged.parentElement!==section.parentElement)return;
   event.preventDefault();event.stopPropagation();event.dataTransfer.dropEffect='move';
   const before=event.clientY<section.getBoundingClientRect().top+section.offsetHeight/2;
   if(dropTarget!==section)clearDropTarget();
   dropTarget=section;section.classList.add('section-drop-target');
   section.classList.toggle('section-drop-before',before);section.classList.toggle('section-drop-after',!before);
  });
  section.addEventListener('drop',event=>{
   if(!dragged||dragged===section||dragged.parentElement!==section.parentElement)return;
   event.preventDefault();event.stopPropagation();const before=event.clientY<section.getBoundingClientRect().top+section.offsetHeight/2;
   clearDropTarget();
   section.parentElement.insertBefore(dragged,before?section:section.nextSibling);
   if(dragged.parentElement===palette)palette.append(settingsGroup);saveOrder();
  });
 }
 document.addEventListener('dragover',event=>{if(dragged&&!event.target.closest?.('.toolgroup,.controls,.geometry-subgroup'))clearDropTarget();});
 document.addEventListener('drop',clearDropTarget);
 for(const section of allSections)addDisclosure(section,section!==settingsGroup);
 // Initialize translations only after the section headings are created.
 // This keeps the source English labels available during subsequent switches.
 applyLanguage();
 // Language is switched after buttons are generated; update mutable labels
 // explicitly rather than relying on cached DOM localization attributes.
 const previousLanguage=applyLanguage;
 function changeLanguage(value,persist=false){uiPrefs.language=value;$('ui-language').value=value;if(persist)safeStorageSet('shaoda-language',value);previousLanguage();for(const section of allSections){section.refreshDisclosure();section.refreshGrip?.();}renderAlgebra();renderList();}
 $('ui-language').onchange=()=>changeLanguage($('ui-language').value,true);
 window.addEventListener('storage',e=>{if(e.key===null||e.key==='shaoda-language')changeLanguage(window.readSuitePreference('language'));});
}
/** Resizing affects local UI preferences only; it never edits the scene. */
function setupPanelResizing(mobile){
 const workspace=document.querySelector('.workspace');
 const handles={left:$('left-resizer'),right:$('right-resizer')};
 let active=null,displayed=null;
 const collapsed=side=>document.body.classList.contains(`${side}-collapsed`)||document.body.classList.contains(`${side==='left'?'objects':'tools'}-floating`);
 const defaults=()=>matchMedia('(max-width:950px)').matches?{left:240,right:235}:{left:310,right:305};
 function desired(){
  const saved=uiPrefs.sidebarWidths;
  return {
   left:validPanelWidth(saved?.left)??defaults().left,
   right:validPanelWidth(saved?.right)??defaults().right
  };
 }
 function applyWidths(preferred=desired(),priority=null){
  if(mobile.matches)return;
  displayed=fitPanels(workspace.getBoundingClientRect().width,preferred.left,preferred.right,collapsed('left'),collapsed('right'),priority);
  workspace.style.setProperty('--mi-left-width',`${displayed.left}px`);
  workspace.style.setProperty('--mi-right-width',`${displayed.right}px`);
  for(const side of ['left','right']){
   const handle=handles[side];
   handle.setAttribute('aria-valuemin',String(PANEL_MIN));
   handle.setAttribute('aria-valuemax',String(displayed[`${side}Max`]));
   handle.setAttribute('aria-valuenow',String(displayed[side]));
   handle.setAttribute('aria-valuetext',`${displayed[side]} ${translated('pixels',uiPrefs.language)}`);
  }
 }
 function saveApplied(previous){
  // Do not replace an unseen, collapsed sidebar's preferred width with 52px.
  uiPrefs.sidebarWidths={
   left:collapsed('left')?previous.left:displayed.left,
   right:collapsed('right')?previous.right:displayed.right
  };
  savePrefs();
 }
 function stop(commit=false){
  if(!active)return;
  const {side,id,before}=active;
  active=null;document.body.classList.remove('panels-resizing');
  if(commit)saveApplied(before);
  else applyWidths(before);
  const h=handles[side];
  if(h.hasPointerCapture?.(id))h.releasePointerCapture(id);
 }
 function setWidth(side,value,starting=desired()){
  const proposed={...starting,[side]:Math.max(PANEL_MIN,Math.min(PANEL_MAX,Math.round(value)))};
  applyWidths(proposed,side);
 }
 for(const side of ['left','right']){
  const handle=handles[side];
  handle.addEventListener('pointerdown',event=>{
   if(mobile.matches||collapsed(side)||!event.isPrimary||event.button!==0||active)return;
   event.preventDefault();event.stopPropagation();
   const before=desired();
   applyWidths();
   const opposite=side==='left'?'right':'left';
   const working={...before,[opposite]:displayed[opposite],[side]:displayed[side]};
   const rect=workspace.getBoundingClientRect();
   const boundary=side==='left'?rect.left+displayed.left:rect.right-displayed.right;
   active={side,id:event.pointerId,before,working,grabOffset:event.clientX-boundary};
   handle.setPointerCapture(event.pointerId);
   document.body.classList.add('panels-resizing');
  });
  handle.addEventListener('pointermove',event=>{
   if(!active||active.side!==side||event.pointerId!==active.id)return;
   const rect=workspace.getBoundingClientRect();
   const boundary=event.clientX-active.grabOffset;
   const width=side==='left'?boundary-rect.left:rect.right-boundary;
   setWidth(side,width,active.working);
  });
  handle.addEventListener('pointerup',event=>{
   if(active?.side===side&&active.id===event.pointerId){event.preventDefault();stop(true);}
  });
  handle.addEventListener('pointercancel',event=>{if(active?.id===event.pointerId)stop();});
  handle.addEventListener('lostpointercapture',event=>{if(active?.id===event.pointerId)stop();});
  handle.addEventListener('keydown',event=>{
   if(mobile.matches||collapsed(side)||active)return;
   const key=event.key;
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(key))return;
   event.preventDefault();event.stopPropagation();
   applyWidths();
   const starting=desired(),other=side==='left'?'right':'left';
   starting[other]=displayed[other];
   const max=displayed[`${side}Max`];
   const step=event.shiftKey?24:8;
   const target=key==='Home'?PANEL_MIN:key==='End'?max:displayed[side]+(key==='ArrowRight'?1:-1)*(side==='left'?step:-step);
   setWidth(side,target,starting);
   saveApplied(desired());
  });
  handle.addEventListener('dblclick',event=>{
   if(mobile.matches||collapsed(side)||active)return;
   event.preventDefault();
   applyWidths();
   const starting=desired();
   starting[side==='left'?'right':'left']=displayed[side==='left'?'right':'left'];
   setWidth(side,defaults()[side],starting);
   saveApplied(desired());
  });
 }
 window.addEventListener('keydown',event=>{
  if(active&&event.key==='Escape'){
   event.preventDefault();event.stopImmediatePropagation();stop();
  }
 },true);
 window.addEventListener('blur',()=>stop());
 $('ui-language').addEventListener('change',()=>applyWidths());
 window.addEventListener('resize',()=>{
  if(active)stop();
  applyWidths();
 });
 mobile.addEventListener('change',()=>{
  if(active)stop();
  applyWidths();
 });
 return applyWidths;
}


/** Round 22: permanently docked inspector; sizing is browser-only and undo-free. */
function setupPropertiesLayout(mobile){
 const pane=$('properties-dock'),left=document.querySelector('.leftpanel'),panel=$('properties');
 const toggle=$('properties-toggle'),split=$('properties-splitter');
 let preferred=normalizePropertiesLayout(uiPrefs.propertiesPanel),gesture=null;
 function limits(){
  // Both 2D and 3D object lists are flexible content, never fixed chrome.
  // Counting the visible 3D list here makes the upper bound follow the drag,
  // collapsing Properties to 38 px whenever the user drags its divider up.
  const fixed=[...left.children].filter(e=>e!==pane&&!['objects','objects-3d','algebra-panel'].includes(e.id)&&!e.classList.contains('panel-resizer')&&getComputedStyle(e).display!=='none').reduce((a,e)=>a+e.getBoundingClientRect().height,0);
  return fitDockPropertiesHeight(preferred.dockHeight,left.clientHeight,fixed);
 }
 function apply(){
  if(pane.parentElement!==left)left.append(pane);
  document.body.classList.remove('properties-floating','properties-moving','properties-resizing');
  panel.hidden=preferred.collapsed;toggle.disabled=false;toggle.textContent=panel.hidden?'+':'−';
  toggle.setAttribute('aria-expanded',String(!panel.hidden));
  toggle.setAttribute('aria-label',translated(panel.hidden?'Expand Properties':'Collapse Properties',uiPrefs.language));
  toggle.title=toggle.getAttribute('aria-label');
  pane.classList.toggle('is-folded',panel.hidden);
  for(const property of ['left','top','width','height'])pane.style.removeProperty(property);
  const h=limits();pane.style.setProperty('--mi-properties-height',`${h.height}px`);
  split.setAttribute('aria-valuemin',String(h.min));split.setAttribute('aria-valuemax',String(h.max));
  split.setAttribute('aria-valuenow',String(h.height));
  split.setAttribute('aria-valuetext',`${h.height} ${translated('pixels',uiPrefs.language)}`);
  split.setAttribute('aria-label',translated('Resize Properties height',uiPrefs.language));
  split.tabIndex=!mobile.matches&&!panel.hidden&&!document.body.classList.contains('left-collapsed')?0:-1;
 }
 function commit(next){preferred=normalizePropertiesLayout(next);uiPrefs.propertiesPanel={...preferred};savePrefs();apply();}
 function cancel(){if(!gesture)return;const {id}=gesture;gesture=null;document.body.classList.remove('properties-resizing');if(split.hasPointerCapture?.(id))split.releasePointerCapture(id);apply();}
 split.addEventListener('pointerdown',e=>{
  if(mobile.matches||gesture||panel.hidden||document.body.classList.contains('left-collapsed')||e.button!==0||!e.isPrimary)return;
  e.preventDefault();gesture={id:e.pointerId,y:e.clientY,height:limits().height,preview:null};
  split.setPointerCapture(e.pointerId);document.body.classList.add('properties-resizing');
 });
 split.addEventListener('pointermove',e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  const h=limits(),height=Math.max(h.min,Math.min(h.max,Math.round(gesture.height+gesture.y-e.clientY)));
  gesture.preview=height;pane.style.setProperty('--mi-properties-height',`${height}px`);
  split.setAttribute('aria-valuenow',String(height));
 });
 split.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const height=gesture.preview;cancel();if(height!==null)commit({...preferred,dockHeight:height});});
 for(const eventName of ['pointercancel','lostpointercapture'])split.addEventListener(eventName,e=>{if(gesture?.id===e.pointerId)cancel();});
 split.addEventListener('keydown',e=>{
  if(mobile.matches||gesture||panel.hidden||!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  e.preventDefault();e.stopPropagation();const h=limits(),step=e.shiftKey?24:8;
  const height=e.key==='Home'?h.min:e.key==='End'?h.max:h.height+(e.key==='ArrowUp'?step:-step);
  commit({...preferred,dockHeight:Math.max(h.min,Math.min(h.max,height))});
 });
 split.addEventListener('dblclick',e=>{if(!mobile.matches&&!panel.hidden){e.preventDefault();commit({...preferred,dockHeight:PROPERTY_DOCK_DEFAULT});}});
 toggle.addEventListener('click',()=>commit({...preferred,collapsed:!panel.hidden}));
 window.addEventListener('keydown',e=>{if(gesture&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();cancel();}},true);
 window.addEventListener('blur',cancel);window.addEventListener('resize',()=>{cancel();apply();});
 mobile.addEventListener('change',()=>{cancel();apply();});
 $('ui-language').addEventListener('change',apply);
 $('left-collapse').addEventListener('click',()=>queueMicrotask(apply));
 apply();return {apply};
}
/** Objects and Tools stay docked; only the established sidebars/drawers resize/collapse. */
function setupDockablePanels(mobile,propertiesLayout){
 const workspace=document.querySelector('.workspace');
 function apply(){
  document.body.classList.remove('objects-floating','tools-floating','floating-panel-moving','floating-panel-resizing');
  const left=document.querySelector('.leftpanel'),right=document.querySelector('.rightpanel');
  for(const pane of [left,right]){
   if(pane.parentElement!==workspace){if(pane===left)workspace.prepend(pane);else workspace.append(pane);}
   pane.classList.remove('floating-panel','floating-objects','floating-tools');
   for(const name of ['left','top','width','height','z-index'])pane.style.removeProperty(name);
  }
  if(mobile.matches)workspace.style.removeProperty('grid-template-columns');
  else workspace.style.gridTemplateColumns=`${document.body.classList.contains('left-collapsed')?'52px':'var(--mi-left-width,310px)'} minmax(240px,1fr) ${document.body.classList.contains('right-collapsed')?'52px':'var(--mi-right-width,305px)'}`;
  propertiesLayout.apply();
 }
 window.addEventListener('resize',apply);mobile.addEventListener('change',apply);
 apply();return {apply};
}

function initialise(){
 $('finish-construction').onclick=()=>{if(in3D())return;if(tool==='angle'&&draftPoints.length===2){const [a,b]=draftPoints;const value=r50Number('Angle in degrees',60,Math.PI/180);if(value===null)return;if(update(()=>appendFixedAngle(a,b,value))){clearDraft();afterOneConstruction();scheduleRender();}return;}if(tool==='segment'&&draftStart){const length=r50Number('Fixed length',3);if(length===null)return;if(length<=1e-8||length>1e6){notice('Length must be positive and at most 1000000.');return;}const start=draftStart;selectTool('fixedLength');draftStart=start;draftMeasure=length;scheduleRender();return;}if(tool==='midpoint'&&draftStart){const definition=constructionScalar('fraction',false);if(definition!==null)draftMeasure=definition;return;}if(tool==='circle'&&draftStart){const method=localizedPrompt('Circle method: 1 = center, 2 = diameter, 3 = three points, 4 = center and radius','4');if(method===null)return;const choice=method.trim();if(choice==='1')return;if(choice==='2'||choice==='3'){const start=draftStart;selectTool(choice==='2'?'circleDiameter':'circleThrough3');if(choice==='2')draftStart=start;else draftPoints=[start];scheduleRender();return;}if(choice!=='4')return;const definition=constructionScalar('radius',false);if(definition===null)return;if(update(()=>{selected=append(doc,{type:'circle',refs:makeRefs([draftStart]),...definition}).id;})){clearDraft();afterOneConstruction();scheduleRender();}}else finishDraft();};
 // Convert static numeric fields before wiring change handlers. The original
 // min/max/step attributes still enforce the same semantic constraints.
 for(const input of document.querySelectorAll('label.field input[type="number"]'))numericEditor(input);
 populateTools();populateSpatialTools();setupSettings();setupInterface();
 for(const input of document.querySelectorAll('label.field input[data-numeric-expression="true"]')){
  const label=input.closest('label.field');if(!label||label.title)continue;
  const hint=rangeHint({min:input.hasAttribute('min')?input.min:undefined,max:input.hasAttribute('max')?input.max:undefined});
  if(hint){label.title=hint;input.title=hint;}
  numericEditor(input);
 }
$('objects').addEventListener('scroll',()=>{closeObjectMenu();renderListWindow();},{passive:true});
$('objects-3d').addEventListener('scroll',()=>{if(!in3D()||!spatialListWindow)return;const root=$('objects-3d'),[first,last]=spatialListRange(spatialListWindow.count,root.scrollTop,root.clientHeight);if(first!==spatialListWindow.first||last!==spatialListWindow.last)render3DList();},{passive:true});
 const search=$('object-search');
 // Search stays visible. The magnifying glass is deliberately decorative.
 search.addEventListener('keydown',e=>{if(e.key==='Escape'&&search.value&&!e.isComposing&&e.keyCode!==229&&!e.defaultPrevented){e.preventDefault();e.stopPropagation();search.value='';renderList({resetScroll:true});}});
 document.addEventListener('pointerdown',e=>{if(objectMenuContext&&!$('object-action-menu').contains(e.target)&&!objectMenuContext.trigger.contains(e.target))closeObjectMenu();},true);
 document.addEventListener('focusin',e=>{if(objectMenuContext&&!$('object-action-menu').contains(e.target)&&!objectMenuContext.trigger.contains(e.target))closeObjectMenu();});
 window.addEventListener('resize',()=>closeObjectMenu());
 $('object-action-menu').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeObjectMenu({restoreFocus:true});}
  else if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const entries=[...$('object-action-menu').querySelectorAll('button:not(:disabled)')];
   const index=entries.indexOf(document.activeElement);if(entries.length)entries[e.key==='Home'?0:e.key==='End'?entries.length-1:(index+entries.length+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))%entries.length].focus();}});
 let old=null;
 try{old=localStorage.getItem(STORAGE);lastStored=old;saveStatus(old!==null?'Recovered local project':'Local backup ready');}catch(e){saveStatus('Not saved locally · download JSON');notice('Browser storage is restricted: use Save to download JSON.');}
 if(old!==null){try{doc=upgradeRecoveredLegacyPalette(validateDoc(JSON.parse(old)));normalizeLoadedBackground();}catch(e){setCanvasBackground(initialSiteTheme()==='dark'?'#000000':'#ffffff');setStorageConflict(true,'corrupt');notice('Recovered empty editor. Corrupt saved data is preserved until you explicitly choose Keep this tab.');}}
 else setCanvasBackground(initialSiteTheme()==='dark'?'#000000':'#ffffff');
 // Reject whole malformed deletion snapshots rather than restoring partial dependency sets.
 try{const stored=JSON.parse(localStorage.getItem(TRASH)||'[]');if(Array.isArray(stored)){
  const record=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const records=items=>Array.isArray(items)&&items.every(record);
  trash=stored.filter(e=>record(e)&&Number.isFinite(e.at)&&records(e.objects)
   &&(e.plots3d===undefined||records(e.plots3d))&&(e.sliders===undefined||records(e.sliders))
   &&(e.spatialPlotDependencies===undefined||records(e.spatialPlotDependencies))&&(e.geometry3d===undefined||(records(e.geometry3d)&&records(e.spatialDependencies)&&records(e.spatialSliders)))
   &&(e.objects.length>0||e.plots3d?.length>0||e.sliders?.length>0||e.geometry3d?.length>0)).slice(0,20);
 }}catch{}renderTrash();
 const mathjax=window.MathJax;
 if(mathjax?.startup?.promise)mathjax.startup.promise.then(()=>{renderAll();}).catch(e=>notice('LaTeX renderer failed: '+e.message));
 const svg=$('drawing');svg.addEventListener('pointerdown',pointerDown);svg.addEventListener('pointermove',pointerMove);svg.addEventListener('pointerup',pointerUp);svg.addEventListener('pointercancel',pointerUp);svg.addEventListener('lostpointercapture',pointerUp);
 // A second contact on a side panel must also interrupt a canvas gesture.
 // Touch releases outside an uncaptured empty-area selection must not leave
 // a phantom active contact that blocks the next legitimate tap.
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||svg.contains(e.target)||!touchContacts.size)return;
  finishPinch(true);interruptTouch();blockCancelledTouch();
 },{capture:true});
 const endOutside=e=>{if(e.pointerType==='touch'&&touchContacts.has(e.pointerId))pointerUp(e);};
 window.addEventListener('pointerup',endOutside);
 window.addEventListener('pointercancel',endOutside);

 svg.addEventListener('pointerleave',()=>{clearSpatialPlacement();if(!drag)setHoverPick(null);if(spatialDraft?.document===doc){spatialDraft.hoverId=null;spatialDraft.hoverPlotId=undefined;spatialDraft.hover=null;scheduleRender();}});
 svg.addEventListener('contextmenu',e=>e.preventDefault());
 svg.addEventListener('wheel',onWheel,{passive:false});svg.addEventListener('dblclick',e=>{
  if(in3D())return; // 3D camera interactions must never clear 2D selection.
  if(['polyline','spline'].includes(tool)){e.preventDefault();finishDraft();}
  else if(tool==='select'){e.preventDefault();if(!e.target.closest?.('[data-id]'))select(null);/* Object navigation uses the second verified pointer hit. */}
  else if(tool==='pan'){e.preventDefault();select(null);}
 });
 window.addEventListener('keydown',e=>{
  // Composition keys belong to the IME even inside the tikz-cd modal.
  // In particular Escape must not dismiss the importer mid-composition.
  if(e.defaultPrevented||e.isComposing||e.keyCode===229)return;
  if(objectMenuContext){if(e.key==='Escape'){e.preventDefault();closeObjectMenu({restoreFocus:true});}return;}
  // Overlay focus is a separate interaction context. Never delete drawing objects
  // or switch tools from a shortcut while an import/export overlay is active.
  if(!$('tikzcd-dialog').hidden){
   if(e.key==='Escape'){e.preventDefault();$('tikzcd-dialog').hidden=true;$('tikzcd-open').focus();}
   else trapDialogTab(e,$('tikzcd-dialog'));
   return;
  }
  if(!$('export-menu').hidden){
   if(e.key==='Escape'){e.preventDefault();exportAbortToken++;$('export-menu').hidden=true;$('export-backdrop').hidden=true;$('export-open').focus();}
   else trapDialogTab(e,$('export-menu'));
   return;
  }
  if(!e.repeat&&!e.altKey&&!e.shiftKey&&(e.ctrlKey||e.metaKey)){
   if(e.key.toLowerCase()==='o'){e.preventDefault();$('open').click();return;}
   if(e.key.toLowerCase()==='f'){e.preventDefault();if($('left-collapse').getAttribute('aria-expanded')!=='true')$('left-collapse').click();setObjectInputMode('find');return;}
  }
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)||document.activeElement?.isContentEditable)return;
  const mod=e.ctrlKey||e.metaKey;
  const drawingFocus=document.activeElement===document.body||document.activeElement===$('drawing')||document.activeElement?.classList?.contains('object');
  if(mod&&!e.altKey&&e.shiftKey&&e.key.toLowerCase()==='a'&&drawingFocus){e.preventDefault();invertEditorSelection();}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='a'&&in3D()&&drawingFocus){e.preventDefault();setSpatialSelection((doc.scene3d.geometry??[]).map(o=>o.id),{plots:(doc.scene3d.plots??[]).map(o=>o.id),sliders:(doc.algebra?.sliders??[]).map(s=>s.name)});}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='a'&&!in3D()&&drawingFocus){e.preventDefault();setSliderSelection((doc.algebra?.sliders??[]).map(s=>s.name));setSelection(doc.objects.map(o=>o.id),null,{preserveSliders:true});}
  else if(mod&&!e.altKey&&drawingFocus&&in3D()&&e.key.toLowerCase()==='x'&&liveSelectedSliders().length){e.preventDefault();notice('Cut is not supported in 3D.');}
  else if(mod&&!e.altKey&&in3D()&&drawingFocus&&e.key.toLowerCase()==='c'&&spatialClipboardSelection()){e.preventDefault();try{copiedSpatialObjects=captureSpatialClipboard();notice('Copied spatial object and defining dependencies.');}catch(error){notice(error.message);}}
  else if(mod&&!e.altKey&&in3D()&&drawingFocus&&e.key.toLowerCase()==='v'&&copiedSpatialObjects){e.preventDefault();pasteSpatialClipboard(copiedSpatialObjects);}
  else if(mod&&!e.altKey&&in3D()&&drawingFocus&&e.key.toLowerCase()==='d'&&spatialClipboardSelection()){e.preventDefault();try{pasteSpatialClipboard(captureSpatialClipboard());}catch(error){notice(error.message);}}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='x'&&!in3D()&&drawingFocus&&planarSelectionKeys().length){e.preventDefault();cutSelectedObjects();}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='d'&&!in3D()&&drawingFocus&&planarSelectionKeys().length){e.preventDefault();duplicateSelectedObjects();}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='c'&&!in3D()&&drawingFocus&&planarSelectionKeys().length){e.preventDefault();copySelectedObjects();}
  else if(mod&&!e.altKey&&e.key.toLowerCase()==='v'&&!in3D()&&drawingFocus&&copied2DObjects){e.preventDefault();pasteSelectedObjects({inPlace:e.shiftKey});}
  else if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();}
  else if(mod&&e.key.toLowerCase()==='y'){e.preventDefault();redo();}
  else if(e.key==='Delete'||e.key==='Backspace'){
   // Text fields were already excluded. Buttons, links and other controls
   // must also be excluded: Backspace on Zoom/Save must not erase geometry.
   const active=document.activeElement;
   const drawingContext=active===document.body||active===$('drawing')||!!active?.classList?.contains('object');
   if(drawingContext){e.preventDefault();if(in3D()){const keys=spatialGeometryPlotKeys();if(keys.length)deleteSpatialSelection(keys);}else deleteSelected();}
  }
  else if(e.key==='Escape'){if(cancelCanvasInteraction()){e.preventDefault();return;}clearDraft();if(in3D()){selectSpatial(null);selectSpatialTool('select');}else{select(null);selectTool('select');}}
  else if(e.key==='Enter'&&drawingFocus&&!mod&&!e.altKey&&!e.shiftKey&&in3D()&&['polygon','polytope'].includes(spatialDraft?.mode)){e.preventDefault();commitSpatialShape();}
  else if(e.key==='Enter'&&drawingFocus&&!mod&&!e.altKey&&!e.shiftKey&&!in3D()&&['polyline','spline','polygon','closedSpline'].includes(tool)&&draftPoints.length){e.preventDefault();finishDraft();}
  else{const next=canvasShortcut(e,document.activeElement,$('drawing'),false,in3D());if(next){e.preventDefault();if(in3D())selectSpatialTool(next);else selectTool(next);}}
 });
 for(const id of ['geometry3d-tool','geometry3d-plane','geometry3d-offset'])$(id).addEventListener('change',()=>{clearSpatialPlacement();setHoverPick(null);syncSpatialToolButtons();pendingTouchTap=null;spatialTouchHold=null;if(id==='geometry3d-tool')spatialDraft=null;else if(spatialDraft){spatialDraft.hover=null;spatialDraft.hoverId=null;spatialDraft.hoverPlotId=undefined;}if(spatialGesture)finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});scheduleRender();});
 $('geometry3d-parameter').addEventListener('input',scheduleRender);
 $('geometry3d-back').onclick=removeSpatialOperand;
 $('geometry3d-finish').onclick=()=>{if(spatialDraft?.mode==='circle'&&spatialDraft.points.length===1){const method=localizedPrompt('Circle method: 1 = three points, 2 = center, 3 = diameter, 4 = center and radius','2');if(method===null)return;if(!['1','2','3','4'].includes(method.trim())){notice('Enter 1, 2, 3 or 4 to choose a circle method.');return;}const choice=method.trim();let radius;if(choice==='4'){radius=constructionScalar('radius',true);if(radius===null)return;}spatialDraft.circleKind=choice==='1'?undefined:choice==='3'?'diameter':'center';spatialDraft.circleRadius=radius;scheduleRender();return;}if(['normalPlane','tangentPlane'].includes(spatialDraft?.mode)&&spatialDraft.refs?.length===1){const objects=doc.scene3d.geometry,candidates=spatialToolCandidates(objects,spatialDraft.mode,spatialDraft.refs,undefined,spatialScalarValues(),doc.scene3d.plots);if(!candidates.length){notice('Cannot construct from these objects. Try different positions or objects.');return;}if(objects.length+candidates.length>1000){notice('Spatial geometry limit reached.');return;}spatialDraft=null;if(update(()=>{for(const candidate of candidates)objects.push(newSpatialAppearance(candidate));spatialSelected={document:doc,id:candidates.at(-1).id};setSelectedPlots([]);setSliderSelection([]);}))afterOneConstruction();return;}if(spatialDraft?.mode==='segment'){const text=localizedPrompt('Length (units)','5');if(text===null)return;try{const length=evaluateAlgebra(text);if(!Number.isFinite(length)||length<=0||length>=1e9)throw Error('Enter a length greater than 0 and less than 1,000,000,000.');spatialDraft.length=length;scheduleRender();}catch(e){notice(e.message);}return;}if(spatialDraft?.mode==='polygon'&&spatialDraft.points.length===1){const text=localizedPrompt('Number of polygon sides (3–100):','6');if(text===null)return;const sides=Number(text);if(!Number.isInteger(sides)||sides<3||sides>100){notice('Regular polygon sides must be 3–100.');return;}spatialDraft.sides=sides;scheduleRender();return;}if(spatialDraft?.mode==='midpoint'){const definition=constructionScalar('fraction',true);if(definition!==null)spatialDraft.division=definition;return;}if(spatialDraft?.mode==='sphere'&&spatialDraft.points.length===1){const method=localizedPrompt('Sphere method: 1 = center and point, 2 = center and radius, 3 = four points',spatialDraft.circumsphere?'3':'2');if(method===null)return;const choice=method.trim();if(choice==='2'){const definition=constructionScalar('radius',true);if(definition!==null){spatialDraft.circumsphere=false;commitSpatialShape(definition);}}else if(choice==='1'||choice==='3'){spatialDraft.circumsphere=choice==='3';scheduleRender();}else notice('Enter 1, 2 or 3 to choose a sphere method.');}else if(['polygon','polytope','polyline','spline','closedSpline'].includes(spatialDraft?.mode))commitSpatialShape();};
 $('undo').onclick=undo;$('redo').onclick=redo;
 $('retry-autosave').onclick=()=>{if(storageConflict){saveStatus('Autosave paused · resolve conflict first');return;}
  if(!dirty){saveStatus('No unsaved local changes');return;}clearTimeout(saveTimer);persistNow();};
 $('object-search').oninput=()=>renderList({resetScroll:true});
 const plotInput=$('command'),plotY=$('command-y'),plotMode=$('plot-mode');
 function syncPlotMode(){syncPlotModeControl();}
 plotMode.addEventListener('change',()=>{plotInput.value='';plotY.value='';$('command-z').value='';syncPlotMode();plotInput.focus();});
 syncPlotMode();
 const algebraForm=$('algebra-form');if(algebraForm)algebraForm.onsubmit=e=>{e.preventDefault();const source=$('algebra-input').value.trim();if(!source)return;
  const ok=update(()=>{const created=submitAlgebra(doc,source);if(in3D()){setSelectedPlots([]);if(created.id){Object.assign(created,newSpatialAppearance(created));setSliderSelection([]);spatialSelected={document:doc,id:created.id};}else{spatialSelected=null;setSliderSelection([created.name]);}}});if(ok)$('algebra-input').value='';
 };
 const algebraEntry=$('unified-algebra-input'),algebraSearch=$('object-search');
 // ML35: On iOS Safari the construction caret toolbar expands while the
 // finger is still down. That layout shift can retarget the eventual click
 // to #command. Establish the intended editor before the touch ends, and
 // recover only if Safari nevertheless redirects focus. Do not cancel the
 // initial touch: native caret placement and keyboard activation must work.
 let algebraTouch=null;
 algebraEntry.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){algebraTouch=null;return;}
  const t=e.changedTouches[0];
  algebraTouch={id:t.identifier,x:t.clientX,y:t.clientY};
  if(document.activeElement!==algebraEntry)algebraEntry.focus({preventScroll:true});
 },{passive:true});
 algebraEntry.addEventListener('touchcancel',()=>{algebraTouch=null;},{passive:true});
 algebraEntry.addEventListener('touchend',e=>{
  const t=Array.from(e.changedTouches).find(t=>t.identifier===algebraTouch?.id);
  const tap=t&&Math.hypot(t.clientX-algebraTouch.x,t.clientY-algebraTouch.y)<=10;
  algebraTouch=null;
  if(tap&&document.activeElement!==algebraEntry){
   e.preventDefault();algebraEntry.focus({preventScroll:true});
  }
 },{passive:false});
 const searchIcon=$('object-find-icon'),algebraIcon=$('object-algebra-icon'),inputToggle=$('object-input-toggle');
 function setObjectInputMode(mode,{focus=true}={}){
  objectInputMode=mode==='find'?'find':'algebra';
  const find=objectInputMode==='find';
  algebraEntry.closest('form').hidden=find;algebraSearch.hidden=!find;
  searchIcon.toggleAttribute('hidden',!find);algebraIcon.toggleAttribute('hidden',find);
  inputToggle.setAttribute('aria-pressed',String(!find));
  const hint=translated(find?'Switch to Algebra input':'Switch to Find',uiPrefs.language);
  inputToggle.title=hint;inputToggle.setAttribute('aria-label',hint);
  if(focus)(find?algebraSearch:algebraEntry).focus();
  renderList({resetScroll:true});
 }
 inputToggle.onclick=()=>setObjectInputMode(objectInputMode==='algebra'?'find':'algebra');
 $('unified-algebra-form').onsubmit=e=>{
  e.preventDefault();if(!algebraEntry.value.trim())return;
  $('algebra-input').value=algebraEntry.value;
  algebraForm.requestSubmit();
  if(!$('algebra-input').value)algebraEntry.value='';
  algebraEntry.focus();
 };
 setObjectInputMode('algebra',{focus:false});
 // Context-sensitive, non-destructive assistance for Algebra and all 2D/3D plot inputs.
 for(const input of [algebraEntry,plotInput,plotY,$('command-z')]){
  configureMathInput(input);
  attachInputAssistant(input,()=>({kind:input===algebraEntry?'algebra':'plot',dimension:in3D()?'3d':'2d',mode:plotMode.value,
   symbols:(input===algebraEntry?[...(in3D()?(doc.scene3d?.geometry??[]).flatMap(o=>[spatialInputName(o),o.id]):doc.objects.map(o=>o.name)),...(doc.algebra?.sliders??[]).map(s=>s.name)]:(doc.algebra?.sliders??[]).map(s=>s.name)).filter(name=>typeof name==='string'&&/^[A-Za-z][A-Za-z0-9_]*$/.test(name))}),s=>translatedInputHint(s,uiPrefs.language));
 }
 addExpressionCaretControls(document,$('command-form'),[plotInput,plotY,$('command-z')],()=>uiPrefs.language);
 addExpressionCaretControls(document,$('object-entry-tools'),algebraEntry,()=>uiPrefs.language);
 $('command-form').onsubmit=e=>{e.preventDefault();const mode=plotMode.value,value=plotInput.value.trim(),y=plotY.value.trim();
  let raisedDomainBudget=false;
  const success=update(()=>{
   let curve;
   if(in3D()){const c=$('command-z').value.trim();if(!doc.scene3d)doc.scene3d=newScene3D();const plot=add3DPlot(doc.scene3d,mode,[value,y,c],undefined,doc.settings.namingConvention,spatialScalarValues());plot.color=canvasForeground();spatialSelected=null;setSliderSelection([]);setSelectedPlots([plot.id]);}
   else if(mode==='parametric'){parseParametric(value,y,'t',functionSliderParameters(doc));curve=append(doc,{type:'parametric',xExpr:value,yExpr:y,parameter:'t',tMin:0,tMax:2*Math.PI});}
   else if(mode==='implicit'){parseImplicit(value,functionSliderParameters(doc));curve=append(doc,{type:'implicit',expr:value});}
   else if(mode==='vectorField'||mode==='domainColoring'){
    if(mode==='vectorField')parseVectorField(value,y,functionSliderParameters(doc));else parseComplexExpression(value,functionSliderParameters(doc));
    // The viewport determines initial raster resolution, not stored spatial restrictions.
    const region=validatePlotRegion(visiblePlotRegion());
    if(mode==='domainColoring'&&doc.settings.plotBudget<1000000){doc.settings.plotBudget=1000000;raisedDomainBudget=true;}
    const aspect=(region.yMax-region.yMin)/(region.xMax-region.xMin);
    const resolution=mode==='domainColoring'?Math.min(768,Math.max(32,Math.floor(Math.sqrt(900000/aspect)/16)*16)):0;
    curve=mode==='vectorField'?append(doc,{type:mode,xExpr:value,yExpr:y,density:12,normalized:false}):append(doc,{type:mode,expr:value,resolution,colorMode:'phase-modulus'});
   }else{
    const construction=/^(?:[A-Za-z][A-Za-z0-9_]*\s*=\s*\(|[A-Za-z][A-Za-z0-9_]*\s*\(x\)\s*=|(?:Segment|Arrow|Line|Circle|Ellipse|Rectangle|Parallelogram|Polygon|Polyline|Bezier|Angle|AngleBisector|Midpoint|Divide|Parallel|Perpendicular|Intersect|RegularPolygon|Morphism)\s*\()/i;
    if(construction.test(value))curve=command(doc,value);
    else {const expr=value.replace(/^y\s*=\s*/i,'');parseExpression(expr,functionSliderParameters(doc));curve=append(doc,{type:'function',expr});}
   }
   if(!in3D())selected=curve.id;
  });
  if(success){plotInput.value='';plotY.value='';$('command-z').value='';if(!in3D())selectTool('select');if(raisedDomainBudget)notice('High-resolution domain coloring raised Plot budget to 1,000,000 evaluations. Adjust it in Plotting settings.');}
 };
 $('new').onclick=()=>{if(!localizedConfirm('Start a new illustration? Download the current project first if needed.'))return;update(()=>{const background=doc.settings.background;doc=newDoc();setCanvasBackground(background);selected=null;view={cx:0,cy:0,scale:48};});};
 let openRequest=0;
 $('open').onclick=()=>$('open-file').click();
 async function openProjectFile(file){
  if(!file)return;
  const request=++openRequest,readingRevision=documentRevision,readingGeneration=documentGeneration;
  try{
   if(file.size>12e6)throw Error('Project JSON exceeds 12 MB safety limit.');
   const raw=await file.text();if(request!==openRequest)return;
   const imported=validateDoc(JSON.parse(raw));
   if(readingRevision!==documentRevision||readingGeneration!==documentGeneration)throw Error('The current project changed while reading this file. Import canceled to protect newer edits.');
   if(!localizedConfirm('Replace the current illustration with this JSON project?'))return;
   if(update(()=>{doc=imported;normalizeLoadedBackground();selected=null;}))notice('Project opened.');
  }catch(err){if(request===openRequest)notice('Open failed: '+err.message);}
 }
 $('open-file').onchange=e=>{const file=e.target.files?.[0];e.target.value='';return openProjectFile(file);};
 // External file drops reuse the picker validation and replacement confirmation.
 const externalFileDrag=e=>Array.from(e.dataTransfer?.types||[]).includes('Files');
 window.addEventListener('dragover',e=>{if(externalFileDrag(e)){e.preventDefault();e.dataTransfer.dropEffect='copy';}});
 window.addEventListener('drop',e=>{
  if(!externalFileDrag(e))return;e.preventDefault();
  if(!$('tikzcd-dialog').hidden||!$('export-menu').hidden)return;
  const files=Array.from(e.dataTransfer.files||[]);
  if(files.length!==1||!(/\.json$/i.test(files[0].name)||files[0].type==='application/json')){notice('Drop one JSON project to open it.');return;}
  return openProjectFile(files[0]);
 });
 // Tutorial gallery: fetch only six bundled files, validate before replacement and
 // never silently overwrite an existing or concurrently edited project.
 const galleryId=new URLSearchParams(window.location.search).get('example');
 const galleryNames=new Set(['golden-ratio','spirograph','phase-portraits','gyroid','enneper','circle-inversion']);
 if(galleryId&&galleryNames.has(galleryId)){
  const link=new URL(window.location.href);link.searchParams.delete('example');
  window.history.replaceState(window.history.state,'',link.pathname+link.search+link.hash);
  const currentRevision=documentRevision,currentGeneration=documentGeneration,request=++openRequest;
  fetch(`examples/gallery-${galleryId}.json`,{cache:'no-store'}).then(async response=>{
   if(!response.ok)throw Error('Example file unavailable.');
   const raw=await response.json();if(request!==openRequest)return;
   const project=validateDoc(raw);
   if(currentRevision!==documentRevision||currentGeneration!==documentGeneration)throw Error('Project changed while loading example.');
   if(!localizedConfirm('Replace the current illustration with this JSON project?'))return;
   if(drag)cancelDrag();
   const ok=update(()=>{doc=project;normalizeLoadedBackground();selected=null;setSelectedPlots([]);
    view=galleryId==='spirograph'?{cx:0,cy:0,scale:44}:galleryId==='circle-inversion'?{cx:0,cy:0,scale:48}:{cx:0,cy:0,scale:51};
   });
   if(ok){
    // Show the example's native plotting mode rather than a stale mode from
    // the previously open project. Object content remains independently editable.
    const preferred={'spirograph':'parametric','phase-portraits':'vectorField','gyroid':'implicit3d','enneper':'parametric3d'}[galleryId];
    if(preferred&&[...$('plot-mode').options].some(option=>option.value===preferred)){
     $('plot-mode').value=preferred;syncPlotModeControl();
    }
    notice('Project opened.');
   }
  }).catch(error=>{if(request===openRequest)notice('Open failed: '+error.message);});
 }
 $('save').onclick=()=>{stopAutoOrbit();if(spatialGesture||cameraDrag||pinch?.mode3d)cancelSpatialInteraction();download(new Blob([JSON.stringify(doc,null,2)],{type:'application/json'}),datedProjectName());};
 $('export-open').onclick=()=>{stopAutoOrbit();if(playingSliders.size){stopAllSliderPlayback();renderAlgebra();if(in3D())render3DList();renderProperties();}if(drag)cancelDrag();if(spatialGesture||cameraDrag||pinch?.mode3d)cancelSpatialInteraction();setupExport();$('export-menu').hidden=!$('export-menu').hidden;$('export-backdrop').hidden=$('export-menu').hidden;if($('export-menu').hidden)exportAbortToken++;else $('export-close').focus();};$('export-close').onclick=()=>{exportAbortToken++;$('export-menu').hidden=true;$('export-backdrop').hidden=true;$('export-open').focus();};
 $('export-backdrop').onclick=()=>{exportAbortToken++;$('export-menu').hidden=true;$('export-backdrop').hidden=true;$('export-open').focus();};
 $('help').onclick=()=>window.open('help.html?v=dr07','_blank','noopener');$('show-hidden').onchange=()=>renderList({resetScroll:true});
 $('tikzcd-open').onclick=()=>{if(drag)cancelDrag();$('tikzcd-dialog').hidden=false;$('tikzcd-input').focus();};
 $('tikzcd-close').onclick=()=>{$('tikzcd-dialog').hidden=true;$('tikzcd-open').focus();};
 $('tikzcd-apply').onclick=()=>{try{const d=validateDoc(importTikzCd($('tikzcd-input').value));if(!localizedConfirm('Replace the current illustration with the imported diagram?'))return;const ok=update(()=>{doc=d;selected=null;});if(ok){$('tikzcd-dialog').hidden=true;$('tikzcd-open').focus();notice('Imported a semantic tikz-cd diagram.');}}catch(e){notice('Import failed: '+e.message);}};
 $('conflict-load').onclick=()=>{if(!localizedConfirm('Replace this tab with the newer local project? Download your current version first if needed.'))return;try{const latest=localStorage.getItem(STORAGE);if(!latest)throw Error('No saved project found.');const next=validateDoc(JSON.parse(latest));stopAutoOrbit();stopAllSliderPlayback({commit:false});if(drag)cancelDrag();cancelSpatialInteraction();const previousDoc=doc;doc=next;setSliderSelection([]);setSelectedPlots([]);spatialSelected=null;lastMoveCanvasTap=null;normalizeLoadedBackground();documentRevision++;documentGeneration++;clearDraft();clearTimeout(saveTimer);dirty=false;lastStored=latest;setStorageConflict(false);saveStatus('Loaded newer local project');documentHistory.clear();detachTrashDependencies(previousDoc);selected=null;selectedIds.clear();syncHistory();renderAll();}catch(e){notice('Cannot load other tab: '+e.message);}};
 $('conflict-overwrite').onclick=()=>{if(!localizedConfirm('Overwrite the other tab’s local project with this tab’s version? This may discard its changes.'))return;try{lastStored=localStorage.getItem(STORAGE);setStorageConflict(false);enqueueSave();}catch(e){notice(e.message);}};
 window.addEventListener('blur',()=>{setHoverPick(null);finishPinch(true);pendingTouchTap=null;touchContacts.clear();touchBlocked=false;cancelCameraDrag();if(spatialGesture)finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});if(drag)cancelDrag();if(spatialDraft||draftStart||draftPoints.length||draftNode||draftReference){clearDraft();scheduleRender();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playingSliders.size){stopAllSliderPlayback();renderAlgebra();if(in3D())render3DList();renderProperties();}
  // A gesture in progress has not committed an undoable transaction. Do not
  // allow autosave or tab switching to preserve its temporary coordinates.
  if(document.visibilityState==='hidden'){setHoverPick(null);stopAutoOrbit();finishPinch(true);pendingTouchTap=null;touchContacts.clear();touchBlocked=false;cancelCameraDrag();if(spatialGesture)finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});if(drag)cancelDrag();if(spatialDraft||draftStart||draftPoints.length||draftNode||draftReference){clearDraft();scheduleRender();}if(dirty&&!storageConflict)persistNow();}
 });
 // Browser teardown may not wait for an asynchronous lock; use the original
 // compare-and-write as a last-chance, explicitly non-atomic backup attempt.
 window.addEventListener('pagehide',()=>{openRequest++;exportAbortToken++;stopAutoOrbit();if(playingSliders.size){stopAllSliderPlayback();renderAlgebra();if(in3D())render3DList();renderProperties();}finishPinch(true);cancelCameraDrag();pendingTouchTap=null;touchContacts.clear();touchBlocked=false;if(spatialGesture)finishSpatialGesture({pointerId:spatialGesture.pointerId,type:'pointercancel'});if(drag)cancelDrag();clearTimeout(saveTimer);if(dirty&&!storageConflict)commitLatest();});
 window.addEventListener('storage',e=>{
  // StorageEvents are queued asynchronously; their newValue may describe an
  // obsolete intermediate write. Read the latest storage value rather than
  // making a conflict decision from that stale event payload. Handle clear().
  if(e.key!==STORAGE&&e.key!==null)return;
  let latest;
  try{latest=localStorage.getItem(STORAGE);}catch(err){setStorageConflict(true);saveStatus('Cannot read latest local project · autosave paused');return;}
  if(latest===lastStored)return;
  if(latest===JSON.stringify(doc)){
   lastStored=latest;clearTimeout(saveTimer);dirty=false;setStorageConflict(false);saveStatus('Same project synchronized');
  }else setStorageConflict(true);
 });
 const orbitControls=$('auto-orbit-controls');
 orbitControls.addEventListener('focusin',event=>{
  if(event.target.matches(':focus-visible'))orbitControls.setAttribute('data-keyboard-focus','');
 });
 orbitControls.addEventListener('focusout',event=>{
  if(!orbitControls.contains(event.relatedTarget))orbitControls.removeAttribute('data-keyboard-focus');
 });
 orbitControls.addEventListener('pointerdown',()=>orbitControls.removeAttribute('data-keyboard-focus'));
 $('auto-orbit').onclick=toggleAutoOrbit;
 $('auto-orbit-speed').oninput=()=>{
  const speed=Number($('auto-orbit-speed').value);
  if(!Number.isFinite(speed)||speed<6||speed>90)return;
  if(autoOrbit){autoOrbit.yaw=doc.scene3d.options.yaw;autoOrbit.started=performance.now();}
  autoOrbitSpeed=speed;$('auto-orbit-rate').value=`${speed}°/s`;
 };
 $('scene3d-yaw').addEventListener('focus',stopAutoOrbit);
 $('zoom-out').onclick=()=>{if(in3D())update(()=>{doc.scene3d.options.zoom=Math.max(.25,doc.scene3d.options.zoom/1.3);});else{if(drag)cancelDrag();view.scale=Math.max(1e-12,view.scale/1.3);render();}};$('zoom-in').onclick=()=>{if(in3D())update(()=>{doc.scene3d.options.zoom=Math.min(5,doc.scene3d.options.zoom*1.3);});else{if(drag)cancelDrag();view.scale=Math.min(1000,view.scale*1.3);render();}};$('zoom-reset').onclick=()=>{if(in3D())update(()=>{doc.scene3d.options.zoom=1;doc.scene3d.options.yaw=-38;doc.scene3d.options.pitch=26;});else{if(drag)cancelDrag();view={cx:0,cy:0,scale:48};render();}};$('fit').onclick=fit;
 const mobile=window.matchMedia(MOBILE_LAYOUT_QUERY);
 const refreshPanelWidths=setupPanelResizing(mobile);
 const propertyLayout=setupPropertiesLayout(mobile);
 const dockPanels=setupDockablePanels(mobile,propertyLayout,refreshPanelWidths);
 function syncPanelButtons(){
  $('left-collapse').textContent=mobile.matches?(document.body.classList.contains('mobile-left-open')?'×':'›'):(document.body.classList.contains('left-collapsed')?'›':'‹');
  $('right-collapse').textContent=mobile.matches?(document.body.classList.contains('mobile-right-open')?'×':'‹'):(document.body.classList.contains('right-collapsed')?'‹':'›');
  $('left-collapse').setAttribute('aria-expanded',String(mobile.matches?document.body.classList.contains('mobile-left-open'):!document.body.classList.contains('left-collapsed')));
  $('right-collapse').setAttribute('aria-expanded',String(mobile.matches?document.body.classList.contains('mobile-right-open'):!document.body.classList.contains('right-collapsed')));
  refreshPanelWidths();dockPanels.apply();
 }
 $('left-collapse').onclick=()=>{if(mobile.matches){document.body.classList.toggle('mobile-left-open');document.body.classList.remove('mobile-right-open');}else document.body.classList.toggle('left-collapsed');syncPanelButtons();};
 $('right-collapse').onclick=()=>{if(mobile.matches){document.body.classList.toggle('mobile-right-open');document.body.classList.remove('mobile-left-open');}else document.body.classList.toggle('right-collapsed');syncPanelButtons();};
 // Mobile drawers cover the opposite toggle at narrow widths. A tap outside
 // dismisses the drawer without falling through into a point/drag operation.
 // Capture before canvas handlers, but never consume interactions inside a drawer.
 document.addEventListener('pointerdown',event=>{
  if(!mobile.matches)return;
  const left=document.body.classList.contains('mobile-left-open');
  const right=document.body.classList.contains('mobile-right-open');
  if(!left&&!right)return;
  const drawer=left?document.querySelector('.leftpanel'):document.querySelector('.rightpanel');
  if(event.target.closest?.('.input-assist-mobile,.expression-edit-dialog[open]')||drawer?.contains(event.target)||(!$('object-action-menu').hidden&&$('object-action-menu').contains(event.target)))return;
  document.body.classList.remove('mobile-left-open','mobile-right-open');
  syncPanelButtons();event.preventDefault();event.stopImmediatePropagation();
 },true);
 document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||!mobile.matches||!document.body.classList.contains('mobile-left-open')&&!document.body.classList.contains('mobile-right-open'))return;
  // A drawer is the outer interaction layer. Let an active inner menu,
  // dialog, completion popup, search filter or IME consume Escape first.
  if(event.target?.closest?.('.expression-edit-dialog[open]')||event.defaultPrevented||event.isComposing||event.keyCode===229||objectMenuContext||!$('tikzcd-dialog').hidden||!$('export-menu').hidden)return;
  if((event.target?.getAttribute?.('aria-autocomplete')==='list'&&event.target.getAttribute('aria-expanded')==='true')||(event.target===search&&search.value))return;
  document.body.classList.remove('mobile-left-open','mobile-right-open');syncPanelButtons();
  event.preventDefault();event.stopImmediatePropagation();
 },true);
 mobile.addEventListener('change',()=>{document.body.classList.remove('mobile-left-open','mobile-right-open');syncPanelButtons();});syncPanelButtons();

 const resize=new ResizeObserver(()=>{const b=svg.getBoundingClientRect();size={w:Math.max(1,Math.round(b.width)),h:Math.max(1,Math.round(b.height))};scheduleRender();});resize.observe(svg);
 // Toolbar height varies with font metrics, window width and localized labels.
 // Avoid hard-coded mobile drawer offsets that overlap the toolbar after wrapping.
 // On touch devices the software keyboard can shrink only the visual viewport.
 // Keep drawers and dialogs inside that visible area without changing pinch zoom.
 const viewport=window.visualViewport;
 let keyboardWasOpen=false;
 function syncVisibleHeight(){
  const editing=document.activeElement?.matches('input:not([readonly]):not([disabled]):is(:not([type]),[type=text],[type=search],[type=number],[type=email],[type=url],[type=tel],[type=password]),textarea:not([readonly]):not([disabled])');
  const root=document.documentElement;
  const keyboardOpen=!!(mobile.matches&&(editing||keyboardWasOpen)&&viewport&&Math.abs(viewport.scale-1)<.01&&viewport.height<window.innerHeight-60);
  // A focus transition may precede the keyboard animation. Keep the drawer
  // constrained until the visual viewport actually recovers.
  keyboardWasOpen=keyboardOpen;
  root.classList.toggle('mobile-keyboard-open',keyboardOpen);
  // Safari may pan the visual viewport to reveal a focused input. The
  // workspace starts at layout coordinate zero, so use the visible bottom.
  if(keyboardOpen)root.style.setProperty('--mi-visible-height',`${Math.floor(Math.min(window.innerHeight,Math.max(0,viewport.offsetTop||0)+viewport.height))}px`);
  else root.style.removeProperty('--mi-visible-height');
 }
 viewport?.addEventListener('resize',syncVisibleHeight);viewport?.addEventListener('scroll',syncVisibleHeight);
 window.addEventListener('resize',syncVisibleHeight);window.addEventListener('pageshow',syncVisibleHeight);
 document.addEventListener('focusin',syncVisibleHeight);document.addEventListener('focusout',()=>requestAnimationFrame(syncVisibleHeight));mobile.addEventListener('change',syncVisibleHeight);syncVisibleHeight();
 const bar=document.querySelector('.appbar'),barResize=new ResizeObserver(()=>{document.documentElement.style.setProperty('--appbar-height',`${bar.getBoundingClientRect().height}px`);dockPanels.apply();});barResize.observe(bar);
 document.documentElement.style.setProperty('--appbar-height',`${bar.getBoundingClientRect().height}px`);renderAll();
}
initialise();
