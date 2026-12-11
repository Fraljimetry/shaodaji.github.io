# Browser and Node regression inventory — V2 checkpoint 58

Structural inventory of all browser-prefixed Python files and automatically discovered Node test modules. Registration and entry-point evidence are structural, not behavioral acceptance. Unregistered tests must be reconciled; do not blindly register or certify them.

Browser files: 463; registered files: 142; registered workflows: 143; portable gate workflows: 79; Node test modules: 286.

- registered files: 142
- unregistered entry point: 315
- unregistered needs review: 6

| Browser path | Classification | Gate name | Portable call | Assert count | Entry evidence |
|---|---|---|---|---:|---|
| tests/browser_checkpoint57_gallery_race.py | registered | browser-gallery-race | yes | 4 | main |
| tests/browser_checkpoint44_cache.py | registered | browser-checkpoint44-cache | yes | 2 | with |
| tests/browser_checkpoint37_recovery.py | registered | browser-checkpoint37-recovery | yes | 7 | with |
| tests/browser_bulk_appearance_capabilities.py | registered | browser-bulk-appearance-capabilities | yes | 16 | with |
| tests/browser_color_swatches_current.py | unregistered entry point | — | no | 42 | main |
| tests/browser_compact_ui_current.py | unregistered entry point | — | no | 22 | main |
| tests/browser_cut02.py | unregistered entry point | — | no | 19 | main |
| tests/browser_cut03.py | unregistered entry point | — | no | 18 | main |
| tests/browser_cut03_storage.py | unregistered entry point | — | no | 7 | main |
| tests/browser_cut04.py | unregistered entry point | — | no | 9 | main |
| tests/browser_cut04_opacity.py | unregistered entry point | — | no | 6 | main |
| tests/browser_cut04_pointer.py | unregistered entry point | — | no | 6 | main |
| tests/browser_cut04_stale.py | unregistered entry point | — | no | 4 | main |
| tests/browser_cut05.py | unregistered entry point | — | no | 10 | main |
| tests/browser_cut05_list.py | unregistered entry point | — | no | 12 | main |
| tests/browser_cut06.py | unregistered entry point | — | no | 11 | main |
| tests/browser_cut07_adversarial.py | unregistered entry point | — | no | 26 | main |
| tests/browser_cut07_inventory.py | unregistered entry point | — | no | 27 | main |
| tests/browser_cut07_properties.py | unregistered entry point | — | no | 29 | main |
| tests/browser_cut08.py | unregistered entry point | — | no | 16 | main |
| tests/browser_cut09.py | unregistered entry point | — | no | 11 | main |
| tests/browser_cut09_multitab.py | unregistered entry point | — | no | 12 | main |
| tests/browser_cut10.py | unregistered entry point | — | no | 21 | main |
| tests/browser_cut11.py | unregistered entry point | — | no | 16 | main |
| tests/browser_cut12.py | unregistered entry point | — | no | 8 | main |
| tests/browser_cut12_batch.py | unregistered entry point | — | no | 1 | with |
| tests/browser_cut13.py | unregistered entry point | — | no | 20 | main |
| tests/browser_cut14.py | unregistered entry point | — | no | 16 | main |
| tests/browser_cut15.py | unregistered entry point | — | no | 18 | main |
| tests/browser_cut15_mobile.py | unregistered entry point | — | no | 9 | main |
| tests/browser_cut16.py | unregistered entry point | — | no | 18 | main |
| tests/browser_cut17.py | unregistered entry point | — | no | 13 | main |
| tests/browser_cut17_performance.py | unregistered entry point | — | no | 0 | main |
| tests/browser_cut18.py | unregistered entry point | — | no | 17 | main |
| tests/browser_cut19.py | unregistered entry point | — | no | 22 | main |
| tests/browser_cut19_performance.py | unregistered entry point | — | no | 1 | main |
| tests/browser_cut20.py | unregistered entry point | — | no | 26 | main |
| tests/browser_cut20_performance.py | unregistered entry point | — | no | 2 | main |
| tests/browser_cut21.py | unregistered entry point | — | no | 15 | main |
| tests/browser_cut21_performance.py | unregistered entry point | — | no | 2 | main |
| tests/browser_cut22.py | unregistered entry point | — | no | 12 | main |
| tests/browser_cut23.py | unregistered entry point | — | no | 21 | main |
| tests/browser_cut23_performance.py | unregistered entry point | — | no | 2 | main |
| tests/browser_cut24.py | unregistered entry point | — | no | 17 | main |
| tests/browser_cut24_performance.py | unregistered entry point | — | no | 1 | main |
| tests/browser_cut24_sweep.py | unregistered entry point | — | no | 0 | top-level flow |
| tests/browser_cut25.py | unregistered entry point | — | no | 15 | main |
| tests/browser_cut25_performance.py | unregistered entry point | — | no | 1 | main |
| tests/browser_edges.py | unregistered entry point | — | no | 8 | main |
| tests/browser_floating_panels_round17.py | unregistered entry point | — | no | 48 | main |
| tests/browser_freehand_magnet_round18.py | unregistered entry point | — | no | 23 | main |
| tests/browser_geometry_subgroups_current.py | unregistered entry point | — | no | 43 | main |
| tests/browser_gpu3d_acceleration.py | registered | browser-3d-gpu-fallback | no | 8 | main |
| tests/browser_implicit_color_range.py | registered | browser-implicit-color-range | no | 46 | main |
| tests/browser_latex_i18n.py | unregistered entry point | — | no | 25 | main |
| tests/browser_mobile_current.py | unregistered entry point | — | no | 9 | main |
| tests/browser_naming_current.py | unregistered entry point | — | no | 16 | main |
| tests/browser_numeric_compact_current.py | unregistered entry point | — | no | 20 | main |
| tests/browser_object_menu_current.py | unregistered entry point | — | no | 49 | main |
| tests/browser_palette_sections_current.py | unregistered entry point | — | no | 63 | main |
| tests/browser_panel_resize_current.py | registered | browser-recent-panel-resize | no | 40 | main |
| tests/browser_pencil_ultra_current.py | unregistered entry point | — | no | 16 | main |
| tests/browser_performance.py | unregistered entry point | — | no | 0 | main |
| tests/browser_planar_gesture_history.py | registered | browser-planar-gesture-history | yes | 21 | with |
| tests/browser_planar_inspector_matrix.py | registered | browser-planar-inspector-matrix | yes | 11 | main |
| tests/browser_plot_control_matrix.py | registered | browser-plot-control-matrix | yes | 35 | main |
| tests/browser_plotting_alignment.py | registered | browser-plotting-alignment | yes | 24 | with |
| tests/browser_properties_layout_current.py | registered | browser-docked-properties | yes | 29 | main |
| tests/browser_round102_seeded_interactions.py | registered | browser-seeded | no | 6 | main |
| tests/browser_mixed_scene_benchmark.py | registered | browser-mixed-scene-benchmark | yes | 8 | with |
| tests/browser_round103_performance.py | registered | browser-performance | no | 2 | main |
| tests/browser_round104_churn.py | registered | browser-project-churn | no | 5 | with |
| tests/browser_round106_3d_lifecycle.py | registered | browser-scene-lifecycle | no | 11 | main |
| tests/browser_round107_3d_export.py | registered | browser-export-three-formats | no | 18 | main |
| tests/browser_round108_export_fidelity.py | registered | browser-export-fidelity | no | 9 | main |
| tests/browser_round109_export_interruptions.py | registered | browser-export-cancellation | yes | 5 | main |
| tests/browser_round119_gpu_numeric.py | unregistered entry point | — | no | 0 | main |
| tests/browser_round124_tangent_circle_scale.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round126_high_resolution.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round127_dense_raster.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round128_centered_regions.py | unregistered entry point | — | no | 9 | main |
| tests/browser_round130_strict_region.py | unregistered entry point | — | no | 8 | main |
| tests/browser_round131_glyphs.py | unregistered entry point | — | no | 11 | main |
| tests/browser_round132_scope_glyph.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round133_raster_kernel.py | unregistered entry point | — | no | 1 | with |
| tests/browser_round135_controls.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round136_stateful.py | unregistered entry point | — | no | 16 | with |
| tests/browser_round137_functions.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round138_i18n.py | unregistered entry point | — | no | 13 | with |
| tests/browser_round139_region_language.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round143_stability.py | unregistered entry point | — | no | 8 | main |
| tests/browser_round144_extended_stability.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round145_plot_geometry.py | unregistered entry point | — | no | 14 | with |
| tests/browser_round146_freehand_shapes.py | registered | browser-recent-freehand | no | 15 | with |
| tests/browser_round147_shape_interop.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round148_compact.py | unregistered entry point | — | no | 12 | with |
| tests/browser_round148_localization_audit.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round148_morphism_layout.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round149_inspector.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round150_size.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round151_predraw.py | unregistered entry point | — | no | 17 | with |
| tests/browser_round152_alignment.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round153_morphism.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round153_pairs.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round155_expression_alignment.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round156_plot_settings.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round158_point_labels.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round159_export_check_row.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round160_export_column_alignment.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round161_numeric_constants.py | unregistered entry point | — | no | 18 | with |
| tests/browser_round162_inline_coordinates.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round163_language_sweep.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round164_display_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round165_display_states.py | unregistered entry point | — | no | 12 | with |
| tests/browser_round166_plot_geometry_constants.py | unregistered entry point | — | no | 3 | main |
| tests/browser_round167_point_over_line.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round168_hover_drag.py | unregistered entry point | — | no | 10 | with |
| tests/browser_round169_polar_label.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round170_selection_preview.py | unregistered entry point | — | no | 13 | with |
| tests/browser_round171_background_transparency.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round172_universal_geometry_pick.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round173_phi.py | unregistered entry point | — | no | 3 | main |
| tests/browser_round174_i18n_runtime.py | registered | browser-runtime-localization | no | 5 | with |
| tests/browser_round175_ui_options_i18n.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round176_i18n_surface.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round177_properties_i18n.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round177_translation_closure.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round178_vector_order.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round179_gallery.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round180_tutorial_headers.py | registered | browser-tutorial-headers | no | 2 | main |
| tests/browser_round187_tikzcd_export.py | registered | browser-tikzcd-export | no | 3 | with |
| tests/browser_round19.py | unregistered entry point | — | no | 46 | main |
| tests/browser_round191_arrow_parity.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round192_compact_labels.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round193_label_clearance.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round194_interface.py | unregistered entry point | — | no | 15 | with |
| tests/browser_round195_fix_region.py | unregistered entry point | — | no | 18 | with |
| tests/browser_round196_layout_aware_tikz.py | registered | browser-tikzcd-layout | no | 7 | with |
| tests/browser_round198_extreme.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round198_reimport.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round199_imo_geometry.py | unregistered entry point | — | no | 17 | with |
| tests/browser_round200_runtime_translation.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round201_translation_completeness.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round202_resilience.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round204_dynamic_imo.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round204_real_origin.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round205_3d_performance.py | registered | browser-dense-preview-export | no | 15 | main |
| tests/browser_round20_compact.py | unregistered entry point | — | no | 23 | main |
| tests/browser_round212_exact_raster.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round212_implicit_scheduler.py | registered | browser-dense-raster-roundtrip | no | 9 | with |
| tests/browser_round213_scheduler.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round216_camera_benchmark.py | unregistered entry point | — | no | 1 | with |
| tests/browser_round217_performance_fixture.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round218_paint_diagnostic.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round219_responsiveness.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round21_selection.py | unregistered entry point | — | no | 44 | main |
| tests/browser_round220_stage_diagnostic.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round222_final_comparison.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round224_cross_mode_isolation.py | unregistered entry point | — | no | 20 | main |
| tests/browser_round226_slider_algebra.py | unregistered entry point | — | no | 15 | main |
| tests/browser_round227_programmable_geometry.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round228_algebra_ui.py | unregistered entry point | — | no | 25 | main |
| tests/browser_round229_properties.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round22_docked_ui.py | unregistered entry point | — | no | 33 | main |
| tests/browser_round230_formula_consistency.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round231_slider_compact.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round232_parity.py | unregistered entry point | — | no | 19 | main |
| tests/browser_round233_slider_position.py | unregistered entry point | — | no | 9 | main |
| tests/browser_round234_slider_playback.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round235_slider_layout_snap.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round236_algebra_rows.py | unregistered entry point | — | no | 18 | main |
| tests/browser_round237_unified_objects.py | unregistered entry point | — | no | 25 | main |
| tests/browser_round238_unified_algebra.py | unregistered entry point | — | no | 9 | main |
| tests/browser_round239_slider_checkbox_alignment.py | unregistered entry point | — | no | 7 | main |
| tests/browser_round23_geometry.py | unregistered entry point | — | no | 38 | main |
| tests/browser_round240_algebra_parity.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round242_input_parity.py | unregistered entry point | — | no | 11 | main |
| tests/browser_round243_glyph_toggle.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round245_slider_guide.py | unregistered entry point | — | no | 11 | main |
| tests/browser_round246_input_assist.py | registered | browser-recent-input-assist | no | 17 | main |
| tests/browser_round247_smart_input_parity.py | unregistered entry point | — | no | 12 | with |
| tests/browser_round248_editor.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round249_input_parity.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round24_ellipse_ui.py | registered | browser-ellipse-ui | no | 30 | main |
| tests/browser_round250_dropdown_visual_parity.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round250_editor_interactions.py | unregistered entry point | — | no | 15 | with |
| tests/browser_round250_final_stabilization.py | unregistered entry point | — | no | 10 | with |
| tests/browser_round250_suggestion_typography.py | registered | browser-suggestion-typography | yes | 10 | with |
| tests/browser_round251_construction_properties.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round252_semantic_properties.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round253_expression_rename.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round256_expression_order.py | unregistered entry point | — | yes | 3 | with |
| tests/browser_round257_slider_expression.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round258_programmatic_geometry.py | registered | browser-programmatic-geometry | no | 6 | with |
| tests/browser_round259_coordinate_expression.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round259_field_synchronization.py | registered | browser-field-sync | no | 7 | with |
| tests/browser_round25_dynamic_lines.py | unregistered entry point | — | no | 23 | main |
| tests/browser_round261_concurrent_sliders.py | registered | browser-concurrent-sliders | no | 20 | main |
| tests/browser_round262_lock_sync.py | registered | browser-dependency-locks | no | 13 | main |
| tests/browser_round263_translation.py | registered | browser-translation | no | 6 | with |
| tests/browser_round264_slider_construction.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round265_function_slider.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round266_plot_slider_selection.py | unregistered entry point | — | no | 16 | with |
| tests/browser_round267_plot_styles.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round267_style_guide.py | unregistered entry point | — | no | 18 | with |
| tests/browser_round268_closed_fill.py | registered | browser-r268-closed-fill | yes | 8 | with |
| tests/browser_round269_slider_edit_playback.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round26_closure_circle.py | unregistered entry point | — | no | 27 | main |
| tests/browser_round270_fill_defaults.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round274_selected_fill.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round275_precision.py | unregistered entry point | — | no | 20 | with |
| tests/browser_round276_alignment.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round278_numeric_parity.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round279_field_sync.py | registered | browser-recent-field-sync | no | 7 | with |
| tests/browser_round27_ui_snap_circles.py | unregistered entry point | — | no | 27 | main |
| tests/browser_round280_implicit_lattice_zero.py | registered | browser-implicit-lattice | no | 6 | main |
| tests/browser_round281_complex_implicit.py | registered | browser-complex-implicit | no | 4 | main |
| tests/browser_round284_small_faces.py | registered | browser-implicit-topology | no | 5 | main |
| tests/browser_round285_geometry_atlas.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round286_atlas_interactions.py | registered | browser-atlas | no | 32 | main |
| tests/browser_round287_atlas_export_fidelity.py | registered | browser-atlas-fidelity | no | 3 | main |
| tests/browser_round288_atlas_extended_soak.py | registered | browser-atlas-extended-soak | no | 8 | main |
| tests/browser_round289_unnamed_2d_constructor.py | registered | browser-unnamed-point-compat | no | 12 | main |
| tests/browser_round28_quality.py | unregistered entry point | — | no | 18 | main |
| tests/browser_round290_algebra_unnamed_matrix.py | registered | browser-unnamed-algebra | no | 11 | main |
| tests/browser_round292_transform_object_matrix.py | registered | browser-transform-objects | no | 5 | main |
| tests/browser_round293_object_clipboard.py | registered | browser-shortcuts | no | 16 | main |
| tests/browser_round294_clipboard_polish.py | registered | browser-paste | no | 12 | main |
| tests/browser_round295_editing_consistency.py | registered | browser-editing-history | no | 16 | main |
| tests/browser_round29_diagram.py | unregistered entry point | — | no | 39 | main |
| tests/browser_round30_ui_diagram.py | unregistered entry point | — | no | 19 | main |
| tests/browser_round31_label_hook.py | unregistered entry point | — | no | 18 | main |
| tests/browser_round32_dynamic_label.py | unregistered entry point | — | no | 29 | main |
| tests/browser_round334_camera_clipping.py | registered | browser-camera-clipping | no | 3 | with |
| tests/browser_round335_trash_dependencies.py | registered | browser-trash-dependencies | no | 11 | main |
| tests/browser_round339_auto_orbit.py | registered | browser-auto-orbit | no | 38 | with |
| tests/browser_round33_visual_dependency.py | registered | browser-visual-dependency | yes | 29 | main |
| tests/browser_round345_footer_center.py | registered | browser-footer-center | no | 2 | with |
| tests/browser_round34_arrows_shortcuts_dense.py | unregistered entry point | — | no | 30 | main |
| tests/browser_round35_oblique_geometry.py | registered | browser-oblique-geometry | no | 30 | main |
| tests/browser_round36_complex_plot.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round36_plotting.py | unregistered entry point | — | no | 33 | main |
| tests/browser_round37_icons_colors.py | unregistered entry point | — | no | 11 | main |
| tests/browser_round38_plot_fields.py | unregistered entry point | — | no | 28 | main |
| tests/browser_round38_stress.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round39_3d.py | unregistered entry point | — | no | 25 | main |
| tests/browser_round401_pinch.py | unregistered entry point | — | no | 9 | main |
| tests/browser_round403_responsive.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round404_gesture_lifecycle.py | registered | browser-tablet-gesture-lifecycle | no | 10 | main |
| tests/browser_round405_touch_controls.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round406_mobile_exports.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round409_vector_tips.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round40_2d_backdrop.py | unregistered entry point | — | no | 4 | main |
| tests/browser_round40_3d_domain.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round411_shape_glyphs.py | unregistered needs review | — | no | 1 | review |
| tests/browser_round412_surface_shading.py | unregistered entry point | — | no | 37 | main |
| tests/browser_round413_background.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round414_background_matrix.py | unregistered entry point | — | no | 11 | main |
| tests/browser_round41_3d_pipeline.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round420_cube_label.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round421_closed_spline_glyph.py | unregistered needs review | — | no | 1 | review |
| tests/browser_round422_polyline_glyph.py | unregistered needs review | — | no | 1 | review |
| tests/browser_round426_slider_glyph.py | unregistered needs review | — | no | 3 | review |
| tests/browser_round427_angle_glyph.py | unregistered needs review | — | no | 5 | review |
| tests/browser_round428_mobile_layout.py | registered | browser-responsive-planar / browser-responsive-spatial | no | 19 | main |
| tests/browser_round429_mobile_edges.py | registered | browser-responsive-modals | no | 6 | main |
| tests/browser_round42_http_startup.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round42_multisurface.py | unregistered entry point | — | no | 26 | main |
| tests/browser_round431_glyphs.py | unregistered needs review | — | no | 5 | review |
| tests/browser_round432_export_guides.py | registered | browser-export-guides | no | 9 | main |
| tests/browser_round433_labels.py | registered | browser-planar-label-fidelity | no | 20 | with |
| tests/browser_round434_cache.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round435_labels.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round438_math_cache.py | unregistered entry point | — | no | 0 | with |
| tests/browser_round439_sustained.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round43_temp3_3d.py | unregistered entry point | — | no | 36 | main |
| tests/browser_round440_layout.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round443_guides.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round44_diagram_layout.py | unregistered entry point | — | no | 36 | main |
| tests/browser_round459_export_memory.py | unregistered entry point | — | no | 2 | main |
| tests/browser_round45_3d_interaction.py | registered | browser-orbit-detail | no | 24 | main |
| tests/browser_round45_3d_trash_storage.py | registered | browser-history-trash | no | 11 | main |
| tests/browser_round462_construction.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round466_overlap_drag.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round468_touch_overlap.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round46_color_layout.py | unregistered entry point | — | no | 29 | main |
| tests/browser_round470_mobile_workflow.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round472_473_mobile_selection.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round476_477_mobile_input.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round478_479_mobile_slider_orientation.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round47_implicit_detail.py | unregistered entry point | — | no | 3 | main |
| tests/browser_round47_order_geometry.py | unregistered entry point | — | no | 18 | main |
| tests/browser_round481_mobile_import.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round482_mobile_performance.py | unregistered entry point | — | no | 3 | with |
| tests/browser_round48_http_startup.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round48_lighting_layout.py | unregistered entry point | — | no | 21 | main |
| tests/browser_round49_layout_geometry.py | unregistered entry point | — | no | 31 | main |
| tests/browser_round509_current_contracts.py | unregistered entry point | — | no | 19 | main |
| tests/browser_round50_geometry.py | unregistered entry point | — | no | 8 | main |
| tests/browser_round512_http.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round51_temp4.py | unregistered entry point | — | no | 26 | main |
| tests/browser_round51b_geometry_sweep.py | unregistered entry point | — | no | 28 | main |
| tests/browser_round51c_subtle_geometry.py | unregistered entry point | — | no | 24 | main |
| tests/browser_round51e_panel_glyphs.py | unregistered entry point | — | no | 19 | main |
| tests/browser_round51f_exports_plotglyphs.py | registered | browser-supported-exports | no | 34 | main |
| tests/browser_round51h_derived_geometry.py | registered | browser-derived-geometry | no | 13 | main |
| tests/browser_round51i_glyph_geometry.py | unregistered entry point | — | no | 8 | main |
| tests/browser_round51j_glyph_geometry.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round51l_glyph_consistency.py | unregistered entry point | — | no | 9 | main |
| tests/browser_round51m_glyph_properties.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round51n_arc_style.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round51p_point_alignment.py | unregistered entry point | — | no | 5 | main |
| tests/browser_round51r_plot_consistency.py | unregistered entry point | — | no | 26 | main |
| tests/browser_round51s_axes.py | unregistered entry point | — | no | 12 | main |
| tests/browser_round51t_geometry.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round520_visibility.py | registered | browser-six-visible-plots | no | 12 | main |
| tests/browser_round524_spatial_points.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round525_spatial_linear.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round526_spatial_persistence.py | unregistered entry point | — | no | 16 | with |
| tests/browser_round527_spatial_preview.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round52_diagram.py | unregistered entry point | — | no | 6 | with |
| tests/browser_round52_routing.py | unregistered entry point | — | no | 10 | with |
| tests/browser_round530_midpoint.py | unregistered entry point | — | no | 9 | with |
| tests/browser_round534_spatial_properties.py | unregistered entry point | — | no | 10 | with |
| tests/browser_round537_spatial_style.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round540_spatial_touch.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round557_spatial_shapes.py | unregistered entry point | — | no | 13 | with |
| tests/browser_round560_spatial_fill.py | unregistered entry point | — | no | 16 | with |
| tests/browser_round573_spatial_constraints.py | registered | browser-r573 | yes | 10 | with |
| tests/browser_round576_spatial_constraint_surfaces.py | registered | browser-r576 | yes | 4 | with |
| tests/browser_round57_inversion_glyph.py | registered | browser-inversion-glyph | no | 8 | with |
| tests/browser_round585_spatial_relations.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round58_arrow_styles.py | unregistered entry point | — | no | 17 | with |
| tests/browser_round601_spatial_measurements.py | unregistered entry point | — | no | 10 | with |
| tests/browser_round60_freehand.py | unregistered entry point | — | no | 14 | with |
| tests/browser_round620_spatial_transforms.py | unregistered entry point | — | no | 8 | with |
| tests/browser_round62_plotting.py | unregistered entry point | — | no | 19 | main |
| tests/browser_round630_whole_transforms.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round63_headless_styles.py | unregistered entry point | — | no | 15 | with |
| tests/browser_round641_spatial_glyphs.py | unregistered entry point | — | no | 16 | with |
| tests/browser_round64_locus.py | unregistered entry point | — | no | 4 | main |
| tests/browser_round651_curved_sections.py | registered | browser-r651-sections | no | 13 | with |
| tests/browser_round653_spatial_typography.py | unregistered entry point | — | no | 5 | with |
| tests/browser_round654_spatial_overlap.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round655_spatial_face_picking.py | unregistered entry point | — | no | 4 | with |
| tests/browser_round656_spatial_snap.py | registered | browser-r656 | yes | 4 | with |
| tests/browser_round65_dilation_locus.py | unregistered entry point | — | no | 6 | main |
| tests/browser_round66_point_dependencies.py | unregistered entry point | — | no | 4 | main |
| tests/browser_round67_diagram_snap.py | unregistered entry point | — | no | 11 | with |
| tests/browser_round68_geometry_diagram_hierarchy.py | unregistered entry point | — | no | 17 | main |
| tests/browser_round692_spatial_expression.py | registered | browser-r692 | yes | 7 | with |
| tests/browser_round693_spatial_sliders.py | registered | browser-r693 | yes | 6 | with |
| tests/browser_round694_spatial_derived_input.py | registered | browser-r694 | yes | 9 | with |
| tests/browser_round698_spatial_input_layout.py | registered | browser-r698 | yes | 6 | with |
| tests/browser_round69_2d_sweep.py | registered | browser-legacy-2d-sweep | no | 11 | with |
| tests/browser_round706_spatial_clipboard.py | registered | browser-r706 | no | 9 | with |
| tests/browser_round70_3d_sweep.py | unregistered entry point | — | no | 16 | main |
| tests/browser_round711_project_switch.py | registered | browser-r711 | no | 3 | with |
| tests/browser_round71_2d_fit_selection.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round720_point_touch.py | registered | browser-r720 | no | 8 | with |
| tests/browser_round726_export_playback.py | registered | browser-r726 | no | 6 | with |
| tests/browser_round732_spatial_notation.py | registered | browser-r732 | yes | 5 | with |
| tests/browser_round735_spatial_properties.py | registered | browser-r735 | yes | 1 | with |
| tests/browser_round738_spatial_label_edges.py | registered | browser-r738 | yes | 5 | with |
| tests/browser_round73_analytic_intersections.py | unregistered entry point | — | no | 7 | main |
| tests/browser_round741_spatial_math_style.py | registered | browser-r741 | yes | 12 | with |
| tests/browser_round744_raster_typography.py | registered | browser-r744 | yes | 5 | with |
| tests/browser_round747_tutorial_examples.py | registered | browser-r747 | yes | 2 | with |
| tests/browser_round74_points_lines_repairs.py | unregistered entry point | — | no | 14 | main |
| tests/browser_round750_tutorial_navigation.py | registered | browser-r750 | yes | 5 | with |
| tests/browser_round756_spatial_sustained.py | registered | browser-r756-sustained | no | 5 | with |
| tests/browser_round75_priority_repairs.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round76_remaining_points_lines.py | registered | browser-point-lines | no | 13 | main |
| tests/browser_round798_portable_mobile.py | registered | browser-r798 | yes | 8 | with |
| tests/browser_round801_mobile_algebra.py | registered | browser-r801 | yes | 6 | with |
| tests/browser_round804_mobile_viewport.py | registered | browser-r804 | yes | 9 | with |
| tests/browser_round807_mobile_typography.py | registered | browser-r807 | yes | 8 | with |
| tests/browser_round810_mobile_workflow.py | registered | browser-r810 | yes | 12 | with |
| tests/browser_round813_mobile_export.py | registered | browser-r813 | yes | 9 | with |
| tests/browser_round825_settings_groups.py | registered | browser-settings-groups | yes | 12 | with |
| tests/browser_round826_solid_glyphs.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round827_glyph_settings.py | unregistered entry point | — | no | 7 | with |
| tests/browser_round827_property_audit.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round828_glyph_refinements.py | unregistered entry point | — | no | 2 | with |
| tests/browser_round829_spatial_properties.py | registered | browser-r829 | yes | 7 | with |
| tests/browser_round830_shared_properties.py | registered | browser-r830 | yes | 3 | with |
| tests/browser_round832_geometry_headings.py | registered | browser-r832 | yes | 1 | with |
| tests/browser_round834_spatial_latex.py | registered | browser-r834 | yes | 6 | with |
| tests/browser_round836_coordinate_contract.py | registered | browser-r836 | no | 11 | with |
| tests/browser_round837_shared_plot_appearance.py | registered | browser-r837 | no | 4 | with |
| tests/browser_round839_property_parity.py | registered | browser-r839 | yes | 8 | with |
| tests/browser_round841_unified_intersections.py | registered | browser-r841 | yes | 8 | with |
| tests/browser_round842_intersection_curves.py | registered | browser-r842 | yes | 7 | with |
| tests/browser_round843_mixed_intersections.py | registered | browser-r843 | yes | 8 | with |
| tests/browser_round848_measurement_labels.py | registered | browser-r848 | yes | 7 | with |
| tests/browser_round856_spatial_opacity.py | registered | browser-r856 | yes | 1 | with |
| tests/browser_round859_spatial_fill.py | registered | browser-r859 | yes | 10 | with |
| tests/browser_round861_spatial_styles.py | registered | browser-r861 | yes | 4 | with |
| tests/browser_round864_spatial_rigid_drag.py | registered | browser-r864 | yes | 13 | with |
| tests/browser_round867_spatial_management.py | registered | browser-r867 | yes | 18 | main |
| tests/browser_round868_spatial_group.py | registered | browser-r868 | yes | 12 | with |
| tests/browser_round870_bulk_styles.py | registered | browser-r870 | yes | 12 | with |
| tests/browser_round872_label_drag.py | registered | browser-r872 | yes | 5 | with |
| tests/browser_round874_spatial_marquee.py | registered | browser-r874 | yes | 5 | with |
| tests/browser_round882_settings_contract.py | registered | browser-r882 | yes | 19 | with |
| tests/browser_round883_slider_inspector.py | registered | browser-r883 | yes | 4 | with |
| tests/browser_round884_spatial_list.py | registered | browser-r884 | yes | 2 | with |
| tests/browser_round885_spatial_lifecycle.py | registered | browser-r885 | yes | 2 | with |
| tests/browser_round886_slider_completion.py | registered | browser-r886 | yes | 1 | with |
| tests/browser_round889_spatial_shortcuts.py | registered | browser-r889 | yes | 1 | with |
| tests/browser_round890_pointer_completion.py | registered | browser-r890 | yes | 5 | with |
| tests/browser_round891_touch_marquee.py | registered | browser-r891 | yes | 10 | with |
| tests/browser_round892_spatial_sections.py | registered | browser-r892 | yes | 18 | with |
| tests/browser_round893_inspector_layout.py | registered | browser-r893 | yes | 3 | with |
| tests/browser_round895_inspector_overflow.py | registered | browser-r895 | yes | 1 | with |
| tests/browser_round896_palette_symmetry.py | registered | browser-r896 | yes | 1 | with |
| tests/browser_round897_checkbox_alignment.py | registered | browser-r897 | yes | 4 | with |
| tests/browser_round898_spatial_basic.py | registered | browser-r898 | yes | 5 | with |
| tests/browser_round899_spatial_search.py | registered | browser-r899 | yes | 1 | with |
| tests/browser_round904_label_format.py | registered | browser-r904 | yes | 8 | with |
| tests/browser_round905_spatial_collision.py | registered | browser-r905 | yes | 6 | with |
| tests/browser_round908_label_orbit.py | registered | browser-r908 | yes | 2 | with |
| tests/browser_round916_chinese_ui.py | registered | browser-r916 | yes | 6 | with |
| tests/browser_round91_history.py | unregistered entry point | — | no | 8 | main |
| tests/browser_round925_locked_inspector.py | registered | browser-r925 | yes | 1 | with |
| tests/browser_round92_history.py | registered | browser-history | no | 14 | main |
| tests/browser_round933_mixed_selection.py | registered | browser-r933 | yes | 30 | main |
| tests/browser_round93_interaction.py | unregistered entry point | — | no | 13 | main |
| tests/browser_round94_pointer_multiselect.py | unregistered entry point | — | no | 10 | main |
| tests/browser_round95_touch_marquee.py | unregistered entry point | — | no | 9 | main |
| tests/browser_selection_lock_safety.py | registered | browser-selection-lock-safety | yes | 42 | main |
| tests/browser_shared_toolbar_typography.py | registered | browser-shared-toolbar-typography | yes | 6 | with |
| tests/browser_shared_ui_typography.py | registered | browser-shared-ui-typography | yes | 24 | with |
| tests/browser_site_home.py | unregistered entry point | — | no | 19 | main |
| tests/browser_smoke.py | registered | browser-startup | no | 32 | main |
| tests/browser_spatial_camera_controls_audit.py | unregistered entry point | — | no | 8 | with |
| tests/browser_spatial_clipping_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_spatial_dense_benchmark.py | unregistered entry point | — | no | 5 | with |
| tests/browser_spatial_draft_edit_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_spatial_export_matrix_audit.py | registered | browser-spatial-export-matrix | no | 10 | with |
| tests/browser_spatial_fill_order_audit.py | unregistered entry point | — | no | 3 | with |
| tests/browser_spatial_frame_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_spatial_frame_continuity.py | unregistered entry point | — | no | 11 | with |
| tests/browser_spatial_glyph_clearance_audit.py | unregistered entry point | — | no | 2 | with |
| tests/browser_spatial_history_audit.py | registered | browser-spatial-mouse-history | no | 8 | with |
| tests/browser_spatial_interrupt_audit.py | unregistered entry point | — | no | 7 | with |
| tests/browser_spatial_mobile_controls_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_spatial_mutation_interrupt_audit.py | unregistered entry point | — | no | 4 | with |
| tests/browser_spatial_pure_frame_audit.py | unregistered entry point | — | no | 7 | with |
| tests/browser_spatial_rollback_audit.py | unregistered entry point | — | no | 6 | with |
| tests/browser_spatial_save_interrupt_audit.py | unregistered entry point | — | no | 6 | with |
| tests/browser_spatial_selection_offset_audit.py | unregistered entry point | — | no | 3 | with |
| tests/browser_spatial_touch_history_audit.py | registered | browser-spatial-native-touch-history | no | 7 | with |
| tests/browser_spatial_transform_appearance.py | registered | browser-spatial-transform-appearance | yes | 9 | with |
| tests/browser_spatial_typography_audit.py | unregistered entry point | — | no | 5 | with |
| tests/browser_storage.py | unregistered entry point | — | no | 9 | main |
| tests/browser_style_grid_current.py | unregistered entry point | — | no | 34 | main |
| tests/browser_theme_tutorial_round17.py | unregistered entry point | — | no | 8 | main |
| tests/browser_tool_palette_current.py | unregistered entry point | — | no | 35 | main |
| tests/browser_toolbar_shell_matrix.py | registered | browser-toolbar-shell-matrix | yes | 3 | with |
| tests/browser_touch_current.py | unregistered entry point | — | no | 0 | main |
| tests/browser_transparent_plot_budget.py | registered | browser-transparent-plot-budget | yes | 7 | with |
| tests/browser_trash_entry_identity.py | registered | browser-trash-entry-identity | yes | 14 | main |
| tests/browser_ui_refinements_round17.py | unregistered entry point | — | no | 20 | main |

