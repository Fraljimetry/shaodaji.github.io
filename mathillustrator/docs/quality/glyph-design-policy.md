# Glyph design policy (GD03)

Current project round: **1218 (maintenance)**. See [round record](../quality/MAINTENANCE_ROUND.md) for numbering and scope. Historical round and checkpoint references retain their original meaning.

Geometry is frozen at 43 planar and 53 spatial tools. Changes must address a concrete mathematical, semantic or usability defect, not aesthetic preference. Preserve approved coordinates, paths, slopes, proportions, stroke widths, fills, point markers and order unless the defect specifically requires a change. Share glyph definitions across dimensions when the mathematical distinction does not require separate imagery.

## Visual hierarchy

- 100%: primary constructed geometry, transformation result, essential defining points (including conic foci).
- 65%: original transformation object and solid movement lines.
- 35%: reference geometry, auxiliary constructions, hidden edges and auxiliary points. Transformation centers, axes, planes and inversion boundaries belong here.
- Fill opacity is independent: retain approved translucent plane/area/volume fills (standard plane fill 23%).
- Use the standard circular point marker, smooth joins and rounded caps; align visible stroke extents rather than centerline coordinates alone.
- Maintain mathematical accuracy and optical balance. Do not introduce unnecessary markers, letters or arrows. Retain intentionally distinct trace and measurement styling.

## Semantic conventions

Point constructions emphasize the output point; line constructions emphasize the output line; intersections emphasize the intersection; planes share fill and slope conventions; solids distinguish visible and hidden edges; measurements emphasize the measured quantity. Bézier control points are auxiliary, endpoints primary. Perpendicular Foot and Perpendicular Through Point share geometry, with different opacity. Normal Line uses a visually aligned rounded endpoint. Hyperbola uses mathematically correct branches and two opaque foci.

Non-Geometry navigation, plotting, diagram and action icons retain their approved shapes; do not impose geometric construction conventions on familiar interface symbols.

Domain Coloring uses six approved distinct sector fills (red, amber, green, teal, blue, magenta) in the shared planar/spatial icon. The icon palette is independent of mathematical plot colors.

## Regression contract

Run `python tests/browser_gd03_glyph_freeze.py` together with the existing Round 1201/1202, GD01/GD02 and FGC layout checks. The freeze test fingerprints ordered tool identifiers and normalized SVG markup for all 96 Geometry entries in both themes. It detects unintended coordinate, opacity, attribute and order changes. A deliberate approved revision requires reviewing the actual SVG diff, updating the applicable semantic test and then updating the fingerprint. Never regenerate fingerprints merely to silence failures. The fingerprint checks markup, not pixel appearance or mathematical truth; retain the semantic tests and visual audits. Spatial Fixed Angle remains outside functional acceptance.
