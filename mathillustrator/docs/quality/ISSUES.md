# Current issues and blockers

| Area | Disposition |
|---|---|
| Dense transparency / raster seams | Open: bounded split-depth compositing verified; exact arbitrary dense compositing not established. |
| General geometry occlusion | Open: opaque point/segment oracle verified; full scene pipeline not certified. |
| R212/R213 historical raster discrepancy | Open: all four configurations ran, hashes unmatched; no golden replacement. Predates V4 split-depth changes. |
| R205 vector order / R334 camera-aligned arrows | Fixed CP211; historical vector hashes preserved, independent coverage/order tests and inventory regression pass. |
| Firefox/WebKit and real-origin multitab | Blocked locally: DNS/executable restrictions and administrator navigation policy (exit 2); actual Windows results required. |
| Long-running memory | Unverified: timed runs interrupted by EPIPE; neither success nor demonstrated leak. |
| Physical devices and BFCache | Unverified; emulation/synthetic events are not equivalent. |
| Historical source / hosted release | Original R949 unavailable; hosted matching source not certified. |

[PROGRESS.md](PROGRESS.md) records all 60 package dispositions. [FINAL_LOCAL_ACCEPTANCE.md](FINAL_LOCAL_ACCEPTANCE.md) is the remaining execution protocol. Historical issue IDs, reproduction details, failures and dispositions are preserved without modification in Historical originals (retained in the original source archive, outside the active distribution) (exact pre-compaction bytes; original paths inside archive).