## Automatically discovered Node modules

- tests/clipboard_deep_dependencies.test.mjs
- tests/cut02.test.mjs
- tests/cut03.test.mjs
- tests/cut04.test.mjs
- tests/cut05.test.mjs
- tests/cut06.test.mjs
- tests/cut07.test.mjs
- tests/cut08.test.mjs
- tests/cut09.test.mjs
- tests/cut10.test.mjs
- tests/cut11.test.mjs
- tests/cut12.test.mjs
- tests/cut13.test.mjs
- tests/cut15.test.mjs
- tests/cut16.test.mjs
- tests/cut17.test.mjs
- tests/cut18.test.mjs
- tests/cut19.test.mjs
- tests/cut20.test.mjs
- tests/cut21.test.mjs
- tests/cut22.test.mjs
- tests/cut23.test.mjs
- tests/cut24.test.mjs
- tests/cut25.test.mjs
- tests/dependency_graph.test.mjs
- tests/document_history.test.mjs
- tests/ellipse_micro_area.test.mjs
- tests/extended.test.mjs
- tests/floating_panels.test.mjs
- tests/freehand_attachment_round18.test.mjs
- tests/freehand_deep_stroke_debug.test.mjs
- tests/implicit_color_range.test.mjs
- tests/input_assist_quoted_autopair.test.mjs
- tests/latex_i18n.test.mjs
- tests/model.test.mjs
- tests/module_exports_integrity.test.mjs
- tests/naming_current.test.mjs
- tests/panel_sizes.test.mjs
- tests/plot_capabilities.test.mjs
- tests/polygon_area_large_bounds.test.mjs
- tests/properties_layout.test.mjs
- tests/property_controls.test.mjs
- tests/recovery385_arithmetic_cache.test.mjs
- tests/render_cache_contract.test.mjs
- tests/render_visibility_and_label_metrics.test.mjs
- tests/repair_boot_freehand.test.mjs
- tests/round112_verification_gate.test.mjs
- tests/round114_cached_sampling.test.mjs
- tests/round115_implicit_pruning.test.mjs
- tests/round116_implicit_fast_reject.test.mjs
- tests/round118_gpu_expression.test.mjs
- tests/round119_gpu_probe.test.mjs
- tests/round120_gpu_numeric_edge.test.mjs
- tests/round121_gpu_numeric_hardening.test.mjs
- tests/round122_gpu_batch.test.mjs
- tests/round123_streamed_3d_mesh.test.mjs
- tests/round124_tangent_circle_glyph_scale.test.mjs
- tests/round125_scheduling_reliability.test.mjs
- tests/round126_high_resolution.test.mjs
- tests/round130_strict_region.test.mjs
- tests/round133_thresholds.test.mjs
- tests/round137_math_functions.test.mjs
- tests/round145_plot_semantics.test.mjs
- tests/round146_freehand_shapes.test.mjs
- tests/round147_shape_interop.test.mjs
- tests/round166_plot_geometry_constants.test.mjs
- tests/round172_geometry_picking.test.mjs
- tests/round173_phi_graphing_audit.test.mjs
- tests/round174_runtime_i18n.test.mjs
- tests/round175_ui_options_i18n.test.mjs
- tests/round176_implicit_mesh_holes.test.mjs
- tests/round177_i18n_coverage.test.mjs
- tests/round179_gallery.test.mjs
- tests/round181_tutorial_no_gallery.test.mjs
- tests/round183_tutorial_navigation.test.mjs
- tests/round184_export_scope.test.mjs
- tests/round185_cleanup.test.mjs
- tests/round186_maintenance.test.mjs
- tests/round187_tikzcd_arrow_coverage.test.mjs
- tests/round192_compact_labels.test.mjs
- tests/round193_label_clearance.test.mjs
- tests/round195_fix_region.test.mjs
- tests/round196_layout_aware_tikz.test.mjs
- tests/round198_extreme_plot_geometry.test.mjs
- tests/round199_imo_geometry.test.mjs
- tests/round19_focal_snap.test.mjs
- tests/round200_runtime_translation.test.mjs
- tests/round201_translation_completeness.test.mjs
- tests/round202_storage_readback.test.mjs
- tests/round204_dynamic_imo.test.mjs
- tests/round205_projection_parity.test.mjs
- tests/round206_implicit_parity.test.mjs
- tests/round207_implicit_assembly.test.mjs
- tests/round208_implicit_refinement.test.mjs
- tests/round209_3d_evaluation_fidelity.test.mjs
- tests/round210_projection_closeout.test.mjs
- tests/round21_selection.test.mjs
- tests/round221_cooperative_depth_sort.test.mjs
- tests/round226_algebra.test.mjs
- tests/round227_programmable_geometry.test.mjs
- tests/round22_docked_smoothing.test.mjs
- tests/round230_formula_consistency.test.mjs
- tests/round232_named_constructions.test.mjs
- tests/round234_slider_playback.test.mjs
- tests/round238_algebra_extensibility.test.mjs
- tests/round23_geometry.test.mjs
- tests/round243_algebra_consistency.test.mjs
- tests/round246_input_assist.test.mjs
- tests/round248_editor.test.mjs
- tests/round249_input_parity.test.mjs
- tests/round24_ellipse_ui.test.mjs
- tests/round250_final_stabilization.test.mjs
- tests/round251_construction_expression.test.mjs
- tests/round252_semantic_coverage.test.mjs
- tests/round254_algebra_integration.test.mjs
- tests/round255_name_free_expression.test.mjs
- tests/round258_programmatic_geometry.test.mjs
- tests/round25_dynamic_lines.test.mjs
- tests/round263_translation_regression.test.mjs
- tests/round264_slider_construction.test.mjs
- tests/round265_function_slider.test.mjs
- tests/round266_plot_slider_parity.test.mjs
- tests/round267_geometry_appearance.test.mjs
- tests/round268_closed_fill.test.mjs
- tests/round26_freehand_circle_intersections.test.mjs
- tests/round270_fill_defaults.test.mjs
- tests/round271_partial_style.test.mjs
- tests/round275_display_precision.test.mjs
- tests/round278_display_precision_parity.test.mjs
- tests/round27_snapping_circle_circle.test.mjs
- tests/round280_implicit_lattice_zero.test.mjs
- tests/round281_complex_implicit_mesh.test.mjs
- tests/round284_scale_aware_implicit_faces.test.mjs
- tests/round287_atlas_mathematical_consistency.test.mjs
- tests/round289_unnamed_2d_constructor.test.mjs
- tests/round28_polygons_snap.test.mjs
- tests/round290_algebra_unnamed_matrix.test.mjs
- tests/round292_transform_object_matrix.test.mjs
- tests/round293_object_clipboard.test.mjs
- tests/round294_clipboard_polish.test.mjs
- tests/round29_diagram_quality.test.mjs
- tests/round30_ui_diagram.test.mjs
- tests/round32_dynamic_sides.test.mjs
- tests/round334_camera_clipping.test.mjs
- tests/round33_style_dependency.test.mjs
- tests/round34_arrows_shortcuts_stress.test.mjs
- tests/round35_oblique_geometry.test.mjs
- tests/round36_plot_modes.test.mjs
- tests/round37_icons_palette.test.mjs
- tests/round386_complex_stability.test.mjs
- tests/round387_recovery.test.mjs
- tests/round38_plot_fields.test.mjs
- tests/round395_sampling_recovery.test.mjs
- tests/round399_surface_contrast.test.mjs
- tests/round39_3d_cpu.test.mjs
- tests/round40_complex_3d.test.mjs
- tests/round410_field_tips.test.mjs
- tests/round411_shape_glyphs.test.mjs
- tests/round417_mesh.test.mjs
- tests/round41_3d_pipeline.test.mjs
- tests/round421_closed_spline_glyph.test.mjs
- tests/round422_polyline_glyph.test.mjs
- tests/round423_fixed_angle_glyph.test.mjs
- tests/round424_morphism_glyph.test.mjs
- tests/round425_locus_glyph.test.mjs
- tests/round426_slider_glyph.test.mjs
- tests/round42_multisurface.test.mjs
- tests/round431_glyphs.test.mjs
- tests/round43_3d_regression.test.mjs
- tests/round447_algebra_tokens.test.mjs
- tests/round44_diagram_styles.test.mjs
- tests/round45_3d_orbit.test.mjs
- tests/round46_color_layout.test.mjs
- tests/round47_implicit_reorder_geometry.test.mjs
- tests/round48_lighting_vector_width.test.mjs
- tests/round49_foot_style.test.mjs
- tests/round50_geometry.test.mjs
- tests/round51_measurements.test.mjs
- tests/round51b_circle_inversion.test.mjs
- tests/round51c_geometry_legacy.test.mjs
- tests/round51e_panel_glyphs.test.mjs
- tests/round51f_exports_glyphs.test.mjs
- tests/round51h_geometry_roles.test.mjs
- tests/round51s_axes.test.mjs
- tests/round51t_geometry_consistency.test.mjs
- tests/round522_geometry3d_model.test.mjs
- tests/round523_geometry3d_plane.test.mjs
- tests/round525_spatial_linear.test.mjs
- tests/round52_diagram.test.mjs
- tests/round53_startup_entry.test.mjs
- tests/round546_spatial_constructions.test.mjs
- tests/round54_module_graph.test.mjs
- tests/round552_spatial_paths.test.mjs
- tests/round55_geometry_contract.test.mjs
- tests/round561_sphere_silhouette.test.mjs
- tests/round562_spatial_depth.test.mjs
- tests/round568_spatial_constraints.test.mjs
- tests/round569_spatial_constraint_model.test.mjs
- tests/round56_direct_only.test.mjs
- tests/round572_spatial_pointer_constraints.test.mjs
- tests/round575_spatial_constraint_interiors.test.mjs
- tests/round579_spatial_relations.test.mjs
- tests/round57_inversion_glyph.test.mjs
- tests/round580_spatial_relation_model.test.mjs
- tests/round58_diagram_arrow_styles.test.mjs
- tests/round590_spatial_curved_intersections.test.mjs
- tests/round592_spatial_intersection_model.test.mjs
- tests/round59_geometry_diagram_audit.test.mjs
- tests/round601_spatial_measurements.test.mjs
- tests/round60_freehand_heads.test.mjs
- tests/round610_spatial_transforms.test.mjs
- tests/round61_morphism_tikz.test.mjs
- tests/round620_spatial_interactive_candidates.test.mjs
- tests/round62_plotting_audit.test.mjs
- tests/round630_spatial_whole_transforms.test.mjs
- tests/round632_spatial_derived_transforms.test.mjs
- tests/round63_headless_styles.test.mjs
- tests/round642_spatial_new_relations.test.mjs
- tests/round644_spatial_extended_model.test.mjs
- tests/round646_spatial_solids.test.mjs
- tests/round647_spatial_solid_model.test.mjs
- tests/round648_curved_solids.test.mjs
- tests/round649_reference_measurements.test.mjs
- tests/round650_spatial_operations.test.mjs
- tests/round651_curved_sections.test.mjs
- tests/round652_spatial_historical.test.mjs
- tests/round655_spatial_face_picking.test.mjs
- tests/round658_spatial_lifecycle.test.mjs
- tests/round66_point_roles.test.mjs
- tests/round68_geometry_diagram_hierarchy.test.mjs
- tests/round691_spatial_input.test.mjs
- tests/round692_spatial_expression_edit.test.mjs
- tests/round693_spatial_sliders.test.mjs
- tests/round694_spatial_derived_input.test.mjs
- tests/round695_spatial_transform_input.test.mjs
- tests/round696_spatial_transform_parameters.test.mjs
- tests/round697_spatial_clipboard.test.mjs
- tests/round698_spatial_assistance.test.mjs
- tests/round69_2d_sweep.test.mjs
- tests/round702_spatial_input_contract.test.mjs
- tests/round705_scalar_atomicity.test.mjs
- tests/round70_3d_sweep.test.mjs
- tests/round714_spatial_stability.test.mjs
- tests/round717_curved_section_precision.test.mjs
- tests/round71_2d_view_selection.test.mjs
- tests/round73_analytic_intersections.test.mjs
- tests/round747_tutorial_spatial.test.mjs
- tests/round74_points_lines_repairs.test.mjs
- tests/round750_tutorial_planar.test.mjs
- tests/round753_elliptical_section.test.mjs
- tests/round75_priority_repairs.test.mjs
- tests/round76_remaining_points_lines.test.mjs
- tests/round78_circle_intersections.test.mjs
- tests/round79_circle_scale_collinearity.test.mjs
- tests/round80_hyperbola_construction.test.mjs
- tests/round82_cross_section_repairs.test.mjs
- tests/round833_spatial_labels.test.mjs
- tests/round83_intersection_repairs.test.mjs
- tests/round840_intersection_dispatch.test.mjs
- tests/round84_intersection_boundary.test.mjs
- tests/round859_spatial_fill.test.mjs
- tests/round85_precision_repairs.test.mjs
- tests/round861_spatial_styles.test.mjs
- tests/round863_spatial_interaction.test.mjs
- tests/round86_verification_framework.test.mjs
- tests/round875_spatial_snap.test.mjs
- tests/round87_degenerate_shapes.test.mjs
- tests/round881_spatial_presentation.test.mjs
- tests/diagram_cache_checkpoint46.test.mjs
- tests/round888_cross_dimension_dependencies.test.mjs
- tests/round889_spatial_shortcuts.test.mjs
- tests/round905_label_layout.test.mjs
- tests/seeded_fixture_replay.test.mjs
- tests/spatial_frame_continuity.test.mjs
- tests/spatial_incidence_reaudit.test.mjs
- tests/spatial_lifecycle_audit.test.mjs
- tests/spatial_numerical_recovery.test.mjs
- tests/spatial_projected_curve_audit.test.mjs
- tests/spatial_resolution_cache_audit.test.mjs
- tests/spatial_scale_clipping_invariants.test.mjs
- tests/spatial_schema_contract.test.mjs
- tests/spatial_transform_appearance.test.mjs
- tests/stage8_orientation.test.mjs
- tests/ui_drawing.test.mjs

