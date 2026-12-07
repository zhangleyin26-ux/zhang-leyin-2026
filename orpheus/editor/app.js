(() => {
  "use strict";

  const FORMAT_VERSION = 14;
  const STORAGE_KEY = "mijing-puzzle-editor-v1";
  const PREVIEW_AUDIO_SETTINGS_KEY = "mijing-puzzle-audio-settings-v1";
  const DATABASE_NAME = "mijing-puzzle-editor";
  const DATABASE_VERSION = 1;
  const DATABASE_STORE = "projects";
  const DATABASE_PROJECT_KEY = "current";
  const LOCAL_STORAGE_PROJECT_LIMIT = 2_500_000;
  const MIN_HOTSPOT_SIZE = 1;
  const DEFAULT_TRIANGLE_SIZE = 5;
  const PIXEL_BLOCK_SIZE_VERSION = 3;
  const SCENE_VIDEO_VERSION = 4;
  const DUAL_VIDEO_VERSION = 1;
  const SCENE_VIDEO_SOURCE = "assets/scene-media/woodsclear.mp4";
  const LEGACY_WOODS_VIDEO_SOURCE = "assets/scene-media/woods.mp4";
  const REVERSE_VIDEO_SCENE_ID = "scene_mx7g9q38_vcbkkv";
  const REVERSE_VIDEO_SCENE_NAME = "场景 93";
  const REVERSE_VIDEO_SOURCE = "assets/scene-media/redshot.mp4";
  const REVERSE_VIDEO_COMPANION_SOURCE =
    "assets/scene-media/redshot-reverse.mp4";
  const REVERSE_VIDEO_RATE = 1.18;
  const REVERSE_VIDEO_EPSILON = 0.012;
  const W_HOLD_VIDEO_MODE = "w-hold-rewind";
  const A_D_HOLD_VIDEO_MODE = "a-d-hold";
  const DUAL_VIDEO_SCENE_ID = "scene_mx7g9q8i_wjeldg";
  const DUAL_VIDEO_SCENE_NAME = "场景 94";
  const DUAL_VIDEO_SOURCE = "assets/scene-media/redvideoplay.mp4";
  const DUAL_VIDEO_REVERSE_SOURCE =
    "assets/scene-media/redvideoplay-reverse.mp4";
  const MAX_IMAGE_SIDE = 1920;
  const MAX_SOURCE_IMAGE_BYTES = 30 * 1024 * 1024;
  const MAX_PORTRAIT_IMAGE_BYTES = 15 * 1024 * 1024;
  const MAX_HOTSPOT_IMAGE_BYTES = 15 * 1024 * 1024;
  const MAX_AUDIO_BYTES = 12 * 1024 * 1024;
  const MAX_VIDEO_BYTES = 30 * 1024 * 1024;
  const HOTSPOT_TYPES = {
    inspect: { label: "查看", className: "type-inspect" },
    pickup: { label: "拾取", className: "type-pickup" },
    use: { label: "使用", className: "type-use" },
    transition: { label: "切换场景", className: "type-transition" },
    combine: { label: "组合", className: "type-combine" },
    "audio-sfx": { label: "音效音量", className: "type-audio-sfx" },
    "audio-music": { label: "音乐音量", className: "type-audio-music" },
  };
  const AUDIO_HOTSPOT_TYPES = new Set(["audio-sfx", "audio-music"]);
  const TEXT_FONTS = new Set([
    "pixel",
    "tinyrpg",
    "changban",
    "renou",
    "sans",
    "serif",
    "hand",
  ]);
  const TEXT_ALIGNS = new Set(["left", "center", "right"]);
  const TEXT_WEIGHTS = new Set([400, 600, 700]);
  const PORTRAIT_POSITIONS = new Set(["left", "right"]);
  const IMAGE_FITS = new Set(["contain", "cover", "fill"]);
  const AUDIO_TYPES = new Set(["music", "voice", "sfx"]);
  const UI_ELEMENT_KINDS = new Set(["image", "text", "backpack"]);
  const UI_ACTIONS = new Set(["none", "backpack", "dialogue", "scene", "mute", "exit"]);
  const DIALOGUE_TRIGGER_CONDITIONS = new Set([
    "always",
    "allItems",
    "anyItem",
    "empty",
  ]);
  const DIALOGUE_SCENE_TIMINGS = new Set(["after", "before"]);
  const REQUIRED_ITEM_MODES = new Set(["held", "all", "any"]);
  const DIRECTION_KEY_ORDER = ["w", "d", "s", "a"];
  const DIRECTION_KEYS = new Set(DIRECTION_KEY_ORDER);
  const BUILTIN_SHAPE_SOUNDS = {
    triangle: {
      name: "walking-on-wood",
      path: "assets/audio/soumages-walking-on-wood-363349.mp3",
      volume: 0.95,
    },
    rect: {
      name: "projector-button-push",
      path: "assets/audio/freesound_community-projector-button-push-6258.mp3",
      volume: 0.85,
    },
  };
  const RPG_UI_ASSETS = Array.isArray(window.RPG_UI_ASSETS) ? window.RPG_UI_ASSETS : [];
  const RPG_UI_CATEGORIES = Array.isArray(window.RPG_UI_CATEGORIES)
    ? window.RPG_UI_CATEGORIES
    : [];
  const ITEM_COLORS = ["#c58a2a", "#3b8f78", "#4a7db5", "#a85b55", "#7a67a8", "#8a6f4d"];
  const HANDLE_DIRECTIONS = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

  const refs = {
    projectNameInput: document.getElementById("projectNameInput"),
    newProjectBtn: document.getElementById("newProjectBtn"),
    importProjectBtn: document.getElementById("importProjectBtn"),
    exportProjectBtn: document.getElementById("exportProjectBtn"),
    openBackpackBtn: document.getElementById("openBackpackBtn"),
    openDialogueBtn: document.getElementById("openDialogueBtn"),
    openAudioBtn: document.getElementById("openAudioBtn"),
    openAssetLibraryBtn: document.getElementById("openAssetLibraryBtn"),
    openUiStudioBtn: document.getElementById("openUiStudioBtn"),
    previewBtn: document.getElementById("previewBtn"),
    previewIconUse: document.getElementById("previewIconUse"),
    previewBtnLabel: document.getElementById("previewBtnLabel"),
    sceneCountLabel: document.getElementById("sceneCountLabel"),
    sceneList: document.getElementById("sceneList"),
    addSceneBtn: document.getElementById("addSceneBtn"),
    stageRegion: document.getElementById("stageRegion"),
    selectToolBtn: document.getElementById("selectToolBtn"),
    drawToolBtn: document.getElementById("drawToolBtn"),
    triangleToolBtn: document.getElementById("triangleToolBtn"),
    textToolBtn: document.getElementById("textToolBtn"),
    imageToolBtn: document.getElementById("imageToolBtn"),
    pickupToolBtn: document.getElementById("pickupToolBtn"),
    sfxVolumeToolBtn: document.getElementById("sfxVolumeToolBtn"),
    musicVolumeToolBtn: document.getElementById("musicVolumeToolBtn"),
    labelToggleBtn: document.getElementById("labelToggleBtn"),
    labelToggleIcon: document.getElementById("labelToggleIcon"),
    invisibleToggleBtn: document.getElementById("invisibleToggleBtn"),
    invisibleToggleIcon: document.getElementById("invisibleToggleIcon"),
    motionToggleBtn: document.getElementById("motionToggleBtn"),
    replaceSceneImageBtn: document.getElementById("replaceSceneImageBtn"),
    toolHint: document.getElementById("toolHint"),
    fitViewBtn: document.getElementById("fitViewBtn"),
    zoomOutBtn: document.getElementById("zoomOutBtn"),
    zoomResetBtn: document.getElementById("zoomResetBtn"),
    zoomInBtn: document.getElementById("zoomInBtn"),
    zoomReadout: document.getElementById("zoomReadout"),
    statusZoomLabel: document.getElementById("statusZoomLabel"),
    viewportPointerReadout: document.getElementById("viewportPointerReadout"),
    openInspectorBtn: document.getElementById("openInspectorBtn"),
    canvasViewport: document.getElementById("canvasViewport"),
    stage: document.getElementById("stage"),
    bgImage: document.getElementById("bgImage"),
    bgVideo: document.getElementById("bgVideo"),
    bgReverseVideo: document.getElementById("bgReverseVideo"),
    bgMotionImage: document.getElementById("bgMotionImage"),
    hotspotLayer: document.getElementById("hotspotLayer"),
    globalUiLayer: document.getElementById("globalUiLayer"),
    drawGhost: document.getElementById("drawGhost"),
    emptyStage: document.getElementById("emptyStage"),
    emptyUploadBtn: document.getElementById("emptyUploadBtn"),
    previewHud: document.getElementById("previewHud"),
    previewBackpackBtn: document.getElementById("previewBackpackBtn"),
    previewBackpackCount: document.getElementById("previewBackpackCount"),
    previewBackpackPanel: document.getElementById("previewBackpackPanel"),
    previewBackpackCloseBtn: document.getElementById("previewBackpackCloseBtn"),
    previewInventoryGrid: document.getElementById("previewInventoryGrid"),
    previewInventoryEmpty: document.getElementById("previewInventoryEmpty"),
    previewHeldItem: document.getElementById("previewHeldItem"),
    previewHeldItemSwatch: document.getElementById("previewHeldItemSwatch"),
    previewHeldItemName: document.getElementById("previewHeldItemName"),
    clearHeldItemBtn: document.getElementById("clearHeldItemBtn"),
    previewMessage: document.getElementById("previewMessage"),
    previewDialogue: document.getElementById("previewDialogue"),
    previewDialogueSpeaker: document.getElementById("previewDialogueSpeaker"),
    previewDialogueText: document.getElementById("previewDialogueText"),
    previewDialogueOptions: document.getElementById("previewDialogueOptions"),
    previewDialoguePortrait: document.getElementById("previewDialoguePortrait"),
    closePreviewDialogueBtn: document.getElementById("closePreviewDialogueBtn"),
    statusSceneName: document.getElementById("statusSceneName"),
    statusMeta: document.getElementById("statusMeta"),
    saveDot: document.getElementById("saveDot"),
    saveStateLabel: document.getElementById("saveStateLabel"),
    inspector: document.getElementById("inspector"),
    closeInspectorBtn: document.getElementById("closeInspectorBtn"),
    collapsedInspectorBtn: document.getElementById("collapsedInspectorBtn"),
    inspectorTitle: document.getElementById("inspectorTitle"),
    sceneInspector: document.getElementById("sceneInspector"),
    sceneNameInput: document.getElementById("sceneNameInput"),
    sceneIdLabel: document.getElementById("sceneIdLabel"),
    scenePasswordEnabledToggle: document.getElementById(
      "scenePasswordEnabledToggle",
    ),
    scenePasswordInput: document.getElementById("scenePasswordInput"),
    scenePasswordTargetSelect: document.getElementById(
      "scenePasswordTargetSelect",
    ),
    sceneMusicSelect: document.getElementById("sceneMusicSelect"),
    sceneMusicVolumeInput: document.getElementById("sceneMusicVolumeInput"),
    sceneMusicLoopToggle: document.getElementById("sceneMusicLoopToggle"),
    backgroundMeta: document.getElementById("backgroundMeta"),
    videoMeta: document.getElementById("videoMeta"),
    replaceVideoBtn: document.getElementById("replaceVideoBtn"),
    removeVideoBtn: document.getElementById("removeVideoBtn"),
    sceneVideoLoopToggle: document.getElementById("sceneVideoLoopToggle"),
    uploadSceneMusicBtn: document.getElementById("uploadSceneMusicBtn"),
    openSceneAudioManagerBtn: document.getElementById("openSceneAudioManagerBtn"),
    sceneMusicFileInput: document.getElementById("sceneMusicFileInput"),
    replaceBackgroundBtn: document.getElementById("replaceBackgroundBtn"),
    removeBackgroundBtn: document.getElementById("removeBackgroundBtn"),
    duplicateSceneBtn: document.getElementById("duplicateSceneBtn"),
    deleteSceneBtn: document.getElementById("deleteSceneBtn"),
    hotspotInspector: document.getElementById("hotspotInspector"),
    hotspotShapeBadge: document.getElementById("hotspotShapeBadge"),
    hotspotTypeBadge: document.getElementById("hotspotTypeBadge"),
    hotspotIdLabel: document.getElementById("hotspotIdLabel"),
    hotspotShapeSelect: document.getElementById("hotspotShapeSelect"),
    hotspotNameFieldLabel: document.getElementById("hotspotNameFieldLabel"),
    hotspotNameInput: document.getElementById("hotspotNameInput"),
    hotspotInteractionHintField: document.getElementById(
      "hotspotInteractionHintField",
    ),
    hotspotInteractionHintToggle: document.getElementById(
      "hotspotInteractionHintToggle",
    ),
    hotspotTypeSelect: document.getElementById("hotspotTypeSelect"),
    hotspotInvisibleField: document.getElementById("hotspotInvisibleField"),
    hotspotInvisibleToggle: document.getElementById("hotspotInvisibleToggle"),
    hotspotPasswordDigitField: document.getElementById(
      "hotspotPasswordDigitField",
    ),
    hotspotPasswordDigitSelect: document.getElementById(
      "hotspotPasswordDigitSelect",
    ),
    hotspotGlowColorField: document.getElementById("hotspotGlowColorField"),
    hotspotGlowColorInputs: Array.from(
      document.querySelectorAll('input[name="hotspotGlowColor"]'),
    ),
    hotspotActivationSettings: document.getElementById("hotspotActivationSettings"),
    hotspotConcealedToggle: document.getElementById("hotspotConcealedToggle"),
    hotspotVideoEndField: document.getElementById("hotspotVideoEndField"),
    hotspotVideoEndToggle: document.getElementById("hotspotVideoEndToggle"),
    hotspotRequireMinMusicToggle: document.getElementById(
      "hotspotRequireMinMusicToggle",
    ),
    hotspotPickupSettings: document.getElementById("hotspotPickupSettings"),
    hotspotPickupDescriptionInput: document.getElementById(
      "hotspotPickupDescriptionInput",
    ),
    hotspotXInput: document.getElementById("hotspotXInput"),
    hotspotYInput: document.getElementById("hotspotYInput"),
    hotspotWInput: document.getElementById("hotspotWInput"),
    hotspotHInput: document.getElementById("hotspotHInput"),
    hotspotSizeField: document.getElementById("triangleSizeField"),
    hotspotSizeRange: document.getElementById("hotspotSizeRange"),
    hotspotSizeInput: document.getElementById("hotspotSizeInput"),
    normalizeTriangleSizeBtn: document.getElementById("normalizeTriangleSizeBtn"),
    hotspotRotationField: document.getElementById("hotspotRotationField"),
    hotspotRotationRange: document.getElementById("hotspotRotationRange"),
    hotspotRotationInput: document.getElementById("hotspotRotationInput"),
    hotspotDirectionKeyField: document.getElementById(
      "hotspotDirectionKeyField",
    ),
    hotspotDirectionKeySelect: document.getElementById(
      "hotspotDirectionKeySelect",
    ),
    hotspotTextSettings: document.getElementById("hotspotTextSettings"),
    hotspotTextInput: document.getElementById("hotspotTextInput"),
    hotspotFontFamilySelect: document.getElementById("hotspotFontFamilySelect"),
    hotspotFontSizeRange: document.getElementById("hotspotFontSizeRange"),
    hotspotFontSizeInput: document.getElementById("hotspotFontSizeInput"),
    hotspotFontWeightSelect: document.getElementById("hotspotFontWeightSelect"),
    hotspotLineHeightInput: document.getElementById("hotspotLineHeightInput"),
    hotspotLetterSpacingInput: document.getElementById("hotspotLetterSpacingInput"),
    hotspotTextColorInput: document.getElementById("hotspotTextColorInput"),
    hotspotTextAlignSelect: document.getElementById("hotspotTextAlignSelect"),
    hotspotImageSettings: document.getElementById("hotspotImageSettings"),
    hotspotImagePreview: document.getElementById("hotspotImagePreview"),
    hotspotImageEmpty: document.getElementById("hotspotImageEmpty"),
    hotspotImageMeta: document.getElementById("hotspotImageMeta"),
    uploadHotspotImageBtn: document.getElementById("uploadHotspotImageBtn"),
    removeHotspotImageBtn: document.getElementById("removeHotspotImageBtn"),
    browseUiAssetsBtn: document.getElementById("browseUiAssetsBtn"),
    hotspotImageFitSelect: document.getElementById("hotspotImageFitSelect"),
    hotspotImageOpacityRange: document.getElementById("hotspotImageOpacityRange"),
    hotspotImageOpacityInput: document.getElementById("hotspotImageOpacityInput"),
    hotspotFadeInToggle: document.getElementById("hotspotFadeInToggle"),
    hotspotFadeDelayInput: document.getElementById("hotspotFadeDelayInput"),
    hotspotFadeDurationInput: document.getElementById("hotspotFadeDurationInput"),
    hotspotResultInput: document.getElementById("hotspotResultInput"),
    hotspotRequiredItemsList: document.getElementById("hotspotRequiredItemsList"),
    hotspotRequiredItemModeSelect: document.getElementById(
      "hotspotRequiredItemModeSelect",
    ),
    hotspotGrantedItemInput: document.getElementById("hotspotGrantedItemInput"),
    hotspotGrantedItemsList: document.getElementById("hotspotGrantedItemsList"),
    hotspotTargetSceneSelect: document.getElementById("hotspotTargetSceneSelect"),
    hotspotDialogueSelect: document.getElementById("hotspotDialogueSelect"),
    hotspotDialogueTriggerList: document.getElementById(
      "hotspotDialogueTriggerList",
    ),
    addHotspotDialogueTriggerBtn: document.getElementById(
      "addHotspotDialogueTriggerBtn",
    ),
    hotspotSoundEffectSelect: document.getElementById("hotspotSoundEffectSelect"),
    hotspotSoundEffectVolumeInput: document.getElementById(
      "hotspotSoundEffectVolumeInput",
    ),
    hotspotNoteInput: document.getElementById("hotspotNoteInput"),
    duplicateHotspotBtn: document.getElementById("duplicateHotspotBtn"),
    duplicateHotspotLabel: document.getElementById("duplicateHotspotLabel"),
    deleteHotspotBtn: document.getElementById("deleteHotspotBtn"),
    deleteHotspotLabel: document.getElementById("deleteHotspotLabel"),
    panelScrim: document.getElementById("panelScrim"),
    dragOverlay: document.getElementById("dragOverlay"),
    toast: document.getElementById("toast"),
    backgroundFileInput: document.getElementById("backgroundFileInput"),
    videoFileInput: document.getElementById("videoFileInput"),
    projectFileInput: document.getElementById("projectFileInput"),
    backpackModal: document.getElementById("backpackModal"),
    closeBackpackBtn: document.getElementById("closeBackpackBtn"),
    addBackpackItemBtn: document.getElementById("addBackpackItemBtn"),
    backpackItemList: document.getElementById("backpackItemList"),
    backpackItemEditor: document.getElementById("backpackItemEditor"),
    backpackItemEmpty: document.getElementById("backpackItemEmpty"),
    backpackItemNameInput: document.getElementById("backpackItemNameInput"),
    backpackItemDescriptionInput: document.getElementById(
      "backpackItemDescriptionInput",
    ),
    backpackItemColorInput: document.getElementById("backpackItemColorInput"),
    backpackItemInitialToggle: document.getElementById("backpackItemInitialToggle"),
    deleteBackpackItemBtn: document.getElementById("deleteBackpackItemBtn"),
    projectItemOptions: document.getElementById("projectItemOptions"),
    dialogueModal: document.getElementById("dialogueModal"),
    closeDialogueBtn: document.getElementById("closeDialogueBtn"),
    addDialogueBtn: document.getElementById("addDialogueBtn"),
    dialogueTreeList: document.getElementById("dialogueTreeList"),
    dialogueWorkspace: document.getElementById("dialogueWorkspace"),
    dialogueEmpty: document.getElementById("dialogueEmpty"),
    dialogueNameInput: document.getElementById("dialogueNameInput"),
    dialogueStartNodeSelect: document.getElementById("dialogueStartNodeSelect"),
    dialogueFontFamilySelect: document.getElementById("dialogueFontFamilySelect"),
    dialogueTextSizeInput: document.getElementById("dialogueTextSizeInput"),
    dialogueLineHeightInput: document.getElementById("dialogueLineHeightInput"),
    dialogueBoxWidthInput: document.getElementById("dialogueBoxWidthInput"),
    deleteDialogueBtn: document.getElementById("deleteDialogueBtn"),
    addDialogueNodeBtn: document.getElementById("addDialogueNodeBtn"),
    dialogueNodeList: document.getElementById("dialogueNodeList"),
    dialogueNodeEditor: document.getElementById("dialogueNodeEditor"),
    dialogueNodeEmpty: document.getElementById("dialogueNodeEmpty"),
    dialogueNodeNameInput: document.getElementById("dialogueNodeNameInput"),
    dialogueNodeSpeakerInput: document.getElementById("dialogueNodeSpeakerInput"),
    dialogueNodeTextInput: document.getElementById("dialogueNodeTextInput"),
    dialogueNodeHighlightsInput: document.getElementById(
      "dialogueNodeHighlightsInput",
    ),
    highlightDialogueSelectionBtn: document.getElementById(
      "highlightDialogueSelectionBtn",
    ),
    dialogueHighlightPreview: document.getElementById(
      "dialogueHighlightPreview",
    ),
    dialogueNodeGrantedItemsInput: document.getElementById(
      "dialogueNodeGrantedItemsInput",
    ),
    dialogueNodeVoiceSelect: document.getElementById("dialogueNodeVoiceSelect"),
    dialogueNodeVoiceVolumeInput: document.getElementById(
      "dialogueNodeVoiceVolumeInput",
    ),
    dialogueNodeSoundEffectSelect: document.getElementById(
      "dialogueNodeSoundEffectSelect",
    ),
    dialogueNodeSoundEffectVolumeInput: document.getElementById(
      "dialogueNodeSoundEffectVolumeInput",
    ),
    uploadDialogueVoiceBtn: document.getElementById("uploadDialogueVoiceBtn"),
    previewDialogueVoiceBtn: document.getElementById("previewDialogueVoiceBtn"),
    uploadDialogueSoundEffectBtn: document.getElementById(
      "uploadDialogueSoundEffectBtn",
    ),
    previewDialogueSoundEffectBtn: document.getElementById(
      "previewDialogueSoundEffectBtn",
    ),
    dialogueVoiceFileInput: document.getElementById("dialogueVoiceFileInput"),
    dialogueSoundEffectFileInput: document.getElementById(
      "dialogueSoundEffectFileInput",
    ),
    addDialogueOptionBtn: document.getElementById("addDialogueOptionBtn"),
    dialogueOptionsList: document.getElementById("dialogueOptionsList"),
    deleteDialogueNodeBtn: document.getElementById("deleteDialogueNodeBtn"),
    dialoguePortraitPreview: document.getElementById("dialoguePortraitPreview"),
    dialoguePortraitEmpty: document.getElementById("dialoguePortraitEmpty"),
    dialoguePortraitMeta: document.getElementById("dialoguePortraitMeta"),
    uploadDialoguePortraitBtn: document.getElementById("uploadDialoguePortraitBtn"),
    removeDialoguePortraitBtn: document.getElementById("removeDialoguePortraitBtn"),
    dialoguePortraitPositionSelect: document.getElementById(
      "dialoguePortraitPositionSelect",
    ),
    dialoguePortraitScaleRange: document.getElementById("dialoguePortraitScaleRange"),
    dialoguePortraitScaleInput: document.getElementById("dialoguePortraitScaleInput"),
    dialoguePortraitFileInput: document.getElementById("dialoguePortraitFileInput"),
    hotspotImageFileInput: document.getElementById("hotspotImageFileInput"),
    audioModal: document.getElementById("audioModal"),
    closeAudioBtn: document.getElementById("closeAudioBtn"),
    addAudioBtn: document.getElementById("addAudioBtn"),
    audioAssetList: document.getElementById("audioAssetList"),
    audioAssetEditor: document.getElementById("audioAssetEditor"),
    audioAssetEmpty: document.getElementById("audioAssetEmpty"),
    audioAssetNameInput: document.getElementById("audioAssetNameInput"),
    audioAssetTypeSelect: document.getElementById("audioAssetTypeSelect"),
    audioAssetMeta: document.getElementById("audioAssetMeta"),
    previewAudioAssetBtn: document.getElementById("previewAudioAssetBtn"),
    deleteAudioAssetBtn: document.getElementById("deleteAudioAssetBtn"),
    audioAssetFileInput: document.getElementById("audioAssetFileInput"),
    assetLibraryModal: document.getElementById("assetLibraryModal"),
    closeAssetLibraryBtn: document.getElementById("closeAssetLibraryBtn"),
    assetCategoryFilters: document.getElementById("assetCategoryFilters"),
    assetLibraryCount: document.getElementById("assetLibraryCount"),
    assetLibraryGrid: document.getElementById("assetLibraryGrid"),
    uiStudio: document.getElementById("uiStudio"),
    closeUiStudioBtn: document.getElementById("closeUiStudioBtn"),
    addUiImageBtn: document.getElementById("addUiImageBtn"),
    addUiTextBtn: document.getElementById("addUiTextBtn"),
    addUiBackpackBtn: document.getElementById("addUiBackpackBtn"),
    uiElementList: document.getElementById("uiElementList"),
    uiEditorViewport: document.getElementById("uiEditorViewport"),
    uiEditorStage: document.getElementById("uiEditorStage"),
    uiEditorBackground: document.getElementById("uiEditorBackground"),
    uiEditorLayer: document.getElementById("uiEditorLayer"),
    uiElementEmpty: document.getElementById("uiElementEmpty"),
    uiElementEditor: document.getElementById("uiElementEditor"),
    uiElementKindLabel: document.getElementById("uiElementKindLabel"),
    uiElementIdLabel: document.getElementById("uiElementIdLabel"),
    uiElementNameInput: document.getElementById("uiElementNameInput"),
    uiElementActionSelect: document.getElementById("uiElementActionSelect"),
    uiElementDialogueTargetField: document.getElementById("uiElementDialogueTargetField"),
    uiElementDialogueTargetSelect: document.getElementById(
      "uiElementDialogueTargetSelect",
    ),
    uiElementSceneTargetField: document.getElementById("uiElementSceneTargetField"),
    uiElementSceneTargetSelect: document.getElementById("uiElementSceneTargetSelect"),
    uiElementXInput: document.getElementById("uiElementXInput"),
    uiElementYInput: document.getElementById("uiElementYInput"),
    uiElementWInput: document.getElementById("uiElementWInput"),
    uiElementHInput: document.getElementById("uiElementHInput"),
    uiElementImageSettings: document.getElementById("uiElementImageSettings"),
    uiImageMeta: document.getElementById("uiImageMeta"),
    chooseUiImageAssetBtn: document.getElementById("chooseUiImageAssetBtn"),
    uploadUiImageBtn: document.getElementById("uploadUiImageBtn"),
    uiElementTextSettings: document.getElementById("uiElementTextSettings"),
    uiElementTextInput: document.getElementById("uiElementTextInput"),
    uiElementFontSelect: document.getElementById("uiElementFontSelect"),
    uiElementFontSizeInput: document.getElementById("uiElementFontSizeInput"),
    uiElementTextColorInput: document.getElementById("uiElementTextColorInput"),
    uiElementTextAlignSelect: document.getElementById("uiElementTextAlignSelect"),
    uiElementVisibleToggle: document.getElementById("uiElementVisibleToggle"),
    duplicateUiElementBtn: document.getElementById("duplicateUiElementBtn"),
    deleteUiElementBtn: document.getElementById("deleteUiElementBtn"),
    uiImageFileInput: document.getElementById("uiImageFileInput"),
    menuTriggers: Array.from(document.querySelectorAll("[data-menu-trigger]")),
    menuPanels: Array.from(document.querySelectorAll("[data-menu-panel]")),
    menuCommands: Array.from(document.querySelectorAll("[data-menu-command]")),
  };

  let projectMigrationDirty = false;
  let project = loadSavedProject() || createDefaultProject();
  let activeSceneId = getValidSceneId(project.activeSceneId);
  let selectedHotspotId = null;
  let selectedBackpackItemId = null;
  let selectedDialogueId = null;
  let selectedDialogueNodeId = null;
  let selectedAudioAssetId = null;
  let selectedAssetCategory = "全部";
  let selectedUiElementId = null;
  let assetLibraryTarget = "hotspot";
  let tool = "select";
  let showLabels = true;
  let showInvisibleHotspots = false;
  let motionPreview = true;
  let previewMode = false;
  let previewSceneId = activeSceneId;
  let previewInventory = new Set();
  const previewCollectedHotspots = new Set();
  const previewAwaitingMusicHotspots = new Set();
  const previewActivatedHotspots = new Set();
  let previewHeldItem = "";
  let previewBackpackOpen = false;
  let previewAudioPanel = "";
  let previewAudioSettings = loadPreviewAudioSettings();
  let previewDialogueId = "";
  let previewDialogueNodeId = "";
  let previewDialogueNextSceneId = "";
  let previewDialogueRewardMessage = "";
  let previewVideoMode = "idle";
  let previewVideoSceneId = "";
  let previewVideoRequestId = 0;
  let previewVideoEndReached = false;
  let previewPasswordInput = "";
  let previewPasswordSceneId = "";
  const previewTriggeredDialogues = new Set();
  const previewDialogueAudioPlayers = new Set();
  const previewSfxAudioPlayers = new Map();
  let dialogueEditorAudioPlayer = null;
  let previewMusicAudio = null;
  let previewMusicId = "";
  let previewMusicMuted = false;
  let previewMusicPendingId = "";
  const previewMusicPlayers = new Set();
  const previewMusicFadeFrames = new Map();
  let audioManagerPlayer = null;
  let saveTimer = null;
  let toastTimer = null;
  let previewMessageTimer = null;
  let dragState = null;
  let drawState = null;
  let imagePreparing = false;
  let videoPreparing = false;
  let portraitPreparing = false;
  let hotspotImagePreparing = false;
  let audioPreparing = false;
  let uiElementImagePreparing = false;
  let dragCounter = 0;
  let saveState = { kind: "saved", label: "已保存" };
  let desktopInspectorOpen = true;
  let viewportZoom = 1;
  let viewportOffset = { x: 0, y: 0 };
  let baseStageSize = { width: 800, height: 450 };
  let isSpacePressed = false;
  let viewportPanState = null;
  let openMenuName = "";

  init();

  async function init() {
    bindEvents();
    bindEditorMenus();
    bindViewportControls();
    await restoreIndexedProject();
    renderAll();
    syncInspectorMode();
    if (projectMigrationDirty) {
      projectMigrationDirty = false;
      await saveNow(false);
    }
    saveState = { kind: "saved", label: "已保存" };
    updateSaveIndicator();

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(fitStage);
    });
    resizeObserver.observe(refs.canvasViewport);

    window.addEventListener("resize", handleWindowResize);
    window.addEventListener("keyup", handleGlobalKeyUp);
    window.addEventListener("beforeunload", () => saveNow(false));
    document.title = `${project.name || "未命名解谜项目"} · 谜境编辑器`;
    verifyEditorFont();
  }

  function verifyEditorFont() {
    if (!document.fonts) {
      document.body.dataset.editorFont = "unsupported";
      return;
    }
    const fonts = [
      {
        key: "tinyrpg",
        family: "TinyRpgNecroRomance",
        label: "Tiny RPG 像素",
        sample: "WASD",
      },
      {
        key: "changban",
        family: "ChangBanDianSong",
        label: "长坂点宋",
        sample: "长坂点宋",
      },
      {
        key: "renou",
        family: "RenOuFangSong",
        label: "人偶仿宋",
        sample: "人偶仿宋",
      },
    ];
    Promise.all(
      fonts.map(async (font) => {
        try {
          await document.fonts.load(`16px "${font.family}"`, font.sample);
          const loaded = document.fonts.check(
            `16px "${font.family}"`,
            font.sample,
          );
          document.body.dataset[`${font.key}Font`] = loaded ? "ready" : "error";
          return loaded ? null : font.label;
        } catch {
          document.body.dataset[`${font.key}Font`] = "error";
          return font.label;
        }
      }),
    ).then((results) => {
      const failed = results.filter(Boolean);
      document.body.dataset.editorFont = failed.length ? "partial-error" : "ready";
      if (failed.length) {
        showToast(`字体加载失败：${failed.join("、")}，请强制刷新页面`, "error");
      }
    });
  }

  function bindEditorMenus() {
    refs.menuTriggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        const menuName = trigger.dataset.menuTrigger || "";
        setOpenMenu(openMenuName === menuName ? "" : menuName);
      });
    });

    refs.menuCommands.forEach((commandButton) => {
      commandButton.addEventListener("click", () => {
        const command = commandButton.dataset.menuCommand || "";
        setOpenMenu("");
        runMenuCommand(command);
      });
    });

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest(".editor-menu")) {
        setOpenMenu("");
      }
    });
  }

  function setOpenMenu(menuName) {
    openMenuName = menuName;
    refs.menuTriggers.forEach((trigger) => {
      trigger.setAttribute(
        "aria-expanded",
        String(trigger.dataset.menuTrigger === menuName),
      );
    });
    refs.menuPanels.forEach((panel) => {
      panel.hidden = panel.dataset.menuPanel !== menuName;
    });
  }

  function runMenuCommand(command) {
    if (command === "new-project") {
      refs.newProjectBtn.click();
      return;
    }
    if (command === "import-project") {
      refs.importProjectBtn.click();
      return;
    }
    if (command === "export-project") {
      refs.exportProjectBtn.click();
      return;
    }
    if (command === "duplicate-object") {
      if (getSelectedHotspot()) {
        duplicateSelectedHotspot();
      } else {
        showToast("请先选择一个场景对象", "error");
      }
      return;
    }
    if (command === "delete-object") {
      if (getSelectedHotspot()) {
        deleteSelectedHotspot(true);
      } else {
        showToast("请先选择一个场景对象", "error");
      }
      return;
    }
    if (command === "fit-view") {
      resetViewportView();
      return;
    }
    if (command === "zoom-in") {
      zoomViewportBy(1.2);
      return;
    }
    if (command === "zoom-out") {
      zoomViewportBy(1 / 1.2);
      return;
    }
    if (command === "toggle-labels") {
      toggleLabels();
      return;
    }
    if (command === "toggle-preview") {
      togglePreview();
    }
  }

  function bindViewportControls() {
    refs.fitViewBtn.addEventListener("click", resetViewportView);
    refs.zoomResetBtn.addEventListener("click", resetViewportView);
    refs.zoomInBtn.addEventListener("click", () => zoomViewportBy(1.2));
    refs.zoomOutBtn.addEventListener("click", () => zoomViewportBy(1 / 1.2));
    refs.canvasViewport.addEventListener("wheel", handleViewportWheel, {
      passive: false,
    });
    refs.canvasViewport.addEventListener("pointerdown", handleViewportPanStart, true);
    refs.canvasViewport.addEventListener("auxclick", (event) => {
      if (event.button === 1) {
        event.preventDefault();
      }
    });
    refs.stage.addEventListener("pointermove", handleStagePointerPosition);
    refs.stage.addEventListener("pointerleave", () => {
      refs.viewportPointerReadout.textContent = "X 0.0 · Y 0.0";
    });
  }

  function handleViewportWheel(event) {
    if (previewMode) {
      return;
    }
    event.preventDefault();
    const viewportRect = refs.canvasViewport.getBoundingClientRect();
    const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12;
    setViewportZoom(viewportZoom * factor, {
      x: event.clientX - viewportRect.left,
      y: event.clientY - viewportRect.top,
    });
  }

  function handleViewportPanStart(event) {
    if (previewMode || viewportPanState) {
      return;
    }
    const canPan =
      event.button === 1 || (event.button === 0 && isSpacePressed);
    if (!canPan) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    viewportPanState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: viewportOffset.x,
      offsetY: viewportOffset.y,
    };
    refs.canvasViewport.classList.add("is-panning");
    refs.canvasViewport.setPointerCapture?.(event.pointerId);

    const onMove = (moveEvent) => {
      if (!viewportPanState || moveEvent.pointerId !== viewportPanState.pointerId) {
        return;
      }
      moveEvent.preventDefault();
      viewportOffset = clampViewportOffset({
        x:
          viewportPanState.offsetX +
          moveEvent.clientX -
          viewportPanState.startX,
        y:
          viewportPanState.offsetY +
          moveEvent.clientY -
          viewportPanState.startY,
      });
      applyStageView();
    };

    const finish = (finishEvent) => {
      if (
        viewportPanState &&
        finishEvent.pointerId !== viewportPanState.pointerId
      ) {
        return;
      }
      refs.canvasViewport.releasePointerCapture?.(viewportPanState?.pointerId);
      viewportPanState = null;
      refs.canvasViewport.classList.remove("is-panning");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  function handleStagePointerPosition(event) {
    if (previewMode || !getVisibleScene().image) {
      refs.viewportPointerReadout.textContent = "X 0.0 · Y 0.0";
      return;
    }
    const point = pointerToPercent(event);
    refs.viewportPointerReadout.textContent =
      `X ${point.x.toFixed(1)} · Y ${point.y.toFixed(1)}`;
  }

  function handleGlobalKeyUp(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (
      previewMode &&
      !target?.closest("input, textarea, select, [contenteditable='true']")
    ) {
      const key = event.key.toLowerCase();
      if (getPreviewVideoPlaybackMode() === A_D_HOLD_VIDEO_MODE) {
        if (key === "a") {
          event.preventDefault();
          pausePreviewVideoRewind();
          return;
        }
        if (key === "d") {
          event.preventDefault();
          pausePreviewVideoForward();
          return;
        }
      } else if (key === "w" && beginPreviewVideoRewind()) {
        event.preventDefault();
        return;
      }
    }
    if (
      event.code === "Space" &&
      !target?.closest("button, a, [role='button']")
    ) {
      isSpacePressed = false;
      refs.canvasViewport.classList.remove("is-space-pan");
    }
  }

  function zoomViewportBy(factor) {
    const rect = refs.canvasViewport.getBoundingClientRect();
    setViewportZoom(viewportZoom * factor, {
      x: rect.width / 2,
      y: rect.height / 2,
    });
  }

  function setViewportZoom(nextZoom, anchor = null) {
    const clampedZoom = clamp(nextZoom, 0.25, 4);
    if (Math.abs(clampedZoom - viewportZoom) < 0.0001) {
      return;
    }
    const viewportRect = refs.canvasViewport.getBoundingClientRect();
    const centerX = viewportRect.width / 2;
    const centerY = viewportRect.height / 2;
    const anchorX = anchor?.x ?? centerX;
    const anchorY = anchor?.y ?? centerY;
    const ratio = clampedZoom / viewportZoom;
    viewportOffset = clampViewportOffset({
      x: anchorX - centerX - (anchorX - centerX - viewportOffset.x) * ratio,
      y: anchorY - centerY - (anchorY - centerY - viewportOffset.y) * ratio,
    });
    viewportZoom = clampedZoom;
    applyStageView();
  }

  function resetViewportView() {
    viewportZoom = 1;
    viewportOffset = { x: 0, y: 0 };
    applyStageView();
  }

  function clampViewportOffset(offset) {
    const viewportWidth = refs.canvasViewport.clientWidth;
    const viewportHeight = refs.canvasViewport.clientHeight;
    const scaledWidth = baseStageSize.width * viewportZoom;
    const scaledHeight = baseStageSize.height * viewportZoom;
    const maxX = Math.max(30, (viewportWidth + scaledWidth) / 2 - 54);
    const maxY = Math.max(30, (viewportHeight + scaledHeight) / 2 - 54);
    return {
      x: clamp(offset.x, -maxX, maxX),
      y: clamp(offset.y, -maxY, maxY),
    };
  }

  function applyStageView() {
    const stageWidth = Math.max(200, Math.round(baseStageSize.width * viewportZoom));
    const stageHeight = Math.max(150, Math.round(baseStageSize.height * viewportZoom));
    viewportOffset = clampViewportOffset(viewportOffset);
    refs.stage.style.width = `${stageWidth}px`;
    refs.stage.style.height = `${stageHeight}px`;
    refs.stage.style.transform =
      `translate(${viewportOffset.x}px, ${viewportOffset.y}px)`;
    refs.stage.style.setProperty("--stage-scale", String(stageWidth / 1000));
    updateViewportReadout();
  }

  function updateViewportReadout() {
    const zoomLabel = `${Math.round(viewportZoom * 100)}%`;
    if (refs.zoomReadout) {
      refs.zoomReadout.textContent = zoomLabel;
    }
    if (refs.statusZoomLabel) {
      refs.statusZoomLabel.textContent = zoomLabel;
    }
  }

  function bindEvents() {
    refs.projectNameInput.addEventListener("input", handleProjectNameInput);
    refs.projectNameInput.addEventListener("blur", handleProjectNameBlur);
    refs.newProjectBtn.addEventListener("click", createNewProject);
    refs.importProjectBtn.addEventListener("click", () => refs.projectFileInput.click());
    refs.exportProjectBtn.addEventListener("click", exportProject);
    refs.openBackpackBtn.addEventListener("click", openBackpackManager);
    refs.openDialogueBtn.addEventListener("click", openDialogueManager);
    refs.openAudioBtn.addEventListener("click", openAudioManager);
    refs.openAssetLibraryBtn.addEventListener("click", openAssetLibrary);
    refs.openUiStudioBtn.addEventListener("click", openUiStudio);
    refs.closeBackpackBtn.addEventListener("click", closeBackpackManager);
    refs.backpackModal.addEventListener("click", (event) => {
      if (event.target === refs.backpackModal) {
        closeBackpackManager();
      }
    });
    refs.addBackpackItemBtn.addEventListener("click", addBackpackItem);
    refs.backpackItemList.addEventListener("click", handleBackpackItemListClick);
    refs.backpackItemNameInput.addEventListener("change", handleBackpackItemNameChange);
    refs.backpackItemDescriptionInput.addEventListener(
      "input",
      handleBackpackItemFieldChange,
    );
    refs.backpackItemColorInput.addEventListener("input", handleBackpackItemFieldChange);
    refs.backpackItemInitialToggle.addEventListener(
      "change",
      handleBackpackItemFieldChange,
    );
    refs.deleteBackpackItemBtn.addEventListener("click", deleteBackpackItem);
    refs.closeDialogueBtn.addEventListener("click", closeDialogueManager);
    refs.dialogueModal.addEventListener("click", (event) => {
      if (event.target === refs.dialogueModal) {
        closeDialogueManager();
      }
    });
    refs.addDialogueBtn.addEventListener("click", addDialogue);
    refs.dialogueTreeList.addEventListener("click", handleDialogueTreeListClick);
    refs.dialogueNameInput.addEventListener("input", handleDialogueNameInput);
    refs.dialogueStartNodeSelect.addEventListener("change", handleDialogueStartNodeChange);
    [
      refs.dialogueFontFamilySelect,
      refs.dialogueTextSizeInput,
      refs.dialogueLineHeightInput,
      refs.dialogueBoxWidthInput,
    ].forEach((input) => {
      input.addEventListener("change", handleDialogueStyleInput);
    });
    refs.deleteDialogueBtn.addEventListener("click", deleteDialogue);
    refs.addDialogueNodeBtn.addEventListener("click", addDialogueNode);
    refs.dialogueNodeList.addEventListener("click", handleDialogueNodeListClick);
    refs.dialogueNodeNameInput.addEventListener("input", handleDialogueNodeFieldInput);
    refs.dialogueNodeSpeakerInput.addEventListener("input", handleDialogueNodeFieldInput);
    refs.dialogueNodeTextInput.addEventListener("input", handleDialogueNodeFieldInput);
    refs.dialogueNodeHighlightsInput.addEventListener(
      "input",
      handleDialogueNodeHighlightInput,
    );
    refs.highlightDialogueSelectionBtn.addEventListener(
      "click",
      highlightSelectedDialogueText,
    );
    refs.dialogueNodeGrantedItemsInput.addEventListener(
      "input",
      handleDialogueNodeGrantedItemsInput,
    );
    refs.dialogueNodeGrantedItemsInput.addEventListener(
      "change",
      ensureDialogueGrantedItemDefinitions,
    );
    [
      refs.dialogueNodeVoiceSelect,
      refs.dialogueNodeVoiceVolumeInput,
      refs.dialogueNodeSoundEffectSelect,
      refs.dialogueNodeSoundEffectVolumeInput,
    ].forEach((input) => {
      input.addEventListener("change", handleDialogueNodeAudioChange);
    });
    refs.uploadDialogueVoiceBtn.addEventListener("click", () =>
      refs.dialogueVoiceFileInput.click(),
    );
    refs.uploadDialogueSoundEffectBtn.addEventListener("click", () =>
      refs.dialogueSoundEffectFileInput.click(),
    );
    refs.dialogueVoiceFileInput.addEventListener("change", async () => {
      const file = refs.dialogueVoiceFileInput.files?.[0];
      refs.dialogueVoiceFileInput.value = "";
      if (file) {
        await handleDialogueAudioFile(file, "voice");
      }
    });
    refs.dialogueSoundEffectFileInput.addEventListener("change", async () => {
      const file = refs.dialogueSoundEffectFileInput.files?.[0];
      refs.dialogueSoundEffectFileInput.value = "";
      if (file) {
        await handleDialogueAudioFile(file, "sfx");
      }
    });
    refs.previewDialogueVoiceBtn.addEventListener("click", () =>
      previewSelectedDialogueAudio("voice"),
    );
    refs.previewDialogueSoundEffectBtn.addEventListener("click", () =>
      previewSelectedDialogueAudio("sfx"),
    );
    refs.uploadDialoguePortraitBtn.addEventListener("click", () =>
      refs.dialoguePortraitFileInput.click(),
    );
    refs.dialoguePortraitFileInput.addEventListener("change", async () => {
      const file = refs.dialoguePortraitFileInput.files?.[0];
      refs.dialoguePortraitFileInput.value = "";
      if (file) {
        await handleDialoguePortraitFile(file);
      }
    });
    refs.removeDialoguePortraitBtn.addEventListener(
      "click",
      removeDialoguePortrait,
    );
    refs.dialoguePortraitPositionSelect.addEventListener(
      "change",
      handleDialoguePortraitSettingChange,
    );
    refs.dialoguePortraitScaleRange.addEventListener(
      "input",
      handleDialoguePortraitSettingChange,
    );
    refs.dialoguePortraitScaleInput.addEventListener(
      "change",
      handleDialoguePortraitSettingChange,
    );
    refs.addDialogueOptionBtn.addEventListener("click", addDialogueOption);
    refs.dialogueOptionsList.addEventListener("input", handleDialogueOptionFieldInput);
    refs.dialogueOptionsList.addEventListener("change", handleDialogueOptionFieldInput);
    refs.dialogueOptionsList.addEventListener("click", handleDialogueOptionListClick);
    refs.deleteDialogueNodeBtn.addEventListener("click", deleteDialogueNode);
    refs.closeAudioBtn.addEventListener("click", closeAudioManager);
    refs.audioModal.addEventListener("click", (event) => {
      if (event.target === refs.audioModal) {
        closeAudioManager();
      }
    });
    refs.addAudioBtn.addEventListener("click", () => refs.audioAssetFileInput.click());
    refs.audioAssetFileInput.addEventListener("change", async () => {
      const file = refs.audioAssetFileInput.files?.[0];
      refs.audioAssetFileInput.value = "";
      if (file) {
        await addAudioAssetFromFile(file);
      }
    });
    refs.audioAssetList.addEventListener("click", handleAudioAssetListClick);
    refs.audioAssetNameInput.addEventListener("change", handleAudioAssetNameInput);
    refs.audioAssetTypeSelect.addEventListener("change", handleAudioAssetTypeChange);
    refs.previewAudioAssetBtn.addEventListener("click", previewSelectedAudioAsset);
    refs.deleteAudioAssetBtn.addEventListener("click", deleteAudioAsset);
    refs.closeAssetLibraryBtn.addEventListener("click", closeAssetLibrary);
    refs.assetLibraryModal.addEventListener("click", (event) => {
      if (event.target === refs.assetLibraryModal) {
        closeAssetLibrary();
      }
    });
    refs.assetCategoryFilters.addEventListener("click", handleAssetCategoryClick);
    refs.assetLibraryGrid.addEventListener("click", handleAssetLibraryGridClick);
    refs.closeUiStudioBtn.addEventListener("click", closeUiStudio);
    refs.addUiImageBtn.addEventListener("click", () => openAssetLibrary("ui"));
    refs.addUiTextBtn.addEventListener("click", addUiTextElement);
    refs.addUiBackpackBtn.addEventListener("click", addUiBackpackElement);
    refs.uiElementList.addEventListener("click", handleUiElementListClick);
    refs.uiEditorLayer.addEventListener("pointerdown", handleUiEditorPointerDown);
    refs.uiElementNameInput.addEventListener("input", handleUiElementFieldInput);
    refs.uiElementActionSelect.addEventListener("change", handleUiElementFieldInput);
    refs.uiElementDialogueTargetSelect.addEventListener(
      "change",
      handleUiElementFieldInput,
    );
    refs.uiElementSceneTargetSelect.addEventListener("change", handleUiElementFieldInput);
    [
      refs.uiElementXInput,
      refs.uiElementYInput,
      refs.uiElementWInput,
      refs.uiElementHInput,
    ].forEach((input) => input.addEventListener("change", handleUiElementRectInput));
    refs.uiElementTextInput.addEventListener("input", handleUiElementFieldInput);
    refs.uiElementFontSelect.addEventListener("change", handleUiElementFieldInput);
    refs.uiElementFontSizeInput.addEventListener("change", handleUiElementFieldInput);
    refs.uiElementTextColorInput.addEventListener("input", handleUiElementFieldInput);
    refs.uiElementTextAlignSelect.addEventListener("change", handleUiElementFieldInput);
    refs.uiElementVisibleToggle.addEventListener("change", handleUiElementFieldInput);
    refs.chooseUiImageAssetBtn.addEventListener("click", () => openAssetLibrary("ui"));
    refs.uploadUiImageBtn.addEventListener("click", () => refs.uiImageFileInput.click());
    refs.uiImageFileInput.addEventListener("change", async () => {
      const file = refs.uiImageFileInput.files?.[0];
      refs.uiImageFileInput.value = "";
      if (file) {
        await handleUiElementImageFile(file);
      }
    });
    refs.duplicateUiElementBtn.addEventListener("click", duplicateUiElement);
    refs.deleteUiElementBtn.addEventListener("click", deleteUiElement);

    refs.projectFileInput.addEventListener("change", async () => {
      const file = refs.projectFileInput.files?.[0];
      refs.projectFileInput.value = "";
      if (file) {
        await importProjectFile(file);
      }
    });

    refs.backgroundFileInput.addEventListener("change", async () => {
      const file = refs.backgroundFileInput.files?.[0];
      refs.backgroundFileInput.value = "";
      if (file) {
        await handleBackgroundFile(file);
      }
    });
    refs.replaceVideoBtn.addEventListener("click", chooseVideoFile);
    refs.removeVideoBtn.addEventListener("click", removeBackgroundVideo);
    refs.sceneVideoLoopToggle.addEventListener(
      "change",
      handleSceneVideoLoopChange,
    );
    refs.videoFileInput.addEventListener("change", async () => {
      const file = refs.videoFileInput.files?.[0];
      refs.videoFileInput.value = "";
      if (file) {
        await handleBackgroundVideoFile(file);
      }
    });
    refs.uploadSceneMusicBtn.addEventListener("click", () => {
      if (!previewMode) {
        refs.sceneMusicFileInput.click();
      }
    });
    refs.openSceneAudioManagerBtn.addEventListener("click", openAudioManager);
    refs.sceneMusicFileInput.addEventListener("change", async () => {
      const file = refs.sceneMusicFileInput.files?.[0];
      refs.sceneMusicFileInput.value = "";
      if (file) {
        await handleSceneMusicFile(file);
      }
    });

    refs.addSceneBtn.addEventListener("click", addScene);
    refs.sceneList.addEventListener("click", handleSceneListClick);
    refs.sceneList.addEventListener("dblclick", handleSceneListDoubleClick);

    refs.selectToolBtn.addEventListener("click", () => setTool("select"));
    refs.drawToolBtn.addEventListener("click", () => setTool("draw"));
    refs.triangleToolBtn.addEventListener("click", () => setTool("triangle"));
    refs.textToolBtn.addEventListener("click", () => setTool("text"));
    refs.imageToolBtn.addEventListener("click", () => setTool("image"));
    refs.pickupToolBtn.addEventListener("click", () => setTool("pickup"));
    refs.sfxVolumeToolBtn.addEventListener("click", () => setTool("audio-sfx"));
    refs.musicVolumeToolBtn.addEventListener("click", () =>
      setTool("audio-music"),
    );
    refs.labelToggleBtn.addEventListener("click", toggleLabels);
    refs.invisibleToggleBtn.addEventListener(
      "click",
      toggleInvisibleHotspotVisibility,
    );
    refs.motionToggleBtn.addEventListener("click", toggleMotionPreview);
    refs.replaceSceneImageBtn.addEventListener("click", chooseBackgroundFile);
    refs.openInspectorBtn.addEventListener("click", openInspector);
    refs.closeInspectorBtn.addEventListener("click", closeInspector);
    refs.collapsedInspectorBtn.addEventListener("click", openInspector);
    refs.panelScrim.addEventListener("click", closeInspector);

    refs.previewBtn.addEventListener("click", togglePreview);
    refs.previewBackpackBtn.addEventListener("click", togglePreviewBackpack);
    refs.previewBackpackCloseBtn.addEventListener("click", closePreviewBackpack);
    refs.previewInventoryGrid.addEventListener("click", handlePreviewBackpackItemClick);
    refs.clearHeldItemBtn.addEventListener("click", clearPreviewHeldItem);
    refs.closePreviewDialogueBtn.addEventListener("click", endPreviewDialogue);
    refs.previewDialogueOptions.addEventListener("click", handlePreviewDialogueOptionClick);
    refs.emptyUploadBtn.addEventListener("click", chooseBackgroundFile);
    refs.replaceBackgroundBtn.addEventListener("click", chooseBackgroundFile);
    refs.removeBackgroundBtn.addEventListener("click", removeBackground);

    refs.duplicateSceneBtn.addEventListener("click", duplicateActiveScene);
    refs.deleteSceneBtn.addEventListener("click", deleteActiveScene);
    refs.duplicateHotspotBtn.addEventListener("click", duplicateSelectedHotspot);
    refs.deleteHotspotBtn.addEventListener("click", () => deleteSelectedHotspot(true));

    refs.sceneNameInput.addEventListener("input", handleSceneNameInput);
    refs.scenePasswordEnabledToggle.addEventListener(
      "change",
      handleScenePasswordChange,
    );
    refs.scenePasswordInput.addEventListener("input", handleScenePasswordChange);
    refs.scenePasswordTargetSelect.addEventListener(
      "change",
      handleScenePasswordTargetChange,
    );
    refs.sceneMusicSelect.addEventListener("change", handleSceneMusicChange);
    refs.sceneMusicVolumeInput.addEventListener("change", handleSceneMusicChange);
    refs.sceneMusicLoopToggle.addEventListener("change", handleSceneMusicChange);
    refs.hotspotShapeSelect.addEventListener("change", handleHotspotShapeChange);
    refs.hotspotNameInput.addEventListener("input", handleHotspotNameInput);
    refs.hotspotInteractionHintToggle.addEventListener(
      "change",
      handleHotspotInteractionHintChange,
    );
    refs.hotspotTypeSelect.addEventListener("change", handleHotspotTypeChange);
    refs.hotspotInvisibleToggle.addEventListener(
      "change",
      handleHotspotInvisibleChange,
    );
    refs.hotspotPasswordDigitSelect.addEventListener(
      "change",
      handleHotspotPasswordDigitChange,
    );
    refs.hotspotGlowColorInputs.forEach((input) => {
      input.addEventListener("change", handleHotspotGlowColorChange);
    });
    refs.hotspotConcealedToggle.addEventListener(
      "change",
      handleHotspotActivationChange,
    );
    refs.hotspotVideoEndToggle.addEventListener(
      "change",
      handleHotspotActivationChange,
    );
    refs.hotspotRequireMinMusicToggle.addEventListener(
      "change",
      handleHotspotActivationChange,
    );
    refs.hotspotPickupDescriptionInput.addEventListener(
      "input",
      handleHotspotPickupDescriptionInput,
    );
    refs.hotspotResultInput.addEventListener("input", handleHotspotTextField);
    refs.hotspotRequiredItemModeSelect.addEventListener(
      "change",
      handleHotspotRequiredItemModeChange,
    );
    refs.hotspotRequiredItemsList.addEventListener(
      "change",
      handleHotspotRequiredItemsChange,
    );
    refs.hotspotGrantedItemsList.addEventListener(
      "change",
      handleHotspotGrantedItemsChange,
    );
    refs.hotspotGrantedItemInput.addEventListener("input", handleHotspotTextField);
    refs.hotspotGrantedItemInput.addEventListener("blur", ensureHotspotItemDefinitions);
    refs.hotspotTargetSceneSelect.addEventListener("change", handleHotspotTargetChange);
    refs.addHotspotDialogueTriggerBtn.addEventListener(
      "click",
      addHotspotDialogueTrigger,
    );
    refs.hotspotDialogueTriggerList.addEventListener(
      "input",
      handleHotspotDialogueTriggerFieldInput,
    );
    refs.hotspotDialogueTriggerList.addEventListener(
      "change",
      handleHotspotDialogueTriggerFieldInput,
    );
    refs.hotspotDialogueTriggerList.addEventListener(
      "click",
      handleHotspotDialogueTriggerListClick,
    );
    refs.hotspotSoundEffectSelect.addEventListener(
      "change",
      handleHotspotSoundEffectChange,
    );
    refs.hotspotSoundEffectVolumeInput.addEventListener(
      "change",
      handleHotspotSoundEffectChange,
    );
    refs.hotspotNoteInput.addEventListener("input", handleHotspotTextField);

    [refs.hotspotXInput, refs.hotspotYInput, refs.hotspotWInput, refs.hotspotHInput].forEach(
      (input) => input.addEventListener("change", applyCoordinateInputs),
    );
    refs.hotspotSizeRange.addEventListener("input", handleTriangleSizeInput);
    refs.hotspotSizeInput.addEventListener("change", handleTriangleSizeInput);
    refs.normalizeTriangleSizeBtn.addEventListener(
      "click",
      normalizeTriangleSizesInActiveScene,
    );
    refs.hotspotRotationRange.addEventListener("input", handleHotspotRotationInput);
    refs.hotspotRotationInput.addEventListener("change", handleHotspotRotationInput);
    refs.hotspotDirectionKeySelect.addEventListener(
      "change",
      handleHotspotDirectionKeyChange,
    );
    refs.hotspotTextInput.addEventListener("input", handleHotspotTextContentInput);
    refs.hotspotFontSizeRange.addEventListener("input", handleHotspotTextStyleInput);
    [
      refs.hotspotFontFamilySelect,
      refs.hotspotFontSizeInput,
      refs.hotspotFontWeightSelect,
      refs.hotspotLineHeightInput,
      refs.hotspotLetterSpacingInput,
      refs.hotspotTextColorInput,
      refs.hotspotTextAlignSelect,
    ].forEach((input) => {
      input.addEventListener("change", handleHotspotTextStyleInput);
      if (input === refs.hotspotTextColorInput) {
        input.addEventListener("input", handleHotspotTextStyleInput);
      }
    });
    refs.hotspotFadeInToggle.addEventListener("change", handleHotspotFadeChange);
    [refs.hotspotFadeDelayInput, refs.hotspotFadeDurationInput].forEach((input) => {
      input.addEventListener("change", handleHotspotFadeChange);
    });
    refs.uploadHotspotImageBtn.addEventListener("click", () =>
      refs.hotspotImageFileInput.click(),
    );
    refs.hotspotImageFileInput.addEventListener("change", async () => {
      const file = refs.hotspotImageFileInput.files?.[0];
      refs.hotspotImageFileInput.value = "";
      if (file) {
        await handleHotspotImageFile(file);
      }
    });
    refs.removeHotspotImageBtn.addEventListener("click", removeHotspotImage);
    refs.browseUiAssetsBtn.addEventListener("click", openAssetLibrary);
    refs.hotspotImageFitSelect.addEventListener("change", handleHotspotImageSettingChange);
    refs.hotspotImageOpacityRange.addEventListener(
      "input",
      handleHotspotImageSettingChange,
    );
    refs.hotspotImageOpacityInput.addEventListener(
      "change",
      handleHotspotImageSettingChange,
    );

    refs.stage.addEventListener("pointerdown", handleStagePointerDown);
    refs.hotspotLayer.addEventListener("pointerdown", handleHotspotPointerDown);
    refs.hotspotLayer.addEventListener("click", handleHotspotLayerClick);
    refs.hotspotLayer.addEventListener("input", handleGlobalUiInput);
    refs.hotspotLayer.addEventListener("keydown", handleHotspotLayerKeyDown);
    refs.hotspotLayer.addEventListener("animationend", handleHotspotAnimationEnd);
    refs.globalUiLayer.addEventListener("click", handleGlobalUiAction);

    refs.stageRegion.addEventListener("dragenter", handleDragEnter);
    refs.stageRegion.addEventListener("dragover", handleDragOver);
    refs.stageRegion.addEventListener("dragleave", handleDragLeave);
    refs.stageRegion.addEventListener("drop", handleDrop);
    window.addEventListener("dragover", preventBrowserFileNavigation);
    window.addEventListener("drop", preventBrowserFileNavigation);

    document.addEventListener("keydown", handleGlobalKeyDown);
    document.addEventListener(
      "pointerdown",
      (event) => {
        if (
          previewMode &&
          previewAudioPanel &&
          !(
            event.target instanceof Element &&
            event.target.closest(
              ".ui-overlay-audio, [data-preview-audio-control]",
            )
          )
        ) {
          closePreviewAudioPanels();
        }
        if (
          previewMode &&
          previewMusicAudio &&
          previewMusicAudio.paused &&
          !previewMusicAudio.ended
        ) {
          playPreviewMusicAudio(previewMusicAudio);
        }
      },
      { capture: true },
    );
    refs.bgImage.addEventListener("load", fitStage);
    refs.bgVideo.addEventListener("loadedmetadata", handleBackgroundVideoMetadata);
    refs.bgVideo.addEventListener("ended", () => {
      if (isReverseVideoPreviewScene()) {
        previewVideoMode = "ended";
      }
      revealPreviewVideoEndHotspots();
    });
    refs.bgVideo.addEventListener("timeupdate", () => {
      if (
        !previewMode ||
        !Number.isFinite(refs.bgVideo.duration) ||
        refs.bgVideo.duration <= 0
      ) {
        return;
      }
      if (refs.bgVideo.currentTime >= refs.bgVideo.duration - 0.06) {
        revealPreviewVideoEndHotspots();
      } else if (previewVideoEndReached) {
        hidePreviewVideoEndHotspots();
      }
    });
    refs.bgReverseVideo.addEventListener("playing", () => {
      if (isReverseVideoPreviewScene() && previewVideoMode === "rewind") {
        refs.stage.classList.add("is-video-rewinding");
      }
    });
    refs.bgReverseVideo.addEventListener("ended", () => {
      if (isReverseVideoPreviewScene() && previewVideoMode === "rewind") {
        stopPreviewVideoPlayback({ resetTime: true });
      }
    });
  }

  function createDefaultProject() {
    const firstScene = createScene(1);
    return {
      format: "mijing-puzzle-project",
      formatVersion: FORMAT_VERSION,
      name: "未命名解谜项目",
      pixelBlockSizeVersion: PIXEL_BLOCK_SIZE_VERSION,
      sceneVideoVersion: SCENE_VIDEO_VERSION,
      dualVideoVersion: DUAL_VIDEO_VERSION,
      activeSceneId: firstScene.id,
      savedAt: 0,
      scenes: [firstScene],
      items: [],
      dialogues: [],
      audioAssets: [],
      uiElements: [],
    };
  }

  function createScene(index) {
    return {
      id: createId("scene"),
      name: `场景 ${index}`,
      image: "",
      imageName: "",
      imageWidth: 0,
      imageHeight: 0,
      video: "",
      videoName: "",
      videoWidth: 0,
      videoHeight: 0,
      videoLoop: true,
      videoPlaybackMode: "",
      reverseVideo: "",
      reverseVideoName: "",
      passwordEnabled: false,
      passwordSequence: "",
      passwordTargetSceneId: "",
      musicId: "",
      musicVolume: 70,
      musicLoop: true,
      hotspots: [],
    };
  }

  function createItem(index = 1) {
    return {
      id: createId("item"),
      name: getNextItemName(`物品 ${index}`),
      description: "",
      color: ITEM_COLORS[(index - 1) % ITEM_COLORS.length],
      initial: false,
    };
  }

  function createDialogueNode(index = 1) {
    return {
      id: createId("node"),
      name: `节点 ${index}`,
      speaker: "",
      text: "",
      highlightTexts: [],
      portrait: "",
      portraitName: "",
      portraitPosition: "left",
      portraitScale: 100,
      voiceId: "",
      voiceVolume: 100,
      soundEffectId: "",
      soundEffectVolume: 70,
      grantedItems: [],
      options: [],
    };
  }

  function createDialogue(index = 1) {
    const firstNode = createDialogueNode(1);
    return {
      id: createId("dialogue"),
      name: `对话 ${index}`,
      startNodeId: firstNode.id,
      textFont: "sans",
      textSize: 16,
      lineHeight: 1.55,
      boxWidth: 34,
      nodes: [firstNode],
    };
  }

  function createDialogueOption(index = 1) {
    return {
      id: createId("option"),
      text: `选项 ${index}`,
      nextNodeId: "",
      targetSceneId: "",
    };
  }

  function createUiElement(kind, index = 1, rect = null) {
    const nextKind = normalizeUiElementKind(kind);
    const audioControl = isAudioControlKind(nextKind);
    const defaultName =
      nextKind === "text"
        ? `UI 文字 ${index}`
        : nextKind === "backpack"
          ? "背包按钮"
          : nextKind === "audio-sfx"
            ? "音效音量"
            : nextKind === "audio-music"
              ? "音乐音量"
              : `UI 图片 ${index}`;
    return {
      id: createId("ui"),
      name: defaultName,
      kind: nextKind,
      rect: normalizeRect(rect || { x: 12, y: 12, w: 24, h: 10 }),
      image: "",
      imageName: "",
      text:
        nextKind === "text"
          ? "界面文字"
          : nextKind === "backpack"
            ? "背包"
            : nextKind === "audio-sfx"
              ? "音效"
              : nextKind === "audio-music"
                ? "音乐"
                : "",
      fontFamily: audioControl ? "changban" : "pixel",
      fontSize: audioControl ? 16 : 18,
      textColor: audioControl ? "#eee3c8" : "#ffffff",
      textAlign: "center",
      action: nextKind === "backpack" ? "backpack" : "none",
      dialogueId: "",
      targetSceneId: "",
      visible: true,
    };
  }

  function squareRectAroundCenter(rect, size = DEFAULT_TRIANGLE_SIZE) {
    const centerX = numberOr(rect?.x, 0) + numberOr(rect?.w, size) / 2;
    const centerY = numberOr(rect?.y, 0) + numberOr(rect?.h, size) / 2;
    return normalizeRect({
      x: centerX - size / 2,
      y: centerY - size / 2,
      w: size,
      h: size,
    });
  }

  function setTriangleHotspotSize(hotspot, size = DEFAULT_TRIANGLE_SIZE) {
    if (!hotspot || normalizeShape(hotspot.shape) !== "triangle") {
      return false;
    }
    hotspot.rect = squareRectAroundCenter(hotspot.rect, size);
    return true;
  }

  function normalizeTriangleSizesInActiveScene() {
    const scene = getActiveScene();
    let changed = 0;
    scene.hotspots.forEach((hotspot) => {
      if (setTriangleHotspotSize(hotspot, DEFAULT_TRIANGLE_SIZE)) {
        changed += 1;
      }
    });

    if (changed === 0) {
      showToast("当前场景没有方向键", "error");
      return;
    }

    scheduleSave();
    renderAll();
    showToast(`已将 ${changed} 个方向键统一为 ${DEFAULT_TRIANGLE_SIZE}%`);
  }

  function createHotspot(rect, index = 1, shape = "rect", objectType = "inspect") {
    const nextShape = normalizeShape(shape);
    const nextType = HOTSPOT_TYPES[objectType] ? objectType : "inspect";
    const audioControl = isAudioHotspotType(nextType);
    const audioKind = audioControl ? getAudioHotspotKind(nextType) : "";
    const hotspotRect = nextShape === "triangle"
      ? squareRectAroundCenter(rect, DEFAULT_TRIANGLE_SIZE)
      : normalizeRect(rect);
    return {
      id: createId("hotspot"),
      name: audioControl
        ? audioKind === "sfx"
          ? "音效音量"
          : "音乐音量"
        : defaultObjectName(nextShape, index),
      shape: nextShape,
      type: nextType,
      rect: hotspotRect,
      rotation: 0,
      directionKey: nextShape === "triangle" ? "w" : "",
      invisible: false,
      passwordDigit: "",
      hoverGlowColor: "gold",
      concealedUntilActivated: false,
      appearAfterVideoEnd: false,
      requiresMinMusic: false,
      showInteractionHint: false,
      text:
        shape === "text"
          ? audioControl
            ? audioKind === "sfx"
              ? "音效"
              : "音乐"
            : "文字描述"
          : "",
      fontFamily: audioControl ? "changban" : "pixel",
      fontSize: audioControl ? 18 : 24,
      fontWeight: audioControl ? 400 : 600,
      lineHeight: 1.25,
      letterSpacing: 0.5,
      textColor: audioControl ? "#eee3c8" : "#f8faf8",
      textAlign: audioControl ? "center" : "left",
      fadeIn: shape === "text" && !audioControl,
      fadeDelay: 0.6,
      fadeDuration: 4.5,
      image: "",
      imageName: "",
      imageFit: "contain",
      imageOpacity: 100,
      soundEffectId: "",
      soundEffectVolume: 100,
      resultText: "",
      requiredItem: "",
      requiredItems: [],
      requiredItemMode: "held",
      grantedItem: "",
      grantedItems: [],
      targetSceneId: "",
      dialogueId: "",
      dialogueTriggers: [],
      note: "",
    };
  }

  function createDialogueTrigger(dialogueId = "", index = 1) {
    return {
      id: createId("dialogue_trigger"),
      name: `对话 ${index}`,
      dialogueId,
      condition: "always",
      requiredItems: [],
      targetSceneId: "",
      sceneTransitionTiming: "after",
      repeatable: false,
    };
  }

  function createId(prefix) {
    const time = Date.now().toString(36);
    const random = Math.random().toString(36).slice(2, 8);
    return `${prefix}_${time}_${random}`;
  }

  function loadSavedProject() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? normalizeProject(JSON.parse(saved)) : null;
    } catch (error) {
      console.warn("Unable to load saved project.", error);
      return null;
    }
  }

  function openEditorDatabase() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      let request;
      try {
        request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(DATABASE_STORE)) {
          database.createObjectStore(DATABASE_STORE, { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("无法打开项目数据库"));
    });
  }

  async function restoreIndexedProject() {
    let database = null;
    try {
      database = await openEditorDatabase();
      if (!database) {
        return;
      }
      const record = await new Promise((resolve, reject) => {
        const transaction = database.transaction(DATABASE_STORE, "readonly");
        const request = transaction.objectStore(DATABASE_STORE).get(DATABASE_PROJECT_KEY);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error || new Error("无法读取项目数据库"));
      });
      const localSavedAt = project.savedAt || 0;
      if (record?.project && (record.savedAt || 0) >= localSavedAt) {
        const restored = normalizeProject(record.project);
        project = restored;
        activeSceneId = getValidSceneId(restored.activeSceneId);
        previewSceneId = activeSceneId;
        return;
      }
      if (window.localStorage.getItem(STORAGE_KEY)) {
        project.savedAt = Date.now();
        await persistProjectToDatabase(project);
      }
    } catch (error) {
      console.warn("Unable to restore project database.", error);
    } finally {
      database?.close();
    }
  }

  async function persistProjectToDatabase(projectToSave) {
    const database = await openEditorDatabase();
    if (!database) {
      return false;
    }
    try {
      await new Promise((resolve, reject) => {
        const transaction = database.transaction(DATABASE_STORE, "readwrite");
        transaction.objectStore(DATABASE_STORE).put({
          key: DATABASE_PROJECT_KEY,
          savedAt: projectToSave.savedAt || Date.now(),
          project: projectToSave,
        });
        transaction.oncomplete = () => resolve();
        transaction.onerror = () =>
          reject(transaction.error || new Error("无法写入项目数据库"));
        transaction.onabort = () =>
          reject(transaction.error || new Error("项目数据库写入被中止"));
      });
      return true;
    } finally {
      database.close();
    }
  }

  function normalizeProject(raw) {
    if (!raw || typeof raw !== "object" || !Array.isArray(raw.scenes) || raw.scenes.length === 0) {
      throw new Error("项目文件缺少有效的场景数据。");
    }

    const usedItemIds = new Set();
    const usedItemNames = new Set();
    const items = (Array.isArray(raw.items) ? raw.items : [])
      .filter((rawItem) => rawItem && typeof rawItem === "object")
      .map((rawItem, itemIndex) => {
        let itemId = cleanId(rawItem.id) || createId("item");
        if (usedItemIds.has(itemId)) {
          itemId = createId("item");
        }
        usedItemIds.add(itemId);

        const requestedName = cleanText(rawItem.name, 80) || `物品 ${itemIndex + 1}`;
        const name = makeUniqueItemName(requestedName, usedItemNames);
        usedItemNames.add(name);
        return {
          id: itemId,
          name,
          description: cleanText(rawItem.description, 500),
          color: normalizeItemColor(rawItem.color),
          initial: Boolean(rawItem.initial),
        };
      });

    const usedAudioIds = new Set();
    const usedAudioNames = new Set();
    const audioAssets = (Array.isArray(raw.audioAssets) ? raw.audioAssets : [])
      .filter((rawAudio) => rawAudio && typeof rawAudio === "object")
      .map((rawAudio, audioIndex) => {
        let audioId = cleanId(rawAudio.id) || createId("audio");
        if (usedAudioIds.has(audioId)) {
          audioId = createId("audio");
        }
        usedAudioIds.add(audioId);
        const requestedName =
          cleanText(rawAudio.name, 100) ||
          cleanText(rawAudio.fileName, 100) ||
          `音频 ${audioIndex + 1}`;
        const name = makeUniqueAudioName(requestedName, usedAudioNames);
        usedAudioNames.add(name);
        return {
          id: audioId,
          name,
          type: normalizeAudioType(rawAudio.type),
          data: normalizeAudioSource(rawAudio.data),
          fileName: cleanText(rawAudio.fileName, 240),
          mime: cleanText(rawAudio.mime, 120),
        };
      });

    const usedDialogueIds = new Set();
    const dialogues = (Array.isArray(raw.dialogues) ? raw.dialogues : [])
      .filter((rawDialogue) => rawDialogue && typeof rawDialogue === "object")
      .map((rawDialogue, dialogueIndex) => {
        let dialogueId = cleanId(rawDialogue.id) || createId("dialogue");
        if (usedDialogueIds.has(dialogueId)) {
          dialogueId = createId("dialogue");
        }
        usedDialogueIds.add(dialogueId);

        const usedNodeIds = new Set();
        const nodes = (Array.isArray(rawDialogue.nodes) ? rawDialogue.nodes : [])
          .filter((rawNode) => rawNode && typeof rawNode === "object")
          .map((rawNode, nodeIndex) => {
            let nodeId = cleanId(rawNode.id) || createId("node");
            if (usedNodeIds.has(nodeId)) {
              nodeId = createId("node");
            }
            usedNodeIds.add(nodeId);

            const usedOptionIds = new Set();
            const options = (Array.isArray(rawNode.options) ? rawNode.options : [])
              .filter((rawOption) => rawOption && typeof rawOption === "object")
              .map((rawOption, optionIndex) => {
                let optionId = cleanId(rawOption.id) || createId("option");
                if (usedOptionIds.has(optionId)) {
                  optionId = createId("option");
                }
                usedOptionIds.add(optionId);
                return {
                  id: optionId,
                  text:
                    cleanText(rawOption.text, 240) ||
                    `选项 ${optionIndex + 1}`,
                  nextNodeId: cleanText(rawOption.nextNodeId, 160),
                  targetSceneId: cleanText(rawOption.targetSceneId, 160),
                };
              });

            return {
              id: nodeId,
              name: cleanText(rawNode.name, 80) || `节点 ${nodeIndex + 1}`,
              speaker: cleanText(rawNode.speaker, 80),
              text: cleanText(rawNode.text, 2000),
              highlightTexts: normalizeDialogueHighlights(
                rawNode.highlightTexts || rawNode.highlights,
              ),
              portrait: typeof rawNode.portrait === "string" ? rawNode.portrait : "",
              portraitName: cleanText(rawNode.portraitName, 240),
              portraitPosition: normalizePortraitPosition(rawNode.portraitPosition),
              portraitScale: normalizePortraitScale(rawNode.portraitScale),
              voiceId: cleanText(rawNode.voiceId, 160),
              voiceVolume: normalizeAudioVolume(rawNode.voiceVolume ?? 100),
              soundEffectId: cleanText(rawNode.soundEffectId, 160),
              soundEffectVolume: normalizeAudioVolume(rawNode.soundEffectVolume),
              grantedItems: normalizeRequiredItems(
                rawNode.grantedItems || rawNode.givenItems,
              ),
              options,
            };
          });

        const nodeIds = new Set(nodes.map((node) => node.id));
        nodes.forEach((node) => {
          node.options.forEach((option) => {
            if (option.nextNodeId && !nodeIds.has(option.nextNodeId)) {
              option.nextNodeId = "";
            }
          });
        });
        const requestedStartId = cleanId(rawDialogue.startNodeId);
        const startNodeId = nodeIds.has(requestedStartId)
          ? requestedStartId
          : nodes[0]?.id || "";

        return {
          id: dialogueId,
          name: cleanText(rawDialogue.name, 80) || `对话 ${dialogueIndex + 1}`,
          startNodeId,
          textFont: normalizeTextFont(rawDialogue.textFont),
          textSize: normalizeDialogueTextSize(rawDialogue.textSize),
          lineHeight: normalizeDialogueLineHeight(rawDialogue.lineHeight),
          boxWidth: normalizeDialogueBoxWidth(rawDialogue.boxWidth),
          nodes,
        };
      });

    const usedUiElementIds = new Set();
    const uiElements = (Array.isArray(raw.uiElements) ? raw.uiElements : [])
      .filter(
        (rawElement) =>
          rawElement &&
          typeof rawElement === "object" &&
          rawElement.kind !== "audio-sfx" &&
          rawElement.kind !== "audio-music",
      )
      .map((rawElement, elementIndex) => {
        let elementId = cleanId(rawElement.id) || createId("ui");
        if (usedUiElementIds.has(elementId)) {
          elementId = createId("ui");
        }
        usedUiElementIds.add(elementId);
        const kind = normalizeUiElementKind(rawElement.kind);
        return {
          id: elementId,
          name:
            cleanText(rawElement.name, 80) ||
            (kind === "text"
              ? `UI 文字 ${elementIndex + 1}`
              : kind === "backpack"
                ? "背包按钮"
                : `UI 图片 ${elementIndex + 1}`),
          kind,
          rect: normalizeRect(
            rawElement.rect || { x: 12, y: 12, w: 30, h: 10 },
          ),
          image: normalizeHotspotImageSource(rawElement.image),
          imageName: cleanText(rawElement.imageName, 240),
          text: cleanText(rawElement.text, 500),
          fontFamily: normalizeTextFont(rawElement.fontFamily),
          fontSize: normalizeUiFontSize(rawElement.fontSize),
          textColor: normalizeTextColor(rawElement.textColor),
          textAlign: normalizeTextAlign(rawElement.textAlign),
          action: isAudioControlKind(kind)
            ? "none"
            : normalizeUiAction(rawElement.action),
          dialogueId: cleanText(rawElement.dialogueId, 160),
          targetSceneId: cleanText(rawElement.targetSceneId, 160),
          visible: rawElement.visible !== false,
        };
      });
    const usedSceneIds = new Set();
    const scenes = raw.scenes.map((rawScene, sceneIndex) => {
      if (!rawScene || typeof rawScene !== "object") {
        throw new Error(`第 ${sceneIndex + 1} 个场景格式无效。`);
      }

      let sceneId = cleanId(rawScene.id) || createId("scene");
      if (usedSceneIds.has(sceneId)) {
        sceneId = createId("scene");
      }
      usedSceneIds.add(sceneId);

      const usedHotspotIds = new Set();
      const hotspots = Array.isArray(rawScene.hotspots)
        ? rawScene.hotspots.map((rawHotspot, hotspotIndex) => {
            if (!rawHotspot || typeof rawHotspot !== "object") {
              throw new Error(`场景「${rawScene.name || sceneIndex + 1}」中有无效热点。`);
            }

            let hotspotId = cleanId(rawHotspot.id) || createId("hotspot");
            if (usedHotspotIds.has(hotspotId)) {
              hotspotId = createId("hotspot");
            }
            usedHotspotIds.add(hotspotId);

            const type = HOTSPOT_TYPES[rawHotspot.type] ? rawHotspot.type : "inspect";
            const shape = normalizeShape(rawHotspot.shape);
            const requiredItems = normalizeRequiredItems(
              rawHotspot.requiredItems || rawHotspot.requiredItem,
            );
            const grantedItems = normalizeRequiredItems(
              rawHotspot.grantedItems || rawHotspot.grantedItem,
            );
            const usedTriggerIds = new Set();
            const dialogueTriggers = (
              Array.isArray(rawHotspot.dialogueTriggers)
                ? rawHotspot.dialogueTriggers
                : []
            )
              .filter((trigger) => trigger && typeof trigger === "object")
              .map((trigger, triggerIndex) => {
                let triggerId =
                  cleanId(trigger.id) || createId("dialogue_trigger");
                if (usedTriggerIds.has(triggerId)) {
                  triggerId = createId("dialogue_trigger");
                }
                usedTriggerIds.add(triggerId);
                return {
                  id: triggerId,
                  name:
                    cleanText(trigger.name, 80) ||
                    `对话 ${triggerIndex + 1}`,
                  dialogueId: cleanText(trigger.dialogueId, 160),
                  condition: normalizeDialogueTriggerCondition(
                    trigger.condition,
                  ),
                  requiredItems: normalizeRequiredItems(
                    trigger.requiredItems || trigger.items,
                  ),
                  targetSceneId: cleanText(trigger.targetSceneId, 160),
                  sceneTransitionTiming: normalizeDialogueSceneTiming(
                    trigger.sceneTransitionTiming,
                  ),
                  repeatable:
                    trigger.repeatable === true ||
                    trigger.triggerMode === "repeat",
                };
              })
              .filter((trigger) => trigger.dialogueId);
            return {
              id: hotspotId,
              name: cleanText(rawHotspot.name) || defaultObjectName(shape, hotspotIndex + 1),
              shape,
              type,
              rect: normalizeRect(rawHotspot.rect || rawHotspot),
              rotation: normalizeRotation(rawHotspot.rotation),
              directionKey:
                shape === "triangle"
                  ? normalizeDirectionKey(
                      rawHotspot.directionKey,
                      rawHotspot.rotation,
                    )
                  : "",
              invisible: rawHotspot.invisible === true,
              passwordDigit:
                shape === "rect"
                  ? normalizePasswordDigit(rawHotspot.passwordDigit)
                  : "",
              hoverGlowColor: normalizeHotspotGlowColor(
                rawHotspot.hoverGlowColor,
              ),
              concealedUntilActivated:
                rawHotspot.concealedUntilActivated === true,
              appearAfterVideoEnd:
                shape === "rect" &&
                rawHotspot.appearAfterVideoEnd === true,
              requiresMinMusic: rawHotspot.requiresMinMusic === true,
              showInteractionHint:
                rawHotspot.showInteractionHint === true ||
                Boolean(cleanText(rawHotspot.interactionHint, 200)),
              text: cleanText(rawHotspot.text, 2000),
              fontFamily: normalizeTextFont(rawHotspot.fontFamily),
              fontSize: normalizeFontSize(rawHotspot.fontSize),
              fontWeight: normalizeFontWeight(rawHotspot.fontWeight),
              lineHeight: normalizeLineHeight(rawHotspot.lineHeight),
              letterSpacing: normalizeLetterSpacing(rawHotspot.letterSpacing),
              textColor: normalizeTextColor(rawHotspot.textColor),
              textAlign: normalizeTextAlign(rawHotspot.textAlign),
              fadeIn:
                rawHotspot.fadeIn === undefined
                  ? rawHotspot.fadeOut === undefined
                    ? shape === "text"
                    : Boolean(rawHotspot.fadeOut)
                  : Boolean(rawHotspot.fadeIn),
              fadeDelay: normalizeFadeDelay(rawHotspot.fadeDelay),
              fadeDuration: normalizeFadeDuration(rawHotspot.fadeDuration),
              image: normalizeHotspotImageSource(rawHotspot.image),
              imageName: cleanText(rawHotspot.imageName, 240),
              imageFit: normalizeImageFit(rawHotspot.imageFit),
              imageOpacity: normalizeImageOpacity(rawHotspot.imageOpacity),
              soundEffectId: cleanText(rawHotspot.soundEffectId, 160),
              soundEffectVolume: normalizeAudioVolume(rawHotspot.soundEffectVolume),
              resultText: cleanText(rawHotspot.resultText || rawHotspot.result || "", 2000),
              requiredItem:
                requiredItems[0] || cleanText(rawHotspot.requiredItem, 160),
              requiredItems:
                requiredItems.length > 0
                  ? requiredItems
                  : normalizeRequiredItems(rawHotspot.requiredItem),
              requiredItemMode: normalizeRequiredItemMode(
                rawHotspot.requiredItemMode,
              ),
              grantedItem: grantedItems[0] || "",
              grantedItems,
              targetSceneId: cleanText(rawHotspot.targetSceneId, 160),
              dialogueId: cleanText(rawHotspot.dialogueId, 160),
              dialogueTriggers,
              note: cleanText(rawHotspot.note, 1000),
            };
          })
        : [];

      return {
        id: sceneId,
        name: cleanText(rawScene.name) || `场景 ${sceneIndex + 1}`,
        image: typeof rawScene.image === "string" ? rawScene.image : "",
        imageName: cleanText(rawScene.imageName, 240),
        imageWidth: positiveNumber(rawScene.imageWidth),
        imageHeight: positiveNumber(rawScene.imageHeight),
        video: normalizeVideoSource(rawScene.video),
        videoName: cleanText(rawScene.videoName, 240),
        videoWidth: positiveNumber(rawScene.videoWidth),
        videoHeight: positiveNumber(rawScene.videoHeight),
        videoLoop: rawScene.videoLoop !== false,
        videoPlaybackMode: normalizeVideoPlaybackMode(
          rawScene.videoPlaybackMode,
          sceneId,
          rawScene.name,
        ),
        reverseVideo: normalizeVideoSource(rawScene.reverseVideo),
        reverseVideoName: cleanText(rawScene.reverseVideoName, 240),
        passwordEnabled: rawScene.passwordEnabled === true,
        passwordSequence: normalizePasswordSequence(rawScene.passwordSequence),
        passwordTargetSceneId: cleanText(rawScene.passwordTargetSceneId, 160),
        musicId: cleanText(rawScene.musicId, 160),
        musicVolume: normalizeAudioVolume(rawScene.musicVolume),
        musicLoop: rawScene.musicLoop !== false,
        hotspots,
      };
    });

    const sceneIds = new Set(scenes.map((scene) => scene.id));
    const dialogueIds = new Set(dialogues.map((dialogue) => dialogue.id));
    dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        node.options.forEach((option) => {
          if (option.targetSceneId && !sceneIds.has(option.targetSceneId)) {
            option.targetSceneId = "";
          }
        });
      });
    });
    const audioById = new Map(audioAssets.map((audio) => [audio.id, audio]));
    dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        const voice = audioById.get(node.voiceId);
        if (voice?.type !== "voice") {
          node.voiceId = "";
        }
        const soundEffect = audioById.get(node.soundEffectId);
        if (soundEffect?.type !== "sfx") {
          node.soundEffectId = "";
        }
      });
    });
    scenes.forEach((scene) => {
      if (
        scene.passwordTargetSceneId &&
        (scene.passwordTargetSceneId === scene.id ||
          !sceneIds.has(scene.passwordTargetSceneId))
      ) {
        scene.passwordTargetSceneId = "";
      }
      const music = audioById.get(scene.musicId);
      if (!music) {
        scene.musicId = "";
      }
      scene.hotspots.forEach((hotspot) => {
        if (hotspot.targetSceneId && !sceneIds.has(hotspot.targetSceneId)) {
          hotspot.targetSceneId = "";
        }
        hotspot.dialogueTriggers.forEach((trigger) => {
          if (trigger.targetSceneId && !sceneIds.has(trigger.targetSceneId)) {
            trigger.targetSceneId = "";
          }
        });
        hotspot.dialogueTriggers = hotspot.dialogueTriggers.filter((trigger) =>
          dialogueIds.has(trigger.dialogueId),
        );
        if (
          hotspot.dialogueTriggers.length === 0 &&
          hotspot.dialogueId &&
          dialogueIds.has(hotspot.dialogueId)
        ) {
          hotspot.dialogueTriggers.push(
            createDialogueTrigger(hotspot.dialogueId),
          );
        }
        hotspot.dialogueId = hotspot.dialogueTriggers[0]?.dialogueId || "";
        const soundEffect = audioById.get(hotspot.soundEffectId);
        if (!soundEffect || soundEffect.type !== "sfx") {
          hotspot.soundEffectId = "";
        }
      });
    });
    uiElements.forEach((element) => {
      if (
        element.action === "dialogue" &&
        !dialogueIds.has(element.dialogueId)
      ) {
        element.action = "none";
        element.dialogueId = "";
      }
      if (
        element.action === "scene" &&
        !sceneIds.has(element.targetSceneId)
      ) {
        element.action = "none";
        element.targetSceneId = "";
      }
    });

    scenes.forEach((scene) => {
      scene.hotspots.forEach((hotspot) => {
        const itemNames = [
          ...hotspot.requiredItems,
          ...hotspot.grantedItems,
          ...hotspot.dialogueTriggers.flatMap(
            (trigger) => trigger.requiredItems,
          ),
        ];
        itemNames.forEach((name) => {
          if (!name || usedItemNames.has(name)) {
            return;
          }
          usedItemNames.add(name);
          items.push({
            id: createId("item"),
            name,
            description: "",
            color: ITEM_COLORS[items.length % ITEM_COLORS.length],
            initial: false,
          });
        });
      });
    });
    dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        node.grantedItems.forEach((name) => {
          if (usedItemNames.has(name)) {
            return;
          }
          usedItemNames.add(name);
          items.push({
            id: createId("item"),
            name,
            description: "",
            color: ITEM_COLORS[items.length % ITEM_COLORS.length],
            initial: false,
          });
        });
      });
    });

    const requestedActiveId = cleanId(raw.activeSceneId);
    const activeSceneId = sceneIds.has(requestedActiveId) ? requestedActiveId : scenes[0].id;
    const pixelBlockSizeVersion = positiveNumber(raw.pixelBlockSizeVersion);
    if (pixelBlockSizeVersion < PIXEL_BLOCK_SIZE_VERSION) {
      scenes.forEach((scene) => {
        scene.hotspots.forEach((hotspot) => {
          setTriangleHotspotSize(hotspot, DEFAULT_TRIANGLE_SIZE);
        });
      });
    }
    let sceneVideoVersion = positiveNumber(raw.sceneVideoVersion);
    if (sceneVideoVersion < SCENE_VIDEO_VERSION) {
      const previousTarget =
        scenes.find((scene) => scene.name.trim() === "场景 10") ||
        scenes[9] ||
        null;
      const previousVideoSource = normalizeVideoSource(previousTarget?.video);
      if (
        previousTarget &&
        (previousVideoSource === LEGACY_WOODS_VIDEO_SOURCE ||
          previousVideoSource === SCENE_VIDEO_SOURCE)
      ) {
        previousTarget.video = "";
        previousTarget.videoName = "";
        previousTarget.videoWidth = 0;
        previousTarget.videoHeight = 0;
        previousTarget.videoLoop = true;
      }

      const targetScene =
        scenes.find((scene) => scene.name.trim() === "场景 4") ||
        scenes[3] ||
        null;
      if (targetScene) {
        targetScene.video = SCENE_VIDEO_SOURCE;
        targetScene.videoName = "woodsclear.mp4";
        targetScene.videoWidth = 0;
        targetScene.videoHeight = 0;
        targetScene.videoLoop = true;
      }

      const reverseTarget =
        scenes.find((scene) => scene.id === REVERSE_VIDEO_SCENE_ID) ||
        scenes.find((scene) => scene.name.trim() === REVERSE_VIDEO_SCENE_NAME) ||
        null;
      if (reverseTarget) {
        reverseTarget.image = "";
        reverseTarget.imageName = "";
        reverseTarget.imageWidth = 0;
        reverseTarget.imageHeight = 0;
        reverseTarget.video = REVERSE_VIDEO_SOURCE;
        reverseTarget.videoName = "redshot.mp4";
        reverseTarget.videoWidth = 640;
        reverseTarget.videoHeight = 368;
        reverseTarget.videoLoop = false;
        reverseTarget.reverseVideo = REVERSE_VIDEO_COMPANION_SOURCE;
        reverseTarget.reverseVideoName = "redshot-reverse.mp4";
        reverseTarget.musicId = "";
        reverseTarget.hotspots = [];
      }
      sceneVideoVersion = SCENE_VIDEO_VERSION;
      projectMigrationDirty = true;
    }
    let dualVideoVersion = positiveNumber(raw.dualVideoVersion);
    if (dualVideoVersion < DUAL_VIDEO_VERSION) {
      const dualTarget =
        scenes.find((scene) => scene.id === DUAL_VIDEO_SCENE_ID) ||
        scenes.find((scene) => scene.name.trim() === DUAL_VIDEO_SCENE_NAME) ||
        null;
      if (dualTarget) {
        dualTarget.image = "";
        dualTarget.imageName = "";
        dualTarget.imageWidth = 0;
        dualTarget.imageHeight = 0;
        dualTarget.video = DUAL_VIDEO_SOURCE;
        dualTarget.videoName = "redvideoplay.mp4";
        dualTarget.videoWidth = 640;
        dualTarget.videoHeight = 368;
        dualTarget.videoLoop = false;
        dualTarget.videoPlaybackMode = A_D_HOLD_VIDEO_MODE;
        dualTarget.reverseVideo = DUAL_VIDEO_REVERSE_SOURCE;
        dualTarget.reverseVideoName = "redvideoplay-reverse.mp4";
        dualTarget.musicId = "";
        dualTarget.hotspots = [];
      }
      dualVideoVersion = DUAL_VIDEO_VERSION;
      projectMigrationDirty = true;
    }
    renameItemReferences(items, scenes, dialogues, "水剑", "用水做的剑");

    return {
      format: "mijing-puzzle-project",
      formatVersion: FORMAT_VERSION,
      name: cleanText(raw.name || raw.projectName) || "未命名解谜项目",
      pixelBlockSizeVersion: Math.max(
        pixelBlockSizeVersion,
        PIXEL_BLOCK_SIZE_VERSION,
      ),
      sceneVideoVersion,
      dualVideoVersion,
      activeSceneId,
      savedAt: positiveNumber(raw.savedAt),
      scenes,
      items,
      dialogues,
      audioAssets,
      uiElements,
    };
  }

  function normalizeRect(rawRect) {
    const xValue = clamp(numberOr(rawRect?.x, 10), 0, 98);
    const yValue = clamp(numberOr(rawRect?.y, 10), 0, 98);
    const width = clamp(numberOr(rawRect?.w ?? rawRect?.width, 20), MIN_HOTSPOT_SIZE, 100 - xValue);
    const height = clamp(numberOr(rawRect?.h ?? rawRect?.height, 20), MIN_HOTSPOT_SIZE, 100 - yValue);

    return {
      x: roundCoordinate(Math.min(xValue, 100 - MIN_HOTSPOT_SIZE)),
      y: roundCoordinate(Math.min(yValue, 100 - MIN_HOTSPOT_SIZE)),
      w: roundCoordinate(Math.max(MIN_HOTSPOT_SIZE, width)),
      h: roundCoordinate(Math.max(MIN_HOTSPOT_SIZE, height)),
    };
  }

  function normalizeShape(value) {
    return value === "triangle" || value === "text" || value === "image"
      ? value
      : "rect";
  }

  function normalizeHotspotGlowColor(value) {
    return value === "violet" || value === "scarlet" || value === "ghost-blue"
      ? value
      : "gold";
  }

  function normalizeRotation(value) {
    const rotation = Math.round(numberOr(value, 0) * 10) / 10;
    return ((rotation % 360) + 360) % 360;
  }

  function getDirectionKeyForRotation(value) {
    const directionIndex = Math.round(normalizeRotation(value) / 90) % 4;
    return DIRECTION_KEY_ORDER[directionIndex];
  }

  function normalizeDirectionKey(value, fallbackRotation = 0) {
    const key = typeof value === "string" ? value.trim().toLowerCase() : "";
    return DIRECTION_KEYS.has(key)
      ? key
      : getDirectionKeyForRotation(fallbackRotation);
  }

  function defaultObjectName(shape, index) {
    if (shape === "triangle") {
      return `方向键 ${index}`;
    }
    if (shape === "text") {
      return `文字描述 ${index}`;
    }
    if (shape === "image") {
      return `图片 ${index}`;
    }
    return `热点 ${index}`;
  }

  function getShapeLabel(shape) {
    const normalized = normalizeShape(shape);
    if (normalized === "triangle") {
      return "方向键像素块";
    }
    if (normalized === "text") {
      return "像素文字";
    }
    if (normalized === "image") {
      return "图片热点";
    }
    return "矩形热点";
  }

  function getObjectLabel(shape) {
    const normalized = normalizeShape(shape);
    if (normalized === "triangle") {
      return "方向键";
    }
    if (normalized === "text") {
      return "文字";
    }
    if (normalized === "image") {
      return "图片";
    }
    return "热点";
  }

  function normalizeTextFont(value) {
    return TEXT_FONTS.has(value) ? value : "pixel";
  }

  function normalizeFontSize(value) {
    return Math.round(clamp(numberOr(value, 24), 8, 96) * 10) / 10;
  }

  function normalizeFontWeight(value) {
    const weight = Math.round(numberOr(value, 600));
    return TEXT_WEIGHTS.has(weight) ? weight : 600;
  }

  function normalizeLineHeight(value) {
    return Math.round(clamp(numberOr(value, 1.25), 0.9, 2.4) * 100) / 100;
  }

  function normalizeLetterSpacing(value) {
    return Math.round(clamp(numberOr(value, 0.5), -2, 12) * 10) / 10;
  }

  function normalizeTextColor(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase()
      : "#f8faf8";
  }

  function normalizeTextAlign(value) {
    return TEXT_ALIGNS.has(value) ? value : "left";
  }

  function normalizeItemColor(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)
      ? value.toLowerCase()
      : ITEM_COLORS[0];
  }

  function makeUniqueItemName(requestedName, names) {
    const baseName = cleanText(requestedName, 80) || "物品";
    if (!names.has(baseName)) {
      return baseName;
    }
    let index = 2;
    while (names.has(`${baseName} ${index}`)) {
      index += 1;
    }
    return `${baseName} ${index}`;
  }

  function getNextItemName(baseName) {
    return getUniqueProjectItemName(baseName);
  }

  function applyPickupPreset(scene, hotspot) {
    const itemName = getUniqueProjectItemName(`拾取物 ${project.items.length + 1}`);
    project.items.push({
      id: createId("item"),
      name: itemName,
      description: "",
      color: ITEM_COLORS[project.items.length % ITEM_COLORS.length],
      initial: false,
    });
    hotspot.type = "pickup";
    hotspot.name = itemName;
    hotspot.requiredItem = "";
    hotspot.grantedItem = itemName;
    hotspot.grantedItems = [itemName];
    hotspot.resultText = "";
  }

  function getUniqueProjectItemName(requestedName, excludeId = "") {
    const names = new Set(
      project.items.filter((item) => item.id !== excludeId).map((item) => item.name),
    );
    return makeUniqueItemName(requestedName, names);
  }

  function getItemDefinition(name) {
    return (
      project.items.find((item) => item.name === name) || {
        id: "",
        name,
        description: "",
        color: ITEM_COLORS[0],
        initial: false,
      }
    );
  }

  function getItemInitial(name) {
    return Array.from(name.trim())[0] || "物";
  }

  function createInitialPreviewInventory() {
    return new Set(project.items.filter((item) => item.initial).map((item) => item.name));
  }

  function normalizeFadeDelay(value) {
    return Math.round(clamp(numberOr(value, 0.6), 0, 15) * 10) / 10;
  }

  function normalizeFadeDuration(value) {
    return Math.round(clamp(numberOr(value, 4.5), 0.5, 20) * 10) / 10;
  }

  function normalizePortraitPosition(value) {
    return PORTRAIT_POSITIONS.has(value) ? value : "left";
  }

  function normalizePortraitScale(value) {
    return Math.round(clamp(numberOr(value, 100), 50, 150) / 5) * 5;
  }

  function normalizeDialogueTextSize(value) {
    return Math.round(clamp(numberOr(value, 16), 12, 28) * 10) / 10;
  }

  function normalizeDialogueLineHeight(value) {
    return Math.round(clamp(numberOr(value, 1.55), 1.2, 2.2) * 100) / 100;
  }

  function normalizeDialogueBoxWidth(value) {
    return Math.round(clamp(numberOr(value, 34), 26, 38));
  }

  function normalizeDialogueHighlights(value) {
    const candidates = Array.isArray(value)
      ? value
      : typeof value === "string"
        ? value.split(/[，,\n]+/)
        : [];
    const highlights = [];
    const seen = new Set();
    candidates.forEach((candidate) => {
      const text = cleanText(candidate, 160);
      if (!text || seen.has(text) || highlights.length >= 20) {
        return;
      }
      seen.add(text);
      highlights.push(text);
    });
    return highlights;
  }

  function normalizeHotspotImageSource(value) {
    return typeof value === "string" &&
      /^(?:data:image\/|https?:\/\/|(?:\.\/)?assets\/)/i.test(value)
      ? value
      : "";
  }

  function normalizeVideoSource(value) {
    return typeof value === "string" &&
      /^(?:data:video\/|blob:|https?:\/\/|(?:\.\/)?assets\/)/i.test(value)
      ? value
      : "";
  }

  function normalizeVideoPlaybackMode(value, sceneId = "", sceneName = "") {
    if (value === W_HOLD_VIDEO_MODE || value === A_D_HOLD_VIDEO_MODE) {
      return value;
    }
    if (
      sceneId === REVERSE_VIDEO_SCENE_ID ||
      cleanText(sceneName) === REVERSE_VIDEO_SCENE_NAME
    ) {
      return W_HOLD_VIDEO_MODE;
    }
    if (
      sceneId === DUAL_VIDEO_SCENE_ID ||
      cleanText(sceneName) === DUAL_VIDEO_SCENE_NAME
    ) {
      return A_D_HOLD_VIDEO_MODE;
    }
    return "";
  }

  function normalizePasswordSequence(value) {
    return typeof value === "string" ? value.replace(/\D/g, "").slice(0, 32) : "";
  }

  function normalizePasswordDigit(value) {
    const text = String(value ?? "").trim();
    return /^[0-9]$/.test(text) ? text : "";
  }

  function normalizeImageFit(value) {
    return IMAGE_FITS.has(value) ? value : "contain";
  }

  function normalizeImageOpacity(value) {
    return Math.round(clamp(numberOr(value, 100), 10, 100) / 5) * 5;
  }

  function normalizeAudioType(value) {
    return AUDIO_TYPES.has(value) ? value : "sfx";
  }

  function getAudioTypeLabel(value) {
    const type = normalizeAudioType(value);
    return type === "music" ? "背景音乐" : type === "voice" ? "角色配音" : "交互音效";
  }

  function getAudioTypeMark(value) {
    const type = normalizeAudioType(value);
    return type === "music" ? "乐" : type === "voice" ? "声" : "效";
  }

  function normalizeAudioSource(value) {
    return typeof value === "string" &&
      /^(?:data:audio\/|data:application\/octet-stream|blob:|https?:\/\/)/i.test(value)
      ? value
      : "";
  }

  function normalizeAudioVolume(value) {
    return Math.round(clamp(numberOr(value, 70), 0, 100) / 5) * 5;
  }

  function loadPreviewAudioSettings() {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem(PREVIEW_AUDIO_SETTINGS_KEY) || "{}",
      );
      return {
        sfx: normalizeAudioVolume(saved.sfx ?? 100),
        music: normalizeAudioVolume(saved.music ?? 100),
      };
    } catch (error) {
      console.warn("Unable to load preview audio settings.", error);
      return { sfx: 100, music: 100 };
    }
  }

  function persistPreviewAudioSettings() {
    try {
      window.localStorage.setItem(
        PREVIEW_AUDIO_SETTINGS_KEY,
        JSON.stringify(previewAudioSettings),
      );
    } catch (error) {
      console.warn("Unable to save preview audio settings.", error);
    }
  }

  function syncPreviewAudioControls() {
    const sfx = normalizeAudioVolume(previewAudioSettings.sfx);
    const music = normalizeAudioVolume(previewAudioSettings.music);
    refs.globalUiLayer.querySelectorAll(".ui-overlay-audio").forEach((node) => {
      const kind = getAudioControlKind(node.dataset.audioKind);
      const value = kind === "sfx" ? sfx : music;
      const open = previewAudioPanel === node.dataset.uiElementId;
      const trigger = node.querySelector("[data-preview-audio-trigger]");
      const valueLabel = node.querySelector("[data-preview-audio-value]");
      const panel = node.querySelector("[data-preview-audio-panel]");
      const input = node.querySelector("[data-preview-audio-range]");
      if (valueLabel) {
        valueLabel.textContent = `${value}%`;
      }
      if (input) {
        input.value = String(value);
      }
      if (panel) {
        panel.hidden = !open;
      }
      trigger?.classList.toggle("is-open", open);
      trigger?.setAttribute("aria-expanded", String(open));
    });
    refs.hotspotLayer
      .querySelectorAll("[data-preview-audio-control]")
      .forEach((node) => {
        const kind = getAudioHotspotKind(node.dataset.audioKind);
        const value = kind === "sfx" ? sfx : music;
        const hotspotNode = node.closest("[data-hotspot-id]");
        const open = previewAudioPanel === hotspotNode?.dataset.hotspotId;
        const valueLabel = node.querySelector("[data-preview-audio-value]");
        const panel = node.querySelector("[data-preview-audio-panel]");
        const input = node.querySelector("[data-preview-audio-range]");
        if (valueLabel) {
          valueLabel.textContent = `${value}%`;
        }
        if (input) {
          input.value = String(value);
        }
        if (panel) {
          panel.hidden = !open;
        }
        node.classList.toggle("is-open", open);
      });
  }

  function togglePreviewAudioPanel(elementId) {
    if (!previewMode) {
      return;
    }
    if (previewBackpackOpen) {
      closePreviewBackpack();
    }
    previewAudioPanel = previewAudioPanel === elementId ? "" : elementId;
    syncPreviewAudioControls();
  }

  function closePreviewAudioPanels() {
    if (!previewAudioPanel) {
      return;
    }
    previewAudioPanel = "";
    syncPreviewAudioControls();
  }

  function handleGlobalUiInput(event) {
    if (!previewMode) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const input = target?.closest("[data-preview-audio-range]");
    if (!input) {
      return;
    }
    const kind = getAudioControlKind(input.dataset.audioKind);
    const value = normalizeAudioVolume(input.value);
    previewAudioSettings[kind] = value;
    persistPreviewAudioSettings();
    syncPreviewAudioControls();
    if (kind === "sfx") {
      applyPreviewSfxVolumes();
    } else {
      applyPreviewMusicVolume();
      syncMusicLockedHotspots();
    }
  }

  function isPreviewMusicAtMinimum() {
    return normalizeAudioVolume(previewAudioSettings.music) <= 0;
  }

  function tryActivateConcealedHotspot(hotspot) {
    if (
      !hotspot.concealedUntilActivated ||
      previewActivatedHotspots.has(hotspot.id)
    ) {
      return false;
    }
    previewAwaitingMusicHotspots.add(hotspot.id);
    if (hotspot.requiresMinMusic && !isPreviewMusicAtMinimum()) {
      return true;
    }
    previewActivatedHotspots.add(hotspot.id);
    renderStage();
    return true;
  }

  function syncMusicLockedHotspots() {
    if (!previewMode || !isPreviewMusicAtMinimum()) {
      return;
    }
    const scene = getPreviewScene();
    const activated = scene.hotspots.filter(
      (hotspot) =>
        hotspot.concealedUntilActivated &&
        hotspot.requiresMinMusic &&
        previewAwaitingMusicHotspots.has(hotspot.id) &&
        !previewActivatedHotspots.has(hotspot.id),
    );
    if (!activated.length) {
      return;
    }
    activated.forEach((hotspot) => previewActivatedHotspots.add(hotspot.id));
    renderStage();
  }

  function syncPreviewVideoEndHotspots() {
    const hidden = previewMode && !previewVideoEndReached;
    refs.hotspotLayer
      .querySelectorAll('[data-appears-at-video-end="true"]')
      .forEach((element) => {
        element.classList.toggle("is-video-end-hidden", hidden);
        element.setAttribute("aria-hidden", String(hidden));
        if (hidden) {
          element.setAttribute("tabindex", "-1");
        } else {
          element.setAttribute("tabindex", "0");
        }
      });
  }

  function revealPreviewVideoEndHotspots() {
    if (!previewMode || previewVideoEndReached) {
      return;
    }
    previewVideoEndReached = true;
    syncPreviewVideoEndHotspots();
  }

  function hidePreviewVideoEndHotspots() {
    if (!previewMode || !previewVideoEndReached) {
      return;
    }
    previewVideoEndReached = false;
    syncPreviewVideoEndHotspots();
  }

  function normalizeDialogueTriggerCondition(value) {
    return DIALOGUE_TRIGGER_CONDITIONS.has(value) ? value : "always";
  }

  function normalizeDialogueSceneTiming(value) {
    return DIALOGUE_SCENE_TIMINGS.has(value) ? value : "after";
  }

  function normalizeRequiredItemMode(value) {
    return REQUIRED_ITEM_MODES.has(value) ? value : "held";
  }

  function normalizeRequiredItems(value) {
    const rawItems = Array.isArray(value)
      ? value
      : typeof value === "string"
        ? value.split(/[,，\n]/)
        : [];
    return [...new Set(
      rawItems
        .map((item) => cleanText(item, 80))
        .filter(Boolean),
    )].slice(0, 20);
  }

  function renameItemReferences(items, scenes, dialogues, oldName, newName) {
    const replace = (name) => (name === oldName ? newName : name);
    items.forEach((item) => {
      item.name = replace(item.name);
    });
    scenes.forEach((scene) => {
      scene.hotspots.forEach((hotspot) => {
        hotspot.name = replace(hotspot.name);
        hotspot.requiredItem = replace(hotspot.requiredItem);
        hotspot.requiredItems = hotspot.requiredItems.map(replace);
        hotspot.grantedItem = replace(hotspot.grantedItem);
        hotspot.grantedItems = hotspot.grantedItems.map(replace);
        hotspot.dialogueTriggers.forEach((trigger) => {
          trigger.requiredItems = trigger.requiredItems.map(replace);
        });
      });
    });
    dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        node.grantedItems = node.grantedItems.map(replace);
      });
    });
  }

  function normalizeUiElementKind(value) {
    return UI_ELEMENT_KINDS.has(value) ? value : "image";
  }

  function isAudioControlKind(value) {
    return value === "audio-sfx" || value === "audio-music";
  }

  function getAudioControlKind(value) {
    return value === "audio-sfx" || value === "sfx" ? "sfx" : "music";
  }

  function isAudioHotspotType(value) {
    return AUDIO_HOTSPOT_TYPES.has(value);
  }

  function isHotspotDrawingTool(value) {
    return (
      value === "draw" ||
      value === "triangle" ||
      value === "text" ||
      value === "image" ||
      value === "pickup" ||
      isAudioHotspotType(value)
    );
  }

  function getAudioHotspotKind(value) {
    return value === "audio-sfx" || value === "sfx" ? "sfx" : "music";
  }

  function normalizeUiAction(value) {
    return UI_ACTIONS.has(value) ? value : "none";
  }

  function normalizeUiFontSize(value) {
    return Math.round(clamp(numberOr(value, 18), 10, 80));
  }

  function makeUniqueAudioName(requestedName, names) {
    const baseName = cleanText(requestedName, 100) || "音频";
    if (!names.has(baseName)) {
      return baseName;
    }
    let index = 2;
    while (names.has(`${baseName} ${index}`)) {
      index += 1;
    }
    return `${baseName} ${index}`;
  }

  function getUniqueAudioName(requestedName, excludeId = "") {
    const names = new Set(
      project.audioAssets
        .filter((audio) => audio.id !== excludeId)
        .map((audio) => audio.name),
    );
    return makeUniqueAudioName(requestedName, names);
  }

  function getAudioAsset(id) {
    return project.audioAssets.find((audio) => audio.id === id) || null;
  }

  function isAudioFile(file) {
    return Boolean(
      file &&
        (file.type.startsWith("audio/") ||
          /\.(mp3|ogg|wav|m4a|aac|webm|flac)$/i.test(file.name)),
    );
  }

  function getNextObjectIndex(scene, shape) {
    return (
      scene.hotspots.filter((item) => normalizeShape(item.shape) === normalizeShape(shape))
        .length + 1
    );
  }

  function cleanId(value) {
    if (typeof value !== "string") {
      return "";
    }
    return value.trim().replace(/\s+/g, "_").slice(0, 160);
  }

  function cleanText(value, maxLength = 1000) {
    return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
  }

  function numberOr(value, fallback) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function positiveNumber(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
  }

  function roundCoordinate(value) {
    return Math.round(value * 10) / 10;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function renderAll() {
    ensureSelectionValid();
    renderSceneList();
    renderStage();
    renderInspector();
    renderProjectItemOptions();
    updateChrome();
  }

  function renderSceneList() {
    refs.sceneCountLabel.textContent = String(project.scenes.length);
    refs.sceneList.innerHTML = project.scenes
      .map((scene) => {
        const active = scene.id === activeSceneId;
        const thumb = scene.image
          ? `<img src="${escapeAttribute(scene.image)}" alt="" />`
          : scene.video
            ? `<svg><use href="#icon-video"></use></svg>`
            : `<svg><use href="#icon-image"></use></svg>`;
        return `
          <div class="scene-card${active ? " is-active" : ""}" data-scene-id="${escapeAttribute(scene.id)}">
            <button
              class="scene-main"
              type="button"
              data-action="select"
              ${active ? 'aria-current="true"' : ""}
            >
              <span class="scene-thumb">${thumb}</span>
              <span class="scene-copy">
                <strong>${escapeHtml(scene.name)}</strong>
                <span>${scene.video ? "视频背景 · " : ""}${scene.hotspots.length} 个交互项</span>
              </span>
            </button>
            <span class="scene-actions">
              <button
                class="scene-action"
                type="button"
                data-action="duplicate"
                aria-label="复制场景"
                title="复制场景"
              >
                <svg><use href="#icon-copy"></use></svg>
              </button>
              <button
                class="scene-action is-danger"
                type="button"
                data-action="delete"
                aria-label="删除场景"
                title="删除场景"
              >
                <svg><use href="#icon-trash"></use></svg>
              </button>
            </span>
          </div>
        `;
      })
      .join("");
  }

  function renderStage() {
    const scene = getVisibleScene();
    const isPreviewScene = previewMode;
    const imageSource = scene.image || "";
    const videoSource = scene.video || "";
    const reverseVideoSource = isPreviewScene ? scene.reverseVideo || "" : "";
    const usesReverseVideo = Boolean(videoSource && reverseVideoSource);
    const passwordSceneKey = `${isPreviewScene ? "preview" : "edit"}:${scene.id}`;
    if (previewPasswordSceneId !== passwordSceneKey) {
      previewPasswordInput = "";
      previewPasswordSceneId = passwordSceneKey;
    }
    refs.stage.dataset.sceneId = scene.id;
    const videoContextKey = `${isPreviewScene ? "preview" : "edit"}:${scene.id}:${videoSource}:${reverseVideoSource}`;
    const videoContextChanged = previewVideoSceneId !== videoContextKey;

    if (videoContextChanged) {
      previewVideoEndReached = false;
      stopPreviewVideoPlayback({ resetTime: true });
      previewVideoSceneId = videoContextKey;
    }

    if (refs.bgImage.getAttribute("src") !== imageSource) {
      if (imageSource) {
        refs.bgImage.src = imageSource;
        refs.bgMotionImage.src = imageSource;
      } else {
        refs.bgImage.removeAttribute("src");
        refs.bgMotionImage.removeAttribute("src");
      }
    }
    if (refs.bgVideo.getAttribute("src") !== videoSource) {
      if (videoSource) {
        refs.bgVideo.src = videoSource;
        refs.bgVideo.load();
      } else {
        refs.bgVideo.pause();
        refs.bgVideo.removeAttribute("src");
        refs.bgVideo.load();
      }
    }
    if (refs.bgReverseVideo.getAttribute("src") !== reverseVideoSource) {
      if (reverseVideoSource) {
        refs.bgReverseVideo.src = reverseVideoSource;
        refs.bgReverseVideo.load();
      } else {
        refs.bgReverseVideo.pause();
        refs.bgReverseVideo.removeAttribute("src");
        refs.bgReverseVideo.load();
      }
    }
    refs.bgVideo.dataset.sceneId = scene.id;
    refs.bgReverseVideo.dataset.sceneId = scene.id;
    refs.bgVideo.muted = true;
    refs.bgVideo.playsInline = true;
    refs.bgVideo.loop = usesReverseVideo ? false : scene.videoLoop !== false;
    refs.bgReverseVideo.muted = true;
    refs.bgReverseVideo.playsInline = true;
    refs.bgReverseVideo.loop = false;
    refs.bgReverseVideo.playbackRate = REVERSE_VIDEO_RATE;
    refs.bgImage.hidden = !imageSource || Boolean(videoSource);
    refs.bgMotionImage.hidden = !imageSource || Boolean(videoSource);
    refs.bgVideo.hidden = !videoSource;
    refs.bgReverseVideo.hidden = !usesReverseVideo;
    if (videoSource && !(isPreviewScene && usesReverseVideo)) {
      refs.bgVideo.play().catch(() => {});
    }

    const hasBackground = Boolean(imageSource || videoSource);
    refs.emptyStage.hidden = hasBackground;
    if (!hasBackground) {
      const title = refs.emptyStage.querySelector("strong");
      const formatNote = refs.emptyStage.querySelector(":scope > span");
      const uploadButton = refs.emptyStage.querySelector("button");
      if (title) {
        title.textContent = isPreviewScene ? "该场景暂无背景图" : "拖入一张场景背景图";
      }
      if (formatNote) {
        formatNote.hidden = isPreviewScene;
      }
      if (uploadButton) {
        uploadButton.hidden = isPreviewScene;
      }
    }

    refs.stage.classList.toggle("is-preview-mode", previewMode);
    refs.stage.classList.toggle(
      "is-video-only-preview",
      isPreviewScene && usesReverseVideo,
    );
    refs.stage.classList.toggle("is-motion-preview", previewMode || motionPreview);
    refs.stage.classList.toggle("has-video-background", Boolean(videoSource));
    refs.stage.classList.toggle(
      "is-draw-mode",
      !previewMode && isHotspotDrawingTool(tool),
    );
    refs.stage.classList.toggle("hide-labels", !showLabels);
    refs.stage.classList.toggle(
      "show-invisible-hotspots",
      showInvisibleHotspots && !previewMode,
    );

    refs.hotspotLayer.innerHTML = scene.hotspots
      .filter(
        (hotspot) =>
          !(
            previewMode &&
            hotspot.type === "pickup" &&
            previewCollectedHotspots.has(hotspot.id)
          ),
      )
      .map((hotspot) => {
        const selected = !previewMode && hotspot.id === selectedHotspotId;
        const shape = normalizeShape(hotspot.shape);
        const audioHotspot = isAudioHotspotType(hotspot.type);
        const audioKind = audioHotspot
          ? getAudioHotspotKind(hotspot.type)
          : "";
        const concealed =
          previewMode &&
          hotspot.concealedUntilActivated &&
          !previewActivatedHotspots.has(hotspot.id);
        const videoEndPending =
          previewMode &&
          shape === "rect" &&
          hotspot.appearAfterVideoEnd &&
          !previewVideoEndReached;
        const invisible =
          shape === "rect" &&
          Boolean(hotspot.invisible) &&
          !hotspot.concealedUntilActivated;
        const shapeClass = shape === "rect" ? "" : ` shape-${shape}`;
        const transitionClass =
          shape === "triangle" &&
          !concealed &&
          (hotspot.type === "transition" ||
            Boolean(hotspot.targetSceneId) ||
            hotspot.dialogueTriggers.some((trigger) => trigger.targetSceneId))
            ? " is-scene-transition"
            : "";
        const retinaHoverClass =
          (shape === "rect" || shape === "text") &&
          !invisible &&
          !audioHotspot &&
          !concealed
            ? " has-retina-hover"
            : "";
        const hoverGlowColor =
          shape === "rect"
            ? normalizeHotspotGlowColor(hotspot.hoverGlowColor)
            : "gold";
        const imageEmptyClass =
          shape === "image" && !hotspot.image ? " is-image-empty" : "";
        const fadeClass =
          previewMode && shape === "text" && hotspot.fadeIn ? " is-fading-in" : "";
        const directionKey =
          shape === "triangle"
            ? normalizeDirectionKey(hotspot.directionKey, hotspot.rotation)
            : "";
        const triangleFill =
          shape === "triangle"
            ? `<span class="triangle-pixel-fill pixel-keycap" data-direction-key="${directionKey}" aria-hidden="true"><span class="pixel-keycap-label">${directionKey.toUpperCase()}</span></span>`
            : "";
        const letterRing =
          shape === "rect" ? createHotspotLetterRingMarkup() : "";
        const rectParticles =
          (shape === "rect" || shape === "text") &&
          !invisible &&
          !audioHotspot &&
          !concealed
            ? `<span class="hotspot-rect-particles" aria-hidden="true">${letterRing}</span>`
            : "";
        const pickupEffect =
          hotspot.type === "pickup"
            ? `
              <span class="pickup-hand-effect" aria-hidden="true">
                <svg
                  class="pickup-hand-icon pickup-pixel-hand"
                  viewBox="0 0 24 24"
                  shape-rendering="crispEdges"
                >
                  <rect x="5" y="5" width="3" height="9"></rect>
                  <rect x="9" y="2" width="3" height="12"></rect>
                  <rect x="13" y="4" width="3" height="10"></rect>
                  <rect x="17" y="7" width="2" height="7"></rect>
                  <rect x="2" y="12" width="4" height="3"></rect>
                  <rect x="1" y="15" width="4" height="3"></rect>
                  <rect x="5" y="13" width="14" height="7"></rect>
                  <rect x="6" y="20" width="12" height="3"></rect>
                  <rect class="pickup-pixel-highlight" x="7" y="14" width="2" height="1"></rect>
                  <rect class="pickup-pixel-highlight" x="10" y="6" width="1" height="5"></rect>
                </svg>
              </span>
            `
            : "";
        const textContent = audioHotspot
          ? `
            <div
              class="hotspot-audio-content"
              data-preview-audio-control
              data-audio-kind="${audioKind}"
            >
              <span
                class="hotspot-audio-label"
                data-ui-font="${escapeAttribute(
                  normalizeTextFont(hotspot.fontFamily),
                )}"
              >${escapeHtml(
                hotspot.text ||
                  (audioKind === "sfx" ? "音效" : "音乐"),
              )}</span>
              <strong class="hotspot-audio-value" data-preview-audio-value
                >${normalizeAudioVolume(previewAudioSettings[audioKind])}%</strong
              >
              <span
                class="hotspot-audio-panel"
                data-preview-audio-panel
                data-panel-align="${
                  hotspot.rect.x > 66
                    ? "right"
                    : hotspot.rect.x < 34
                      ? "left"
                      : "center"
                }"
                ${hotspot.rect.y > 70 ? 'data-panel-above="true"' : ""}
                hidden
              >
                <input
                  class="hotspot-audio-range"
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value="${normalizeAudioVolume(previewAudioSettings[audioKind])}"
                  data-preview-audio-range
                  data-audio-kind="${audioKind}"
                  aria-label="${audioKind === "sfx" ? "音效音量" : "音乐音量"}"
                />
              </span>
            </div>
          `
          : shape === "text"
            ? `<div class="text-item-content${hotspot.text.trim() ? "" : " is-empty"}">${
                hotspot.text.trim()
                  ? escapeHtml(hotspot.text)
                  : previewMode
                    ? ""
                    : "输入文字"
              }</div>`
            : "";
        const imageContent =
          shape === "image"
            ? hotspot.image
              ? `<img class="hotspot-image-content" src="${escapeAttribute(
                  hotspot.image,
                )}" alt="" draggable="false" />`
              : '<span class="hotspot-image-placeholder">图片</span>'
            : "";
        const interactionHint =
          previewMode &&
          !concealed &&
          !audioHotspot &&
          hotspot.showInteractionHint
            ? `<span class="hotspot-interaction-hint${hotspot.rect.y < 20 ? " is-below" : ""}" aria-hidden="true">!</span>`
            : "";
        const handles = selected
          ? HANDLE_DIRECTIONS.map(
              (direction) =>
                `<span class="hotspot-handle" data-handle="${direction}" aria-hidden="true"></span>`,
            ).join("")
          : "";
        const rotationHandle =
          selected && shape === "triangle"
            ? `
              <span class="hotspot-rotate-handle" data-rotate-handle aria-hidden="true">
                <svg><use href="#icon-rotate"></use></svg>
              </span>
            `
            : "";
        return `
          <div
            class="hotspot ${HOTSPOT_TYPES[hotspot.type].className}${shapeClass}${transitionClass}${retinaHoverClass}${imageEmptyClass}${fadeClass}${audioHotspot ? " is-audio-volume-control" : ""}${concealed ? " is-concealed-hotspot" : ""}${videoEndPending ? " is-video-end-hidden" : ""}${shape === "rect" && hotspot.passwordDigit ? " is-password-hotspot" : ""}${invisible ? " is-invisible" : ""}${selected ? " is-selected" : ""}"
            data-hotspot-id="${escapeAttribute(hotspot.id)}"
            data-shape="${shape}"
            data-hover-glow="${hoverGlowColor}"
            data-invisible="${invisible ? "true" : "false"}"
            data-concealed="${concealed ? "true" : "false"}"
            data-appears-at-video-end="${hotspot.appearAfterVideoEnd ? "true" : "false"}"
            data-password-digit="${escapeAttribute(hotspot.passwordDigit || "")}"
            data-text-font="${shape === "text" ? escapeAttribute(normalizeTextFont(hotspot.fontFamily)) : ""}"
            style="${hotspotStyle(hotspot)}"
            tabindex="${videoEndPending ? "-1" : "0"}"
            role="button"
            aria-hidden="${videoEndPending ? "true" : "false"}"
            aria-label="${escapeAttribute(getShapeLabel(shape))}，${escapeAttribute(
              hotspot.name,
            )}，${HOTSPOT_TYPES[hotspot.type].label}${directionKey ? `，${directionKey.toUpperCase()} 键` : ""}${invisible ? "，试玩时隐形" : ""}${concealed ? "，初始隐身" : ""}"
          >
            ${rectParticles}
            ${pickupEffect}
            ${triangleFill}
            ${textContent}
            ${imageContent}
            ${interactionHint}
            <span class="hotspot-label">${escapeHtml(hotspot.name)}${invisible ? " · 隐形" : ""}${!previewMode && hotspot.concealedUntilActivated ? " · 初始隐身" : ""}${!previewMode && hotspot.appearAfterVideoEnd ? " · 视频结尾出现" : ""}${!previewMode && hotspot.passwordDigit ? ` · 密码 ${hotspot.passwordDigit}` : ""}</span>
            ${handles}
            ${rotationHandle}
          </div>
        `;
      })
      .join("");
    syncPreviewVideoEndHotspots();

    refs.previewHud.hidden = !previewMode;
    renderGlobalUi();
    renderPreviewInventory();
    renderPreviewDialogue();
    syncPreviewAudioControls();
    syncPreviewMusic();
    requestAnimationFrame(fitStage);
    updateStatusbar();
  }

  function createHotspotLetterRingMarkup() {
    const letters = "WASD".repeat(9);
    const count = letters.length;
    return `
      <span class="hotspot-letter-ring" aria-hidden="true">
        ${Array.from(letters)
          .map((letter, index) => {
            const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
            const x = (50 + Math.cos(angle) * 48).toFixed(3);
            const y = (50 + Math.sin(angle) * 48).toFixed(3);
            const delay = (-((index % 8) * 0.09)).toFixed(2);
            return `<span class="hotspot-letter-char" style="--letter-x:${x}%;--letter-y:${y}%;--letter-delay:${delay}s">${letter}</span>`;
          })
          .join("")}
      </span>
    `;
  }

  function rectStyle(rect) {
    return [
      `left:${rect.x}%`,
      `top:${rect.y}%`,
      `width:${rect.w}%`,
      `height:${rect.h}%`,
    ].join(";");
  }

  function hotspotStyle(hotspot) {
    const styles = [
      rectStyle(hotspot.rect),
      `--hotspot-rotation:${normalizeRotation(hotspot.rotation)}deg`,
    ];
    if (normalizeShape(hotspot.shape) === "text") {
      styles.push(
        `--text-size:${normalizeFontSize(hotspot.fontSize)}`,
        `--text-weight:${normalizeFontWeight(hotspot.fontWeight)}`,
        `--text-line-height:${normalizeLineHeight(hotspot.lineHeight)}`,
        `--text-letter-spacing:${normalizeLetterSpacing(hotspot.letterSpacing)}`,
        `--text-color:${normalizeTextColor(hotspot.textColor)}`,
        `--text-align:${normalizeTextAlign(hotspot.textAlign)}`,
        `--fade-delay:${normalizeFadeDelay(hotspot.fadeDelay)}s`,
        `--fade-duration:${normalizeFadeDuration(hotspot.fadeDuration)}s`,
      );
    }
    if (normalizeShape(hotspot.shape) === "image") {
      styles.push(
        `--image-fit:${normalizeImageFit(hotspot.imageFit)}`,
        `--image-opacity:${normalizeImageOpacity(hotspot.imageOpacity) / 100}`,
      );
    }
    if (normalizeShape(hotspot.shape) === "triangle") {
      const phase = (hashText(hotspot.id) % 1000) / 1000;
      styles.push(
        `--torch-delay:-${(phase * 3.6).toFixed(2)}s`,
        `--torch-duration:${(3.4 + phase * 2.1).toFixed(2)}s`,
      );
    }
    return styles.join(";");
  }

  function hashText(value) {
    let hash = 0;
    for (let index = 0; index < value.length; index += 1) {
      hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
    }
    return hash;
  }

  function renderInspector() {
    const hotspot = getSelectedHotspot();
    if (hotspot && !previewMode) {
      const shape = normalizeShape(hotspot.shape);
      const isTriangle = shape === "triangle";
      const isText = shape === "text";
      const isImage = shape === "image";
      refs.sceneInspector.hidden = true;
      refs.hotspotInspector.hidden = false;
      refs.inspectorTitle.textContent = isTriangle
        ? "方向键设置"
        : isText
          ? "文字设置"
          : isImage
            ? "图片设置"
          : "热点设置";

      const typeMeta = HOTSPOT_TYPES[hotspot.type];
      refs.hotspotShapeBadge.className = `shape-badge${
        isTriangle ? " is-triangle" : isText ? " is-text" : isImage ? " is-image" : ""
      }`;
      refs.hotspotShapeBadge.textContent = getShapeLabel(shape);
      refs.hotspotTypeBadge.className = `type-badge ${typeMeta.className}`;
      refs.hotspotTypeBadge.textContent = typeMeta.label;
      refs.hotspotIdLabel.textContent = hotspot.id;
      refs.hotspotShapeSelect.value = shape;
      refs.hotspotNameFieldLabel.textContent = isTriangle
        ? "方向键名称"
        : isText
          ? "文字对象名称"
          : isImage
            ? "图片名称"
          : "热点名称";
      refs.hotspotNameInput.value = hotspot.name;
      refs.hotspotInteractionHintField.hidden = isAudioHotspotType(
        hotspot.type,
      );
      refs.hotspotInteractionHintToggle.checked =
        hotspot.showInteractionHint === true;
      refs.hotspotTypeSelect.value = hotspot.type;
      refs.hotspotInvisibleField.hidden = shape !== "rect";
      refs.hotspotInvisibleToggle.checked =
        shape === "rect" && Boolean(hotspot.invisible);
      refs.hotspotPasswordDigitField.hidden =
        shape !== "rect" || isAudioHotspotType(hotspot.type);
      refs.hotspotPasswordDigitSelect.value =
        shape === "rect"
          ? normalizePasswordDigit(hotspot.passwordDigit)
          : "";
      refs.hotspotGlowColorField.hidden = shape !== "rect";
      const hoverGlowColor = normalizeHotspotGlowColor(
        hotspot.hoverGlowColor,
      );
      refs.hotspotGlowColorInputs.forEach((input) => {
        input.checked = input.value === hoverGlowColor;
      });
      refs.hotspotActivationSettings.hidden = isAudioHotspotType(hotspot.type);
      refs.hotspotConcealedToggle.checked =
        hotspot.concealedUntilActivated === true;
      refs.hotspotVideoEndField.hidden = shape !== "rect";
      refs.hotspotVideoEndToggle.checked =
        shape === "rect" && hotspot.appearAfterVideoEnd === true;
      refs.hotspotRequireMinMusicToggle.checked =
        hotspot.requiresMinMusic === true;
      refs.hotspotPickupSettings.hidden = hotspot.type !== "pickup";
      refs.hotspotPickupDescriptionInput.value =
        hotspot.type === "pickup"
          ? getItemDefinition(hotspot.grantedItem).description
          : "";
      refs.hotspotXInput.value = formatInputNumber(hotspot.rect.x);
      refs.hotspotYInput.value = formatInputNumber(hotspot.rect.y);
      refs.hotspotWInput.value = formatInputNumber(hotspot.rect.w);
      refs.hotspotHInput.value = formatInputNumber(hotspot.rect.h);
      refs.hotspotSizeField.hidden = !isTriangle;
      refs.hotspotSizeRange.value = String(
        clamp(hotspot.rect.w, MIN_HOTSPOT_SIZE, 100),
      );
      refs.hotspotSizeInput.value = formatInputNumber(hotspot.rect.w);
      const rotation = normalizeRotation(hotspot.rotation);
      refs.hotspotRotationField.hidden = !isTriangle;
      refs.hotspotRotationRange.value = String(Math.round(rotation) % 360);
      refs.hotspotRotationInput.value = formatInputNumber(rotation);
      refs.hotspotDirectionKeyField.hidden = !isTriangle;
      refs.hotspotDirectionKeySelect.value = normalizeDirectionKey(
        hotspot.directionKey,
        rotation,
      );
      refs.hotspotTextSettings.hidden = !isText;
      refs.hotspotTextInput.value = hotspot.text;
      refs.hotspotFontFamilySelect.value = normalizeTextFont(hotspot.fontFamily);
      const fontSize = normalizeFontSize(hotspot.fontSize);
      refs.hotspotFontSizeRange.value = String(Math.round(fontSize));
      refs.hotspotFontSizeInput.value = formatInputNumber(fontSize);
      refs.hotspotFontWeightSelect.value = String(normalizeFontWeight(hotspot.fontWeight));
      refs.hotspotLineHeightInput.value = String(normalizeLineHeight(hotspot.lineHeight));
      refs.hotspotLetterSpacingInput.value = String(
        normalizeLetterSpacing(hotspot.letterSpacing),
      );
      refs.hotspotTextColorInput.value = normalizeTextColor(hotspot.textColor);
      refs.hotspotTextAlignSelect.value = normalizeTextAlign(hotspot.textAlign);
      refs.hotspotFadeInToggle.checked = Boolean(hotspot.fadeIn);
      refs.hotspotFadeDelayInput.value = String(normalizeFadeDelay(hotspot.fadeDelay));
      refs.hotspotFadeDurationInput.value = String(
        normalizeFadeDuration(hotspot.fadeDuration),
      );
      refs.hotspotFadeDelayInput.disabled = !hotspot.fadeIn;
      refs.hotspotFadeDurationInput.disabled = !hotspot.fadeIn;
      refs.hotspotImageSettings.hidden = !isImage;
      refs.hotspotImageFitSelect.value = normalizeImageFit(hotspot.imageFit);
      const imageOpacity = normalizeImageOpacity(hotspot.imageOpacity);
      refs.hotspotImageOpacityRange.value = String(imageOpacity);
      refs.hotspotImageOpacityInput.value = String(imageOpacity);
      if (hotspot.image) {
        refs.hotspotImagePreview.src = hotspot.image;
        refs.hotspotImagePreview.hidden = false;
        refs.hotspotImageEmpty.hidden = true;
        refs.hotspotImageMeta.textContent = hotspot.imageName || "已添加图片";
        refs.removeHotspotImageBtn.disabled = false;
      } else {
        refs.hotspotImagePreview.removeAttribute("src");
        refs.hotspotImagePreview.hidden = true;
        refs.hotspotImageEmpty.hidden = false;
        refs.hotspotImageMeta.textContent = "尚未上传";
        refs.removeHotspotImageBtn.disabled = true;
      }
      refs.hotspotResultInput.value = hotspot.resultText;
      refs.hotspotRequiredItemModeSelect.value = normalizeRequiredItemMode(
        hotspot.requiredItemMode,
      );
      renderHotspotRequiredItems(hotspot);
      renderHotspotGrantedItems(hotspot);
      refs.hotspotNoteInput.value = hotspot.note;
      refs.duplicateHotspotLabel.textContent = isTriangle
        ? "复制方向键"
        : isText
          ? "复制文字"
          : isImage
            ? "复制图片"
          : "复制热点";
      refs.deleteHotspotLabel.textContent = isTriangle
        ? "删除方向键"
        : isText
          ? "删除文字"
          : isImage
            ? "删除图片"
          : "删除热点";
      renderTargetSceneOptions(hotspot.targetSceneId);
      renderDialogueOptions();
      renderHotspotDialogueTriggers(hotspot);
      renderHotspotSoundEffectOptions(hotspot.soundEffectId);
      refs.hotspotSoundEffectVolumeInput.value = String(
        normalizeAudioVolume(hotspot.soundEffectVolume),
      );
      return;
    }

    refs.hotspotInspector.hidden = true;
    refs.sceneInspector.hidden = false;
    refs.inspectorTitle.textContent = "场景设置";

    const scene = getActiveScene();
    refs.sceneNameInput.value = scene.name;
    refs.sceneIdLabel.textContent = scene.id;
    refs.scenePasswordEnabledToggle.checked = scene.passwordEnabled === true;
    refs.scenePasswordInput.value = scene.passwordSequence || "";
    refs.scenePasswordInput.disabled = scene.passwordEnabled !== true;
    const sceneIndex = project.scenes.findIndex((item) => item.id === scene.id);
    const nextScene = project.scenes[sceneIndex + 1] || null;
    refs.scenePasswordTargetSelect.innerHTML = [
      `<option value="">${
        nextScene
          ? `自动：下一个场景（${escapeHtml(nextScene.name)}）`
          : "自动：下一个场景（无）"
      }</option>`,
      ...project.scenes
        .filter((item) => item.id !== scene.id)
        .map(
          (item) =>
            `<option value="${escapeAttribute(item.id)}">${escapeHtml(
              item.name,
            )}</option>`,
        ),
    ].join("");
    refs.scenePasswordTargetSelect.value = project.scenes.some(
      (item) => item.id === scene.passwordTargetSceneId && item.id !== scene.id,
    )
      ? scene.passwordTargetSceneId
      : "";
    refs.scenePasswordTargetSelect.disabled = scene.passwordEnabled !== true;
    refs.backgroundMeta.textContent = scene.image
      ? `${scene.imageName || "背景图"} · ${scene.imageWidth || "?"} × ${scene.imageHeight || "?"}`
      : scene.video
        ? "当前使用视频背景；替换图片会移除视频"
        : "尚未上传";
    const backgroundButtonLabel = refs.replaceBackgroundBtn.querySelector("span");
    if (backgroundButtonLabel) {
      backgroundButtonLabel.textContent = scene.image
        ? "替换场景图片"
        : scene.video
          ? "替换为图片"
          : "上传场景图片";
    }
    refs.replaceBackgroundBtn.title = scene.video
      ? "上传图片并移除当前视频背景"
      : scene.image
        ? "替换当前场景图片"
        : "上传当前场景图片";
    refs.removeBackgroundBtn.disabled = !scene.image;
    refs.videoMeta.textContent = scene.video
      ? `${scene.videoName || "背景视频"} · ${scene.videoLoop !== false ? "循环播放" : "播放一次"}`
      : "尚未设置";
    refs.removeVideoBtn.disabled = !scene.video;
    refs.sceneVideoLoopToggle.checked = scene.videoLoop !== false;
    refs.sceneVideoLoopToggle.disabled = !scene.video;
    refs.deleteSceneBtn.disabled = project.scenes.length <= 1;
    renderSceneMusicOptions(scene.musicId);
    refs.sceneMusicVolumeInput.value = String(normalizeAudioVolume(scene.musicVolume));
    refs.sceneMusicLoopToggle.checked = scene.musicLoop !== false;
  }

  function renderTargetSceneOptions(selectedId) {
    refs.hotspotTargetSceneSelect.innerHTML = [
      '<option value="">不跳转</option>',
      ...project.scenes.map(
        (scene) =>
          `<option value="${escapeAttribute(scene.id)}">${escapeHtml(
            scene.id === activeSceneId ? `${scene.name}（当前场景）` : scene.name,
          )}</option>`,
      ),
    ].join("");
    refs.hotspotTargetSceneSelect.value = project.scenes.some((scene) => scene.id === selectedId)
      ? selectedId
      : "";
  }

  function renderHotspotRequiredItems(hotspot) {
    if (!project.items.length) {
      refs.hotspotRequiredItemsList.innerHTML =
        '<div class="required-item-empty">背包中还没有可选道具</div>';
      return;
    }
    refs.hotspotRequiredItemsList.innerHTML = project.items
      .map(
        (item) => `
          <label class="required-item-option">
            <input
              type="checkbox"
              value="${escapeAttribute(item.name)}"
              data-required-item-name
              ${hotspot.requiredItems.includes(item.name) ? "checked" : ""}
            />
            <span>${escapeHtml(item.name)}</span>
          </label>
        `,
      )
      .join("");
  }

  function renderHotspotGrantedItems(hotspot, { syncInput = true } = {}) {
    if (!project.items.length) {
      refs.hotspotGrantedItemsList.innerHTML =
        '<div class="required-item-empty">背包中还没有可选物品</div>';
    } else {
      refs.hotspotGrantedItemsList.innerHTML = project.items
        .map(
          (item) => `
            <label class="required-item-option">
              <input
                type="checkbox"
                value="${escapeAttribute(item.name)}"
                data-granted-item-name
                ${hotspot.grantedItems.includes(item.name) ? "checked" : ""}
              />
              <span>${escapeHtml(item.name)}</span>
            </label>
          `,
        )
        .join("");
    }
    if (syncInput) {
      refs.hotspotGrantedItemInput.value = hotspot.grantedItems.join("，");
    }
  }

  function renderDialogueOptions() {
    refs.hotspotDialogueSelect.innerHTML = [
      '<option value="">选择对话树</option>',
      ...project.dialogues.map(
        (dialogue) =>
          `<option value="${escapeAttribute(dialogue.id)}">${escapeHtml(
            dialogue.name,
          )}</option>`,
      ),
    ].join("");
    refs.hotspotDialogueSelect.value = "";
    refs.addHotspotDialogueTriggerBtn.disabled = project.dialogues.length === 0;
  }

  function renderHotspotDialogueTriggers(hotspot) {
    if (!hotspot.dialogueTriggers.length) {
      refs.hotspotDialogueTriggerList.innerHTML =
        '<div class="dialogue-trigger-empty">还没有顺序对话</div>';
      return;
    }
    const dialogueOptions = project.dialogues
      .map(
        (dialogue) =>
          `<option value="${escapeAttribute(dialogue.id)}">${escapeHtml(
            dialogue.name,
          )}</option>`,
      )
      .join("");
    const inheritedScene = project.scenes.find(
      (scene) => scene.id === hotspot.targetSceneId,
    );
    refs.hotspotDialogueTriggerList.innerHTML = hotspot.dialogueTriggers
      .map(
        (trigger, index) => `
          <div class="dialogue-trigger-card" data-dialogue-trigger-id="${escapeAttribute(
            trigger.id,
          )}">
            <div class="dialogue-trigger-heading">
              <strong>${String(index + 1).padStart(2, "0")}</strong>
              <div class="dialogue-trigger-actions">
                <button
                  class="preview-icon-button"
                  type="button"
                  data-move-dialogue-trigger="-1"
                  aria-label="前移对话触发"
                  title="前移"
                  ${index === 0 ? "disabled" : ""}
                >
                  <svg><use href="#icon-arrow-up"></use></svg>
                </button>
                <button
                  class="preview-icon-button"
                  type="button"
                  data-move-dialogue-trigger="1"
                  aria-label="后移对话触发"
                  title="后移"
                  ${index === hotspot.dialogueTriggers.length - 1 ? "disabled" : ""}
                >
                  <svg><use href="#icon-arrow-down"></use></svg>
                </button>
                <button
                  class="preview-icon-button dialogue-trigger-delete"
                  type="button"
                  data-delete-dialogue-trigger
                  aria-label="删除对话触发"
                  title="删除"
                >
                  <svg><use href="#icon-trash"></use></svg>
                </button>
              </div>
            </div>
            <label class="field">
              <span>对话树</span>
              <select data-dialogue-trigger-field="dialogueId">
                ${dialogueOptions.replace(
                  `value="${escapeAttribute(trigger.dialogueId)}"`,
                  `value="${escapeAttribute(trigger.dialogueId)}" selected`,
                )}
              </select>
            </label>
            <label class="field">
              <span>触发方式</span>
              <select data-dialogue-trigger-field="repeatable">
                <option value="once"${trigger.repeatable ? "" : " selected"}>
                  仅触发一次
                </option>
                <option value="repeat"${trigger.repeatable ? " selected" : ""}>
                  每次满足条件都可重复触发
                </option>
              </select>
            </label>
            <label class="field">
              <span>跳转场景</span>
              <select data-dialogue-trigger-field="targetSceneId">
                <option value=""${trigger.targetSceneId ? "" : " selected"}>
                  跟随热点设置（${escapeHtml(inheritedScene?.name || "不跳转")}）
                </option>
                ${project.scenes
                  .map(
                    (scene) =>
                      `<option value="${escapeAttribute(scene.id)}"${
                        trigger.targetSceneId === scene.id ? " selected" : ""
                      }>${escapeHtml(scene.name)}</option>`,
                  )
                  .join("")}
              </select>
            </label>
            <label class="field">
              <span>跳转时机</span>
              <select data-dialogue-trigger-field="sceneTransitionTiming">
                <option value="after"${
                  trigger.sceneTransitionTiming === "before" ? "" : " selected"
                }>对话后跳转</option>
                <option value="before"${
                  trigger.sceneTransitionTiming === "before" ? " selected" : ""
                }>对话前跳转</option>
              </select>
            </label>
            <div class="dialogue-trigger-condition">
              <label class="field">
                <span>触发条件</span>
                <select data-dialogue-trigger-field="condition">
                  <option value="always"${
                    trigger.condition === "always" ? " selected" : ""
                  }>无额外条件</option>
                  <option value="allItems"${
                    trigger.condition === "allItems" ? " selected" : ""
                  }>拥有全部指定道具</option>
                  <option value="anyItem"${
                    trigger.condition === "anyItem" ? " selected" : ""
                  }>拥有任意指定道具</option>
                  <option value="empty"${
                    trigger.condition === "empty" ? " selected" : ""
                  }>背包为空</option>
                </select>
              </label>
              <label class="field"${
                trigger.condition === "allItems" ||
                trigger.condition === "anyItem"
                  ? ""
                  : " hidden"
              }>
                <span>指定道具</span>
                <input
                  type="text"
                  list="projectItemOptions"
                  data-dialogue-trigger-field="requiredItems"
                  value="${escapeAttribute(trigger.requiredItems.join("，"))}"
                  placeholder="用逗号分隔多个道具"
                />
              </label>
            </div>
          </div>
        `,
      )
      .join("");
  }

  function renderSceneMusicOptions(selectedId) {
    const musicAssets = project.audioAssets;
    refs.sceneMusicSelect.innerHTML = [
      '<option value="">不播放音乐</option>',
      ...musicAssets.map(
        (audio) =>
          `<option value="${escapeAttribute(audio.id)}">${escapeHtml(
            audio.type === "music"
              ? audio.name
              : `${audio.name}（${getAudioTypeLabel(audio.type)}）`,
          )}</option>`,
      ),
    ].join("");
    refs.sceneMusicSelect.value = musicAssets.some((audio) => audio.id === selectedId)
      ? selectedId
      : "";
  }

  function renderHotspotSoundEffectOptions(selectedId) {
    const soundEffects = project.audioAssets.filter((audio) => audio.type === "sfx");
    refs.hotspotSoundEffectSelect.innerHTML = [
      '<option value="">不播放音效</option>',
      ...soundEffects.map(
        (audio) =>
          `<option value="${escapeAttribute(audio.id)}">${escapeHtml(audio.name)}</option>`,
      ),
    ].join("");
    refs.hotspotSoundEffectSelect.value = soundEffects.some(
      (audio) => audio.id === selectedId,
    )
      ? selectedId
      : "";
  }

  function renderProjectItemOptions() {
    refs.projectItemOptions.innerHTML = project.items
      .map(
        (item) =>
          `<option value="${escapeAttribute(item.name)}">${escapeHtml(item.name)}</option>`,
      )
      .join("");
  }

  function getSelectedBackpackItem() {
    return project.items.find((item) => item.id === selectedBackpackItemId) || null;
  }

  function openBackpackManager() {
    if (previewMode) {
      showToast("请先退出试玩再管理背包物品", "error");
      return;
    }
    closeDialogueManager();
    closeAudioManager();
    closeAssetLibrary();
    closeUiStudio();
    if (!project.items.some((item) => item.id === selectedBackpackItemId)) {
      selectedBackpackItemId = project.items[0]?.id || null;
    }
    refs.backpackModal.hidden = false;
    document.body.classList.add("has-modal-open");
    renderBackpackManager();
  }

  function closeBackpackManager() {
    refs.backpackModal.hidden = true;
    document.body.classList.remove("has-modal-open");
  }

  function renderBackpackManager() {
    renderBackpackItemList();
    const item = getSelectedBackpackItem();
    refs.backpackItemEditor.hidden = !item;
    refs.backpackItemEmpty.hidden = Boolean(item);
    if (!item) {
      return;
    }
    refs.backpackItemNameInput.value = item.name;
    refs.backpackItemDescriptionInput.value = item.description;
    refs.backpackItemColorInput.value = normalizeItemColor(item.color);
    refs.backpackItemInitialToggle.checked = Boolean(item.initial);
  }

  function renderBackpackItemList() {
    refs.backpackItemList.innerHTML = project.items
      .map((item) => {
        const selected = item.id === selectedBackpackItemId;
        return `
          <button
            class="backpack-manager-item${selected ? " is-selected" : ""}"
            type="button"
            data-backpack-item-id="${escapeAttribute(item.id)}"
          >
            <span class="backpack-manager-item-glyph" style="--item-color:${normalizeItemColor(
              item.color,
            )}">${escapeHtml(getItemInitial(item.name))}</span>
            <span>
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.description || "未添加描述")}</small>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function handleBackpackItemListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const itemButton = target?.closest("[data-backpack-item-id]");
    if (!itemButton) {
      return;
    }
    selectedBackpackItemId = itemButton.dataset.backpackItemId;
    renderBackpackManager();
  }

  function addBackpackItem() {
    const item = createItem(project.items.length + 1);
    project.items.push(item);
    selectedBackpackItemId = item.id;
    scheduleSave();
    renderBackpackManager();
    renderProjectItemOptions();
    showToast(`已添加「${item.name}」`);
  }

  function handleBackpackItemNameChange() {
    const item = getSelectedBackpackItem();
    if (!item) {
      return;
    }
    const oldName = item.name;
    const nextName = getUniqueProjectItemName(
      refs.backpackItemNameInput.value.trim() || oldName,
      item.id,
    );
    item.name = nextName;
    if (oldName !== nextName) {
      project.scenes.forEach((scene) => {
        scene.hotspots.forEach((hotspot) => {
          if (hotspot.requiredItem === oldName) {
            hotspot.requiredItem = nextName;
          }
          hotspot.requiredItems = hotspot.requiredItems.map((name) =>
            name === oldName ? nextName : name,
          );
          if (hotspot.grantedItem === oldName) {
            hotspot.grantedItem = nextName;
          }
          hotspot.grantedItems = hotspot.grantedItems.map((name) =>
            name === oldName ? nextName : name,
          );
          hotspot.dialogueTriggers.forEach((trigger) => {
            trigger.requiredItems = trigger.requiredItems.map((name) =>
              name === oldName ? nextName : name,
            );
          });
        });
      });
      project.dialogues.forEach((dialogue) => {
        dialogue.nodes.forEach((node) => {
          node.grantedItems = node.grantedItems.map((name) =>
            name === oldName ? nextName : name,
          );
        });
      });
      if (previewHeldItem === oldName) {
        previewHeldItem = nextName;
      }
    }
    scheduleSave();
    renderBackpackManager();
    renderProjectItemOptions();
    renderInspector();
  }

  function handleBackpackItemFieldChange(event) {
    const item = getSelectedBackpackItem();
    if (!item) {
      return;
    }
    item.description = refs.backpackItemDescriptionInput.value.slice(0, 500);
    item.color = normalizeItemColor(refs.backpackItemColorInput.value);
    item.initial = refs.backpackItemInitialToggle.checked;
    scheduleSave();
    if (event?.target === refs.backpackItemColorInput) {
      renderBackpackItemList();
    }
  }

  function deleteBackpackItem() {
    const item = getSelectedBackpackItem();
    if (!item) {
      return;
    }
    if (
      !window.confirm(
        `确定删除背包物品「${item.name}」？热点中引用该物品的设置也会一并清除。`,
      )
    ) {
      return;
    }
    const deletedName = item.name;
    project.items = project.items.filter((candidate) => candidate.id !== item.id);
    project.scenes.forEach((scene) => {
      scene.hotspots.forEach((hotspot) => {
        if (hotspot.requiredItem === deletedName) {
          hotspot.requiredItem = "";
        }
        hotspot.requiredItems = hotspot.requiredItems.filter(
          (name) => name !== deletedName,
        );
        if (hotspot.grantedItem === deletedName) {
          hotspot.grantedItem = "";
        }
        hotspot.grantedItems = hotspot.grantedItems.filter(
          (name) => name !== deletedName,
        );
        hotspot.dialogueTriggers.forEach((trigger) => {
          trigger.requiredItems = trigger.requiredItems.filter(
            (name) => name !== deletedName,
          );
        });
      });
    });
    project.dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        node.grantedItems = node.grantedItems.filter(
          (name) => name !== deletedName,
        );
      });
    });
    if (previewHeldItem === deletedName) {
      previewHeldItem = "";
    }
    selectedBackpackItemId = project.items[0]?.id || null;
    scheduleSave();
    renderBackpackManager();
    renderProjectItemOptions();
    renderInspector();
    showToast(`已删除「${deletedName}」`);
  }

  function getSelectedDialogue() {
    return project.dialogues.find((dialogue) => dialogue.id === selectedDialogueId) || null;
  }

  function getSelectedDialogueNode() {
    const dialogue = getSelectedDialogue();
    return dialogue?.nodes.find((node) => node.id === selectedDialogueNodeId) || null;
  }

  function openDialogueManager() {
    if (previewMode) {
      showToast("请先退出试玩再管理对话树", "error");
      return;
    }
    closeBackpackManager();
    closeAudioManager();
    closeAssetLibrary();
    if (!project.dialogues.some((dialogue) => dialogue.id === selectedDialogueId)) {
      selectedDialogueId = project.dialogues[0]?.id || null;
    }
    const dialogue = getSelectedDialogue();
    if (
      dialogue &&
      !dialogue.nodes.some((node) => node.id === selectedDialogueNodeId)
    ) {
      selectedDialogueNodeId = dialogue.nodes[0]?.id || null;
    }
    refs.dialogueModal.hidden = false;
    document.body.classList.add("has-modal-open");
    renderDialogueManager();
  }

  function closeDialogueManager() {
    stopDialogueEditorAudio();
    refs.dialogueModal.hidden = true;
    document.body.classList.remove("has-modal-open");
  }

  function renderDialogueManager() {
    renderDialogueTreeList();
    const dialogue = getSelectedDialogue();
    refs.dialogueWorkspace.hidden = !dialogue;
    refs.dialogueEmpty.hidden = Boolean(dialogue);
    if (!dialogue) {
      return;
    }
    refs.dialogueNameInput.value = dialogue.name;
    refs.dialogueFontFamilySelect.value = normalizeTextFont(dialogue.textFont);
    refs.dialogueTextSizeInput.value = String(
      normalizeDialogueTextSize(dialogue.textSize),
    );
    refs.dialogueLineHeightInput.value = String(
      normalizeDialogueLineHeight(dialogue.lineHeight),
    );
    refs.dialogueBoxWidthInput.value = String(
      normalizeDialogueBoxWidth(dialogue.boxWidth),
    );
    renderDialogueStartNodeOptions();
    if (!dialogue.nodes.some((node) => node.id === selectedDialogueNodeId)) {
      selectedDialogueNodeId = dialogue.nodes[0]?.id || null;
    }
    renderDialogueNodeList();
    renderDialogueNodeEditor();
  }

  function renderDialogueTreeList() {
    refs.dialogueTreeList.innerHTML = project.dialogues
      .map((dialogue) => {
        const selected = dialogue.id === selectedDialogueId;
        return `
          <button
            class="dialogue-tree-item${selected ? " is-selected" : ""}"
            type="button"
            data-dialogue-id="${escapeAttribute(dialogue.id)}"
          >
            <strong>${escapeHtml(dialogue.name)}</strong>
            <small>${dialogue.nodes.length} 个节点</small>
          </button>
        `;
      })
      .join("");
  }

  function renderDialogueStartNodeOptions() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      refs.dialogueStartNodeSelect.innerHTML = "";
      return;
    }
    refs.dialogueStartNodeSelect.innerHTML = dialogue.nodes
      .map(
        (node) =>
          `<option value="${escapeAttribute(node.id)}">${escapeHtml(node.name)}</option>`,
      )
      .join("");
    refs.dialogueStartNodeSelect.value = dialogue.startNodeId;
  }

  function renderDialogueNodeList() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      refs.dialogueNodeList.innerHTML = "";
      return;
    }
    refs.dialogueNodeList.innerHTML = dialogue.nodes
      .map((node) => {
        const selected = node.id === selectedDialogueNodeId;
        const start = node.id === dialogue.startNodeId;
        return `
          <button
            class="dialogue-node-item${selected ? " is-selected" : ""}"
            type="button"
            data-dialogue-node-id="${escapeAttribute(node.id)}"
          >
            <span>
              <strong>${escapeHtml(node.name)}</strong>
              <small>${escapeHtml(node.speaker || "旁白")} · ${node.options.length} 个选项</small>
            </span>
            ${start ? '<em>起始</em>' : ""}
          </button>
        `;
      })
      .join("");
  }

  function renderDialogueNodeEditor() {
    stopDialogueEditorAudio();
    const node = getSelectedDialogueNode();
    refs.dialogueNodeEditor.hidden = !node;
    refs.dialogueNodeEmpty.hidden = Boolean(node);
    if (!node) {
      return;
    }
    refs.dialogueNodeNameInput.value = node.name;
    refs.dialogueNodeSpeakerInput.value = node.speaker;
    refs.dialogueNodeTextInput.value = node.text;
    refs.dialogueNodeHighlightsInput.value = node.highlightTexts.join("，");
    renderDialogueHighlightPreview(node);
    refs.dialogueNodeGrantedItemsInput.value = node.grantedItems.join("，");
    renderDialogueNodeAudio(node);
    if (node.portrait) {
      refs.dialoguePortraitPreview.src = node.portrait;
      refs.dialoguePortraitPreview.hidden = false;
      refs.dialoguePortraitEmpty.hidden = true;
      refs.dialoguePortraitMeta.textContent = node.portraitName || "已添加立绘";
      refs.removeDialoguePortraitBtn.disabled = false;
    } else {
      refs.dialoguePortraitPreview.removeAttribute("src");
      refs.dialoguePortraitPreview.hidden = true;
      refs.dialoguePortraitEmpty.hidden = false;
      refs.dialoguePortraitMeta.textContent = "支持的图片会随项目一同保存";
      refs.removeDialoguePortraitBtn.disabled = true;
    }
    const portraitScale = normalizePortraitScale(node.portraitScale);
    refs.dialoguePortraitPositionSelect.value = normalizePortraitPosition(
      node.portraitPosition,
    );
    refs.dialoguePortraitScaleRange.value = String(portraitScale);
    refs.dialoguePortraitScaleInput.value = String(portraitScale);
    refs.dialoguePortraitPositionSelect.disabled = !node.portrait;
    refs.dialoguePortraitScaleRange.disabled = !node.portrait;
    refs.dialoguePortraitScaleInput.disabled = !node.portrait;
    renderDialogueOptionsList(node);
  }

  function renderDialogueNodeAudio(node) {
    const renderOptions = (select, type, selectedId) => {
      const assets = project.audioAssets.filter((audio) => audio.type === type);
      select.innerHTML = [
        `<option value="">${type === "voice" ? "不播放配音" : "不播放音效"}</option>`,
        ...assets.map(
          (audio) =>
            `<option value="${escapeAttribute(audio.id)}">${escapeHtml(
              audio.name,
            )}</option>`,
        ),
      ].join("");
      select.value = assets.some((audio) => audio.id === selectedId)
        ? selectedId
        : "";
    };
    renderOptions(refs.dialogueNodeVoiceSelect, "voice", node.voiceId);
    renderOptions(
      refs.dialogueNodeSoundEffectSelect,
      "sfx",
      node.soundEffectId,
    );
    refs.dialogueNodeVoiceVolumeInput.value = String(
      normalizeAudioVolume(node.voiceVolume),
    );
    refs.dialogueNodeSoundEffectVolumeInput.value = String(
      normalizeAudioVolume(node.soundEffectVolume),
    );
  }

  function renderDialogueOptionsList(node) {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      refs.dialogueOptionsList.innerHTML = "";
      return;
    }
    const renderSelectOptions = (items, selectedValue) =>
      items
        .map(
          (item) =>
            `<option value="${escapeAttribute(item.value)}"${
              item.value === selectedValue ? " selected" : ""
            }>${escapeHtml(item.label)}</option>`,
        )
        .join("");
    const nodeOptions = [
      { value: "", label: "结束对话" },
      ...dialogue.nodes
        .filter((candidate) => candidate.id !== node.id)
        .map((candidate) => ({ value: candidate.id, label: candidate.name })),
    ];
    const sceneOptions = [
      { value: "", label: "不跳转" },
      ...project.scenes.map((scene) => ({
        value: scene.id,
        label: scene.name,
      })),
    ];
    refs.dialogueOptionsList.innerHTML = node.options.length
      ? node.options
          .map(
            (option) => `
              <div class="dialogue-option-row" data-dialogue-option-id="${escapeAttribute(
                option.id,
              )}">
                <input
                  type="text"
                  maxlength="240"
                  value="${escapeAttribute(option.text)}"
                  data-option-field="text"
                  aria-label="选项文字"
                />
                <div class="dialogue-option-routes">
                  <label class="dialogue-option-route">
                    <span>后续节点</span>
                    <select data-option-field="next" aria-label="选择后续节点">
                      ${renderSelectOptions(nodeOptions, option.nextNodeId)}
                    </select>
                  </label>
                  <label class="dialogue-option-route">
                    <span>跳转场景</span>
                    <select data-option-field="scene" aria-label="选择跳转场景">
                      ${renderSelectOptions(sceneOptions, option.targetSceneId)}
                    </select>
                  </label>
                </div>
                <button
                  class="preview-icon-button dialogue-option-delete"
                  type="button"
                  data-delete-dialogue-option
                  aria-label="删除选项"
                  title="删除选项"
                >
                  <svg><use href="#icon-trash"></use></svg>
                </button>
              </div>
            `,
          )
          .join("")
      : '<div class="dialogue-options-empty">没有选项时，对话会显示结束按钮。</div>';
  }

  function handleDialogueTreeListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const dialogueButton = target?.closest("[data-dialogue-id]");
    if (!dialogueButton) {
      return;
    }
    selectedDialogueId = dialogueButton.dataset.dialogueId;
    const dialogue = getSelectedDialogue();
    selectedDialogueNodeId = dialogue?.nodes[0]?.id || null;
    renderDialogueManager();
  }

  function addDialogue() {
    const dialogue = createDialogue(project.dialogues.length + 1);
    project.dialogues.push(dialogue);
    selectedDialogueId = dialogue.id;
    selectedDialogueNodeId = dialogue.nodes[0]?.id || null;
    scheduleSave();
    renderDialogueManager();
    renderInspector();
    showToast(`已创建「${dialogue.name}」`);
  }

  function handleDialogueNameInput() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      return;
    }
    dialogue.name = refs.dialogueNameInput.value.slice(0, 80);
    scheduleSave();
    renderDialogueTreeList();
    renderDialogueOptions();
    const hotspot = getSelectedHotspot();
    if (hotspot) {
      renderHotspotDialogueTriggers(hotspot);
    }
  }

  function handleDialogueStyleInput() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      return;
    }
    dialogue.textFont = normalizeTextFont(refs.dialogueFontFamilySelect.value);
    dialogue.textSize = normalizeDialogueTextSize(refs.dialogueTextSizeInput.value);
    dialogue.lineHeight = normalizeDialogueLineHeight(
      refs.dialogueLineHeightInput.value,
    );
    dialogue.boxWidth = normalizeDialogueBoxWidth(refs.dialogueBoxWidthInput.value);
    refs.dialogueTextSizeInput.value = String(dialogue.textSize);
    refs.dialogueLineHeightInput.value = String(dialogue.lineHeight);
    refs.dialogueBoxWidthInput.value = String(dialogue.boxWidth);
    scheduleSave();
  }

  function handleDialogueStartNodeChange() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      return;
    }
    dialogue.startNodeId = refs.dialogueStartNodeSelect.value;
    scheduleSave();
    renderDialogueNodeList();
  }

  function deleteDialogue() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      return;
    }
    if (!window.confirm(`确定删除对话树「${dialogue.name}」？`)) {
      return;
    }
    project.dialogues = project.dialogues.filter((item) => item.id !== dialogue.id);
    project.scenes.forEach((scene) => {
      scene.hotspots.forEach((hotspot) => {
        hotspot.dialogueTriggers = hotspot.dialogueTriggers.filter(
          (trigger) => trigger.dialogueId !== dialogue.id,
        );
        syncHotspotDialogueId(hotspot);
      });
    });
    selectedDialogueId = project.dialogues[0]?.id || null;
    selectedDialogueNodeId = getSelectedDialogue()?.nodes[0]?.id || null;
    scheduleSave();
    renderDialogueManager();
    renderInspector();
    showToast(`已删除「${dialogue.name}」`);
  }

  function handleDialogueNodeListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const nodeButton = target?.closest("[data-dialogue-node-id]");
    if (!nodeButton) {
      return;
    }
    selectedDialogueNodeId = nodeButton.dataset.dialogueNodeId;
    stopDialogueEditorAudio();
    renderDialogueNodeList();
    renderDialogueNodeEditor();
  }

  function addDialogueNode() {
    const dialogue = getSelectedDialogue();
    if (!dialogue) {
      return;
    }
    const node = createDialogueNode(dialogue.nodes.length + 1);
    dialogue.nodes.push(node);
    if (!dialogue.startNodeId) {
      dialogue.startNodeId = node.id;
    }
    selectedDialogueNodeId = node.id;
    scheduleSave();
    renderDialogueManager();
    showToast(`已添加「${node.name}」`);
  }

  function handleDialogueNodeFieldInput() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    node.name = refs.dialogueNodeNameInput.value.slice(0, 80);
    node.speaker = refs.dialogueNodeSpeakerInput.value.slice(0, 80);
    node.text = refs.dialogueNodeTextInput.value.slice(0, 2000);
    renderDialogueHighlightPreview(node);
    scheduleSave();
    renderDialogueNodeList();
    renderDialogueStartNodeOptions();
  }

  function handleDialogueNodeHighlightInput() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    node.highlightTexts = normalizeDialogueHighlights(
      refs.dialogueNodeHighlightsInput.value,
    );
    scheduleSave();
    renderDialogueHighlightPreview(node);
  }

  function highlightSelectedDialogueText() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    const start = refs.dialogueNodeTextInput.selectionStart;
    const end = refs.dialogueNodeTextInput.selectionEnd;
    const selectedText = refs.dialogueNodeTextInput.value
      .slice(start, end)
      .trim();
    if (!selectedText) {
      showToast("请先在对话内容中选中要高亮的文字", "error");
      return;
    }
    if (/[\r\n]/.test(selectedText)) {
      showToast("请选择同一行内的文字", "error");
      return;
    }
    if (Array.from(selectedText).length > 160) {
      showToast("高亮文字不能超过 160 个字符", "error");
      return;
    }
    if (node.highlightTexts.includes(selectedText)) {
      showToast("这段文字已经设置为高亮");
      return;
    }
    node.highlightTexts = normalizeDialogueHighlights([
      ...node.highlightTexts,
      selectedText,
    ]);
    refs.dialogueNodeHighlightsInput.value = node.highlightTexts.join("，");
    scheduleSave();
    renderDialogueHighlightPreview(node);
    requestAnimationFrame(() => {
      refs.dialogueNodeTextInput.focus();
      refs.dialogueNodeTextInput.setSelectionRange(start, end);
    });
    showToast(`已高亮「${selectedText}」`);
  }

  function renderDialogueHighlightPreview(node) {
    const preview = refs.dialogueHighlightPreview;
    preview.classList.toggle("is-empty", !node.text.trim());
    if (!node.text.trim()) {
      preview.textContent = "输入对白后可预览文字高亮";
      return;
    }
    preview.replaceChildren(
      createDialogueHighlightFragment(node.text, node.highlightTexts),
    );
  }

  function handleDialogueNodeGrantedItemsInput() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    node.grantedItems = normalizeRequiredItems(
      refs.dialogueNodeGrantedItemsInput.value,
    );
    scheduleSave();
  }

  function ensureDialogueGrantedItemDefinitions() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    let changed = false;
    node.grantedItems.forEach((name) => {
      if (project.items.some((item) => item.name === name)) {
        return;
      }
      const item = createItem(project.items.length + 1);
      item.name = name;
      project.items.push(item);
      changed = true;
    });
    if (changed) {
      scheduleSave();
      renderProjectItemOptions();
      renderHotspotGrantedItems(hotspot);
      if (!refs.backpackModal.hidden) {
        renderBackpackManager();
      }
    }
  }

  function handleDialogueNodeAudioChange(event) {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    const target = event.currentTarget;
    if (target === refs.dialogueNodeVoiceSelect) {
      const voice = getAudioAsset(target.value);
      node.voiceId = voice?.type === "voice" ? voice.id : "";
    } else if (target === refs.dialogueNodeSoundEffectSelect) {
      const soundEffect = getAudioAsset(target.value);
      node.soundEffectId = soundEffect?.type === "sfx" ? soundEffect.id : "";
    } else if (target === refs.dialogueNodeVoiceVolumeInput) {
      node.voiceVolume = normalizeAudioVolume(target.value);
      target.value = String(node.voiceVolume);
    } else if (target === refs.dialogueNodeSoundEffectVolumeInput) {
      node.soundEffectVolume = normalizeAudioVolume(target.value);
      target.value = String(node.soundEffectVolume);
    }
    scheduleSave();
  }

  async function handleDialogueAudioFile(file, type) {
    const dialogueId = selectedDialogueId;
    const nodeId = selectedDialogueNodeId;
    const audio = await addAudioAssetFromFile(file, { type });
    if (!audio || !dialogueId || !nodeId) {
      return;
    }
    const targetDialogue = project.dialogues.find(
      (dialogue) => dialogue.id === dialogueId,
    );
    const targetNode = targetDialogue?.nodes.find((node) => node.id === nodeId);
    if (!targetNode) {
      return;
    }
    if (type === "voice") {
      targetNode.voiceId = audio.id;
    } else {
      targetNode.soundEffectId = audio.id;
    }
    scheduleSave();
    renderDialogueNodeEditor();
    showToast(
      type === "voice"
        ? `已将「${audio.name}」设为该节点配音`
        : `已将「${audio.name}」设为该节点音效`,
    );
  }

  function previewSelectedDialogueAudio(type) {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    const audioId =
      type === "voice" ? node.voiceId : node.soundEffectId;
    const audio = getAudioAsset(audioId);
    if (!audio?.data || audio.type !== type) {
      return;
    }
    stopDialogueEditorAudio();
    dialogueEditorAudioPlayer = new Audio(audio.data);
    dialogueEditorAudioPlayer.volume =
      normalizeAudioVolume(
        type === "voice" ? node.voiceVolume : node.soundEffectVolume,
      ) / 100;
    dialogueEditorAudioPlayer.play().catch(() => {
      showToast("浏览器无法播放该音频", "error");
    });
  }

  function stopDialogueEditorAudio() {
    if (!dialogueEditorAudioPlayer) {
      return;
    }
    dialogueEditorAudioPlayer.pause();
    dialogueEditorAudioPlayer.currentTime = 0;
    dialogueEditorAudioPlayer = null;
  }

  async function handleDialoguePortraitFile(file) {
    if (portraitPreparing) {
      return;
    }
    const dialogue = getSelectedDialogue();
    const node = getSelectedDialogueNode();
    if (!dialogue || !node) {
      return;
    }
    if (!isImageFile(file)) {
      showToast("请选择有效的立绘图片", "error");
      return;
    }
    if (file.size > MAX_PORTRAIT_IMAGE_BYTES) {
      showToast("立绘超过 15 MB，请先缩小后再上传", "error");
      return;
    }

    portraitPreparing = true;
    showToast("正在处理立绘…");
    const dialogueId = dialogue.id;
    const nodeId = node.id;
    try {
      const prepared = await prepareBackgroundImage(file);
      const targetDialogue = project.dialogues.find((item) => item.id === dialogueId);
      const targetNode = targetDialogue?.nodes.find((item) => item.id === nodeId);
      if (!targetNode) {
        return;
      }
      targetNode.portrait = prepared.dataUrl;
      targetNode.portraitName = file.name;
      targetNode.portraitPosition = normalizePortraitPosition(
        targetNode.portraitPosition,
      );
      targetNode.portraitScale = normalizePortraitScale(targetNode.portraitScale);
      scheduleSave();
      renderDialogueNodeEditor();
      showToast(prepared.optimized ? "立绘已优化并添加" : "立绘已添加");
    } catch (error) {
      console.error(error);
      showToast(error.message || "立绘处理失败", "error");
    } finally {
      portraitPreparing = false;
    }
  }

  function removeDialoguePortrait() {
    const node = getSelectedDialogueNode();
    if (!node || !node.portrait) {
      return;
    }
    node.portrait = "";
    node.portraitName = "";
    scheduleSave();
    renderDialogueNodeEditor();
    showToast("立绘已移除");
  }

  function handleDialoguePortraitSettingChange(event) {
    const node = getSelectedDialogueNode();
    if (!node || !node.portrait) {
      return;
    }
    const scaleValue =
      event?.target === refs.dialoguePortraitScaleRange
        ? refs.dialoguePortraitScaleRange.value
        : refs.dialoguePortraitScaleInput.value;
    node.portraitPosition = normalizePortraitPosition(
      refs.dialoguePortraitPositionSelect.value,
    );
    node.portraitScale = normalizePortraitScale(scaleValue);
    refs.dialoguePortraitScaleRange.value = String(node.portraitScale);
    refs.dialoguePortraitScaleInput.value = String(node.portraitScale);
    scheduleSave();
  }

  function addDialogueOption() {
    const node = getSelectedDialogueNode();
    if (!node) {
      return;
    }
    node.options.push(createDialogueOption(node.options.length + 1));
    scheduleSave();
    renderDialogueNodeList();
    renderDialogueOptionsList(node);
  }

  function handleDialogueOptionFieldInput(event) {
    const target = event.target instanceof Element ? event.target : null;
    const row = target?.closest("[data-dialogue-option-id]");
    const node = getSelectedDialogueNode();
    if (!row || !node) {
      return;
    }
    const option = node.options.find((item) => item.id === row.dataset.dialogueOptionId);
    if (!option) {
      return;
    }
    if (target.dataset.optionField === "text") {
      option.text = target.value.slice(0, 240);
      scheduleSave();
      return;
    }
    if (target.dataset.optionField === "next") {
      option.nextNodeId = target.value;
      scheduleSave();
      return;
    }
    if (target.dataset.optionField === "scene") {
      option.targetSceneId = target.value;
      scheduleSave();
    }
  }

  function handleDialogueOptionListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const deleteButton = target?.closest("[data-delete-dialogue-option]");
    if (!deleteButton) {
      return;
    }
    const row = deleteButton.closest("[data-dialogue-option-id]");
    const node = getSelectedDialogueNode();
    if (!row || !node) {
      return;
    }
    node.options = node.options.filter(
      (option) => option.id !== row.dataset.dialogueOptionId,
    );
    scheduleSave();
    renderDialogueNodeList();
    renderDialogueOptionsList(node);
  }

  function deleteDialogueNode() {
    const dialogue = getSelectedDialogue();
    const node = getSelectedDialogueNode();
    if (!dialogue || !node) {
      return;
    }
    if (dialogue.nodes.length <= 1) {
      showToast("对话至少需要保留一个节点", "error");
      return;
    }
    if (!window.confirm(`确定删除节点「${node.name}」？`)) {
      return;
    }
    dialogue.nodes = dialogue.nodes.filter((candidate) => candidate.id !== node.id);
    dialogue.nodes.forEach((candidate) => {
      candidate.options.forEach((option) => {
        if (option.nextNodeId === node.id) {
          option.nextNodeId = "";
        }
      });
    });
    if (dialogue.startNodeId === node.id) {
      dialogue.startNodeId = dialogue.nodes[0]?.id || "";
    }
    selectedDialogueNodeId = dialogue.nodes[0]?.id || null;
    scheduleSave();
    renderDialogueManager();
    showToast(`已删除「${node.name}」`);
  }

  function getSelectedAudioAsset() {
    return getAudioAsset(selectedAudioAssetId);
  }

  function openAudioManager() {
    if (previewMode) {
      showToast("请先退出试玩再管理音频", "error");
      return;
    }
    closeBackpackManager();
    closeDialogueManager();
    closeAssetLibrary();
    if (!project.audioAssets.some((audio) => audio.id === selectedAudioAssetId)) {
      selectedAudioAssetId = project.audioAssets[0]?.id || null;
    }
    refs.audioModal.hidden = false;
    document.body.classList.add("has-modal-open");
    renderAudioManager();
  }

  function closeAudioManager() {
    refs.audioModal.hidden = true;
    if (audioManagerPlayer) {
      audioManagerPlayer.pause();
      audioManagerPlayer = null;
    }
    document.body.classList.remove("has-modal-open");
  }

  function renderAudioManager() {
    refs.audioAssetList.innerHTML = project.audioAssets
      .map((audio) => {
        const selected = audio.id === selectedAudioAssetId;
        return `
          <button
            class="audio-asset-item${selected ? " is-selected" : ""}"
            type="button"
            data-audio-id="${escapeAttribute(audio.id)}"
          >
            <span class="audio-type-mark">${getAudioTypeMark(audio.type)}</span>
            <span>
              <strong>${escapeHtml(audio.name)}</strong>
              <small>${escapeHtml(
                audio.fileName || getAudioTypeLabel(audio.type),
              )}</small>
            </span>
          </button>
        `;
      })
      .join("");
    const audio = getSelectedAudioAsset();
    refs.audioAssetEditor.hidden = !audio;
    refs.audioAssetEmpty.hidden = Boolean(audio);
    if (!audio) {
      return;
    }
    refs.audioAssetNameInput.value = audio.name;
    refs.audioAssetTypeSelect.value = normalizeAudioType(audio.type);
    refs.audioAssetMeta.textContent = audio.fileName
      ? `${audio.fileName} · ${getAudioTypeLabel(audio.type)}`
      : getAudioTypeLabel(audio.type);
  }

  function handleAudioAssetListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const audioButton = target?.closest("[data-audio-id]");
    if (!audioButton) {
      return;
    }
    selectedAudioAssetId = audioButton.dataset.audioId;
    renderAudioManager();
  }

  async function addAudioAssetFromFile(file, options = {}) {
    if (audioPreparing) {
      return null;
    }
    if (!isAudioFile(file)) {
      showToast("请选择有效的音频文件", "error");
      return null;
    }
    if (file.size > MAX_AUDIO_BYTES) {
      showToast("音频超过 12 MB，请压缩后再上传", "error");
      return null;
    }
    audioPreparing = true;
    showToast("正在读取音频…");
    try {
      const data = await readFileAsDataUrl(file);
      const baseName = file.name.replace(/\.[^.]+$/, "");
      const looksLikeMusic = /(?:bgm|music|theme|音乐|配乐)/i.test(file.name);
      const looksLikeVoice = /(?:voice|vo_|配音|台词|对白)/i.test(file.name);
      const requestedType =
        options.type === "music" ||
        options.type === "voice" ||
        options.type === "sfx"
          ? options.type
          : "";
      const audio = {
        id: createId("audio"),
        name: getUniqueAudioName(baseName || "音频"),
        type:
          requestedType ||
          (looksLikeVoice ? "voice" : looksLikeMusic ? "music" : "sfx"),
        data,
        fileName: file.name,
        mime: file.type || "",
      };
      project.audioAssets.push(audio);
      selectedAudioAssetId = audio.id;
      scheduleSave();
      renderAudioManager();
      renderInspector();
      showToast(`已添加「${audio.name}」`);
      return audio;
    } catch (error) {
      console.error(error);
      showToast(error.message || "音频读取失败", "error");
      return null;
    } finally {
      audioPreparing = false;
    }
  }

  async function handleSceneMusicFile(file) {
    const audio = await addAudioAssetFromFile(file, { type: "music" });
    if (!audio) {
      return;
    }
    const scene = getActiveScene();
    scene.musicId = audio.id;
    scheduleSave();
    renderInspector();
    if (previewMode) {
      syncPreviewMusic();
    }
    showToast(`已将「${audio.name}」设为当前场景背景音乐`);
  }

  function handleAudioAssetNameInput() {
    const audio = getSelectedAudioAsset();
    if (!audio) {
      return;
    }
    audio.name = getUniqueAudioName(
      refs.audioAssetNameInput.value.trim() || audio.name,
      audio.id,
    );
    scheduleSave();
    renderAudioManager();
    renderInspector();
  }

  function handleAudioAssetTypeChange() {
    const audio = getSelectedAudioAsset();
    if (!audio) {
      return;
    }
    const nextType = normalizeAudioType(refs.audioAssetTypeSelect.value);
    if (audio.type !== nextType) {
      if (nextType !== "music") {
        project.scenes.forEach((scene) => {
          if (scene.musicId === audio.id) {
            scene.musicId = "";
          }
        });
      }
      if (nextType !== "sfx") {
        project.scenes.forEach((scene) => {
          scene.hotspots.forEach((hotspot) => {
            if (hotspot.soundEffectId === audio.id) {
              hotspot.soundEffectId = "";
            }
          });
        });
      }
      project.dialogues.forEach((dialogue) => {
        dialogue.nodes.forEach((node) => {
          if (nextType !== "voice" && node.voiceId === audio.id) {
            node.voiceId = "";
          }
          if (nextType !== "sfx" && node.soundEffectId === audio.id) {
            node.soundEffectId = "";
          }
        });
      });
      stopDialogueEditorAudio();
    }
    audio.type = nextType;
    scheduleSave();
    renderAudioManager();
    renderInspector();
    if (previewMode) {
      syncPreviewMusic(true);
    }
  }

  function previewSelectedAudioAsset() {
    const audio = getSelectedAudioAsset();
    if (!audio?.data) {
      return;
    }
    if (audioManagerPlayer) {
      audioManagerPlayer.pause();
    }
    audioManagerPlayer = new Audio(audio.data);
    audioManagerPlayer.volume = 0.8;
    audioManagerPlayer.play().catch(() => {
      showToast("浏览器无法播放该音频", "error");
    });
  }

  function deleteAudioAsset() {
    const audio = getSelectedAudioAsset();
    if (!audio) {
      return;
    }
    if (!window.confirm(`确定删除音频「${audio.name}」？相关使用位置也会被清除。`)) {
      return;
    }
    if (audioManagerPlayer) {
      audioManagerPlayer.pause();
      audioManagerPlayer = null;
    }
    project.audioAssets = project.audioAssets.filter((item) => item.id !== audio.id);
    project.scenes.forEach((scene) => {
      if (scene.musicId === audio.id) {
        scene.musicId = "";
      }
      scene.hotspots.forEach((hotspot) => {
        if (hotspot.soundEffectId === audio.id) {
          hotspot.soundEffectId = "";
        }
      });
    });
    project.dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        if (node.voiceId === audio.id) {
          node.voiceId = "";
        }
        if (node.soundEffectId === audio.id) {
          node.soundEffectId = "";
        }
      });
    });
    stopDialogueEditorAudio();
    selectedAudioAssetId = project.audioAssets[0]?.id || null;
    void saveNow(false);
    renderAudioManager();
    renderInspector();
    showToast(`已删除「${audio.name}」`);
  }

  function openAssetLibrary(target = "hotspot") {
    if (previewMode) {
      showToast("请先退出试玩再配置 UI 素材", "error");
      return;
    }
    assetLibraryTarget = target === "ui" ? "ui" : "hotspot";
    closeBackpackManager();
    closeDialogueManager();
    closeAudioManager();
    refs.assetLibraryModal.hidden = false;
    document.body.classList.add("has-modal-open");
    renderAssetLibrary();
  }

  function closeAssetLibrary() {
    refs.assetLibraryModal.hidden = true;
    if (refs.uiStudio.hidden) {
      document.body.classList.remove("has-modal-open");
    }
  }

  function renderAssetLibrary() {
    const categories = ["全部", ...RPG_UI_CATEGORIES];
    if (!categories.includes(selectedAssetCategory)) {
      selectedAssetCategory = "全部";
    }
    refs.assetCategoryFilters.innerHTML = categories
      .map(
        (category) => `
          <button
            class="asset-filter${category === selectedAssetCategory ? " is-active" : ""}"
            type="button"
            data-asset-category="${escapeAttribute(category)}"
          >
            ${escapeHtml(category)}
          </button>
        `,
      )
      .join("");
    const visibleAssets =
      selectedAssetCategory === "全部"
        ? RPG_UI_ASSETS
        : RPG_UI_ASSETS.filter((asset) => asset.category === selectedAssetCategory);
    refs.assetLibraryCount.textContent = `${visibleAssets.length} 个素材`;
    refs.assetLibraryGrid.innerHTML = visibleAssets
      .map(
        (asset) => `
          <button
            class="asset-library-card"
            type="button"
            data-ui-asset-id="${escapeAttribute(asset.id)}"
          >
            <span class="asset-library-thumb">
              <img src="${escapeAttribute(asset.thumb || asset.file)}" alt="" loading="lazy" />
            </span>
            <span class="asset-library-copy">
              <strong>${escapeHtml(asset.name)}</strong>
              <small>${asset.width} × ${asset.height}</small>
            </span>
          </button>
        `,
      )
      .join("");
  }

  function handleAssetCategoryClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest("[data-asset-category]");
    if (!button) {
      return;
    }
    selectedAssetCategory = button.dataset.assetCategory || "全部";
    renderAssetLibrary();
  }

  function handleAssetLibraryGridClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const card = target?.closest("[data-ui-asset-id]");
    if (!card) {
      return;
    }
    applyUiAsset(card.dataset.uiAssetId);
  }

  function applyUiAsset(assetId) {
    const asset = RPG_UI_ASSETS.find((item) => item.id === assetId);
    if (!asset) {
      return;
    }
    if (assetLibraryTarget === "ui") {
      addUiImageFromAsset(asset);
      closeAssetLibrary();
      renderUiStudio();
      showToast(`已添加「${asset.name}」`);
      return;
    }
    const scene = getActiveScene();
    if (!scene.image && !scene.video) {
      showToast("请先上传场景背景图或视频", "error");
      return;
    }
    let hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "image") {
      const aspectWidth =
        scene.video && scene.videoWidth > 0 ? scene.videoWidth : scene.imageWidth;
      const aspectHeight =
        scene.video && scene.videoHeight > 0 ? scene.videoHeight : scene.imageHeight;
      const stageAspect =
        aspectWidth > 0 && aspectHeight > 0
          ? aspectWidth / aspectHeight
          : 16 / 9;
      const assetAspect = asset.width / Math.max(1, asset.height);
      let width = Math.min(34, 100);
      let height = (width * stageAspect) / assetAspect;
      if (height > 68) {
        height = 68;
        width = (height * assetAspect) / stageAspect;
      }
      if (width > 72) {
        width = 72;
        height = (width * stageAspect) / assetAspect;
      }
      width = clamp(roundCoordinate(width), 3, 90);
      height = clamp(roundCoordinate(height), 3, 90);
      hotspot = createHotspot(
        {
          x: roundCoordinate((100 - width) / 2),
          y: roundCoordinate((100 - height) / 2),
          w: width,
          h: height,
        },
        getNextObjectIndex(scene, "image"),
        "image",
      );
      hotspot.name = asset.name;
      scene.hotspots.push(hotspot);
      selectedHotspotId = hotspot.id;
    }
    hotspot.image = normalizeHotspotImageSource(asset.file);
    hotspot.imageName = asset.file.split("/").pop() || asset.name;
    hotspot.imageFit = "contain";
    hotspot.imageOpacity = 100;
    scheduleSave();
    closeAssetLibrary();
    renderAll();
    showToast(`已配置「${asset.name}」`);
  }

  function getSelectedUiElement() {
    return project.uiElements.find((element) => element.id === selectedUiElementId) || null;
  }

  function openUiStudio() {
    if (previewMode) {
      showToast("请先退出试玩再编辑界面", "error");
      return;
    }
    closeBackpackManager();
    closeDialogueManager();
    closeAudioManager();
    closeAssetLibrary();
    if (!project.uiElements.some((element) => element.id === selectedUiElementId)) {
      selectedUiElementId = project.uiElements[0]?.id || null;
    }
    refs.uiStudio.hidden = false;
    document.body.classList.add("has-modal-open");
    renderUiStudio();
  }

  function closeUiStudio() {
    refs.uiStudio.hidden = true;
    document.body.classList.remove("has-modal-open");
  }

  function renderUiStudio() {
    const scene = getActiveScene();
    if (scene.image) {
      refs.uiEditorBackground.src = scene.image;
      refs.uiEditorBackground.hidden = false;
    } else {
      refs.uiEditorBackground.removeAttribute("src");
      refs.uiEditorBackground.hidden = true;
    }
    renderUiElementList();
    renderUiElementProperties();
    renderUiStudioLayer();
    requestAnimationFrame(fitUiStudioStage);
  }

  function renderUiElementList() {
    refs.uiElementList.innerHTML = project.uiElements
      .map((element) => {
        const selected = element.id === selectedUiElementId;
        const kindLabel =
          element.kind === "text"
            ? "文字"
            : element.kind === "backpack"
              ? "功能按钮"
              : element.kind === "audio-sfx"
                ? "音效音量"
                : element.kind === "audio-music"
                  ? "音乐音量"
                  : "图片";
        return `
          <button
            class="ui-element-list-item${selected ? " is-selected" : ""}"
            type="button"
            data-ui-element-id="${escapeAttribute(element.id)}"
          >
            <span class="ui-element-kind-mark">${
              element.kind === "text"
                ? "文"
                : element.kind === "backpack"
                  ? "功"
                  : element.kind === "audio-sfx"
                    ? "效"
                    : element.kind === "audio-music"
                      ? "乐"
                      : "图"
            }</span>
            <span>
              <strong>${escapeHtml(element.name)}</strong>
              <small>${kindLabel}${element.visible ? "" : " · 已隐藏"}</small>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function renderUiElementProperties() {
    const element = getSelectedUiElement();
    refs.uiElementEditor.hidden = !element;
    refs.uiElementEmpty.hidden = Boolean(element);
    if (!element) {
      return;
    }
    refs.uiElementKindLabel.className =
      element.kind === "text"
        ? "type-badge type-use"
        : element.kind === "backpack"
          ? "type-badge type-combine"
          : isAudioControlKind(element.kind)
            ? "type-badge type-transition"
          : "type-badge type-inspect";
    refs.uiElementKindLabel.textContent =
      element.kind === "text"
        ? "文字"
        : element.kind === "backpack"
          ? "功能按钮"
          : element.kind === "audio-sfx"
            ? "音效音量"
            : element.kind === "audio-music"
              ? "音乐音量"
              : "图片";
    refs.uiElementIdLabel.textContent = element.id;
    refs.uiElementNameInput.value = element.name;
    refs.uiElementActionSelect.value = normalizeUiAction(element.action);
    refs.uiElementXInput.value = formatInputNumber(element.rect.x);
    refs.uiElementYInput.value = formatInputNumber(element.rect.y);
    refs.uiElementWInput.value = formatInputNumber(element.rect.w);
    refs.uiElementHInput.value = formatInputNumber(element.rect.h);
    refs.uiElementImageSettings.hidden = element.kind !== "image";
    refs.uiElementTextSettings.hidden =
      element.kind !== "text" && !isAudioControlKind(element.kind);
    refs.uiImageMeta.textContent = element.image
      ? element.imageName || "已选择图片"
      : "尚未选择图片";
    refs.uiElementTextInput.value = element.text;
    refs.uiElementFontSelect.value = normalizeTextFont(element.fontFamily);
    refs.uiElementFontSizeInput.value = String(normalizeUiFontSize(element.fontSize));
    refs.uiElementTextColorInput.value = normalizeTextColor(element.textColor);
    refs.uiElementTextAlignSelect.value = normalizeTextAlign(element.textAlign);
    refs.uiElementVisibleToggle.checked = element.visible !== false;
    renderUiTargetOptions(element);
    updateUiActionFields();
  }

  function renderUiTargetOptions(element) {
    refs.uiElementDialogueTargetSelect.innerHTML = [
      '<option value="">请选择对话</option>',
      ...project.dialogues.map(
        (dialogue) =>
          `<option value="${escapeAttribute(dialogue.id)}">${escapeHtml(
            dialogue.name,
          )}</option>`,
      ),
    ].join("");
    refs.uiElementDialogueTargetSelect.value =
      element.dialogueId || project.dialogues[0]?.id || "";
    refs.uiElementSceneTargetSelect.innerHTML = [
      '<option value="">请选择场景</option>',
      ...project.scenes.map(
        (scene) =>
          `<option value="${escapeAttribute(scene.id)}">${escapeHtml(scene.name)}</option>`,
      ),
    ].join("");
    refs.uiElementSceneTargetSelect.value =
      element.targetSceneId || project.scenes[0]?.id || "";
  }

  function updateUiActionFields() {
    const element = getSelectedUiElement();
    const action = element ? normalizeUiAction(element.action) : "none";
    refs.uiElementDialogueTargetField.hidden = action !== "dialogue";
    refs.uiElementSceneTargetField.hidden = action !== "scene";
  }

  function uiElementMarkup(element, options = {}) {
    const editor = options.editor === true;
    const selected = editor && element.id === selectedUiElementId;
    const audioControl = isAudioControlKind(element.kind);
    const audioKind = audioControl ? getAudioControlKind(element.kind) : "";
    const tag =
      !editor && element.action !== "none" && !audioControl ? "button" : "div";
    const style = [
      rectStyle(element.rect),
      `--ui-font-size:${normalizeUiFontSize(element.fontSize)}px`,
      `--ui-text-color:${normalizeTextColor(element.textColor)}`,
      `--ui-text-align:${normalizeTextAlign(element.textAlign)}`,
    ].join(";");
    const image =
      element.kind === "image" && element.image
        ? `<img class="ui-overlay-image-content" src="${escapeAttribute(
            element.image,
          )}" alt="" draggable="false" />`
        : "";
    const placeholder =
      element.kind === "image" && !element.image && editor
        ? '<span class="ui-overlay-placeholder">图片</span>'
        : "";
    const text =
      element.kind === "text"
        ? `<span class="ui-overlay-text-content" data-ui-font="${escapeAttribute(
            normalizeTextFont(element.fontFamily),
          )}">${escapeHtml(element.text || "界面文字")}</span>`
        : "";
    const backpack =
      element.kind === "backpack"
        ? `<span class="ui-overlay-backpack-content"><svg class="pixel-backpack-icon"><use href="#icon-backpack-pixel"></use></svg><span>${escapeHtml(
            element.text || "背包",
          )}</span></span>`
        : "";
    const audio = audioControl
      ? `
        <button
          class="ui-overlay-audio-trigger"
          type="button"
          data-preview-audio-trigger
          data-audio-kind="${audioKind}"
          aria-expanded="false"
          aria-label="${escapeAttribute(
            `${audioKind === "sfx" ? "音效" : "音乐"}音量`,
          )}"
        >
          <span class="ui-overlay-audio-label" data-ui-font="${escapeAttribute(
            normalizeTextFont(element.fontFamily),
          )}">${escapeHtml(
            element.text || (audioKind === "sfx" ? "音效" : "音乐"),
          )}</span>
          <strong class="ui-overlay-audio-value" data-preview-audio-value
            >${normalizeAudioVolume(previewAudioSettings[audioKind])}%</strong
          >
        </button>
        <div
          class="ui-overlay-audio-panel"
          data-preview-audio-panel
          data-panel-align="${
            element.rect.x > 66
              ? "right"
              : element.rect.x < 34
                ? "left"
                : "center"
          }"
          ${element.rect.y > 70 ? 'data-panel-above="true"' : ""}
          hidden
        >
          <input
            class="ui-overlay-audio-range"
            type="range"
            min="0"
            max="100"
            step="5"
            value="${normalizeAudioVolume(previewAudioSettings[audioKind])}"
            data-preview-audio-range
            data-audio-kind="${audioKind}"
            aria-label="${audioKind === "sfx" ? "音效音量" : "音乐音量"}"
          />
        </div>
      `
      : "";
    return `
      <${tag}
        class="ui-overlay-element ui-overlay-${element.kind}${
          audioControl ? " ui-overlay-audio" : ""
        }${
          selected ? " is-selected" : ""
        }${element.visible === false ? " is-hidden" : ""}"
        data-ui-element-id="${escapeAttribute(element.id)}"
        ${audioControl ? `data-audio-kind="${audioKind}"` : ""}
        ${audioControl ? `data-ui-font="${escapeAttribute(
          normalizeTextFont(element.fontFamily),
        )}"` : ""}
        style="${style}"
        ${!editor && element.action !== "none" && !audioControl ? `aria-label="${escapeAttribute(element.name)}"` : ""}
        ${!editor && element.action !== "none" && !audioControl ? 'type="button"' : ""}
      >
        ${image}
        ${placeholder}
        ${text}
        ${backpack}
        ${audio}
      </${tag}>
    `;
  }

  function renderUiStudioLayer() {
    refs.uiEditorLayer.innerHTML = project.uiElements
      .map((element) => uiElementMarkup(element, { editor: true }))
      .join("");
  }

  function renderGlobalUi() {
    if (!previewMode) {
      refs.globalUiLayer.innerHTML = "";
      return;
    }
    refs.globalUiLayer.innerHTML = project.uiElements
      .filter((element) => element.visible !== false)
      .map((element) => uiElementMarkup(element))
      .join("");
  }

  function fitUiStudioStage() {
    const viewport = refs.uiEditorViewport.getBoundingClientRect();
    if (viewport.width <= 0 || viewport.height <= 0) {
      return;
    }
    const scene = getActiveScene();
    const aspect =
      scene.imageWidth > 0 && scene.imageHeight > 0
        ? scene.imageWidth / scene.imageHeight
        : 16 / 9;
    const width = Math.min(viewport.width - 40, (viewport.height - 40) * aspect, 1100);
    const height = width / aspect;
    refs.uiEditorStage.style.width = `${Math.max(260, width)}px`;
    refs.uiEditorStage.style.height = `${Math.max(150, height)}px`;
  }

  function handleUiElementListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest("[data-ui-element-id]");
    if (!button) {
      return;
    }
    selectedUiElementId = button.dataset.uiElementId;
    renderUiStudio();
  }

  function addUiTextElement() {
    const element = createUiElement("text", project.uiElements.length + 1, {
      x: 36,
      y: 42,
      w: 28,
      h: 10,
    });
    project.uiElements.push(element);
    selectedUiElementId = element.id;
    scheduleSave();
    renderUiStudio();
  }

  function addUiBackpackElement() {
    const element = createUiElement("backpack", project.uiElements.length + 1, {
      x: 80,
      y: 4,
      w: 15,
      h: 8,
    });
    project.uiElements.push(element);
    selectedUiElementId = element.id;
    scheduleSave();
    renderUiStudio();
  }

  function addUiImageFromAsset(asset) {
    const scene = getActiveScene();
    const stageAspect =
      scene.imageWidth > 0 && scene.imageHeight > 0
        ? scene.imageWidth / scene.imageHeight
        : 16 / 9;
    const assetAspect = asset.width / Math.max(1, asset.height);
    let width = 22;
    let height = (width * stageAspect) / assetAspect;
    if (height > 40) {
      height = 40;
      width = (height * assetAspect) / stageAspect;
    }
    width = clamp(roundCoordinate(width), 4, 80);
    height = clamp(roundCoordinate(height), 3, 80);
    const element = createUiElement("image", project.uiElements.length + 1, {
      x: roundCoordinate((100 - width) / 2),
      y: roundCoordinate((100 - height) / 2),
      w: width,
      h: height,
    });
    element.name = asset.name;
    element.image = normalizeHotspotImageSource(asset.file);
    element.imageName = asset.file.split("/").pop() || asset.name;
    project.uiElements.push(element);
    selectedUiElementId = element.id;
    scheduleSave();
  }

  function handleUiElementFieldInput(event) {
    const element = getSelectedUiElement();
    if (!element) {
      return;
    }
    element.name = refs.uiElementNameInput.value.slice(0, 80);
    element.action = isAudioControlKind(element.kind)
      ? "none"
      : normalizeUiAction(refs.uiElementActionSelect.value);
    if (element.action === "dialogue") {
      element.dialogueId = refs.uiElementDialogueTargetSelect.value;
    }
    if (element.action === "scene") {
      element.targetSceneId = refs.uiElementSceneTargetSelect.value;
    }
    if (element.kind === "text" || isAudioControlKind(element.kind)) {
      element.text = refs.uiElementTextInput.value.slice(0, 500);
      element.fontFamily = normalizeTextFont(refs.uiElementFontSelect.value);
      element.fontSize = normalizeUiFontSize(refs.uiElementFontSizeInput.value);
      element.textColor = normalizeTextColor(refs.uiElementTextColorInput.value);
      element.textAlign = normalizeTextAlign(refs.uiElementTextAlignSelect.value);
    }
    element.visible = refs.uiElementVisibleToggle.checked;
    scheduleSave();
    renderUiElementList();
    renderUiStudioLayer();
    if (event?.target === refs.uiElementActionSelect) {
      updateUiActionFields();
    }
  }

  function handleUiElementRectInput() {
    const element = getSelectedUiElement();
    if (!element) {
      return;
    }
    const x = clamp(numberOr(refs.uiElementXInput.value, element.rect.x), 0, 99);
    const y = clamp(numberOr(refs.uiElementYInput.value, element.rect.y), 0, 99);
    const w = clamp(numberOr(refs.uiElementWInput.value, element.rect.w), 1, 100 - x);
    const h = clamp(numberOr(refs.uiElementHInput.value, element.rect.h), 1, 100 - y);
    element.rect = normalizeRect({ x, y, w, h });
    scheduleSave();
    renderUiElementProperties();
    renderUiStudioLayer();
  }

  function handleUiEditorPointerDown(event) {
    if (event.button !== 0) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const elementNode = target?.closest("[data-ui-element-id]");
    if (!elementNode) {
      return;
    }
    const element = project.uiElements.find(
      (item) => item.id === elementNode.dataset.uiElementId,
    );
    if (!element) {
      return;
    }
    event.preventDefault();
    selectedUiElementId = element.id;
    renderUiElementList();
    renderUiElementProperties();
    renderUiStudioLayer();

    const stageRect = refs.uiEditorStage.getBoundingClientRect();
    const start = {
      x: ((event.clientX - stageRect.left) / stageRect.width) * 100,
      y: ((event.clientY - stageRect.top) / stageRect.height) * 100,
    };
    const original = { ...element.rect };
    const onMove = (moveEvent) => {
      moveEvent.preventDefault();
      const current = {
        x: ((moveEvent.clientX - stageRect.left) / stageRect.width) * 100,
        y: ((moveEvent.clientY - stageRect.top) / stageRect.height) * 100,
      };
      element.rect.x = roundCoordinate(
        clamp(original.x + current.x - start.x, 0, 100 - original.w),
      );
      element.rect.y = roundCoordinate(
        clamp(original.y + current.y - start.y, 0, 100 - original.h),
      );
      const liveElement = refs.uiEditorLayer.querySelector(
        `[data-ui-element-id="${escapeSelector(element.id)}"]`,
      );
      if (liveElement) {
        liveElement.style.left = `${element.rect.x}%`;
        liveElement.style.top = `${element.rect.y}%`;
      }
      refs.uiElementXInput.value = formatInputNumber(element.rect.x);
      refs.uiElementYInput.value = formatInputNumber(element.rect.y);
    };
    const finish = () => {
      dragState = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      scheduleSave();
      renderUiElementList();
    };
    dragState = { kind: "ui", id: element.id };
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  async function handleUiElementImageFile(file) {
    if (uiElementImagePreparing) {
      return;
    }
    const element = getSelectedUiElement();
    if (!element || element.kind !== "image") {
      return;
    }
    if (!isImageFile(file)) {
      showToast("请选择有效的图片文件", "error");
      return;
    }
    if (file.size > MAX_HOTSPOT_IMAGE_BYTES) {
      showToast("图片超过 15 MB，请先缩小后再上传", "error");
      return;
    }
    uiElementImagePreparing = true;
    showToast("正在处理图片…");
    const elementId = element.id;
    try {
      const prepared = await prepareBackgroundImage(file);
      const targetElement = project.uiElements.find((item) => item.id === elementId);
      if (!targetElement) {
        return;
      }
      targetElement.image = prepared.dataUrl;
      targetElement.imageName = file.name;
      scheduleSave();
      renderUiElementProperties();
      renderUiStudioLayer();
      showToast("图片已添加");
    } catch (error) {
      console.error(error);
      showToast(error.message || "图片处理失败", "error");
    } finally {
      uiElementImagePreparing = false;
    }
  }

  function duplicateUiElement() {
    const element = getSelectedUiElement();
    if (!element) {
      return;
    }
    const copy = {
      ...element,
      id: createId("ui"),
      name: `${element.name} 副本`,
      rect: normalizeRect({
        ...element.rect,
        x: element.rect.x + 2,
        y: element.rect.y + 2,
      }),
    };
    project.uiElements.push(copy);
    selectedUiElementId = copy.id;
    scheduleSave();
    renderUiStudio();
  }

  function deleteUiElement() {
    const element = getSelectedUiElement();
    if (!element) {
      return;
    }
    if (!window.confirm(`确定删除 UI 元素「${element.name}」？`)) {
      return;
    }
    project.uiElements = project.uiElements.filter((item) => item.id !== element.id);
    selectedUiElementId = project.uiElements[0]?.id || null;
    scheduleSave();
    renderUiStudio();
  }

  function handleGlobalUiAction(event) {
    if (!previewMode) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const node = target?.closest("[data-ui-element-id]");
    if (!node) {
      return;
    }
    const element = project.uiElements.find(
      (item) => item.id === node.dataset.uiElementId,
    );
    if (!element || element.visible === false) {
      return;
    }
    if (isAudioControlKind(element.kind)) {
      if (target?.closest("[data-preview-audio-trigger]")) {
        togglePreviewAudioPanel(element.id);
      }
      return;
    }
    if (previewDialogueId) {
      return;
    }
    switch (normalizeUiAction(element.action)) {
      case "backpack":
        togglePreviewBackpack();
        break;
      case "dialogue":
        if (startPreviewDialogue(element.dialogueId)) {
          const rewardMessage = takePreviewDialogueRewardMessage();
          if (rewardMessage) {
            showPreviewMessage(rewardMessage);
          }
        }
        break;
      case "scene":
        if (project.scenes.some((scene) => scene.id === element.targetSceneId)) {
          previewSceneId = element.targetSceneId;
          renderStage();
          updateChrome();
        }
        break;
      case "mute":
        if (previewMusicPlayers.size > 0) {
          previewMusicMuted = !previewMusicMuted;
          previewMusicPlayers.forEach((audio) => {
            audio.muted = previewMusicMuted;
          });
          showPreviewMessage(
            previewMusicMuted ? "背景音乐已静音" : "背景音乐已恢复",
          );
        }
        break;
      case "exit":
        exitPreview();
        break;
      default:
        break;
    }
  }

  function updateChrome() {
    if (document.activeElement !== refs.projectNameInput) {
      refs.projectNameInput.value = project.name;
    }

    refs.selectToolBtn.classList.toggle("is-active", tool === "select");
    refs.drawToolBtn.classList.toggle("is-active", tool === "draw");
    refs.triangleToolBtn.classList.toggle("is-active", tool === "triangle");
    refs.textToolBtn.classList.toggle("is-active", tool === "text");
    refs.imageToolBtn.classList.toggle("is-active", tool === "image");
    refs.pickupToolBtn.classList.toggle("is-active", tool === "pickup");
    refs.sfxVolumeToolBtn.classList.toggle("is-active", tool === "audio-sfx");
    refs.musicVolumeToolBtn.classList.toggle(
      "is-active",
      tool === "audio-music",
    );
    refs.labelToggleBtn.classList.toggle("is-active", showLabels);
    refs.labelToggleIcon.setAttribute("href", showLabels ? "#icon-eye" : "#icon-eye-off");
    refs.labelToggleBtn.setAttribute("aria-pressed", String(showLabels));
    const hasInvisibleHotspots = getActiveScene().hotspots.some(
      (hotspot) =>
        normalizeShape(hotspot.shape) === "rect" && Boolean(hotspot.invisible),
    );
    refs.invisibleToggleBtn.hidden = !hasInvisibleHotspots || previewMode;
    refs.invisibleToggleBtn.classList.toggle("is-active", showInvisibleHotspots);
    refs.invisibleToggleBtn.setAttribute(
      "aria-pressed",
      String(showInvisibleHotspots),
    );
    refs.invisibleToggleIcon.setAttribute(
      "href",
      showInvisibleHotspots ? "#icon-eye" : "#icon-eye-off",
    );
    refs.invisibleToggleBtn.title = showInvisibleHotspots
      ? "隐藏隐形热点辅助轮廓"
      : "显示隐形热点";
    const motionActive = previewMode || motionPreview;
    refs.motionToggleBtn.classList.toggle("is-active", motionActive);
    refs.motionToggleBtn.setAttribute("aria-pressed", String(motionActive));
    refs.motionToggleBtn.disabled = previewMode;
    refs.motionToggleBtn.title = previewMode
      ? "试玩模式会自动播放动态背景"
      : motionActive
        ? "关闭动态背景预览"
        : "预览动态背景";
    const activeScene = getActiveScene();
    refs.replaceSceneImageBtn.disabled = previewMode;
    refs.replaceSceneImageBtn.title = activeScene.video
      ? "替换为场景图片并移除当前视频背景"
      : activeScene.image
        ? "替换当前场景图片"
        : "上传当前场景图片";

    refs.previewBtn.classList.toggle("is-active", previewMode);
    refs.previewIconUse.setAttribute("href", previewMode ? "#icon-stop" : "#icon-play");
    refs.previewBtnLabel.textContent = previewMode ? "停止" : "运行";
    refs.previewBtn.title = previewMode ? "停止运行并返回编辑器" : "运行当前场景";
    document.body.classList.toggle("is-preview-mode", previewMode);

    refs.toolHint.textContent = previewMode
      ? "从背包取出物品，再点击场景对象进行交互"
      : tool === "draw"
        ? "在画布上拖拽框选热点"
        : tool === "triangle"
          ? "在画布上拖拽放置方向键像素块"
          : tool === "text"
            ? "在画布上拖拽放置文字描述"
            : tool === "image"
              ? "在画布上拖拽放置图片热点"
              : tool === "pickup"
                ? "在画布上拖拽创建拾取热点"
                : tool === "audio-sfx"
                  ? "在画布上拖拽放置音效音量文字"
                  : tool === "audio-music"
                    ? "在画布上拖拽放置音乐音量文字"
      : "选择对象可拖拽缩放 · 中键平移 · 滚轮缩放";

    document.title = `${project.name || "未命名解谜项目"} · 谜境编辑器`;
    updateViewportReadout();
    updateStatusbar();
  }

  function updateStatusbar() {
    const scene = getVisibleScene();
    const imageSize = scene.video
      ? scene.videoWidth && scene.videoHeight
        ? `视频 ${scene.videoWidth} × ${scene.videoHeight}`
        : "视频背景"
      : scene.imageWidth && scene.imageHeight
        ? `${scene.imageWidth} × ${scene.imageHeight}`
        : "尚未添加背景图";
    refs.statusSceneName.textContent = scene.name;
    refs.statusMeta.textContent = `${imageSize} · ${scene.hotspots.length} 个交互项`;
    updateViewportReadout();
    updateSaveIndicator();
  }

  function updateSaveIndicator() {
    refs.saveDot.classList.toggle("is-saving", saveState.kind === "saving");
    refs.saveDot.classList.toggle("is-error", saveState.kind === "error");
    refs.saveStateLabel.textContent = saveState.label;
  }

  function renderPreviewInventory() {
    refs.stage.classList.toggle(
      "has-preview-backpack",
      previewMode && previewBackpackOpen,
    );
    if (!previewMode) {
      refs.previewInventoryGrid.innerHTML = "";
      refs.previewInventoryEmpty.hidden = false;
      refs.previewBackpackPanel.hidden = true;
      refs.previewHeldItem.hidden = true;
      refs.previewBackpackCount.textContent = "0";
      refs.previewBackpackBtn.setAttribute("aria-expanded", "false");
      return;
    }
    const itemNames = Array.from(previewInventory);
    if (previewHeldItem && !previewInventory.has(previewHeldItem)) {
      previewHeldItem = "";
    }
    refs.previewBackpackCount.textContent = String(itemNames.length);
    refs.previewInventoryEmpty.hidden = itemNames.length > 0;
    refs.previewBackpackPanel.hidden = !previewBackpackOpen;
    refs.previewBackpackBtn.setAttribute("aria-expanded", String(previewBackpackOpen));
    refs.previewInventoryGrid.innerHTML = itemNames
      .map((name) => {
        const item = getItemDefinition(name);
        const held = previewHeldItem === name;
        return `
          <button
            class="preview-item-card${held ? " is-held" : ""}"
            type="button"
            data-preview-item-name="${escapeAttribute(name)}"
          >
            <span class="preview-item-glyph" style="--item-color:${normalizeItemColor(
              item.color,
            )}">${escapeHtml(getItemInitial(item.name))}</span>
            <span class="preview-item-copy">
              <strong>${escapeHtml(item.name)}</strong>
              <small>${escapeHtml(item.description || "未添加描述")}</small>
            </span>
            ${held ? '<span class="preview-item-held">手持</span>' : ""}
          </button>
        `;
      })
      .join("");
    if (previewHeldItem && !previewBackpackOpen) {
      const heldItem = getItemDefinition(previewHeldItem);
      refs.previewHeldItem.hidden = false;
      refs.previewHeldItemName.textContent = heldItem.name;
      refs.previewHeldItemSwatch.textContent = getItemInitial(heldItem.name);
      refs.previewHeldItemSwatch.style.setProperty(
        "--item-color",
        normalizeItemColor(heldItem.color),
      );
    } else {
      refs.previewHeldItem.hidden = true;
    }
  }

  function syncPreviewMusic(forceRestart = false) {
    if (!previewMode) {
      stopPreviewMusic();
      return;
    }
    const scene = getPreviewScene();
    const music = getAudioAsset(scene.musicId);
    if (!music || !music.data) {
      return;
    }
    const targetVolume = getPreviewMusicTargetVolume();
    if (previewMusicPendingId === music.id) {
      return;
    }
    if (forceRestart || !previewMusicAudio || previewMusicId !== music.id) {
      crossfadePreviewMusic(music, targetVolume, scene.musicLoop !== false);
      return;
    }

    previewMusicAudio.loop = scene.musicLoop !== false;
    previewMusicAudio.muted = previewMusicMuted;
    if (previewMusicAudio.paused) {
      playPreviewMusicAudio(previewMusicAudio);
    }
    if (Math.abs(previewMusicAudio.volume - targetVolume) > 0.01) {
      fadePreviewMusicAudio(previewMusicAudio, targetVolume, 0.42);
    } else {
      previewMusicAudio.volume = targetVolume;
    }
  }

  function getPreviewMusicTargetVolume() {
    const scene = getPreviewScene();
    return clamp(
      (normalizeAudioVolume(scene.musicVolume) / 100) *
        (normalizeAudioVolume(previewAudioSettings.music) / 100),
      0,
      1,
    );
  }

  function applyPreviewMusicVolume() {
    if (!previewMusicAudio) {
      return;
    }
    cancelPreviewMusicFade(previewMusicAudio);
    previewMusicAudio.volume = getPreviewMusicTargetVolume();
  }

  function crossfadePreviewMusic(music, targetVolume, loop) {
    const outgoing = previewMusicAudio;
    const outgoingId = previewMusicId;

    const incoming = new Audio(music.data);
    incoming.volume = 0;
    incoming.loop = loop;
    incoming.muted = previewMusicMuted;
    previewMusicPlayers.add(incoming);
    previewMusicAudio = incoming;
    previewMusicId = music.id;
    previewMusicPendingId = music.id;
    incoming.addEventListener(
      "error",
      () => {
        showPreviewMessage("当前背景音乐无法播放，请检查音频格式");
      },
      { once: true },
    );

    playPreviewMusicAudio(incoming)
      .then(() => {
        if (previewMusicPendingId === music.id) {
          previewMusicPendingId = "";
        }
        if (!previewMode) {
          stopPreviewMusic();
          return;
        }
        if (outgoing && outgoing !== incoming) {
          fadePreviewMusicAudio(outgoing, 0, 0.9, () => {
            outgoing.pause();
            outgoing.currentTime = 0;
            previewMusicPlayers.delete(outgoing);
          });
        }
        fadePreviewMusicAudio(incoming, getPreviewMusicTargetVolume(), 0.9);
      })
      .catch(() => {
        if (previewMusicPendingId === music.id) {
          previewMusicPendingId = "";
        }
        cancelPreviewMusicFade(incoming);
        incoming.pause();
        incoming.currentTime = 0;
        previewMusicPlayers.delete(incoming);
        if (previewMusicAudio === incoming) {
          previewMusicAudio = outgoing;
          previewMusicId = outgoingId;
        }
        if (outgoing && outgoing.paused) {
          playPreviewMusicAudio(outgoing);
        }
      });
  }

  function playPreviewMusicAudio(audio) {
    if (audio.ended) {
      audio.currentTime = 0;
    }
    const promise = audio.play();
    promise.catch((error) => {
      if (!previewMode) {
        return;
      }
      showPreviewMessage(
        error?.name === "NotAllowedError"
          ? "浏览器拦截了背景音乐，点击场景任意位置继续播放"
          : "当前背景音乐无法播放，请检查音频格式",
      );
    });
    return promise;
  }

  function cancelPreviewMusicFade(audio) {
    const activeFrame = previewMusicFadeFrames.get(audio);
    if (activeFrame) {
      cancelAnimationFrame(activeFrame);
      previewMusicFadeFrames.delete(audio);
    }
  }

  function fadePreviewMusicAudio(audio, targetVolume, durationSeconds, onComplete) {
    cancelPreviewMusicFade(audio);

    const startVolume = audio.volume;
    const startTime = performance.now();
    const duration = Math.max(0.01, durationSeconds) * 1000;
    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      audio.volume = startVolume + (targetVolume - startVolume) * progress;
      if (progress < 1) {
        previewMusicFadeFrames.set(audio, requestAnimationFrame(step));
        return;
      }
      previewMusicFadeFrames.delete(audio);
      onComplete?.();
    };
    previewMusicFadeFrames.set(audio, requestAnimationFrame(step));
  }

  function stopPreviewMusic() {
    previewMusicFadeFrames.forEach((frame) => cancelAnimationFrame(frame));
    previewMusicFadeFrames.clear();
    previewMusicPlayers.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 0;
    });
    previewMusicPlayers.clear();
    previewMusicAudio = null;
    previewMusicId = "";
    previewMusicPendingId = "";
  }

  function stopPreviewDialogueAudio() {
    previewDialogueAudioPlayers.forEach((player) => {
      player.pause();
      player.currentTime = 0;
      previewSfxAudioPlayers.delete(player);
    });
    previewDialogueAudioPlayers.clear();
  }

  function getPreviewSfxTargetVolume(baseVolume) {
    return clamp(
      clamp(numberOr(baseVolume, 1), 0, 1) *
        (normalizeAudioVolume(previewAudioSettings.sfx) / 100),
      0,
      1,
    );
  }

  function applyPreviewSfxVolumes() {
    previewSfxAudioPlayers.forEach((baseVolume, player) => {
      player.volume = getPreviewSfxTargetVolume(baseVolume);
    });
  }

  function stopPreviewSfxAudio() {
    previewSfxAudioPlayers.forEach((_baseVolume, player) => {
      player.pause();
      player.currentTime = 0;
    });
    previewSfxAudioPlayers.clear();
    previewDialogueAudioPlayers.clear();
  }

  function playPreviewSfx(source, baseVolume, activePlayers = null) {
    const player = new Audio(source);
    const normalizedBaseVolume = clamp(numberOr(baseVolume, 1), 0, 1);
    previewSfxAudioPlayers.set(player, normalizedBaseVolume);
    player.volume = getPreviewSfxTargetVolume(normalizedBaseVolume);
    const release = () => {
      previewSfxAudioPlayers.delete(player);
      activePlayers?.delete(player);
    };
    player.addEventListener("ended", release, { once: true });
    player.addEventListener("error", release, { once: true });
    player.play().catch(release);
    return player;
  }

  function playPreviewDialogueNodeAudio(node) {
    stopPreviewDialogueAudio();
    const candidates = [
      {
        asset: getAudioAsset(node.voiceId),
        type: "voice",
        volume: node.voiceVolume,
      },
      {
        asset: getAudioAsset(node.soundEffectId),
        type: "sfx",
        volume: node.soundEffectVolume,
      },
    ];
    candidates.forEach(({ asset, type, volume }) => {
      const normalizedVolume = normalizeAudioVolume(volume) / 100;
      if (asset?.type !== type || !asset.data || normalizedVolume <= 0) {
        return;
      }
      const player = playPreviewSfx(
        asset.data,
        normalizedVolume,
        previewDialogueAudioPlayers,
      );
      previewDialogueAudioPlayers.add(player);
    });
  }

  function grantPreviewDialogueNodeItems(node) {
    const granted = node.grantedItems.filter(
      (itemName) => !previewInventory.has(itemName),
    );
    if (!granted.length) {
      return;
    }
    granted.forEach((itemName) => previewInventory.add(itemName));
    renderPreviewInventory();
    previewDialogueRewardMessage = `获得道具：${granted.join("、")}`;
  }

  function takePreviewDialogueRewardMessage() {
    const message = previewDialogueRewardMessage;
    previewDialogueRewardMessage = "";
    return message;
  }

  function enterPreviewDialogueNode(node) {
    playPreviewDialogueNodeAudio(node);
    grantPreviewDialogueNodeItems(node);
  }

  function playPreviewSoundEffect(hotspot) {
    const soundEffect = getAudioAsset(hotspot.soundEffectId);
    const shape = normalizeShape(hotspot.shape);
    const builtin = BUILTIN_SHAPE_SOUNDS[shape];
    const source =
      soundEffect?.type === "sfx" && soundEffect.data
        ? soundEffect.data
        : builtin?.path || "";
    if (!source) {
      return;
    }
    const baseVolume =
      soundEffect?.type === "sfx" && soundEffect.data
        ? normalizeAudioVolume(hotspot.soundEffectVolume) / 100
        : builtin.volume;
    playPreviewSfx(source, baseVolume);
  }

  function fitStage() {
    const scene = getVisibleScene();
    const viewportRect = refs.canvasViewport.getBoundingClientRect();
    if (viewportRect.width <= 0 || viewportRect.height <= 0) {
      return;
    }

    const aspectWidth =
      scene.video && scene.videoWidth > 0 ? scene.videoWidth : scene.imageWidth;
    const aspectHeight =
      scene.video && scene.videoHeight > 0 ? scene.videoHeight : scene.imageHeight;
    const aspectRatio =
      aspectWidth > 0 && aspectHeight > 0
        ? aspectWidth / aspectHeight
        : 16 / 9;
    const isSmall = window.innerWidth <= 760;
    const horizontalPadding = isSmall ? 24 : 60;
    const verticalPadding = isSmall ? 24 : 60;
    const availableWidth = Math.max(220, viewportRect.width - horizontalPadding);
    const availableHeight = Math.max(180, viewportRect.height - verticalPadding);

    let width = Math.min(availableWidth, availableHeight * aspectRatio, 1600);
    let height = width / aspectRatio;

    if (height > availableHeight) {
      height = availableHeight;
      width = height * aspectRatio;
    }

    baseStageSize = {
      width: Math.max(200, Math.floor(width)),
      height: Math.max(150, Math.floor(height)),
    };
    applyStageView();
  }

  function setTool(nextTool) {
    if (previewMode) {
      return;
    }
    tool =
      nextTool === "select" || isHotspotDrawingTool(nextTool)
        ? nextTool
        : "select";
    updateChrome();
    refs.stage.classList.toggle(
      "is-draw-mode",
      isHotspotDrawingTool(tool),
    );
  }

  function toggleLabels() {
    showLabels = !showLabels;
    updateChrome();
    refs.stage.classList.toggle("hide-labels", !showLabels);
  }

  function toggleInvisibleHotspotVisibility() {
    if (previewMode) {
      return;
    }
    showInvisibleHotspots = !showInvisibleHotspots;
    renderStage();
    updateChrome();
  }

  function toggleMotionPreview() {
    if (previewMode) {
      return;
    }
    motionPreview = !motionPreview;
    refs.stage.classList.toggle("is-motion-preview", motionPreview);
    updateChrome();
  }

  function handleProjectNameInput() {
    project.name = refs.projectNameInput.value.slice(0, 60);
    scheduleSave();
    updateChrome();
  }

  function handleProjectNameBlur() {
    const name = refs.projectNameInput.value.trim() || "未命名解谜项目";
    project.name = name;
    refs.projectNameInput.value = name;
    scheduleSave();
    updateChrome();
  }

  function handleSceneNameInput() {
    const scene = getActiveScene();
    scene.name = refs.sceneNameInput.value.slice(0, 60);
    scheduleSave();
    renderSceneList();
    updateStatusbar();
  }

  function handleScenePasswordChange() {
    const scene = getActiveScene();
    scene.passwordEnabled = refs.scenePasswordEnabledToggle.checked;
    scene.passwordSequence = normalizePasswordSequence(
      refs.scenePasswordInput.value,
    );
    refs.scenePasswordInput.value = scene.passwordSequence;
    refs.scenePasswordInput.disabled = !scene.passwordEnabled;
    refs.scenePasswordTargetSelect.disabled = !scene.passwordEnabled;
    scheduleSave();
  }

  function handleScenePasswordTargetChange() {
    const scene = getActiveScene();
    const targetId = refs.scenePasswordTargetSelect.value;
    scene.passwordTargetSceneId = project.scenes.some(
      (item) => item.id === targetId && item.id !== scene.id,
    )
      ? targetId
      : "";
    scheduleSave();
  }

  function handleSceneMusicChange() {
    const scene = getActiveScene();
    scene.musicId = refs.sceneMusicSelect.value;
    scene.musicVolume = normalizeAudioVolume(refs.sceneMusicVolumeInput.value);
    scene.musicLoop = refs.sceneMusicLoopToggle.checked;
    refs.sceneMusicVolumeInput.value = String(scene.musicVolume);
    scheduleSave();
    if (previewMode) {
      syncPreviewMusic();
    }
  }

  function handleSceneListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) {
      return;
    }
    const card = target.closest("[data-scene-id]");
    if (!card) {
      return;
    }
    const sceneId = card.dataset.sceneId;
    const actionElement = target.closest("[data-action]");
    const action = actionElement?.dataset.action || "select";

    if (action === "duplicate") {
      duplicateScene(sceneId);
      return;
    }
    if (action === "delete") {
      deleteScene(sceneId);
      return;
    }
    activateScene(sceneId);
  }

  function handleSceneListDoubleClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const card = target?.closest("[data-scene-id]");
    if (!card) {
      return;
    }
    activateScene(card.dataset.sceneId);
    openInspector();
    refs.sceneNameInput.focus();
    refs.sceneNameInput.select();
  }

  function activateScene(sceneId) {
    if (!project.scenes.some((scene) => scene.id === sceneId)) {
      return;
    }
    if (previewMode) {
      exitPreview();
    }
    activeSceneId = sceneId;
    project.activeSceneId = sceneId;
    previewSceneId = sceneId;
    selectedHotspotId = null;
    closeInspector();
    scheduleSave();
    renderAll();
  }

  function addScene() {
    const scene = createScene(project.scenes.length + 1);
    project.scenes.push(scene);
    activeSceneId = scene.id;
    project.activeSceneId = scene.id;
    previewSceneId = scene.id;
    selectedHotspotId = null;
    scheduleSave();
    renderAll();
    showToast(`已添加「${scene.name}」`);
    requestAnimationFrame(() => {
      refs.sceneList
        .querySelector(`[data-scene-id="${escapeSelector(scene.id)}"]`)
        ?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  function duplicateActiveScene() {
    duplicateScene(activeSceneId);
  }

  function duplicateScene(sceneId) {
    const sourceIndex = project.scenes.findIndex((scene) => scene.id === sceneId);
    if (sourceIndex < 0) {
      return;
    }
    const source = project.scenes[sourceIndex];
    const copy = {
      ...source,
      id: createId("scene"),
      name: `${source.name} 副本`,
      hotspots: source.hotspots.map((hotspot) => ({
        ...hotspot,
        id: createId("hotspot"),
      })),
    };
    project.scenes.splice(sourceIndex + 1, 0, copy);
    activeSceneId = copy.id;
    project.activeSceneId = copy.id;
    previewSceneId = copy.id;
    selectedHotspotId = null;
    scheduleSave();
    renderAll();
    showToast(`已复制「${source.name}」`);
  }

  function deleteActiveScene() {
    deleteScene(activeSceneId);
  }

  function deleteScene(sceneId) {
    if (project.scenes.length <= 1) {
      showToast("项目至少需要保留一个场景", "error");
      return;
    }
    const index = project.scenes.findIndex((scene) => scene.id === sceneId);
    if (index < 0) {
      return;
    }
    const scene = project.scenes[index];
    if (!window.confirm(`确定删除场景「${scene.name}」？其中的热点也会被删除。`)) {
      return;
    }
    project.scenes.splice(index, 1);
    project.dialogues.forEach((dialogue) => {
      dialogue.nodes.forEach((node) => {
        node.options.forEach((option) => {
          if (option.targetSceneId === scene.id) {
            option.targetSceneId = "";
          }
        });
      });
    });
    project.uiElements.forEach((element) => {
      if (element.action === "scene" && element.targetSceneId === scene.id) {
        element.action = "none";
        element.targetSceneId = "";
      }
    });
    project.scenes.forEach((remainingScene) => {
      if (remainingScene.passwordTargetSceneId === scene.id) {
        remainingScene.passwordTargetSceneId = "";
      }
      remainingScene.hotspots.forEach((hotspot) => {
        hotspot.dialogueTriggers.forEach((trigger) => {
          if (trigger.targetSceneId === scene.id) {
            trigger.targetSceneId = "";
          }
        });
      });
    });
    const fallback = project.scenes[Math.min(index, project.scenes.length - 1)];
    activeSceneId = fallback.id;
    project.activeSceneId = fallback.id;
    previewSceneId = fallback.id;
    selectedHotspotId = null;
    scheduleSave();
    renderAll();
    closeInspector();
    showToast(`已删除「${scene.name}」`);
  }

  function ensureSelectionValid() {
    if (!project.scenes.some((scene) => scene.id === activeSceneId)) {
      activeSceneId = project.scenes[0].id;
      project.activeSceneId = activeSceneId;
    }
    if (!project.scenes.some((scene) => scene.id === previewSceneId)) {
      previewSceneId = activeSceneId;
    }
    if (selectedHotspotId && !getSelectedHotspot()) {
      selectedHotspotId = null;
    }
    if (
      selectedUiElementId &&
      !project.uiElements.some((element) => element.id === selectedUiElementId)
    ) {
      selectedUiElementId = null;
    }
  }

  function getActiveScene() {
    return project.scenes.find((scene) => scene.id === activeSceneId) || project.scenes[0];
  }

  function getPreviewScene() {
    return project.scenes.find((scene) => scene.id === previewSceneId) || getActiveScene();
  }

  function getVisibleScene() {
    return previewMode ? getPreviewScene() : getActiveScene();
  }

  function getSelectedHotspot() {
    if (!selectedHotspotId || previewMode) {
      return null;
    }
    return getActiveScene().hotspots.find((hotspot) => hotspot.id === selectedHotspotId) || null;
  }

  function getValidSceneId(sceneId) {
    return project.scenes.some((scene) => scene.id === sceneId) ? sceneId : project.scenes[0].id;
  }

  function chooseBackgroundFile() {
    if (previewMode) {
      return;
    }
    const scene = getActiveScene();
    if (
      scene.video &&
      !window.confirm(`替换「${scene.name}」的场景图片会移除当前视频背景，继续吗？`)
    ) {
      return;
    }
    refs.backgroundFileInput.click();
  }

  function chooseVideoFile() {
    if (!previewMode && !videoPreparing) {
      refs.videoFileInput.click();
    }
  }

  function isVideoFile(file) {
    return Boolean(
      file &&
        (file.type.startsWith("video/") ||
          /\.(mp4|webm|ogv|ogg)$/i.test(file.name)),
    );
  }

  async function handleBackgroundVideoFile(file) {
    if (previewMode || videoPreparing) {
      return;
    }
    if (!isVideoFile(file)) {
      showToast("请选择 MP4、WebM 或 Ogg 视频文件", "error");
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      showToast("视频超过 30 MB，请先压缩后再上传", "error");
      return;
    }

    videoPreparing = true;
    showToast("正在读取视频…");
    const sceneId = activeSceneId;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const scene = project.scenes.find((item) => item.id === sceneId);
      if (!scene) {
        return;
      }
      scene.video = dataUrl;
      scene.videoName = file.name;
      scene.videoWidth = 0;
      scene.videoHeight = 0;
      scene.videoLoop = true;
      scheduleSave();
      renderSceneList();
      renderStage();
      renderInspector();
      showToast("背景视频已更新");
    } catch (error) {
      console.error(error);
      showToast(error.message || "视频读取失败", "error");
    } finally {
      videoPreparing = false;
    }
  }

  function handleBackgroundVideoMetadata() {
    const sceneId = refs.bgVideo.dataset.sceneId || activeSceneId;
    const scene = project.scenes.find((item) => item.id === sceneId);
    if (!scene?.video) {
      return;
    }
    const width = refs.bgVideo.videoWidth;
    const height = refs.bgVideo.videoHeight;
    if (width <= 0 || height <= 0) {
      return;
    }
    if (scene.videoWidth === width && scene.videoHeight === height) {
      return;
    }
    scene.videoWidth = width;
    scene.videoHeight = height;
    scheduleSave();
    requestAnimationFrame(fitStage);
    updateStatusbar();
  }

  function isReverseVideoPreviewScene() {
    if (!previewMode) {
      return false;
    }
    const scene = getPreviewScene();
    return Boolean(scene?.video && scene.reverseVideo);
  }

  function getPreviewVideoPlaybackMode() {
    return getPreviewScene()?.videoPlaybackMode || W_HOLD_VIDEO_MODE;
  }

  function isReverseVideoMoving() {
    return previewVideoMode === "rewind" || previewVideoMode === "settling";
  }

  function reverseTimeForPreviewSource(scene, sourceTime) {
    const sourceDuration = refs.bgVideo.duration;
    const reverseDuration = refs.bgReverseVideo.duration;
    if (
      !Number.isFinite(sourceDuration) ||
      sourceDuration <= 0 ||
      !Number.isFinite(reverseDuration) ||
      reverseDuration <= 0
    ) {
      return 0;
    }
    const progress = clamp(sourceTime / sourceDuration, 0, 1);
    return clamp((1 - progress) * reverseDuration, 0, reverseDuration);
  }

  function previewSourceTimeForReverse(scene) {
    const sourceDuration = refs.bgVideo.duration;
    const reverseDuration = refs.bgReverseVideo.duration;
    if (
      !Number.isFinite(sourceDuration) ||
      sourceDuration <= 0 ||
      !Number.isFinite(reverseDuration) ||
      reverseDuration <= 0
    ) {
      return 0;
    }
    const progress = clamp(refs.bgReverseVideo.currentTime / reverseDuration, 0, 1);
    return clamp((1 - progress) * sourceDuration, 0, sourceDuration);
  }

  function stopPreviewVideoPlayback({ resetTime = false } = {}) {
    previewVideoRequestId += 1;
    previewVideoMode = "idle";
    refs.stage.classList.remove("is-video-rewinding");
    refs.bgReverseVideo.pause();
    if (resetTime) {
      refs.bgVideo.pause();
      try {
        refs.bgVideo.currentTime = 0;
        refs.bgReverseVideo.currentTime = 0;
      } catch {
        // Metadata may still be loading when the scene changes.
      }
    }
  }

  function beginPreviewVideoForward() {
    if (!isReverseVideoPreviewScene()) {
      return false;
    }

    hidePreviewVideoEndHotspots();
    previewVideoRequestId += 1;
    const resumeTime = isReverseVideoMoving()
      ? previewSourceTimeForReverse(getPreviewScene())
      : refs.bgVideo.currentTime;
    refs.bgReverseVideo.pause();
    refs.stage.classList.remove("is-video-rewinding");
    previewVideoMode = "forward";

    if (
      refs.bgVideo.ended ||
      (Number.isFinite(refs.bgVideo.duration) &&
        refs.bgVideo.currentTime >= refs.bgVideo.duration - 0.03)
    ) {
      refs.bgVideo.currentTime = 0;
    } else {
      refs.bgVideo.currentTime = clamp(resumeTime, 0, refs.bgVideo.duration || 0);
    }
    refs.bgVideo.playbackRate = 1;
    refs.bgVideo.play().catch(() => {});
    return true;
  }

  function seekPreviewVideo(video, targetTime) {
    return new Promise((resolve) => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const target = clamp(targetTime, 0, Math.max(0, duration));
      if (Math.abs(video.currentTime - target) <= 0.015) {
        resolve();
        return;
      }

      let settled = false;
      const finish = () => {
        if (settled) {
          return;
        }
        settled = true;
        video.removeEventListener("seeked", finish);
        resolve();
      };
      video.addEventListener("seeked", finish, { once: true });
      try {
        video.currentTime = target;
      } catch {
        finish();
        return;
      }
      window.setTimeout(finish, 500);
    });
  }

  async function playPreviewVideoRewind(sourceTime, requestId) {
    const scene = getPreviewScene();
    const target = reverseTimeForPreviewSource(scene, sourceTime);
    await seekPreviewVideo(refs.bgReverseVideo, target);
    if (
      requestId !== previewVideoRequestId ||
      previewVideoMode !== "rewind" ||
      !isReverseVideoPreviewScene()
    ) {
      return;
    }
    refs.bgReverseVideo.play().catch(() => {
      if (requestId === previewVideoRequestId) {
        stopPreviewVideoPlayback({ resetTime: true });
      }
    });
  }

  async function settlePreviewVideoAtSourceTime(sourceTime, requestId) {
    await seekPreviewVideo(refs.bgVideo, sourceTime);
    if (
      requestId !== previewVideoRequestId ||
      previewVideoMode !== "settling" ||
      !isReverseVideoPreviewScene()
    ) {
      return;
    }
    refs.bgVideo.pause();
    refs.stage.classList.remove("is-video-rewinding");
    previewVideoMode = "idle";
  }

  function pausePreviewVideoRewind() {
    if (
      getPreviewVideoPlaybackMode() !== A_D_HOLD_VIDEO_MODE ||
      previewVideoMode !== "rewind"
    ) {
      return false;
    }
    const sourceTime = previewSourceTimeForReverse(getPreviewScene());
    const requestId = ++previewVideoRequestId;
    refs.bgReverseVideo.pause();
    previewVideoMode = "settling";
    void settlePreviewVideoAtSourceTime(sourceTime, requestId);
    return true;
  }

  function pausePreviewVideoForward() {
    if (
      getPreviewVideoPlaybackMode() !== A_D_HOLD_VIDEO_MODE ||
      previewVideoMode !== "forward"
    ) {
      return false;
    }
    refs.bgVideo.pause();
    previewVideoMode = "idle";
    return true;
  }

  function beginPreviewVideoRewind() {
    if (!isReverseVideoPreviewScene()) {
      return false;
    }

    const scene = getPreviewScene();
    const sourceTime = isReverseVideoMoving()
      ? previewSourceTimeForReverse(scene)
      : refs.bgVideo.currentTime;
    if (sourceTime <= REVERSE_VIDEO_EPSILON) {
      stopPreviewVideoPlayback({ resetTime: true });
      return true;
    }

    hidePreviewVideoEndHotspots();
    const requestId = ++previewVideoRequestId;
    refs.bgVideo.pause();
    previewVideoMode = "rewind";
    refs.bgReverseVideo.playbackRate = REVERSE_VIDEO_RATE;
    void playPreviewVideoRewind(sourceTime, requestId);
    return true;
  }

  function handleSceneVideoLoopChange() {
    const scene = getActiveScene();
    if (!scene.video) {
      return;
    }
    scene.videoLoop = refs.sceneVideoLoopToggle.checked;
    refs.bgVideo.loop = scene.videoLoop;
    if (scene.videoLoop && refs.bgVideo.ended) {
      refs.bgVideo.play().catch(() => {});
    }
    scheduleSave();
    renderInspector();
  }

  function removeBackgroundVideo() {
    const scene = getActiveScene();
    if (!scene.video) {
      return;
    }
    if (!window.confirm(`移除「${scene.name}」的背景视频？`)) {
      return;
    }
    scene.video = "";
    scene.videoName = "";
    scene.videoWidth = 0;
    scene.videoHeight = 0;
    refs.bgVideo.pause();
    scheduleSave();
    renderAll();
    showToast("背景视频已移除");
  }

  async function handleBackgroundFile(file) {
    if (previewMode || imagePreparing) {
      return;
    }
    if (!isImageFile(file)) {
      showToast("请选择有效的图片文件", "error");
      return;
    }
    if (file.size > MAX_SOURCE_IMAGE_BYTES) {
      showToast("图片超过 30 MB，请先缩小后再上传", "error");
      return;
    }

    imagePreparing = true;
    showToast("正在处理图片…");
    const sceneId = activeSceneId;

    try {
      const prepared = await prepareBackgroundImage(file);
      const scene = project.scenes.find((item) => item.id === sceneId);
      if (!scene) {
        return;
      }
      const hadVideo = Boolean(scene.video);
      scene.image = prepared.dataUrl;
      scene.imageName = file.name;
      scene.imageWidth = prepared.width;
      scene.imageHeight = prepared.height;
      if (hadVideo) {
        scene.video = "";
        scene.videoName = "";
        scene.videoWidth = 0;
        scene.videoHeight = 0;
        refs.bgVideo.pause();
      }
      scheduleSave();
      renderSceneList();
      renderStage();
      renderInspector();
      showToast(
        hadVideo
          ? "场景图片已替换，原视频背景已移除"
          : prepared.optimized
          ? `背景图已优化为 ${prepared.width} × ${prepared.height}`
          : "背景图已更新",
      );
    } catch (error) {
      console.error(error);
      showToast(error.message || "图片处理失败", "error");
    } finally {
      imagePreparing = false;
    }
  }

  function isImageFile(file) {
    return Boolean(file && (file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|svg)$/i.test(file.name)));
  }

  async function prepareBackgroundImage(file) {
    const originalDataUrl = await readFileAsDataUrl(file);
    const image = await loadHtmlImage(originalDataUrl);
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;

    if (!width || !height) {
      throw new Error("无法读取图片尺寸");
    }

    const scale = Math.min(1, MAX_IMAGE_SIDE / width, MAX_IMAGE_SIDE / height);
    const shouldKeepOriginal =
      file.type === "image/gif" ||
      file.type === "image/svg+xml" ||
      (scale === 1 && file.size <= 1_500_000);

    if (shouldKeepOriginal) {
      return {
        dataUrl: originalDataUrl,
        width,
        height,
        optimized: false,
      };
    }

    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      throw new Error("浏览器无法创建图片画布");
    }
    context.drawImage(image, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise((resolve) => {
      canvas.toBlob(resolve, "image/webp", 0.86);
    });

    if (!blob) {
      return {
        dataUrl: originalDataUrl,
        width,
        height,
        optimized: false,
      };
    }

    return {
      dataUrl: await readBlobAsDataUrl(blob),
      width: targetWidth,
      height: targetHeight,
      optimized: true,
    };
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("读取图片失败"));
      reader.readAsDataURL(file);
    });
  }

  function readBlobAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("写入图片失败"));
      reader.readAsDataURL(blob);
    });
  }

  function loadHtmlImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("图片格式无法解析"));
      image.src = src;
    });
  }

  function removeBackground() {
    const scene = getActiveScene();
    if (!scene.image) {
      return;
    }
    if (!window.confirm(`移除「${scene.name}」的背景图？热点会保留。`)) {
      return;
    }
    scene.image = "";
    scene.imageName = "";
    scene.imageWidth = 0;
    scene.imageHeight = 0;
    scheduleSave();
    renderAll();
    showToast("背景图已移除");
  }

  function handleStagePointerDown(event) {
    if (previewMode || event.button !== 0) {
      return;
    }
    const activeScene = getActiveScene();
    if (!activeScene.image && !activeScene.video) {
      return;
    }

    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(".hotspot")) {
      return;
    }

    if (isHotspotDrawingTool(tool)) {
      startDrawingHotspot(
        event,
        tool === "triangle"
          ? "triangle"
          : tool === "text" || isAudioHotspotType(tool)
            ? "text"
            : tool === "image"
              ? "image"
              : "rect",
        tool === "pickup" || isAudioHotspotType(tool) ? tool : "inspect",
      );
      return;
    }

    if (selectedHotspotId) {
      selectedHotspotId = null;
      renderStage();
      renderInspector();
    }
  }

  function startDrawingHotspot(event, shape = "rect", objectType = "inspect") {
    event.preventDefault();
    const start = pointerToPercent(event);
    drawState = {
      start,
      current: start,
      shape: normalizeShape(shape),
      objectType,
    };
    refs.drawGhost.hidden = false;
    refs.drawGhost.classList.toggle("is-pixel-triangle", drawState.shape === "triangle");
    refs.drawGhost.classList.toggle("is-text", drawState.shape === "text");
    refs.drawGhost.classList.toggle("is-image", drawState.shape === "image");
    updateDrawGhost();

    const onMove = (moveEvent) => {
      if (!drawState) {
        return;
      }
      moveEvent.preventDefault();
      drawState.current = pointerToPercent(moveEvent);
      updateDrawGhost();
    };

    const finish = (finishEvent) => {
      if (!drawState) {
        cleanup();
        return;
      }
      drawState.current = pointerToPercent(finishEvent);
      const rect = rectFromPoints(drawState.start, drawState.current);
      const objectShape = drawState.shape;
      const drawingType = drawState.objectType;
      cleanup();

      if (rect.w < 0.8 || rect.h < 0.8) {
        showToast(`${getObjectLabel(objectShape)}区域太小`, "error");
        return;
      }

      const scene = getActiveScene();
      const hotspot = createHotspot(
        rect,
        getNextObjectIndex(scene, objectShape),
        objectShape,
        drawingType,
      );
      if (drawingType === "pickup") {
        applyPickupPreset(scene, hotspot);
      }
      scene.hotspots.push(hotspot);
      selectedHotspotId = hotspot.id;
      tool = "select";
      scheduleSave();
      renderAll();
      openInspector();
      showToast(
        drawingType === "pickup"
          ? "拾取热点与背包物品已创建"
          : isAudioHotspotType(drawingType)
            ? `${HOTSPOT_TYPES[drawingType].label}文字已创建`
          : `${getObjectLabel(objectShape)}已创建`,
      );
    };

    const cleanup = () => {
      refs.drawGhost.hidden = true;
      refs.drawGhost.classList.remove("is-pixel-triangle");
      refs.drawGhost.classList.remove("is-text");
      refs.drawGhost.classList.remove("is-image");
      drawState = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  function updateDrawGhost() {
    if (!drawState) {
      return;
    }
    const rect = rectFromPoints(drawState.start, drawState.current);
    refs.drawGhost.style.left = `${rect.x}%`;
    refs.drawGhost.style.top = `${rect.y}%`;
    refs.drawGhost.style.width = `${rect.w}%`;
    refs.drawGhost.style.height = `${rect.h}%`;
  }

  function rectFromPoints(start, end) {
    const x = Math.min(start.x, end.x);
    const y = Math.min(start.y, end.y);
    const w = Math.abs(end.x - start.x);
    const h = Math.abs(end.y - start.y);
    return {
      x: roundCoordinate(x),
      y: roundCoordinate(y),
      w: roundCoordinate(w),
      h: roundCoordinate(h),
    };
  }

  function pointerToPercent(event) {
    const rect = refs.stage.getBoundingClientRect();
    return {
      x: clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100),
      y: clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100),
    };
  }

  function handleHotspotPointerDown(event) {
    if (previewMode || event.button !== 0) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const hotspotElement = target?.closest("[data-hotspot-id]");
    if (!hotspotElement) {
      return;
    }
    event.stopPropagation();
    event.preventDefault();

    const hotspot = getActiveScene().hotspots.find(
      (item) => item.id === hotspotElement.dataset.hotspotId,
    );
    if (!hotspot) {
      return;
    }

    const handle = target.closest("[data-handle]")?.dataset.handle || null;
    const rotateHandle = target.closest("[data-rotate-handle]");
    selectedHotspotId = hotspot.id;
    renderStage();
    renderInspector();
    openInspector();
    if (rotateHandle) {
      startHotspotRotation(event, hotspot);
    } else {
      startHotspotDrag(event, hotspot, handle);
    }
  }

  function startHotspotDrag(event, hotspot, handle) {
    const start = pointerToPercent(event);
    const originalRect = { ...hotspot.rect };
    dragState = { hotspotId: hotspot.id, handle, start, originalRect };
    refs.stage.classList.add("is-dragging");

    const onMove = (moveEvent) => {
      if (!dragState) {
        return;
      }
      moveEvent.preventDefault();
      const current = pointerToPercent(moveEvent);
      const dx = current.x - dragState.start.x;
      const dy = current.y - dragState.start.y;
      const rect = calculateDraggedRect(dragState.originalRect, dragState.handle, dx, dy);
      const liveHotspot = getActiveScene().hotspots.find(
        (item) => item.id === dragState.hotspotId,
      );
      if (!liveHotspot) {
        return;
      }
      liveHotspot.rect = rect;
      updateHotspotElementRect(rect);
      updateCoordinateInputs(rect);
    };

    const finish = () => {
      refs.stage.classList.remove("is-dragging");
      dragState = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      scheduleSave();
      updateStatusbar();
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  function startHotspotRotation(event, hotspot) {
    const startAngle = pointerAngleFromCenter(event, hotspot.rect);
    const originalRotation = normalizeRotation(hotspot.rotation);
    dragState = { mode: "rotation", hotspotId: hotspot.id, startAngle, originalRotation };
    refs.stage.classList.add("is-rotating");

    const onMove = (moveEvent) => {
      if (!dragState || dragState.mode !== "rotation") {
        return;
      }
      moveEvent.preventDefault();
      const currentAngle = pointerAngleFromCenter(moveEvent, hotspot.rect);
      const rotation = normalizeRotation(
        dragState.originalRotation + currentAngle - dragState.startAngle,
      );
      const liveHotspot = getActiveScene().hotspots.find(
        (item) => item.id === dragState.hotspotId,
      );
      if (!liveHotspot) {
        return;
      }
      liveHotspot.rotation = rotation;
      updateHotspotElementRotation(rotation);
      updateRotationInputs(rotation);
    };

    const finish = () => {
      refs.stage.classList.remove("is-rotating");
      dragState = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      scheduleSave();
    };

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
  }

  function pointerAngleFromCenter(event, rect) {
    const stageRect = refs.stage.getBoundingClientRect();
    const centerX = stageRect.left + ((rect.x + rect.w / 2) / 100) * stageRect.width;
    const centerY = stageRect.top + ((rect.y + rect.h / 2) / 100) * stageRect.height;
    return (Math.atan2(event.clientY - centerY, event.clientX - centerX) * 180) / Math.PI;
  }

  function calculateDraggedRect(original, handle, dx, dy) {
    if (!handle) {
      return {
        x: roundCoordinate(clamp(original.x + dx, 0, 100 - original.w)),
        y: roundCoordinate(clamp(original.y + dy, 0, 100 - original.h)),
        w: original.w,
        h: original.h,
      };
    }

    let left = original.x;
    let right = original.x + original.w;
    let top = original.y;
    let bottom = original.y + original.h;

    if (handle.includes("w")) {
      left = clamp(original.x + dx, 0, right - MIN_HOTSPOT_SIZE);
    }
    if (handle.includes("e")) {
      right = clamp(original.x + original.w + dx, left + MIN_HOTSPOT_SIZE, 100);
    }
    if (handle.includes("n")) {
      top = clamp(original.y + dy, 0, bottom - MIN_HOTSPOT_SIZE);
    }
    if (handle.includes("s")) {
      bottom = clamp(original.y + original.h + dy, top + MIN_HOTSPOT_SIZE, 100);
    }

    return {
      x: roundCoordinate(left),
      y: roundCoordinate(top),
      w: roundCoordinate(right - left),
      h: roundCoordinate(bottom - top),
    };
  }

  function updateHotspotElementRect(rect) {
    const element = refs.hotspotLayer.querySelector(".hotspot.is-selected");
    if (!element) {
      return;
    }
    element.style.left = `${rect.x}%`;
    element.style.top = `${rect.y}%`;
    element.style.width = `${rect.w}%`;
    element.style.height = `${rect.h}%`;
  }

  function updateHotspotElementRotation(rotation) {
    const element = refs.hotspotLayer.querySelector(".hotspot.is-selected");
    if (!element) {
      return;
    }
    const normalized = normalizeRotation(rotation);
    element.style.setProperty("--hotspot-rotation", `${normalized}deg`);
  }

  function updateRotationInputs(rotation) {
    const normalized = normalizeRotation(rotation);
    refs.hotspotRotationRange.value = String(Math.round(normalized) % 360);
    refs.hotspotRotationInput.value = formatInputNumber(normalized);
  }

  function updateCoordinateInputs(rect) {
    refs.hotspotXInput.value = formatInputNumber(rect.x);
    refs.hotspotYInput.value = formatInputNumber(rect.y);
    refs.hotspotWInput.value = formatInputNumber(rect.w);
    refs.hotspotHInput.value = formatInputNumber(rect.h);
    if (!refs.hotspotSizeField.hidden) {
      refs.hotspotSizeRange.value = String(rect.w);
      refs.hotspotSizeInput.value = formatInputNumber(rect.w);
    }
  }

  function handleTriangleSizeInput(event) {
    const hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "triangle") {
      return;
    }

    const source = event?.target === refs.hotspotSizeInput
      ? refs.hotspotSizeInput.value
      : refs.hotspotSizeRange.value;
    const requestedWidth = clamp(
      numberOr(source, hotspot.rect.w),
      MIN_HOTSPOT_SIZE,
      100,
    );
    const ratio =
      hotspot.rect.w > 0
        ? clamp(hotspot.rect.h / hotspot.rect.w, 0.02, 50)
        : 1;
    let width = requestedWidth;
    let height = width * ratio;

    if (height > 100) {
      height = 100;
      width = height / ratio;
    }

    width = clamp(width, MIN_HOTSPOT_SIZE, 100);
    height = clamp(height, MIN_HOTSPOT_SIZE, 100);

    const centerX = hotspot.rect.x + hotspot.rect.w / 2;
    const centerY = hotspot.rect.y + hotspot.rect.h / 2;
    const x = clamp(centerX - width / 2, 0, 100 - width);
    const y = clamp(centerY - height / 2, 0, 100 - height);

    hotspot.rect = normalizeRect({ x, y, w: width, h: height });
    updateHotspotElementRect(hotspot.rect);
    updateCoordinateInputs(hotspot.rect);
    scheduleSave();
    updateStatusbar();
  }

  function applyCoordinateInputs() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const x = clamp(numberOr(refs.hotspotXInput.value, hotspot.rect.x), 0, 99);
    const y = clamp(numberOr(refs.hotspotYInput.value, hotspot.rect.y), 0, 99);
    const w = clamp(
      numberOr(refs.hotspotWInput.value, hotspot.rect.w),
      MIN_HOTSPOT_SIZE,
      100 - x,
    );
    const h = clamp(
      numberOr(refs.hotspotHInput.value, hotspot.rect.h),
      MIN_HOTSPOT_SIZE,
      100 - y,
    );
    hotspot.rect = normalizeRect({ x, y, w, h });
    scheduleSave();
    renderStage();
    renderInspector();
  }

  function handleHotspotShapeChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.shape = normalizeShape(refs.hotspotShapeSelect.value);
    if (hotspot.shape !== "rect") {
      hotspot.appearAfterVideoEnd = false;
      hotspot.passwordDigit = "";
    }
    hotspot.directionKey =
      hotspot.shape === "triangle"
        ? normalizeDirectionKey(hotspot.directionKey, hotspot.rotation)
        : "";
    if (hotspot.shape === "text" && !hotspot.text.trim()) {
      hotspot.text = "文字描述";
      hotspot.fadeIn = true;
    }
    const automaticName = hotspot.name.match(/^(?:热点|像素块|方向键|文字描述|图片)\s+(\d+)$/);
    if (automaticName) {
      hotspot.name = defaultObjectName(hotspot.shape, automaticName[1]);
    }
    scheduleSave();
    renderStage();
    renderInspector();
  }

  function handleHotspotInvisibleChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "rect") {
      return;
    }
    hotspot.invisible = refs.hotspotInvisibleToggle.checked;
    scheduleSave();
    renderStage();
    updateChrome();
  }

  function handleHotspotPasswordDigitChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "rect") {
      return;
    }
    hotspot.passwordDigit = normalizePasswordDigit(
      refs.hotspotPasswordDigitSelect.value,
    );
    scheduleSave();
    renderStage();
  }

  function handleHotspotGlowColorChange(event) {
    const hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "rect") {
      return;
    }
    hotspot.hoverGlowColor = normalizeHotspotGlowColor(event.target?.value);
    scheduleSave();
    renderStage();
  }

  function handleHotspotActivationChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || isAudioHotspotType(hotspot.type)) {
      return;
    }
    hotspot.concealedUntilActivated =
      refs.hotspotConcealedToggle.checked;
    hotspot.appearAfterVideoEnd =
      normalizeShape(hotspot.shape) === "rect" &&
      refs.hotspotVideoEndToggle.checked;
    hotspot.requiresMinMusic =
      refs.hotspotRequireMinMusicToggle.checked;
    scheduleSave();
    renderStage();
  }

  function handleHotspotRotationInput(event) {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const sourceValue =
      event?.target === refs.hotspotRotationRange
        ? refs.hotspotRotationRange.value
        : refs.hotspotRotationInput.value;
    hotspot.rotation = normalizeRotation(sourceValue);
    updateHotspotElementRotation(hotspot.rotation);
    updateRotationInputs(hotspot.rotation);
    scheduleSave();
  }

  function handleHotspotDirectionKeyChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || normalizeShape(hotspot.shape) !== "triangle") {
      return;
    }
    hotspot.directionKey = normalizeDirectionKey(
      refs.hotspotDirectionKeySelect.value,
      hotspot.rotation,
    );
    scheduleSave();
    renderStage();
  }

  function handleHotspotTextContentInput() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.text = refs.hotspotTextInput.value.slice(0, 2000);
    scheduleSave();
    renderStage();
  }

  function handleHotspotTextStyleInput(event) {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const fontSizeValue =
      event?.target === refs.hotspotFontSizeRange
        ? refs.hotspotFontSizeRange.value
        : refs.hotspotFontSizeInput.value;
    hotspot.fontFamily = normalizeTextFont(refs.hotspotFontFamilySelect.value);
    hotspot.fontSize = normalizeFontSize(fontSizeValue);
    hotspot.fontWeight = normalizeFontWeight(refs.hotspotFontWeightSelect.value);
    hotspot.lineHeight = normalizeLineHeight(refs.hotspotLineHeightInput.value);
    hotspot.letterSpacing = normalizeLetterSpacing(refs.hotspotLetterSpacingInput.value);
    hotspot.textColor = normalizeTextColor(refs.hotspotTextColorInput.value);
    hotspot.textAlign = normalizeTextAlign(refs.hotspotTextAlignSelect.value);
    refs.hotspotFontSizeRange.value = String(Math.round(hotspot.fontSize));
    refs.hotspotFontSizeInput.value = formatInputNumber(hotspot.fontSize);
    scheduleSave();
    renderStage();
  }

  function handleHotspotFadeChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.fadeIn = refs.hotspotFadeInToggle.checked;
    hotspot.fadeDelay = normalizeFadeDelay(refs.hotspotFadeDelayInput.value);
    hotspot.fadeDuration = normalizeFadeDuration(refs.hotspotFadeDurationInput.value);
    refs.hotspotFadeDelayInput.value = String(hotspot.fadeDelay);
    refs.hotspotFadeDurationInput.value = String(hotspot.fadeDuration);
    refs.hotspotFadeDelayInput.disabled = !hotspot.fadeIn;
    refs.hotspotFadeDurationInput.disabled = !hotspot.fadeIn;
    scheduleSave();
  }

  async function handleHotspotImageFile(file) {
    if (hotspotImagePreparing) {
      return;
    }
    const hotspot = getSelectedHotspot();
    if (!hotspot || hotspot.shape !== "image") {
      return;
    }
    if (!isImageFile(file)) {
      showToast("请选择有效的图片文件", "error");
      return;
    }
    if (file.size > MAX_HOTSPOT_IMAGE_BYTES) {
      showToast("图片超过 15 MB，请先缩小后再上传", "error");
      return;
    }

    hotspotImagePreparing = true;
    showToast("正在处理图片…");
    const sceneId = activeSceneId;
    const hotspotId = hotspot.id;
    try {
      const prepared = await prepareBackgroundImage(file);
      const scene = project.scenes.find((item) => item.id === sceneId);
      const targetHotspot = scene?.hotspots.find((item) => item.id === hotspotId);
      if (!targetHotspot) {
        return;
      }
      targetHotspot.image = prepared.dataUrl;
      targetHotspot.imageName = file.name;
      targetHotspot.imageFit = normalizeImageFit(targetHotspot.imageFit);
      targetHotspot.imageOpacity = normalizeImageOpacity(targetHotspot.imageOpacity);
      scheduleSave();
      renderStage();
      renderInspector();
      showToast(prepared.optimized ? "图片已优化并添加" : "图片已添加");
    } catch (error) {
      console.error(error);
      showToast(error.message || "图片处理失败", "error");
    } finally {
      hotspotImagePreparing = false;
    }
  }

  function removeHotspotImage() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || !hotspot.image) {
      return;
    }
    hotspot.image = "";
    hotspot.imageName = "";
    scheduleSave();
    renderStage();
    renderInspector();
    showToast("图片已移除");
  }

  function handleHotspotImageSettingChange(event) {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const opacityValue =
      event?.target === refs.hotspotImageOpacityRange
        ? refs.hotspotImageOpacityRange.value
        : refs.hotspotImageOpacityInput.value;
    hotspot.imageFit = normalizeImageFit(refs.hotspotImageFitSelect.value);
    hotspot.imageOpacity = normalizeImageOpacity(opacityValue);
    refs.hotspotImageOpacityRange.value = String(hotspot.imageOpacity);
    refs.hotspotImageOpacityInput.value = String(hotspot.imageOpacity);
    scheduleSave();
    renderStage();
  }

  function handleHotspotNameInput() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.name = refs.hotspotNameInput.value.slice(0, 80);
    scheduleSave();
    renderStage();
  }

  function handleHotspotInteractionHintChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || isAudioHotspotType(hotspot.type)) {
      return;
    }
    hotspot.showInteractionHint =
      refs.hotspotInteractionHintToggle.checked;
    scheduleSave();
    renderStage();
  }

  function handleHotspotTypeChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.type = HOTSPOT_TYPES[refs.hotspotTypeSelect.value]
      ? refs.hotspotTypeSelect.value
      : "inspect";
    if (isAudioHotspotType(hotspot.type)) {
      const audioKind = getAudioHotspotKind(hotspot.type);
      hotspot.shape = "text";
      hotspot.fadeIn = false;
      hotspot.text = audioKind === "sfx" ? "音效" : "音乐";
      hotspot.fontFamily = "changban";
      hotspot.fontWeight = 400;
      hotspot.textColor = "#eee3c8";
      hotspot.textAlign = "center";
    }
    if (hotspot.type === "pickup" && !hotspot.grantedItems.length) {
      ensurePickupItemForHotspot(hotspot);
      renderProjectItemOptions();
    }
    scheduleSave();
    renderStage();
    renderInspector();
  }

  function handleHotspotPickupDescriptionInput() {
    const hotspot = getSelectedHotspot();
    if (!hotspot || hotspot.type !== "pickup") {
      return;
    }
    const item = ensurePickupItemForHotspot(hotspot);
    if (!item) {
      return;
    }
    item.description = refs.hotspotPickupDescriptionInput.value.slice(0, 500);
    scheduleSave();
    renderProjectItemOptions();
    if (!refs.backpackModal.hidden) {
      renderBackpackManager();
    }
  }

  function ensurePickupItemForHotspot(hotspot) {
    const existingItem = hotspot.grantedItem
      ? project.items.find((item) => item.name === hotspot.grantedItem)
      : null;
    if (existingItem) {
      return existingItem;
    }
    const itemName = getUniqueProjectItemName(
      cleanText(hotspot.name, 80) ||
        `拾取物 ${project.items.length + 1}`,
    );
    const item = createItem(project.items.length + 1);
    item.name = itemName;
    project.items.push(item);
    hotspot.grantedItem = itemName;
    hotspot.grantedItems = [itemName];
    return item;
  }

  function handleHotspotTextField() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.resultText = refs.hotspotResultInput.value.slice(0, 2000);
    hotspot.grantedItems = normalizeRequiredItems(
      refs.hotspotGrantedItemInput.value,
    );
    hotspot.grantedItem = hotspot.grantedItems[0] || "";
    hotspot.note = refs.hotspotNoteInput.value.slice(0, 1000);
    renderHotspotGrantedItems(hotspot, { syncInput: false });
    scheduleSave();
  }

  function ensureHotspotItemDefinitions() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    let changed = false;
    [...hotspot.requiredItems, ...hotspot.grantedItems].forEach((name) => {
      const itemName = cleanText(name, 80);
      if (!itemName || project.items.some((item) => item.name === itemName)) {
        return;
      }
      const item = createItem(project.items.length + 1);
      item.name = itemName;
      project.items.push(item);
      changed = true;
    });
    if (changed) {
      scheduleSave();
      renderProjectItemOptions();
      if (!refs.backpackModal.hidden) {
        renderBackpackManager();
      }
    }
  }

  function handleHotspotRequiredItemsChange(event) {
    const target = event.target instanceof Element ? event.target : null;
    const hotspot = getSelectedHotspot();
    if (!hotspot || !target?.matches("[data-required-item-name]")) {
      return;
    }
    hotspot.requiredItems = Array.from(
      refs.hotspotRequiredItemsList.querySelectorAll(
        "[data-required-item-name]:checked",
      ),
    ).map((input) => input.value);
    hotspot.requiredItem = hotspot.requiredItems[0] || "";
    scheduleSave();
  }

  function handleHotspotGrantedItemsChange(event) {
    const target = event.target instanceof Element ? event.target : null;
    const hotspot = getSelectedHotspot();
    if (!hotspot || !target?.matches("[data-granted-item-name]")) {
      return;
    }
    const checkedNames = Array.from(
      refs.hotspotGrantedItemsList.querySelectorAll(
        "[data-granted-item-name]:checked",
      ),
    ).map((input) => input.value);
    const projectItemNames = new Set(project.items.map((item) => item.name));
    const customNames = normalizeRequiredItems(
      refs.hotspotGrantedItemInput.value,
    ).filter((name) => !projectItemNames.has(name));
    hotspot.grantedItems = normalizeRequiredItems([
      ...checkedNames,
      ...customNames,
    ]);
    hotspot.grantedItem = hotspot.grantedItems[0] || "";
    refs.hotspotGrantedItemInput.value = hotspot.grantedItems.join("，");
    scheduleSave();
  }

  function handleHotspotRequiredItemModeChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.requiredItemMode = normalizeRequiredItemMode(
      refs.hotspotRequiredItemModeSelect.value,
    );
    scheduleSave();
  }

  function handleHotspotTargetChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.targetSceneId = refs.hotspotTargetSceneSelect.value;
    scheduleSave();
  }

  function syncHotspotDialogueId(hotspot) {
    hotspot.dialogueId = hotspot.dialogueTriggers[0]?.dialogueId || "";
  }

  function addHotspotDialogueTrigger() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const dialogueId = refs.hotspotDialogueSelect.value;
    if (!project.dialogues.some((dialogue) => dialogue.id === dialogueId)) {
      showToast("请先选择一棵对话树", "error");
      return;
    }
    const trigger = createDialogueTrigger(
      dialogueId,
      hotspot.dialogueTriggers.length + 1,
    );
    hotspot.dialogueTriggers.push(trigger);
    syncHotspotDialogueId(hotspot);
    scheduleSave();
    renderDialogueOptions();
    renderHotspotDialogueTriggers(hotspot);
    showToast(`已添加顺序对话 ${hotspot.dialogueTriggers.length}`);
  }

  function handleHotspotDialogueTriggerFieldInput(event) {
    const target = event.target instanceof Element ? event.target : null;
    const triggerRow = target?.closest("[data-dialogue-trigger-id]");
    const hotspot = getSelectedHotspot();
    if (!triggerRow || !hotspot) {
      return;
    }
    const trigger = hotspot.dialogueTriggers.find(
      (item) => item.id === triggerRow.dataset.dialogueTriggerId,
    );
    if (!trigger) {
      return;
    }
    const field = target.dataset.dialogueTriggerField;
    if (field === "dialogueId") {
      if (!project.dialogues.some((dialogue) => dialogue.id === target.value)) {
        return;
      }
      trigger.dialogueId = target.value;
      syncHotspotDialogueId(hotspot);
    } else if (field === "condition") {
      trigger.condition = normalizeDialogueTriggerCondition(target.value);
      if (trigger.condition !== "allItems" && trigger.condition !== "anyItem") {
        trigger.requiredItems = [];
      }
      renderHotspotDialogueTriggers(hotspot);
    } else if (field === "requiredItems") {
      trigger.requiredItems = normalizeRequiredItems(target.value);
    } else if (field === "targetSceneId") {
      trigger.targetSceneId = project.scenes.some(
        (scene) => scene.id === target.value,
      )
        ? target.value
        : "";
    } else if (field === "sceneTransitionTiming") {
      trigger.sceneTransitionTiming = normalizeDialogueSceneTiming(
        target.value,
      );
    } else if (field === "repeatable") {
      trigger.repeatable = target.value === "repeat";
    }
    scheduleSave();
  }

  function handleHotspotDialogueTriggerListClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const triggerRow = target?.closest("[data-dialogue-trigger-id]");
    const hotspot = getSelectedHotspot();
    if (!triggerRow || !hotspot) {
      return;
    }
    const index = hotspot.dialogueTriggers.findIndex(
      (trigger) => trigger.id === triggerRow.dataset.dialogueTriggerId,
    );
    if (index < 0) {
      return;
    }
    if (target.closest("[data-delete-dialogue-trigger]")) {
      hotspot.dialogueTriggers.splice(index, 1);
    } else {
      const moveButton = target.closest("[data-move-dialogue-trigger]");
      if (!moveButton) {
        return;
      }
      const direction = Number(moveButton.dataset.moveDialogueTrigger);
      const nextIndex = clamp(index + direction, 0, hotspot.dialogueTriggers.length - 1);
      if (nextIndex === index) {
        return;
      }
      const [trigger] = hotspot.dialogueTriggers.splice(index, 1);
      hotspot.dialogueTriggers.splice(nextIndex, 0, trigger);
    }
    syncHotspotDialogueId(hotspot);
    scheduleSave();
    renderHotspotDialogueTriggers(hotspot);
  }

  function handleHotspotSoundEffectChange() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.soundEffectId = refs.hotspotSoundEffectSelect.value;
    hotspot.soundEffectVolume = normalizeAudioVolume(
      refs.hotspotSoundEffectVolumeInput.value,
    );
    refs.hotspotSoundEffectVolumeInput.value = String(hotspot.soundEffectVolume);
    scheduleSave();
  }

  function duplicateSelectedHotspot() {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const scene = getActiveScene();
    const copy = {
      ...hotspot,
      id: createId("hotspot"),
      name: `${hotspot.name} 副本`,
      rect: normalizeRect({
        x: hotspot.rect.x + 2,
        y: hotspot.rect.y + 2,
        w: hotspot.rect.w,
        h: hotspot.rect.h,
      }),
    };
    scene.hotspots.push(copy);
    selectedHotspotId = copy.id;
    scheduleSave();
    renderAll();
    showToast(`${getObjectLabel(copy.shape)}已复制`);
  }

  function deleteSelectedHotspot(requireConfirmation = false) {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    const objectLabel = getObjectLabel(hotspot.shape);
    if (requireConfirmation && !window.confirm(`确定删除${objectLabel}「${hotspot.name}」？`)) {
      return;
    }
    const scene = getActiveScene();
    scene.hotspots = scene.hotspots.filter((item) => item.id !== hotspot.id);
    selectedHotspotId = null;
    scheduleSave();
    renderAll();
    showToast(`${objectLabel}已删除`);
  }

  function nudgeSelectedHotspot(dx, dy) {
    const hotspot = getSelectedHotspot();
    if (!hotspot) {
      return;
    }
    hotspot.rect = normalizeRect({
      ...hotspot.rect,
      x: clamp(hotspot.rect.x + dx, 0, 100 - hotspot.rect.w),
      y: clamp(hotspot.rect.y + dy, 0, 100 - hotspot.rect.h),
    });
    scheduleSave();
    renderStage();
    updateCoordinateInputs(hotspot.rect);
  }

  function togglePreview() {
    if (previewMode) {
      exitPreview();
      return;
    }
    closeBackpackManager();
    closeDialogueManager();
    closeAudioManager();
    closeAssetLibrary();
    closeUiStudio();
    previewMode = true;
    previewSceneId = activeSceneId;
    previewInventory = createInitialPreviewInventory();
    previewCollectedHotspots.clear();
    previewAwaitingMusicHotspots.clear();
    previewActivatedHotspots.clear();
    previewHeldItem = "";
    previewBackpackOpen = false;
    previewMusicMuted = false;
    previewTriggeredDialogues.clear();
    previewDialogueRewardMessage = "";
    stopPreviewDialogueAudio();
    previewDialogueId = "";
    previewDialogueNodeId = "";
    previewDialogueNextSceneId = "";
    selectedHotspotId = null;
    hidePreviewMessage();
    closeInspector();
    renderAll();
  }

  function exitPreview() {
    closePreviewAudioPanels();
    stopPreviewSfxAudio();
    previewMode = false;
    previewSceneId = activeSceneId;
    previewInventory = new Set();
    previewCollectedHotspots.clear();
    previewAwaitingMusicHotspots.clear();
    previewActivatedHotspots.clear();
    previewHeldItem = "";
    previewBackpackOpen = false;
    previewMusicMuted = false;
    previewTriggeredDialogues.clear();
    previewDialogueRewardMessage = "";
    stopPreviewDialogueAudio();
    previewDialogueId = "";
    previewDialogueNodeId = "";
    previewDialogueNextSceneId = "";
    hidePreviewMessage();
    refs.previewInventoryGrid.innerHTML = "";
    renderAll();
  }

  function handleHotspotLayerClick(event) {
    if (!previewMode) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-preview-audio-range]")) {
      return;
    }
    const hotspot = resolvePreviewHotspotAtEvent(event, target);
    if (!hotspot) {
      return;
    }
    if (isAudioHotspotType(hotspot.type)) {
      togglePreviewAudioPanel(hotspot.id);
      return;
    }
    if (!previewDialogueId) {
      interactWithPreviewHotspot(hotspot.id);
    }
  }

  function resolvePreviewHotspotAtEvent(event, target) {
    const scene = getPreviewScene();
    const ids = [];
    const targetElement = target?.closest("[data-hotspot-id]");
    if (targetElement && refs.hotspotLayer.contains(targetElement)) {
      ids.push(targetElement.dataset.hotspotId);
    }
    if (Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
      document
        .elementsFromPoint(event.clientX, event.clientY)
        .forEach((element) => {
          const hotspotElement = element.closest?.("[data-hotspot-id]");
          if (
            hotspotElement &&
            refs.hotspotLayer.contains(hotspotElement) &&
            !ids.includes(hotspotElement.dataset.hotspotId)
          ) {
            ids.push(hotspotElement.dataset.hotspotId);
          }
        });
    }
    const candidates = ids
      .map((id) => scene.hotspots.find((hotspot) => hotspot.id === id))
      .filter(Boolean);
    if (!candidates.length) {
      return null;
    }
    if (isAudioHotspotType(candidates[0].type)) {
      return candidates[0];
    }
    return rankPreviewHotspots(candidates)[0]?.hotspot || null;
  }

  function rankPreviewHotspots(candidates) {
    const ranked = candidates.map((hotspot, order) => ({
      hotspot,
      order,
      trigger: getNextPreviewDialogueTrigger(hotspot),
    }));
    ranked.sort((left, right) => {
      const leftHasDialogue = Boolean(left.trigger);
      const rightHasDialogue = Boolean(right.trigger);
      if (leftHasDialogue !== rightHasDialogue) {
        return leftHasDialogue ? -1 : 1;
      }
      const leftTrigger = left.trigger?.trigger;
      const rightTrigger = right.trigger?.trigger;
      const leftConditional =
        leftHasDialogue && leftTrigger.condition !== "always";
      const rightConditional =
        rightHasDialogue && rightTrigger.condition !== "always";
      if (leftConditional !== rightConditional) {
        return leftConditional ? -1 : 1;
      }
      return left.order - right.order;
    });
    return ranked;
  }

  function activatePreviewDirectionKey(key) {
    if (!previewMode || previewDialogueId || !DIRECTION_KEYS.has(key)) {
      return false;
    }
    const scene = getPreviewScene();
    const candidates = scene.hotspots
      .filter(
        (hotspot) =>
          normalizeShape(hotspot.shape) === "triangle" &&
          normalizeDirectionKey(hotspot.directionKey, hotspot.rotation) === key,
      )
      .reverse();
    const hotspot = rankPreviewHotspots(candidates)[0]?.hotspot;
    if (!hotspot) {
      return false;
    }
    const keycap = refs.hotspotLayer.querySelector(
      `[data-hotspot-id="${escapeSelector(hotspot.id)}"] .pixel-keycap`,
    );
    if (keycap) {
      keycap.classList.remove("is-key-pressed");
      void keycap.offsetWidth;
      keycap.classList.add("is-key-pressed");
      window.setTimeout(() => keycap.classList.remove("is-key-pressed"), 170);
    }
    interactWithPreviewHotspot(hotspot.id);
    return true;
  }

  function togglePreviewBackpack() {
    if (!previewMode || previewDialogueId) {
      return;
    }
    closePreviewAudioPanels();
    previewBackpackOpen = !previewBackpackOpen;
    renderPreviewInventory();
  }

  function closePreviewBackpack() {
    previewBackpackOpen = false;
    renderPreviewInventory();
  }

  function handlePreviewBackpackItemClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    const itemButton = target?.closest("[data-preview-item-name]");
    if (!itemButton) {
      return;
    }
    const itemName = itemButton.dataset.previewItemName || "";
    if (!previewInventory.has(itemName)) {
      return;
    }
    previewHeldItem = previewHeldItem === itemName ? "" : itemName;
    previewBackpackOpen = false;
    renderPreviewInventory();
    showPreviewMessage(
      previewHeldItem ? `已取出「${previewHeldItem}」` : `已将「${itemName}」放回背包`,
    );
  }

  function clearPreviewHeldItem() {
    if (!previewHeldItem) {
      return;
    }
    const itemName = previewHeldItem;
    previewHeldItem = "";
    renderPreviewInventory();
    showPreviewMessage(`已将「${itemName}」放回背包`);
  }

  function isDialogueTriggerConditionMet(trigger) {
    if (trigger.condition === "empty") {
      return previewInventory.size === 0;
    }
    if (trigger.requiredItems.length === 0) {
      return trigger.condition === "always";
    }
    if (trigger.condition === "allItems") {
      return trigger.requiredItems.every((item) =>
        previewInventory.has(item),
      );
    }
    if (trigger.condition === "anyItem") {
      return trigger.requiredItems.some((item) =>
        previewInventory.has(item),
      );
    }
    return true;
  }

  function getNextPreviewDialogueTrigger(hotspot) {
    const scene = getPreviewScene();
    for (const trigger of hotspot.dialogueTriggers) {
      const triggerKey = `${scene.id}:${hotspot.id}:${trigger.id}`;
      if (
        (!trigger.repeatable && previewTriggeredDialogues.has(triggerKey)) ||
        !isDialogueTriggerConditionMet(trigger)
      ) {
        continue;
      }
      const dialogue = project.dialogues.find(
        (item) => item.id === trigger.dialogueId,
      );
      const startNode = dialogue?.nodes.find(
        (node) => node.id === dialogue.startNodeId,
      );
      if (dialogue && startNode) {
        return { trigger, triggerKey };
      }
    }
    return null;
  }

  function startNextPreviewDialogue(hotspot) {
    const next = getNextPreviewDialogueTrigger(hotspot);
    if (!next) {
      return false;
    }
    const { trigger, triggerKey } = next;
    const targetSceneId = trigger.targetSceneId || hotspot.targetSceneId;
    if (
      startPreviewDialogue(
        trigger.dialogueId,
        targetSceneId,
        normalizeDialogueSceneTiming(trigger.sceneTransitionTiming),
      )
    ) {
      if (!trigger.repeatable) {
        previewTriggeredDialogues.add(triggerKey);
      }
      return true;
    }
    return false;
  }

  function startPreviewDialogue(
    dialogueId,
    nextSceneId = "",
    sceneTransitionTiming = "after",
  ) {
    if (!previewMode) {
      return false;
    }
    const dialogue = project.dialogues.find((item) => item.id === dialogueId);
    const startNode = dialogue?.nodes.find((node) => node.id === dialogue.startNodeId);
    if (!dialogue || !startNode) {
      return false;
    }
    const jumpBeforeDialogue =
      sceneTransitionTiming === "before" &&
      project.scenes.some((scene) => scene.id === nextSceneId);
    if (jumpBeforeDialogue) {
      previewSceneId = nextSceneId;
      renderStage();
      updateChrome();
    }
    previewDialogueId = dialogue.id;
    previewDialogueNodeId = startNode.id;
    previewDialogueNextSceneId = jumpBeforeDialogue ? "" : nextSceneId;
    previewDialogueRewardMessage = "";
    previewBackpackOpen = false;
    renderPreviewInventory();
    renderPreviewDialogue();
    enterPreviewDialogueNode(startNode);
    return true;
  }

  function renderPreviewDialogue() {
    const dialogue = project.dialogues.find((item) => item.id === previewDialogueId);
    const node = dialogue?.nodes.find((item) => item.id === previewDialogueNodeId);
    const visible = Boolean(previewMode && dialogue && node);
    refs.previewDialogue.hidden = !visible;
    refs.stage.classList.toggle("has-dialogue", visible);
    if (!visible) {
      refs.previewDialogueOptions.innerHTML = "";
      refs.previewDialoguePortrait.hidden = true;
      refs.previewDialoguePortrait.removeAttribute("src");
      return;
    }
    refs.previewDialogueSpeaker.textContent = node.speaker || "旁白";
    refs.previewDialogueText.replaceChildren(
      createDialogueHighlightFragment(
        node.text || "……",
        node.text ? node.highlightTexts : [],
      ),
    );
    refs.previewDialogue.dataset.textFont = normalizeTextFont(dialogue.textFont);
    refs.previewDialogue.dataset.portraitPosition = node.portrait
      ? normalizePortraitPosition(node.portraitPosition)
      : "none";
    refs.previewDialogue.style.setProperty(
      "--dialogue-text-size",
      `${normalizeDialogueTextSize(dialogue.textSize)}px`,
    );
    refs.previewDialogue.style.setProperty(
      "--dialogue-line-height",
      String(normalizeDialogueLineHeight(dialogue.lineHeight)),
    );
    refs.previewDialogue.style.setProperty(
      "--dialogue-width",
      `${normalizeDialogueBoxWidth(dialogue.boxWidth)}%`,
    );
    if (node.portrait) {
      refs.previewDialoguePortrait.src = node.portrait;
      refs.previewDialoguePortrait.alt = `${node.speaker || "角色"}立绘`;
      refs.previewDialoguePortrait.dataset.position = normalizePortraitPosition(
        node.portraitPosition,
      );
      refs.previewDialoguePortrait.style.setProperty(
        "--portrait-scale",
        String(normalizePortraitScale(node.portraitScale) / 100),
      );
      refs.previewDialoguePortrait.hidden = false;
    } else {
      refs.previewDialoguePortrait.hidden = true;
      refs.previewDialoguePortrait.removeAttribute("src");
    }
    refs.previewDialogueOptions.innerHTML = node.options.length
      ? node.options
          .map(
            (option) => `
              <button
                class="preview-dialogue-option"
                type="button"
                data-dialogue-option-id="${escapeAttribute(option.id)}"
              >
                ${escapeHtml(option.text)}
              </button>
            `,
          )
          .join("")
      : `
          <button class="preview-dialogue-option is-end" type="button" data-dialogue-end>
            结束对话
          </button>
        `;
  }

  function handlePreviewDialogueOptionClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("[data-dialogue-end]")) {
      endPreviewDialogue();
      return;
    }
    const optionButton = target?.closest("[data-dialogue-option-id]");
    if (!optionButton) {
      return;
    }
    const dialogue = project.dialogues.find((item) => item.id === previewDialogueId);
    const node = dialogue?.nodes.find((item) => item.id === previewDialogueNodeId);
    const option = node?.options.find(
      (item) => item.id === optionButton.dataset.dialogueOptionId,
    );
    if (!option) {
      return;
    }
    const targetScene = project.scenes.find(
      (scene) => scene.id === option.targetSceneId,
    );
    if (targetScene) {
      const nextNode = dialogue.nodes.find(
        (item) => item.id === option.nextNodeId,
      );
      if (nextNode) {
        previewDialogueNodeId = nextNode.id;
        previewDialogueNextSceneId = "";
        previewSceneId = targetScene.id;
        renderStage();
        updateChrome();
        enterPreviewDialogueNode(nextNode);
        const rewardMessage = takePreviewDialogueRewardMessage();
        if (rewardMessage) {
          showPreviewMessage(rewardMessage);
        }
        return;
      }
      previewDialogueNextSceneId = targetScene.id;
      endPreviewDialogue();
      return;
    }
    if (!option.nextNodeId) {
      endPreviewDialogue();
      return;
    }
    previewDialogueNodeId = option.nextNodeId;
    renderPreviewDialogue();
    const nextNode = dialogue.nodes.find(
      (item) => item.id === option.nextNodeId,
    );
    if (nextNode) {
      enterPreviewDialogueNode(nextNode);
      const rewardMessage = takePreviewDialogueRewardMessage();
      if (rewardMessage) {
        showPreviewMessage(rewardMessage);
      }
    }
  }

  function endPreviewDialogue() {
    stopPreviewDialogueAudio();
    previewDialogueRewardMessage = "";
    const nextSceneId = previewDialogueNextSceneId;
    previewDialogueId = "";
    previewDialogueNodeId = "";
    previewDialogueNextSceneId = "";
    refs.previewDialogue.hidden = true;
    refs.previewDialogueOptions.innerHTML = "";
    refs.previewDialoguePortrait.hidden = true;
    refs.previewDialoguePortrait.removeAttribute("src");
    refs.stage.classList.remove("has-dialogue");
    if (previewMode && project.scenes.some((scene) => scene.id === nextSceneId)) {
      previewSceneId = nextSceneId;
      renderStage();
      updateChrome();
    }
  }

  function handleHotspotLayerKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const hotspotElement = target?.closest("[data-hotspot-id]");
    if (!hotspotElement) {
      return;
    }
    event.preventDefault();
    if (previewMode) {
      const hotspotId = hotspotElement.dataset.hotspotId;
      const hotspot = getPreviewScene().hotspots.find(
        (item) => item.id === hotspotId,
      );
      if (hotspot && isAudioHotspotType(hotspot.type)) {
        togglePreviewAudioPanel(hotspotId);
      } else {
        interactWithPreviewHotspot(hotspotId);
      }
    } else {
      selectedHotspotId = hotspotElement.dataset.hotspotId;
      renderStage();
      renderInspector();
      openInspector();
    }
  }

  function handleHotspotAnimationEnd(event) {
    if (!previewMode || event.animationName !== "pixel-text-slow-fade-in") {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const hotspotElement = target?.closest("[data-hotspot-id]");
    if (hotspotElement?.classList.contains("is-fading-in")) {
      hotspotElement.classList.add("is-fade-in-complete");
    }
  }

  function tryHandlePreviewPasswordHotspot(hotspot) {
    const scene = getPreviewScene();
    const sequence = normalizePasswordSequence(scene.passwordSequence);
    if (
      !previewMode ||
      !scene.passwordEnabled ||
      !sequence ||
      normalizeShape(hotspot.shape) !== "rect" ||
      isAudioHotspotType(hotspot.type) ||
      !hotspot.passwordDigit
    ) {
      return false;
    }

    playPreviewSoundEffect(hotspot);
    const nextInput = `${previewPasswordInput}${hotspot.passwordDigit}`;
    if (!sequence.startsWith(nextInput)) {
      previewPasswordInput =
        hotspot.passwordDigit === sequence[0] ? hotspot.passwordDigit : "";
      showPreviewMessage(
        previewPasswordInput
          ? `密码错误，已从 ${previewPasswordInput} 重新开始`
          : "密码错误，已重置",
      );
      return true;
    }

    previewPasswordInput = nextInput;
    if (previewPasswordInput.length < sequence.length) {
      showPreviewMessage(`密码输入：${previewPasswordInput}`);
      return true;
    }

    previewPasswordInput = "";
    const sceneIndex = project.scenes.findIndex((item) => item.id === scene.id);
    const nextScene =
      project.scenes.find(
        (item) =>
          item.id === scene.passwordTargetSceneId && item.id !== scene.id,
      ) ||
      project.scenes[sceneIndex + 1] ||
      null;
    if (!nextScene) {
      showPreviewMessage("密码正确，但当前已是最后一个场景");
      return true;
    }

    previewSceneId = nextScene.id;
    renderStage();
    updateChrome();
    showPreviewMessage("密码正确");
    return true;
  }

  function interactWithPreviewHotspot(hotspotId) {
    const scene = getPreviewScene();
    const hotspot = scene.hotspots.find((item) => item.id === hotspotId);
    if (!hotspot) {
      return;
    }

    if (tryHandlePreviewPasswordHotspot(hotspot)) {
      return;
    }

    if (tryActivateConcealedHotspot(hotspot)) {
      return;
    }

    playPreviewSoundEffect(hotspot);

    const requiredItems =
      hotspot.requiredItems.length > 0
        ? hotspot.requiredItems
        : normalizeRequiredItems(hotspot.requiredItem);
    const requiredItemMode = normalizeRequiredItemMode(
      hotspot.requiredItemMode,
    );
    const heldItem = previewHeldItem;
    const blockedInteractionText = hotspot.resultText.trim();
    const showBlockedInteraction = () => {
      if (blockedInteractionText) {
        showPreviewMessage(blockedInteractionText);
      } else {
        hidePreviewMessage();
      }
    };
    let usedHeldItem = "";
    if (!requiredItems.length) {
      if (heldItem) {
        showBlockedInteraction();
        return;
      }
    } else if (requiredItemMode === "held") {
      if (!heldItem) {
        showBlockedInteraction();
        return;
      }
      if (!requiredItems.includes(heldItem)) {
        showBlockedInteraction();
        return;
      }
      usedHeldItem = heldItem;
    } else if (
      requiredItemMode === "all" &&
      !requiredItems.every((itemName) => previewInventory.has(itemName))
    ) {
      showBlockedInteraction();
      return;
    } else if (
      requiredItemMode === "any" &&
      !requiredItems.some((itemName) => previewInventory.has(itemName))
    ) {
      showBlockedInteraction();
      return;
    }

    const messages = [];
    if (usedHeldItem) {
      messages.push(`使用物品：${usedHeldItem}`);
    }
    const grantedItems = normalizeRequiredItems(hotspot.grantedItems);
    grantedItems.forEach((grantedItem) => {
      const wasAlreadyHeld = previewInventory.has(grantedItem);
      previewInventory.add(grantedItem);
      messages.push(
        wasAlreadyHeld
          ? `物品栏中已有「${grantedItem}」`
          : `获得物品：${grantedItem}`,
      );
    });
    if (hotspot.type === "pickup" && grantedItems.length > 0) {
      previewCollectedHotspots.add(hotspot.id);
      triggerPickupFeedback(hotspot.id);
      window.setTimeout(() => {
        if (previewMode) {
          renderStage();
        }
      }, 620);
    }

    if (heldItem && requiredItems.includes(heldItem)) {
      previewHeldItem = "";
    }
    renderPreviewInventory();

    if (startNextPreviewDialogue(hotspot)) {
      const consumedItems =
        requiredItemMode === "all" && requiredItems.length > 0
          ? requiredItems
          : usedHeldItem
            ? [usedHeldItem]
            : [];
      if (consumedItems.length > 0) {
        consumedItems.forEach((itemName) => previewInventory.delete(itemName));
        if (consumedItems.includes(previewHeldItem)) {
          previewHeldItem = "";
        }
        const useMessage = `使用物品：${usedHeldItem}`;
        if (messages[0] === useMessage) {
          messages.shift();
        }
        messages.unshift(`消耗物品：${consumedItems.join("、")}`);
        renderPreviewInventory();
      }
      const rewardMessage = takePreviewDialogueRewardMessage();
      const dialogueMessages = rewardMessage
        ? [...messages, rewardMessage]
        : messages;
      if (dialogueMessages.length) {
        showPreviewMessage(dialogueMessages.join("\n\n"));
      }
      return;
    }

    if (hotspot.resultText.trim()) {
      messages.push(hotspot.resultText.trim());
    }

    if (hotspot.targetSceneId) {
      const targetScene = project.scenes.find((item) => item.id === hotspot.targetSceneId);
      if (targetScene) {
        if (messages.length) {
          showPreviewMessage(messages.join("\n\n"));
        }
        window.setTimeout(() => {
          if (!previewMode) {
            return;
          }
          previewSceneId = targetScene.id;
          renderStage();
          updateChrome();
        }, 420);
        return;
      }
    }

    if (messages.length) {
      showPreviewMessage(messages.join("\n\n"));
    } else {
      hidePreviewMessage();
    }
  }

  function triggerPickupFeedback(hotspotId) {
    const element = refs.hotspotLayer.querySelector(
      `[data-hotspot-id="${escapeSelector(hotspotId)}"]`,
    );
    if (!element) {
      return;
    }
    element.classList.remove("is-pickup-grabbing");
    void element.offsetWidth;
    element.classList.add("is-pickup-grabbing");
    window.setTimeout(() => element.classList.remove("is-pickup-grabbing"), 650);
  }

  function showPreviewMessage(message) {
    window.clearTimeout(previewMessageTimer);
    refs.previewMessage.replaceChildren(
      createPreviewMessageFragment(String(message || "")),
    );
    refs.previewMessage.hidden = false;
    previewMessageTimer = window.setTimeout(hidePreviewMessage, 4200);
  }

  function createPreviewMessageFragment(message) {
    const fragment = document.createDocumentFragment();
    const itemGainPattern = /获得(?:物品|道具)[：:][^\n]+/g;
    let cursor = 0;
    for (const match of message.matchAll(itemGainPattern)) {
      const index = match.index ?? 0;
      if (index > cursor) {
        fragment.append(document.createTextNode(message.slice(cursor, index)));
      }
      const highlight = document.createElement("span");
      highlight.className = "preview-message-item-gain";
      highlight.textContent = match[0];
      fragment.append(highlight);
      cursor = index + match[0].length;
    }
    if (cursor < message.length) {
      fragment.append(document.createTextNode(message.slice(cursor)));
    }
    return fragment;
  }

  function hidePreviewMessage() {
    window.clearTimeout(previewMessageTimer);
    refs.previewMessage.hidden = true;
    refs.previewMessage.textContent = "";
  }

  function handleGlobalKeyDown(event) {
    const target = event.target instanceof Element ? event.target : null;
    const isEditingText = Boolean(
      target?.closest("input, textarea, select, [contenteditable='true']"),
    );

    if (event.key === "Escape" && openMenuName) {
      event.preventDefault();
      setOpenMenu("");
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      saveNow(true);
      return;
    }

    if (!refs.backpackModal.hidden && event.key === "Escape") {
      event.preventDefault();
      closeBackpackManager();
      return;
    }
    if (!refs.dialogueModal.hidden && event.key === "Escape") {
      event.preventDefault();
      closeDialogueManager();
      return;
    }
    if (!refs.audioModal.hidden && event.key === "Escape") {
      event.preventDefault();
      closeAudioManager();
      return;
    }
    if (!refs.assetLibraryModal.hidden && event.key === "Escape") {
      event.preventDefault();
      closeAssetLibrary();
      return;
    }
    if (!refs.uiStudio.hidden && event.key === "Escape") {
      event.preventDefault();
      closeUiStudio();
      return;
    }

    if (previewMode) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (previewAudioPanel) {
          closePreviewAudioPanels();
        } else if (previewDialogueId) {
          endPreviewDialogue();
        } else if (previewBackpackOpen) {
          closePreviewBackpack();
        } else if (previewHeldItem) {
          clearPreviewHeldItem();
        } else {
          exitPreview();
        }
        return;
      }
      if (
        !event.repeat &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isEditingText
      ) {
        const directionKey = event.key.toLowerCase();
        if (getPreviewVideoPlaybackMode() === A_D_HOLD_VIDEO_MODE) {
          if (directionKey === "a" && beginPreviewVideoRewind()) {
            event.preventDefault();
            return;
          }
          if (directionKey === "d" && beginPreviewVideoForward()) {
            event.preventDefault();
            return;
          }
        } else if (directionKey === "w" && beginPreviewVideoForward()) {
          event.preventDefault();
          return;
        }
        if (
          DIRECTION_KEYS.has(directionKey) &&
          activatePreviewDirectionKey(directionKey)
        ) {
          event.preventDefault();
        }
      }
      return;
    }

    if (isEditingText) {
      if (event.key === "Escape") {
        target?.blur();
      }
      return;
    }

    if (event.code === "Space") {
      event.preventDefault();
      isSpacePressed = true;
      refs.canvasViewport.classList.add("is-space-pan");
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key === "0") {
      event.preventDefault();
      resetViewportView();
      return;
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "+" || event.key === "=" || event.code === "NumpadAdd")
    ) {
      event.preventDefault();
      zoomViewportBy(1.2);
      return;
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "-" || event.code === "NumpadSubtract")
    ) {
      event.preventDefault();
      zoomViewportBy(1 / 1.2);
      return;
    }

    if (event.key === "v" || event.key === "V") {
      setTool("select");
      return;
    }
    if (event.key === "f" || event.key === "F") {
      setTool("draw");
      return;
    }
    if (event.key === "t" || event.key === "T") {
      setTool("triangle");
      return;
    }
    if (event.key === "x" || event.key === "X") {
      setTool("text");
      return;
    }
    if (event.key === "i" || event.key === "I") {
      setTool("image");
      return;
    }
    if (event.key === "p" || event.key === "P") {
      setTool("pickup");
      return;
    }
    if (event.key === "Escape") {
      if (selectedHotspotId) {
        selectedHotspotId = null;
        renderStage();
        renderInspector();
      } else {
        closeInspector();
      }
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "d") {
      if (getSelectedHotspot()) {
        event.preventDefault();
        duplicateSelectedHotspot();
      }
      return;
    }

    if (event.key === "[" || event.key === "]") {
      const hotspot = getSelectedHotspot();
      if (hotspot && normalizeShape(hotspot.shape) === "triangle") {
        event.preventDefault();
        const factor = event.key === "]"
          ? event.shiftKey ? 1.25 : 1.1
          : event.shiftKey ? 0.75 : 0.9;
        refs.hotspotSizeRange.value = String(hotspot.rect.w * factor);
        handleTriangleSizeInput({ target: refs.hotspotSizeRange });
      }
      return;
    }

    if ((event.key === "Delete" || event.key === "Backspace") && selectedHotspotId) {
      event.preventDefault();
      deleteSelectedHotspot(true);
      return;
    }

    if (selectedHotspotId && event.key.startsWith("Arrow")) {
      event.preventDefault();
      const step = event.shiftKey ? 2 : 0.25;
      const delta = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      }[event.key];
      if (delta) {
        nudgeSelectedHotspot(delta[0], delta[1]);
      }
    }
  }

  function scheduleSave() {
    saveState = { kind: "saving", label: "保存中…" };
    updateSaveIndicator();
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => saveNow(false), 380);
  }

  async function saveNow(showConfirmation = false) {
    window.clearTimeout(saveTimer);
    project.activeSceneId = activeSceneId;
    project.savedAt = Date.now();
    let databaseSaved = false;
    let localSaved = false;
    try {
      databaseSaved = await persistProjectToDatabase(project);
    } catch (error) {
      console.warn("Unable to save project database.", error);
    }

    try {
      const serialized = JSON.stringify(project);
      if (databaseSaved && serialized.length > LOCAL_STORAGE_PROJECT_LIMIT) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, serialized);
        localSaved = true;
      }
    } catch (error) {
      if (databaseSaved) {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {}
      }
      console.warn("Unable to save project backup.", error);
    }

    if (databaseSaved || localSaved) {
      const time = new Intl.DateTimeFormat("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
      saveState = { kind: "saved", label: `已保存 ${time}` };
      updateSaveIndicator();
      if (showConfirmation) {
        showToast("项目已保存");
      }
    } else {
      saveState = { kind: "error", label: "保存失败" };
      updateSaveIndicator();
      showToast(
        window.location.protocol === "file:"
          ? "本地文件模式无法稳定保存大型项目。请关闭页面并双击 start-editor.cmd，再从浏览器地址栏打开编辑器。"
          : "浏览器存储空间不足，请导出项目 JSON",
        "error",
      );
    }
  }

  function exportProject() {
    project.activeSceneId = activeSceneId;
    const json = JSON.stringify(
      {
        format: "mijing-puzzle-project",
        formatVersion: FORMAT_VERSION,
        name: project.name,
        pixelBlockSizeVersion: PIXEL_BLOCK_SIZE_VERSION,
        sceneVideoVersion: project.sceneVideoVersion || 0,
        dualVideoVersion: project.dualVideoVersion || 0,
        activeSceneId,
        scenes: project.scenes,
        items: project.items,
        dialogues: project.dialogues,
        audioAssets: project.audioAssets,
        uiElements: project.uiElements,
      },
      null,
      2,
    );
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${sanitizeFileName(project.name || "未命名解谜项目")}.puzzle.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    saveNow(false);
    showToast("项目 JSON 已导出");
  }

  async function importProjectFile(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!window.confirm("导入项目会覆盖当前编辑内容，继续吗？")) {
        return;
      }
      const nextProject = normalizeProject(parsed);
      project = nextProject;
      activeSceneId = getValidSceneId(nextProject.activeSceneId);
      previewSceneId = activeSceneId;
      selectedHotspotId = null;
      selectedBackpackItemId = nextProject.items[0]?.id || null;
      selectedDialogueId = nextProject.dialogues[0]?.id || null;
      selectedDialogueNodeId =
        nextProject.dialogues[0]?.nodes[0]?.id || null;
      selectedAudioAssetId = nextProject.audioAssets[0]?.id || null;
      selectedUiElementId = nextProject.uiElements[0]?.id || null;
      previewMode = false;
      previewInventory = new Set();
      previewHeldItem = "";
      previewBackpackOpen = false;
      previewDialogueId = "";
      previewDialogueNodeId = "";
      previewDialogueNextSceneId = "";
      tool = "select";
      closeInspector();
      closeBackpackManager();
      closeDialogueManager();
      closeAudioManager();
      closeUiStudio();
      renderAll();
      saveNow(false);
      showToast(`已导入「${project.name}」`);
    } catch (error) {
      console.error(error);
      showToast(error.message || "项目文件无法解析", "error");
    }
  }

  function createNewProject() {
    if (!window.confirm("新建项目会清除当前浏览器中的草稿，继续吗？")) {
      return;
    }
    project = createDefaultProject();
    activeSceneId = project.activeSceneId;
    previewSceneId = activeSceneId;
    selectedHotspotId = null;
    selectedBackpackItemId = null;
    selectedDialogueId = null;
    selectedDialogueNodeId = null;
    selectedAudioAssetId = null;
    selectedUiElementId = null;
    previewMode = false;
    previewInventory = new Set();
    previewHeldItem = "";
    previewBackpackOpen = false;
    previewDialogueId = "";
    previewDialogueNodeId = "";
    previewDialogueNextSceneId = "";
    tool = "select";
    showLabels = true;
    closeInspector();
    closeBackpackManager();
    closeDialogueManager();
    closeAudioManager();
    closeUiStudio();
    renderAll();
    saveNow(false);
    showToast("已创建新项目");
  }

  function handleDragEnter(event) {
    if (!hasFiles(event)) {
      return;
    }
    event.preventDefault();
    dragCounter += 1;
    refs.dragOverlay.hidden = false;
  }

  function handleDragOver(event) {
    if (!hasFiles(event)) {
      return;
    }
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = "copy";
    }
  }

  function handleDragLeave(event) {
    if (!hasFiles(event)) {
      return;
    }
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) {
      refs.dragOverlay.hidden = true;
    }
  }

  async function handleDrop(event) {
    if (!hasFiles(event)) {
      return;
    }
    event.preventDefault();
    dragCounter = 0;
    refs.dragOverlay.hidden = true;
    const file = Array.from(event.dataTransfer?.files || []).find(isImageFile);
    if (!file) {
      showToast("请拖入图片文件", "error");
      return;
    }
    await handleBackgroundFile(file);
  }

  function hasFiles(event) {
    return Array.from(event.dataTransfer?.types || []).includes("Files");
  }

  function preventBrowserFileNavigation(event) {
    if (hasFiles(event)) {
      event.preventDefault();
    }
  }

  function openInspector() {
    if (!isMobileInspector()) {
      desktopInspectorOpen = true;
      syncInspectorMode();
      return;
    }
    refs.inspector.classList.remove("is-collapsed");
    refs.inspector.classList.add("is-mobile-open");
    refs.panelScrim.hidden = false;
  }

  function closeInspector() {
    if (!isMobileInspector()) {
      desktopInspectorOpen = false;
      syncInspectorMode();
      return;
    }
    refs.inspector.classList.remove("is-mobile-open");
    refs.panelScrim.hidden = true;
  }

  function syncInspectorMode() {
    if (isMobileInspector()) {
      document.body.classList.remove("inspector-collapsed");
      refs.inspector.classList.remove("is-collapsed");
      refs.inspector.classList.remove("is-mobile-open");
      refs.panelScrim.hidden = true;
      return;
    }
    refs.inspector.classList.remove("is-mobile-open");
    refs.panelScrim.hidden = true;
    document.body.classList.toggle("inspector-collapsed", !desktopInspectorOpen);
    refs.inspector.classList.toggle("is-collapsed", !desktopInspectorOpen);
  }

  function isMobileInspector() {
    return window.matchMedia("(max-width: 1180px)").matches;
  }

  function handleWindowResize() {
    requestAnimationFrame(fitStage);
    if (!refs.uiStudio.hidden) {
      requestAnimationFrame(fitUiStudioStage);
    }
    syncInspectorMode();
  }

  function showToast(message, type = "info") {
    window.clearTimeout(toastTimer);
    refs.toast.textContent = message;
    refs.toast.classList.toggle("is-error", type === "error");
    refs.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      refs.toast.classList.remove("is-visible");
    }, type === "error" ? 3800 : 2600);
  }

  function formatInputNumber(value) {
    return String(roundCoordinate(Number(value) || 0));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replaceAll("`", "&#096;");
  }

  function createDialogueHighlightFragment(text, highlightTexts) {
    const fragment = document.createDocumentFragment();
    const source = String(text || "");
    const highlights = normalizeDialogueHighlights(highlightTexts)
      .filter((highlight) => source.includes(highlight))
      .sort((left, right) => right.length - left.length);
    if (!highlights.length) {
      fragment.append(document.createTextNode(source));
      return fragment;
    }

    let cursor = 0;
    while (cursor < source.length) {
      let matchIndex = -1;
      let matchText = "";
      highlights.forEach((highlight) => {
        const nextIndex = source.indexOf(highlight, cursor);
        if (
          nextIndex >= 0 &&
          (matchIndex < 0 ||
            nextIndex < matchIndex ||
            (nextIndex === matchIndex && highlight.length > matchText.length))
        ) {
          matchIndex = nextIndex;
          matchText = highlight;
        }
      });
      if (matchIndex < 0) {
        fragment.append(document.createTextNode(source.slice(cursor)));
        break;
      }
      if (matchIndex > cursor) {
        fragment.append(document.createTextNode(source.slice(cursor, matchIndex)));
      }
      const mark = document.createElement("mark");
      mark.className = "dialogue-text-highlight";
      mark.textContent = matchText;
      fragment.append(mark);
      cursor = matchIndex + matchText.length;
    }
    return fragment;
  }

  function sanitizeFileName(value) {
    return String(value)
      .replace(/[\\/:*?"<>|]+/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80);
  }

  function escapeSelector(value) {
    return window.CSS?.escape ? window.CSS.escape(value) : String(value).replace(/"/g, '\\"');
  }
})();
