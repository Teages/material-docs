/**
 * Design page → vendored source files. Paths are relative to
 * `skills/material-implementation/source/` and may use `*` within one segment.
 *
 * The generated index walks `meta/pages.json` in catalog order, so a slug here
 * that the mirror no longer emits fails the build instead of silently rotting.
 * A pattern that matches nothing is an upstream rename: fix it, do not delete it.
 */
export const SOURCE_FILES: Record<string, string[]> = {
  'components/all-buttons': [
    'androidx-material3/Button.kt',
    'androidx-material3/ButtonGroup.kt',
    'androidx-material3/SplitButton.kt',
    'androidx-material3/ToggleButton.kt',
    'androidx-material3/tokens/Button*Tokens.kt',
  ],
  'components/buttons': [
    'androidx-material3/Button.kt',
    'androidx-material3/tokens/BaselineButtonTokens.kt',
    'androidx-material3/tokens/ElevatedButtonTokens.kt',
    'androidx-material3/tokens/FilledButtonTokens.kt',
    'androidx-material3/tokens/FilledTonalButtonTokens.kt',
    'androidx-material3/tokens/OutlinedButtonTokens.kt',
    'androidx-material3/tokens/TextButtonTokens.kt',
  ],
  'components/button-groups': [
    'androidx-material3/ButtonGroup.kt',
    'androidx-material3/tokens/StandardButtonGroupSmallTokens.kt',
    'androidx-material3/tokens/ConnectedButtonGroupSmallTokens.kt',
  ],
  'components/floating-action-button': [
    'androidx-material3/FloatingActionButton.kt',
    'androidx-material3/tokens/Fab*Tokens.kt',
  ],
  'components/extended-fab': [
    'androidx-material3/FloatingActionButton.kt',
    'androidx-material3/tokens/ExtendedFab*Tokens.kt',
  ],
  'components/fab-menu': [
    'androidx-material3/FloatingActionButtonMenu.kt',
    'androidx-material3/tokens/FabMenu*Tokens.kt',
  ],
  'components/icon-buttons': [
    'androidx-material3/IconButton.kt',
    'androidx-material3/IconButtonDefaults.kt',
    'androidx-material3/tokens/*IconButton*Tokens.kt',
  ],
  'components/segmented-buttons': [
    'androidx-material3/SegmentedButton.kt',
    'androidx-material3/ButtonGroup.kt',
    'androidx-material3/tokens/OutlinedSegmentedButtonTokens.kt',
  ],
  'components/split-button': [
    'androidx-material3/SplitButton.kt',
    'androidx-material3/ButtonGroup.kt',
    'androidx-material3/tokens/SplitButton*Tokens.kt',
  ],
  'components/toolbars': [
    'androidx-material3/FloatingToolbar.kt',
    'androidx-material3/tokens/*Toolbar*Tokens.kt',
  ],
  'components/bottom-sheets': [
    'androidx-material3/BottomSheet.kt',
    'androidx-material3/ModalBottomSheet.kt',
    'androidx-material3/BottomSheetScaffold.kt',
    'androidx-material3/SheetDefaults.kt',
    'androidx-material3/tokens/SheetBottomTokens.kt',
  ],
  'components/cards': [
    'androidx-material3/Card.kt',
    'androidx-material3/tokens/*CardTokens.kt',
  ],
  'components/carousel': [
    'androidx-material3/carousel/*.kt',
  ],
  'components/chips': [
    'androidx-material3/Chip.kt',
    'androidx-material3/tokens/ChipsTokens.kt',
    'androidx-material3/tokens/AssistChipTokens.kt',
    'androidx-material3/tokens/FilterChipTokens.kt',
    'androidx-material3/tokens/InputChipTokens.kt',
    'androidx-material3/tokens/SuggestionChipTokens.kt',
  ],
  'components/dialogs': [
    'androidx-material3/AlertDialog.kt',
    'androidx-material3/internal/BasicEdgeToEdgeDialog.kt',
    'androidx-material3/tokens/DialogTokens.kt',
  ],
  'components/divider': [
    'androidx-material3/Divider.kt',
    'androidx-material3/tokens/DividerTokens.kt',
  ],
  'components/menus': [
    'androidx-material3/Menu.kt',
    'androidx-material3/MenuDefaults.kt',
    'androidx-material3/ExposedDropdownMenu.kt',
    'androidx-material3/internal/MenuPosition.kt',
    'androidx-material3/tokens/MenuTokens.kt',
    'androidx-material3/tokens/StandardMenuTokens.kt',
    'androidx-material3/tokens/SegmentedMenuTokens.kt',
    'androidx-material3/tokens/VibrantMenuTokens.kt',
  ],
  'components/navigation-bar': [
    'androidx-material3/NavigationBar.kt',
    'androidx-material3/NavigationItem.kt',
    'androidx-material3/ShortNavigationBar.kt',
    'androidx-material3/FloatingNavigationBar.kt',
    'androidx-material3/tokens/NavigationBar*Tokens.kt',
  ],
  'components/navigation-drawer': [
    'androidx-material3/NavigationDrawer.kt',
    'androidx-material3/NavigationItem.kt',
    'androidx-material3/tokens/NavigationDrawerTokens.kt',
  ],
  'components/navigation-rail': [
    'androidx-material3/NavigationRail.kt',
    'androidx-material3/WideNavigationRail.kt',
    'androidx-material3/WideNavigationRailState.kt',
    'androidx-material3/NavigationItem.kt',
    'androidx-material3/tokens/NavigationRail*Tokens.kt',
  ],
  'components/loading-indicator': [
    'androidx-material3/LoadingIndicator.kt',
    'androidx-material3/tokens/LoadingIndicatorTokens.kt',
  ],
  'components/progress-indicators': [
    'androidx-material3/ProgressIndicator.kt',
    'androidx-material3/WavyProgressIndicator.kt',
    'androidx-material3/internal/*WavyProgressModifiers.kt',
    'androidx-material3/tokens/ProgressIndicatorTokens.kt',
    'androidx-material3/tokens/CircularProgressIndicatorTokens.kt',
    'androidx-material3/tokens/LinearProgressIndicatorTokens.kt',
  ],
  'components/radio-button': [
    'androidx-material3/RadioButton.kt',
    'androidx-material3/tokens/RadioButtonTokens.kt',
  ],
  'components/scroll-fields': [
    'androidx-material3/ScrollField.kt',
  ],
  'components/search': [
    'androidx-material3/SearchBar.kt',
    'androidx-material3/tokens/SearchBarTokens.kt',
    'androidx-material3/tokens/SearchViewTokens.kt',
  ],
  'components/side-sheets': [
    'androidx-material3/BottomSheet.kt',
    'androidx-material3/SheetDefaults.kt',
    'androidx-material3/tokens/SheetBottomTokens.kt',
  ],
  'components/sliders': [
    'androidx-material3/Slider.kt',
    'androidx-material3/tokens/SliderTokens.kt',
  ],
  'components/switch': [
    'androidx-material3/Switch.kt',
    'androidx-material3/tokens/SwitchTokens.kt',
  ],
  'components/text-fields': [
    'androidx-material3/TextField.kt',
    'androidx-material3/OutlinedTextField.kt',
    'androidx-material3/TextFieldDefaults.kt',
    'androidx-material3/SecureTextField.kt',
    'androidx-material3/internal/TextFieldImpl.kt',
    'androidx-material3/tokens/*TextFieldTokens.kt',
  ],
  'components/tooltips': [
    'androidx-material3/Tooltip.kt',
    'androidx-material3/internal/BasicTooltip.kt',
    'androidx-material3/tokens/PlainTooltipTokens.kt',
    'androidx-material3/tokens/RichTooltipTokens.kt',
  ],
  'components/app-bars': [
    'androidx-material3/AppBar.kt',
    'androidx-material3/AppBarDsl.kt',
    'androidx-material3/AppBarRow.kt',
    'androidx-material3/AppBarColumn.kt',
    'androidx-material3/tokens/AppBar*Tokens.kt',
  ],
  'components/lists': [
    'androidx-material3/ListItem.kt',
    'androidx-material3/ListItemDefaults.kt',
    'androidx-material3/tokens/ListTokens.kt',
    'androidx-material3/tokens/ExpandedListTokens.kt',
    'androidx-material3/tokens/ReorderListTokens.kt',
    'androidx-material3/tokens/RevealListTokens.kt',
  ],
  'components/badges': [
    'androidx-material3/Badge.kt',
    'androidx-material3/tokens/BadgeTokens.kt',
  ],
  'components/tabs': [
    'androidx-material3/Tab.kt',
    'androidx-material3/TabRow.kt',
    'androidx-material3/tokens/PrimaryNavigationTabTokens.kt',
    'androidx-material3/tokens/SecondaryNavigationTabTokens.kt',
  ],
  'components/checkbox': [
    'androidx-material3/Checkbox.kt',
    'androidx-material3/tokens/CheckboxTokens.kt',
  ],
  'components/date-pickers': [
    'androidx-material3/DatePicker.kt',
    'androidx-material3/DatePickerDialog.kt',
    'androidx-material3/DateInput.kt',
    'androidx-material3/DateRangePicker.kt',
    'androidx-material3/DateRangeInput.kt',
    'androidx-material3/CalendarLocale.kt',
    'androidx-material3/internal/CalendarModel.kt',
    'androidx-material3/tokens/DatePickerModalTokens.kt',
    'androidx-material3/tokens/DateInputModalTokens.kt',
  ],
  'components/time-pickers': [
    'androidx-material3/TimePicker.kt',
    'androidx-material3/TimePickerDialog.kt',
    'androidx-material3/TimeFormat.kt',
    'androidx-material3/tokens/TimePickerTokens.kt',
    'androidx-material3/tokens/TimeInputTokens.kt',
  ],
  'components/snackbar': [
    'androidx-material3/Snackbar.kt',
    'androidx-material3/SnackbarHost.kt',
    'androidx-material3/tokens/SnackbarTokens.kt',
  ],

  'foundations/customization': [
    'androidx-material3/MaterialTheme.kt',
    'androidx-material3/ColorScheme.kt',
    'androidx-material3/style/*.kt',
  ],
  'foundations/desktop': [
    'androidx-material3/PrecisionPointer.kt',
    'androidx-material3/Scrollbar.kt',
    'androidx-material3/InteractiveScrollbar.kt',
  ],
  'foundations/design-tokens': [
    'androidx-material3/tokens/ColorLightTokens.kt',
    'androidx-material3/tokens/ColorDarkTokens.kt',
    'androidx-material3/tokens/ColorSchemeKeyTokens.kt',
    'androidx-material3/tokens/PaletteTokens.kt',
    'androidx-material3/tokens/TypeScaleTokens.kt',
    'androidx-material3/tokens/TypefaceTokens.kt',
    'androidx-material3/tokens/TypographyTokens.kt',
    'androidx-material3/tokens/TypographyKeyTokens.kt',
    'androidx-material3/tokens/ShapeTokens.kt',
    'androidx-material3/tokens/ShapeKeyTokens.kt',
    'androidx-material3/tokens/ElevationTokens.kt',
    'androidx-material3/tokens/MotionTokens.kt',
    'androidx-material3/tokens/MotionSchemeKeyTokens.kt',
    'androidx-material3/tokens/StateLayerTokens.kt',
    'androidx-material3/tokens/MeasurementTokens.kt',
  ],
  'foundations/interaction/states': [
    'androidx-material3/Ripple.kt',
    'androidx-material3/InteractiveComponentSize.kt',
    'androidx-material3/internal/MappedInteractionSource.kt',
    'androidx-material3/tokens/StateLayerTokens.kt',
  ],
  'foundations/layout/scaffold': [
    'androidx-material3/Scaffold.kt',
    'androidx-material3/Scrim.kt',
    'androidx-material3/internal/MutableWindowInsets.kt',
    'androidx-material3/internal/SystemBarsDefaultInsets.kt',
  ],

  'styles/color/system': [
    'androidx-material3/ColorScheme.kt',
    'androidx-material3/MaterialTheme.kt',
    'androidx-material3/ContentColor.kt',
    'androidx-material3/internal/ProvideContentColorTextStyle.kt',
    'androidx-material3/tokens/ColorLightTokens.kt',
    'androidx-material3/tokens/ColorDarkTokens.kt',
    'androidx-material3/tokens/ColorSchemeKeyTokens.kt',
    'androidx-material3/tokens/PaletteTokens.kt',
  ],
  'styles/color/roles': [
    'androidx-material3/ColorScheme.kt',
    'androidx-material3/tokens/ColorSchemeKeyTokens.kt',
    'androidx-material3/tokens/PaletteTokens.kt',
  ],
  'styles/color/dynamic': [
    'androidx-material3/ColorScheme.kt',
    'androidx-material3/MaterialTheme.kt',
    'androidx-material3/tokens/PaletteTokens.kt',
  ],
  'styles/icons': [
    'androidx-material3/Icon.kt',
    'androidx-material3/internal/Icons.kt',
  ],
  'styles/shape': [
    'androidx-material3/Shapes.kt',
    'androidx-material3/MaterialShapes.kt',
    'androidx-material3/internal/AnimatedShape.kt',
    'androidx-material3/internal/ShapeUtil.kt',
    'androidx-material3/tokens/ShapeTokens.kt',
    'androidx-material3/tokens/ShapeKeyTokens.kt',
    'androidx-graphics-shapes/*.kt',
  ],
  'styles/spacing': [
    'androidx-material3/internal/LayoutUtil.kt',
    'androidx-material3/tokens/MeasurementTokens.kt',
  ],
  'styles/typography': [
    'androidx-material3/Typography.kt',
    'androidx-material3/Text.kt',
    'androidx-material3/internal/DefaultPlatformTextStyle.kt',
    'androidx-material3/tokens/TypeScaleTokens.kt',
    'androidx-material3/tokens/TypefaceTokens.kt',
    'androidx-material3/tokens/TypographyTokens.kt',
    'androidx-material3/tokens/TypographyKeyTokens.kt',
  ],
  'styles/elevation': [
    'androidx-material3/Surface.kt',
    'androidx-material3/internal/Elevation.kt',
    'androidx-material3/tokens/ElevationTokens.kt',
  ],
  'styles/motion/overview': [
    'androidx-material3/MotionScheme.kt',
    'androidx-material3/tokens/MotionTokens.kt',
    'androidx-material3/tokens/StandardMotionTokens.kt',
    'androidx-material3/tokens/ExpressiveMotionTokens.kt',
    'androidx-material3/tokens/MotionSchemeKeyTokens.kt',
  ],
  'styles/motion/easing-and-duration': [
    'androidx-material3/tokens/MotionTokens.kt',
    'androidx-material3/tokens/StandardMotionTokens.kt',
    'androidx-material3/tokens/ExpressiveMotionTokens.kt',
  ],
  'styles/motion/transitions': [
    'androidx-material3/NavigationTransitions.kt',
    'androidx-material3/MotionScheme.kt',
  ],

  'develop/android/jetpack-compose': [
    'androidx-material3/compose-material-3-documentation.md',
    'androidx-material3/MaterialTheme.kt',
    'androidx-material3/ColorScheme.kt',
    'androidx-material3/Typography.kt',
    'androidx-material3/Shapes.kt',
    'androidx-material3/ComposeMaterial3Flags.kt',
    'androidx-material3/ExperimentalMaterial3Api.kt',
    'androidx-material3/ExperimentalMaterial3ExpressiveApi.kt',
  ],
}