- tests/checkpoint49_language_reference.test.mjs
- tests/large_scene_checkpoint41.test.mjs


CP105 inventory: 464 browser-prefixed files; 143 distinct registered browser scripts, 144 registered browser workflows, 80 portable workflows; 297 Node test modules. New registrations browser-planar-label-fidelity and browser-spatial-export-matrix passed through the gate. Historical table counts above retain their original checkpoint scope.

CP111: two additional Chromium-only workflows registered and passed.

CP114: registered browser-export-resource-lifecycle (Chromium-only gate); directly executed and passed.

CP117: registered browser-import-adversarial-checkpoint117; direct Chromium execution passed. Actual browser_cut09_multitab exit 2 (administrator policy).

CP138 incremental reconciliation: R212 and R520 registered and executed; historical inventory header above predates subsequent registrations.

CP142–144: planar 10,000-object capacity and safe-ID preflight prevent partial polygon/derived-side mutation; exact boundary and transactional rejection verified. Maximum 1,000-object spatial scene validated against independent uncached recomputation with 20 parameters; actual Chromium 144 five live sliders, 750 rendered points, 250 segments, exact undo/redo passed. Targeted Node 19/19; JS 60/60; Python 492/492; gate 36/36. New browser regression registered for portable matrix (Firefox/WebKit not run). Cumulative Node run interrupted without final summary. 10B complete at supported local capacity scope; 29 complete, 29 partial, 2 pending. Cross-engine and extended endurance remain separate.

