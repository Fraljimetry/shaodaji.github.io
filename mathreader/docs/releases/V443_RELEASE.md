# MathReader v443 — Two-column Content Detection boundaries

## Confirmed issues

- Results wrapped-reference suppression linked left-column declarations to adjacent opposite-column prose. Isolate both columns symmetrically.
- Opposite-column “PROOF OF” headings falsely continued unnumbered parenthetical theorem headings. Limit suppression to same-column text.
- Structure split-heading reconstruction accepted overlapping, unordered or missing-coordinate fragments. Reject malformed geometry; retain unsplit text.

## Evidence

New baseline-failing tests include same-column and valid split-heading controls. Historical Results-reference and PDF text-layer navigation replays independently cover compatibility. Live original-PDF navigation and genuine Texify remain uncertified without reviewed evidence.