CP154–156: 46/46 targeted Node tests and six actual Chromium 144 workflows passed: new planar current General intersection tool, two analytic circle-circle roots, cancellation, circle-constrained point drag to a distinct target, exact undo/redo; spatial constrained segment drag/parameter edit/reopen, plane/circle/sphere constrained creation, three-plane snap/preview equality, rigid movement with direct/inherited lock protection, planar gesture history. New portable workflow registered; gate self-tests 36/36, JS 60/60, Python 493/493. 07A and 07B COMPLETE at supported local interaction scope with earlier constraint-family/scale evidence. Historical Round27 combined layout/translation/export workflow not rerun in full; current interaction portion has a separate modern regression, layout evidence remains under 02/12. Other engines and physical device scope remains 08/12. No production code changes. 33 complete, 25 partial, 2 pending.

CP169–171: actual Chromium 144 inspector edits and rendered SVG opacity .4/0/restoration for all 45 planar object types, 10 point-role style families (cross/empty/restoration), 30 standard line-pattern families, 33 width controls, 44 enabled solid-color controls and eight fillable representatives; four stroked plot modes separately passed R267. Offscreen atlas objects brought into view using normal zoom; vector field width comparison uses .2 and 7 to account for existing screen-space arrow-length cap. Existing CP159–168 planar/spatial appearance, special freehand/morphism roles, plot mode and closed-shape regressions retained. Targeted Node 9/9, two Chromium workflows, JS 60/60, Python 494/494, gate self-tests 36/36. Registered new portable planar appearance workflow: 86 workflows, 172 additional engine executions not yet run. No production changes. 03C COMPLETE at supported local rendered family/appearance-control scope; cross-engine and broader 03A operation coverage separate. 36 complete, 22 partial, 2 pending.

CP172–174: 49/49 spatial family representatives resolved, six transform operations each (294 cases: 252 accepted, 42 intentionally unsupported); checked persistent reference order, retained type or transformed-point role, analytic translation/dilation coordinates where applicable, and radius/length/area/volume scaling. 45/45 planar types retain their resolved point/line/circle role through JSON validation/reload, alongside existing affine/inversion and dependent-role regressions. 49/49 targeted Node tests, four Chromium workflows (R292, R630, R694, spatial transform appearance). Historical R630 first failed at measurement selection using stale pre-edit screen coordinates; actual current rendered line coordinates transformed to client space preserve real click and label-picking assertions, parameter edit/history, save/reopen and SVG. R630 registered portable, 87 workflows/174 additional engine executions unrun. JS 60/60, Python 494/494, gate self-tests 36/36. No production changes. 03A COMPLETE at local supported family/role and transformation capability scope, broader numerical correctness and cross-engine evidence separate. 37 complete, 21 partial, 2 pending.

CP184–186: planar programmable undefined-state recovery implemented using explicit null coordinate/measurement caches, strict formula and graph validation, dependent geometry suppression, recovery, history, clipboard, restoration, shared dimensional sliders, and bilingual tutorial. Strict legacy model recalculation remains default; editor opts into recovery. Full Node 1439/1439 across 309 modules, targeted 192/192, five current Chromium workflows, JS 60/60, Python 495/495, gate self-tests 36/36. New portable workflow registered; Firefox/WebKit not executed. 05B COMPLETE at supported local scope. 41 complete, 17 partial, 2 pending.
