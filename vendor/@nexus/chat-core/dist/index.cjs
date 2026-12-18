"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AI_DISCLOSURE_REQUIRED: () => AI_DISCLOSURE_REQUIRED,
  ALL_REASONING_EFFORT_LEVELS: () => ALL_REASONING_EFFORT_LEVELS,
  AgentAccessCommandError: () => AgentAccessCommandError,
  BrowserCallRuntime: () => BrowserCallRuntime,
  BrowserCallSession: () => BrowserCallSession,
  CHAT_CACHE_KEY_PREFIX: () => CHAT_CACHE_KEY_PREFIX,
  CHAT_COMMAND_CAPABILITIES: () => CHAT_COMMAND_CAPABILITIES,
  CHAT_CONVERSATION_ATTACHMENT_TTL_MS: () => CHAT_CONVERSATION_ATTACHMENT_TTL_MS,
  COMPUTE_TIER_META: () => COMPUTE_TIER_META,
  CONTACT_BANNED_CODE: () => CONTACT_BANNED_CODE,
  CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID: () => CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID,
  CRM_LEAD_EDITABLE_FIELDS: () => CRM_LEAD_EDITABLE_FIELDS,
  ChatCacheStore: () => ChatCacheStore,
  ClientToolRegistry: () => ClientToolRegistry,
  DATA_POLICY_BADGE_LABELS: () => DATA_POLICY_BADGE_LABELS,
  DEFAULT_CHAT_CACHE_MAX_BYTES: () => DEFAULT_CHAT_CACHE_MAX_BYTES,
  DEFAULT_FEATURES: () => DEFAULT_FEATURES,
  DEFAULT_I18N: () => DEFAULT_I18N,
  DEFAULT_SPEECH_CHUNKING_CONFIG: () => DEFAULT_SPEECH_CHUNKING_CONFIG,
  DictationFailure: () => DictationFailure,
  EMPTY_CALL_STATE: () => EMPTY_CALL_STATE,
  ElevationPromptTracker: () => ElevationPromptTracker,
  HOSTING_BADGE_LABELS: () => HOSTING_BADGE_LABELS,
  INITIAL_COMPANION_STATE: () => INITIAL_COMPANION_STATE,
  LIVE_ATTACH_IDLE_CHECK_MS: () => LIVE_ATTACH_IDLE_CHECK_MS,
  LOCKED_AGENT_SEND_CONVERSATION: () => LOCKED_AGENT_SEND_CONVERSATION,
  LOCKED_AGENT_SEND_ROOM: () => LOCKED_AGENT_SEND_ROOM,
  LOCKED_AGENT_SEND_UNKNOWN: () => LOCKED_AGENT_SEND_UNKNOWN,
  LiveAttachSession: () => LiveAttachSession,
  MAX_CHAT_ATTACHMENTS_PER_MESSAGE: () => MAX_CHAT_ATTACHMENTS_PER_MESSAGE,
  MAX_CHAT_ATTACHMENT_BYTES: () => MAX_CHAT_ATTACHMENT_BYTES,
  MIN_CAPTURE_MS: () => MIN_CAPTURE_MS,
  MemoryChatCacheAdapter: () => MemoryChatCacheAdapter,
  NON_CHAT_AGENT_CAPABILITIES: () => NON_CHAT_AGENT_CAPABILITIES,
  NON_CHAT_AGENT_CATEGORIES: () => NON_CHAT_AGENT_CATEGORIES,
  OUTGOING_QUEUE_METRIC: () => OUTGOING_QUEUE_METRIC,
  OUTGOING_QUEUE_OUTCOMES: () => OUTGOING_QUEUE_OUTCOMES,
  PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON: () => PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON,
  PRESENCE_GREETING_DEFAULTS: () => PRESENCE_GREETING_DEFAULTS,
  PRESENCE_GREETING_MAX_CONVERSATIONS: () => PRESENCE_GREETING_MAX_CONVERSATIONS,
  PRESENCE_GREETING_MAX_PER_DAY_MAX: () => PRESENCE_GREETING_MAX_PER_DAY_MAX,
  PRESENCE_GREETING_MAX_PER_DAY_MIN: () => PRESENCE_GREETING_MAX_PER_DAY_MIN,
  PRESENCE_GREETING_MIN_GAP_HOURS_MAX: () => PRESENCE_GREETING_MIN_GAP_HOURS_MAX,
  PRESENCE_GREETING_MIN_GAP_HOURS_MIN: () => PRESENCE_GREETING_MIN_GAP_HOURS_MIN,
  SCHEDULE_CHECK_BACK_TOOL_NAME: () => SCHEDULE_CHECK_BACK_TOOL_NAME,
  SPEAK_NEEDS_SETUP_MESSAGE: () => SPEAK_NEEDS_SETUP_MESSAGE,
  SURFACE_DISCARD_TOOL: () => SURFACE_DISCARD_TOOL,
  SURFACE_LIST_TOOL: () => SURFACE_LIST_TOOL,
  SURFACE_SAVE_TOOL: () => SURFACE_SAVE_TOOL,
  StreamEndpointResolver: () => StreamEndpointResolver,
  SubAgentObserver: () => SubAgentObserver,
  SubAgentSeqTracker: () => SubAgentSeqTracker,
  UNTITLED_CONVERSATION_LABEL: () => UNTITLED_CONVERSATION_LABEL,
  VOICE_MEMORY_TTL_MS: () => VOICE_MEMORY_TTL_MS,
  VoiceActivityStore: () => VoiceActivityStore,
  absolutizeAvatarUrl: () => absolutizeAvatarUrl,
  activeSubAgentCountFromTurns: () => activeSubAgentCountFromTurns,
  annotateCoverage: () => annotateCoverage,
  appRouteToBrowserContext: () => appRouteToBrowserContext,
  applyAccessDecision: () => applyAccessDecision,
  applyChatVisibility: () => applyChatVisibility,
  applyCompanionMood: () => applyCompanionMood,
  applyPanelAvatarOnContactSwitch: () => applyPanelAvatarOnContactSwitch,
  applySessionSummaryToPanel: () => applySessionSummaryToPanel,
  applyStreamEventToTurns: () => applyStreamEventToTurns,
  applySubAgentRunStatesToTurns: () => applySubAgentRunStatesToTurns,
  applyTranscriptEvent: () => applyTranscriptEvent,
  applyTurnFailure: () => applyTurnFailure,
  applyTurnsToCompanionState: () => applyTurnsToCompanionState,
  assertAiDisclosureAlwaysOn: () => assertAiDisclosureAlwaysOn,
  assistantFromFallbackCompletion: () => assistantFromFallbackCompletion,
  buildCallBanner: () => buildCallBanner,
  buildChatModelOverride: () => buildChatModelOverride,
  buildContactThreadIndex: () => buildContactThreadIndex,
  buildCrmLeadSurfaceBinding: () => buildCrmLeadSurfaceBinding,
  buildPermissionSummary: () => buildPermissionSummary,
  buildQuestionAnswer: () => buildQuestionAnswer,
  buildStorageExplorerUrl: () => buildStorageExplorerUrl,
  buildSurfacePageTools: () => buildSurfacePageTools,
  buildThreadSkeleton: () => buildThreadSkeleton,
  buildWorkingOnSummary: () => buildWorkingOnSummary,
  cacheHitPercent: () => cacheHitPercent,
  canStartCallFromRoom: () => canStartCallFromRoom,
  canSwitchFunding: () => canSwitchFunding,
  cancelAgentRun: () => cancelAgentRun,
  changedCrmLeadFields: () => changedCrmLeadFields,
  chatCacheListKey: () => chatCacheListKey,
  chatCacheThreadKey: () => chatCacheThreadKey,
  chatCommandsFor: () => chatCommandsFor,
  chatContactIdentityKeys: () => chatContactIdentityKeys,
  chatContactsAreSameIdentity: () => chatContactsAreSameIdentity,
  chatModelPriceLevel: () => chatModelPriceLevel,
  chatPromptToPrefillMessage: () => chatPromptToPrefillMessage,
  checkBackProgress: () => checkBackProgress,
  checkBackRemainingMs: () => checkBackRemainingMs,
  checkBackWakeAtMs: () => checkBackWakeAtMs,
  classifyChatBillingIssue: () => classifyChatBillingIssue,
  classifyToolRun: () => classifyToolRun,
  clearAllDrafts: () => clearAllDrafts,
  clearContactTts: () => clearContactTts,
  clearDraft: () => clearDraft,
  clearSurfaceBinding: () => clearSurfaceBinding,
  clientToolAccessOf: () => clientToolAccessOf,
  clientToolAvailabilityOf: () => clientToolAvailabilityOf,
  collapseRepeatedToolRows: () => collapseRepeatedToolRows,
  collectFilesFromClipboard: () => collectFilesFromClipboard,
  collectFilesFromDataTransfer: () => collectFilesFromDataTransfer,
  collectSubAgentRuns: () => collectSubAgentRuns,
  computeActivityBar: () => computeActivityBar,
  computeTierIcon: () => computeTierIcon,
  computeTierSortKey: () => computeTierSortKey,
  connectLiveSttWebSocket: () => connectLiveSttWebSocket,
  contactTtsNeedsSetup: () => contactTtsNeedsSetup,
  contextFillPercent: () => contextFillPercent,
  contextUsageModel: () => contextUsageModel,
  conversationAttachmentDescriptor: () => conversationAttachmentDescriptor,
  conversationBelongsToContact: () => conversationBelongsToContact,
  conversationHighlightsAgent: () => conversationHighlightsAgent,
  conversationIdFromRow: () => conversationIdFromRow,
  conversationPartnerNameOf: () => conversationPartnerNameOf,
  coverageByModality: () => coverageByModality,
  createAgentAccessClient: () => createAgentAccessClient,
  createAndPollStt: () => createAndPollStt,
  createAndPollTts: () => createAndPollTts,
  createContactThreadApi: () => createContactThreadApi,
  createLiveSttSession: () => createLiveSttSession,
  createNexusChat: () => createNexusChat,
  createOutgoingQueueMetrics: () => createOutgoingQueueMetrics,
  createOutgoingSendQueue: () => createOutgoingSendQueue,
  createPresenceStore: () => createPresenceStore,
  createRoomCrypto: () => createRoomCrypto,
  createSpeakTurnController: () => createSpeakTurnController,
  createSttJob: () => createSttJob,
  createVoiceApi: () => createVoiceApi,
  createVoiceModeState: () => createVoiceModeState,
  createWakeController: () => createWakeController,
  createWebRoomCryptoStore: () => createWebRoomCryptoStore,
  dataAccessApprovalInfoFrom: () => dataAccessApprovalInfoFrom,
  dataTransferHasFiles: () => dataTransferHasFiles,
  decideDictationCapture: () => decideDictationCapture,
  decryptRoomPayload: () => decryptRoomPayload,
  deliveredHint: () => deliveredHint,
  destroyBrowserRealtimeCallRuntime: () => destroyBrowserRealtimeCallRuntime,
  detectClientTimezone: () => detectClientTimezone,
  dictationFailureMessage: () => dictationFailureMessage,
  discardableUnsentTurnIds: () => discardableUnsentTurnIds,
  displayToolCallName: () => displayToolCallName,
  encryptRoomPayload: () => encryptRoomPayload,
  ensureNamedFile: () => ensureNamedFile,
  explainHasReason: () => explainHasReason,
  explainInputFromRun: () => explainInputFromRun,
  explainLastAction: () => explainLastAction,
  extFromMime: () => extFromMime,
  fabBadgeCount: () => fabBadgeCount,
  fabBadgeLabel: () => fabBadgeLabel,
  fallbackMessagesFromTurns: () => fallbackMessagesFromTurns,
  fallbackTransportSelected: () => fallbackTransportSelected,
  fileIdFromStorageExplorerUrl: () => fileIdFromStorageExplorerUrl,
  filterConversationsForLockedAgent: () => filterConversationsForLockedAgent,
  filterSttModelsForPicker: () => filterSttModelsForPicker,
  findChatContact: () => findChatContact,
  findSttModel: () => findSttModel,
  flushOutgoingMessages: () => flushOutgoingMessages,
  formatCatalogModelLabel: () => formatCatalogModelLabel,
  formatCheckBackCountdown: () => formatCheckBackCountdown,
  formatMillicents: () => formatMillicents,
  formatMinor: () => formatMinor,
  formatModeTransitionCountdown: () => formatModeTransitionCountdown,
  formatToolResultText: () => formatToolResultText,
  formatTurnSenderLine: () => formatTurnSenderLine,
  formatTurnTime: () => formatTurnTime,
  formatUsageTokensLabel: () => formatUsageTokensLabel,
  forwardChatPrompt: () => forwardChatPrompt,
  fundingQuickSelectModel: () => fundingQuickSelectModel,
  getAgentRun: () => getAgentRun,
  getAgentRunPlan: () => getAgentRunPlan,
  getBrowserRealtimeCallRuntime: () => getBrowserRealtimeCallRuntime,
  getContactTts: () => getContactTts,
  getSttJobResult: () => getSttJobResult,
  getSurfaceBinding: () => getSurfaceBinding,
  guestContinuePresentation: () => guestContinuePresentation,
  hasChatPromptForwarder: () => hasChatPromptForwarder,
  hashContent: () => hashContent,
  historyForContact: () => historyForContact,
  humanAgentLabel: () => humanAgentLabel,
  indexChatContactsById: () => indexChatContactsById,
  inferSupportsReasoning: () => inferSupportsReasoning,
  initialFundingGate: () => initialFundingGate,
  isActiveSubAgentStripStatus: () => isActiveSubAgentStripStatus,
  isBrowserRealtimeCallConnected: () => isBrowserRealtimeCallConnected,
  isChatAgentPickerModel: () => isChatAgentPickerModel,
  isChatBillingIssueCode: () => isChatBillingIssueCode,
  isCheckBackAlreadyCompletedError: () => isCheckBackAlreadyCompletedError,
  isCheckBackInProgressError: () => isCheckBackInProgressError,
  isCheckBackNoPendingError: () => isCheckBackNoPendingError,
  isCheckBackOverdue: () => isCheckBackOverdue,
  isCheckBackTriggerSettledError: () => isCheckBackTriggerSettledError,
  isCheckBackWaiting: () => isCheckBackWaiting,
  isDataAccessApprovalResult: () => isDataAccessApprovalResult,
  isDiscardableUnsentUserTurn: () => isDiscardableUnsentUserTurn,
  isEmptyAssistantTurn: () => isEmptyAssistantTurn,
  isGenerationStartStreamEvent: () => isGenerationStartStreamEvent,
  isGrantFailureCode: () => isGrantFailureCode,
  isIndexedClientTool: () => isIndexedClientTool,
  isNavigationTool: () => isNavigationTool,
  isObservedEventType: () => isObservedEventType,
  isPostedFromVoice: () => isPostedFromVoice,
  isResumeInFlight: () => isResumeInFlight,
  isRetryableOutgoingFailure: () => isRetryableOutgoingFailure,
  isScheduleCheckBackTool: () => isScheduleCheckBackTool,
  isSubAgentApprovalEvent: () => isSubAgentApprovalEvent,
  isToolOnlyPlaceholderText: () => isToolOnlyPlaceholderText,
  isUnreachableLabel: () => isUnreachableLabel,
  isUploadAbortError: () => isUploadAbortError,
  isVoiceBubble: () => isVoiceBubble,
  isWorkloadResultApiPath: () => isWorkloadResultApiPath,
  lastSentenceBoundary: () => lastSentenceBoundary,
  latestUnsentUserTurnId: () => latestUnsentUserTurnId,
  linkConversationAttachments: () => linkConversationAttachments,
  linkConversationWorkspaceItem: () => linkConversationWorkspaceItem,
  listAgentRunTasks: () => listAgentRunTasks,
  listAgentRuns: () => listAgentRuns,
  listAudioModels: () => listAudioModels,
  listAudioModelsWithDefault: () => listAudioModelsWithDefault,
  listAvailableChatModels: () => listAvailableChatModels,
  listSurfaceBindings: () => listSurfaceBindings,
  listTtsVoices: () => listTtsVoices,
  loadDraft: () => loadDraft,
  localClientToolIndexFingerprint: () => localClientToolIndexFingerprint,
  lockedAgentVisibleName: () => lockedAgentVisibleName,
  looksLikeImageFile: () => looksLikeImageFile,
  looksLikeInternalId: () => looksLikeInternalId,
  mapAgentRunRow: () => mapAgentRunRow,
  mapAvailableChatModels: () => mapAvailableChatModels,
  mapConversationListItem: () => mapConversationListItem,
  maskAudience: () => maskAudience,
  mergeContactAvatarUrl: () => mergeContactAvatarUrl,
  mergeConversationLists: () => mergeConversationLists,
  mergePageToolSources: () => mergePageToolSources,
  mergeParticipantPresenceV1: () => mergeParticipantPresenceV1,
  mergeSessionRowWithListItem: () => mergeSessionRowWithListItem,
  mergeStoredWithLive: () => mergeStoredWithLive,
  mergeToolStreamEvents: () => mergeToolStreamEvents,
  messageAgentRun: () => messageAgentRun,
  micFailureCode: () => micFailureCode,
  micFailureMessage: () => micFailureMessage,
  modeLabel: () => modeLabel,
  modelHasSttCapability: () => modelHasSttCapability,
  modelPriceSymbols: () => modelPriceSymbols,
  modelSupportsSttStream: () => modelSupportsSttStream,
  modelSupportsToolCalling: () => modelSupportsToolCalling,
  moodFromTurns: () => moodFromTurns,
  nextSpeechChunk: () => nextSpeechChunk,
  normalizeAppRouteContext: () => normalizeAppRouteContext,
  normalizeClientToolAccess: () => normalizeClientToolAccess,
  normalizeComputeTier: () => normalizeComputeTier,
  normalizeFallbackCards: () => normalizeFallbackCards,
  normalizeHostPageContext: () => normalizeHostPageContext,
  normalizePendingPauseKind: () => normalizePendingPauseKind,
  normalizePendingResumeDecision: () => normalizePendingResumeDecision,
  normalizePlanTodoStatus: () => normalizePlanTodoStatus,
  normalizePresenceGreeting: () => normalizePresenceGreeting,
  normalizeToolRunStatus: () => normalizeToolRunStatus,
  outgoingQueueBannerText: () => outgoingQueueBannerText,
  outgoingThreadKey: () => outgoingThreadKey,
  ownerMarkUrl: () => ownerMarkUrl,
  paidModesOffered: () => paidModesOffered,
  parseHighlightAgentId: () => parseHighlightAgentId,
  parseLockedAgent: () => parseLockedAgent,
  parseMediaAudioUrl: () => parseMediaAudioUrl,
  parseMediaImages: () => parseMediaImages,
  parseMediaWorkloadId: () => parseMediaWorkloadId,
  parseMentions: () => parseMentions,
  parseModeChangedEvent: () => parseModeChangedEvent,
  parseOwnerAttribution: () => parseOwnerAttribution,
  parseParticipantPresenceV1: () => parseParticipantPresenceV1,
  parsePendingApprovalCard: () => parsePendingApprovalCard,
  parsePendingClientToolCard: () => parsePendingClientToolCard,
  parsePendingModeSwitchCard: () => parsePendingModeSwitchCard,
  parsePendingPauseCard: () => parsePendingPauseCard,
  parsePlanCard: () => parsePlanCard,
  parsePlanPointer: () => parsePlanPointer,
  parsePlanTodos: () => parsePlanTodos,
  parsePrecedentUse: () => parsePrecedentUse,
  parsePresentFileItem: () => parsePresentFileItem,
  parsePresentFileItems: () => parsePresentFileItems,
  parseScheduleCheckBackResult: () => parseScheduleCheckBackResult,
  parseStreamMessage: () => parseStreamMessage,
  parseUserChoiceOptions: () => parseUserChoiceOptions,
  parseUserChoiceQuestion: () => parseUserChoiceQuestion,
  parseWorkloadMediaImages: () => parseWorkloadMediaImages,
  partitionChatAttachmentFiles: () => partitionChatAttachmentFiles,
  partitionTimelineRuns: () => partitionTimelineRuns,
  patchPresenceGreeting: () => patchPresenceGreeting,
  patchToolRunStatus: () => patchToolRunStatus,
  pauseAgentRun: () => pauseAgentRun,
  pendingReactionBeat: () => pendingReactionBeat,
  permissionElevationInfoFromEvent: () => permissionElevationInfoFromEvent,
  permissionSummaryIsEmpty: () => permissionSummaryIsEmpty,
  phaseFromPanel: () => phaseFromPanel,
  pickLatestOpenConversation: () => pickLatestOpenConversation,
  planProgressLabel: () => planProgressLabel,
  playAudioUrl: () => playAudioUrl,
  pollSttJob: () => pollSttJob,
  pollWorkload: () => pollWorkload,
  postedFromVoiceMarker: () => postedFromVoiceMarker,
  presenceGreetingOrDefaults: () => presenceGreetingOrDefaults,
  presenceGreetingSummary: () => presenceGreetingSummary,
  presentFileKind: () => presentFileKind,
  presentToolRunRow: () => presentToolRunRow,
  probeSpeakSetup: () => probeSpeakSetup,
  questionAnswerIsActionable: () => questionAnswerIsActionable,
  readMoodFields: () => readMoodFields,
  readPresenceFromProfile: () => readPresenceFromProfile,
  recognitionFailureCode: () => recognitionFailureCode,
  reduceReachLatch: () => reduceReachLatch,
  registerChatPromptForwarder: () => registerChatPromptForwarder,
  registerSurfaceBinding: () => registerSurfaceBinding,
  rehydrateToolRunsFromHistory: () => rehydrateToolRunsFromHistory,
  resetChatPromptForwarderForTests: () => resetChatPromptForwarderForTests,
  resetSurfaceBindingsForTests: () => resetSurfaceBindingsForTests,
  resolveClientToolEntry: () => resolveClientToolEntry,
  resolveConversationAvatarUrl: () => resolveConversationAvatarUrl,
  resolveConversationLabel: () => resolveConversationLabel,
  resolveConversationListMode: () => resolveConversationListMode,
  resolveDisplayAvatar: () => resolveDisplayAvatar,
  resolveHostingFallback: () => resolveHostingFallback,
  resolveOwnerAvatarUrl: () => resolveOwnerAvatarUrl,
  resolvePlaybackSinks: () => resolvePlaybackSinks,
  resolvePromptTarget: () => resolvePromptTarget,
  resolveReasoningEffortLevels: () => resolveReasoningEffortLevels,
  restoreCompanionMood: () => restoreCompanionMood,
  resumeAgentRun: () => resumeAgentRun,
  rowCoversModality: () => rowCoversModality,
  saveDraft: () => saveDraft,
  selectClientToolHandler: () => selectClientToolHandler,
  selectFunding: () => selectFunding,
  selectPromotedCheckBackRun: () => selectPromotedCheckBackRun,
  sessionBadgeFieldsFromSummary: () => sessionBadgeFieldsFromSummary,
  sessionErrorAfterFailure: () => sessionErrorAfterFailure,
  sessionListPresence: () => sessionListPresence,
  setAudioOutputSinkProvider: () => setAudioOutputSinkProvider,
  setCompanionDefaultMood: () => setCompanionDefaultMood,
  setCompanionPhase: () => setCompanionPhase,
  setContactTts: () => setContactTts,
  shouldAutoFlushOutgoing: () => shouldAutoFlushOutgoing,
  shouldDropReplayedStreamEvent: () => shouldDropReplayedStreamEvent,
  shouldHoldOutgoingForNexus: () => shouldHoldOutgoingForNexus,
  snapshotChatFiles: () => snapshotChatFiles,
  speakText: () => speakText,
  splitSpeechChunks: () => splitSpeechChunks,
  storageConsolePrefix: () => storageConsolePrefix,
  subAgentPhaseForRunStatus: () => subAgentPhaseForRunStatus,
  subscribeConversationActivity: () => subscribeConversationActivity,
  subscribeSurfaceBindings: () => subscribeSurfaceBindings,
  summarizeArgs: () => summarizeArgs,
  summarizePlanTodos: () => summarizePlanTodos,
  surfaceBindingContextNote: () => surfaceBindingContextNote,
  threadEmptyLabel: () => threadEmptyLabel,
  tierIcon: () => tierIcon,
  tierSortKey: () => tierSortKey,
  toConsoleStorageExplorerUrl: () => toConsoleStorageExplorerUrl,
  transcribeOrNull: () => transcribeOrNull,
  transcriptionFailureCode: () => transcriptionFailureCode,
  transcriptionFailureMessage: () => transcriptionFailureMessage,
  ttsVoicesForPicker: () => ttsVoicesForPicker,
  unreachableLabelVisible: () => unreachableLabelVisible,
  unwrapCommand: () => unwrapCommand,
  unwrapRoomKeyForDevice: () => unwrapRoomKeyForDevice,
  updateAgentRunTask: () => updateAgentRunTask,
  updateSurfaceBinding: () => updateSurfaceBinding,
  uploadAttachment: () => uploadAttachment,
  uploadOptsForChatFileDestination: () => uploadOptsForChatFileDestination,
  usableAvatarUrl: () => usableAvatarUrl,
  usageBarModel: () => usageBarModel,
  useModeTransition: () => useModeTransition,
  userChoiceQuestionIsExpired: () => userChoiceQuestionIsExpired,
  visibleSubAgentStripRuns: () => visibleSubAgentStripRuns,
  voiceActivityStore: () => voiceActivityStore,
  voiceSpeakerLabel: () => voiceSpeakerLabel,
  waitForIceGatheringComplete: () => waitForIceGatheringComplete,
  workingOnRunsFromTurns: () => workingOnRunsFromTurns,
  workloadResultPathsNeedFileUrl: () => workloadResultPathsNeedFileUrl,
  wrapRoomKeyForDevice: () => wrapRoomKeyForDevice,
  writePresenceIntoProfilePatch: () => writePresenceIntoProfilePatch
});
module.exports = __toCommonJS(index_exports);

// src/types.ts
var AI_DISCLOSURE_REQUIRED = true;
var CONTACT_BANNED_CODE = "CONTACT_BANNED";
var DEFAULT_FEATURES = {
  contacts: true,
  groups: true,
  aiGroups: true,
  userDatabases: true,
  modelPicker: true,
  dictation: true,
  modelPricing: true,
  publicEdgeBadges: true,
  agentContextDetails: true,
  agentApprovals: true,
  encryptionModes: true,
  spendLimits: true,
  calls: true,
  voice: true,
  tts: true,
  stt: true,
  companionVrm: true,
  adminPanels: false
};

// src/host-page-context.ts
function normalizeHostPageContext(value) {
  if (!value) return void 0;
  const projectId = typeof value.projectId === "string" ? value.projectId.trim() : "";
  const projectName = typeof value.projectName === "string" ? value.projectName.trim() : "";
  if (!projectId) return void 0;
  return projectName ? { projectId, projectName } : { projectId };
}
var MAX_PARAM_KEYS = 12;
function safeParamValue(value) {
  if (value == null) return null;
  if (typeof value === "string") {
    return value.length > 120 ? `${value.slice(0, 117)}\u2026` : value;
  }
  if (typeof value === "number" || typeof value === "boolean") return value;
  return void 0;
}
function normalizeAppRouteContext(value) {
  if (!value) return void 0;
  const route = typeof value.route === "string" ? value.route.trim() : "";
  if (!route) return void 0;
  const out = { route };
  if (typeof value.screen === "string" && value.screen.trim()) out.screen = value.screen.trim();
  if (value.platform === "ios" || value.platform === "android" || value.platform === "web") {
    out.platform = value.platform;
  }
  if (typeof value.capturedAt === "string" && value.capturedAt) out.capturedAt = value.capturedAt;
  if (value.params && typeof value.params === "object") {
    const params = {};
    for (const key of Object.keys(value.params).slice(0, MAX_PARAM_KEYS)) {
      if (/token|secret|password|otp|pin|auth|key|body|content|text/i.test(key)) continue;
      const safe = safeParamValue(value.params[key]);
      if (safe !== void 0) params[key] = safe;
    }
    if (Object.keys(params).length) out.params = params;
  }
  if (value.entityRef && typeof value.entityRef === "object") {
    const type = typeof value.entityRef.type === "string" ? value.entityRef.type.trim() : "";
    if (type) {
      out.entityRef = {
        type,
        id: value.entityRef.id ? String(value.entityRef.id) : null,
        name: value.entityRef.name ? String(value.entityRef.name) : null
      };
    }
  }
  return out;
}
function appRouteToBrowserContext(value) {
  const ctx = normalizeAppRouteContext(value);
  if (!ctx) return void 0;
  return {
    source: "app_route",
    route: ctx.route,
    screen: ctx.screen ?? null,
    params: ctx.params ?? {},
    entityRef: ctx.entityRef ?? null,
    platform: ctx.platform ?? null,
    capturedAt: ctx.capturedAt ?? null,
    /** Mirrors the portal card: form values are never included. */
    valuesIncluded: false
  };
}

// src/client-timezone.ts
function detectClientTimezone() {
  try {
    const tz = new Intl.DateTimeFormat().resolvedOptions().timeZone;
    return typeof tz === "string" && tz.trim() ? tz.trim() : void 0;
  } catch {
    return void 0;
  }
}

// src/companion-state.ts
var INITIAL_COMPANION_STATE = {
  presenceMood: null,
  voiceStyleHint: null,
  phase: "idle",
  lastReactionBeat: null,
  defaultMood: null
};
function trimmed(value) {
  if (typeof value !== "string") return null;
  const s = value.trim();
  return s ? s : null;
}
function readMoodFields(data) {
  if (!data || typeof data !== "object") {
    return { presenceMood: null, voiceStyleHint: null, reactionBeat: null };
  }
  const d = data;
  return {
    presenceMood: trimmed(d.presenceMood),
    voiceStyleHint: trimmed(d.voiceStyleHint),
    reactionBeat: trimmed(d.reactionBeat)
  };
}
function applyCompanionMood(state, data, opts = {}) {
  const { presenceMood, voiceStyleHint, reactionBeat } = readMoodFields(data);
  if (!presenceMood && !voiceStyleHint && !reactionBeat) return state;
  const nextMood = presenceMood ?? state.presenceMood;
  const nextVoice = voiceStyleHint ?? state.voiceStyleHint;
  let nextBeat = state.lastReactionBeat;
  if (reactionBeat && state.lastReactionBeat?.cue !== reactionBeat) {
    nextBeat = {
      seq: opts.seq ?? (state.lastReactionBeat?.seq ?? 0) + 1,
      cue: reactionBeat,
      mood: nextMood,
      at: opts.at ?? (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  if (nextMood === state.presenceMood && nextVoice === state.voiceStyleHint && nextBeat === state.lastReactionBeat) {
    return state;
  }
  return {
    ...state,
    presenceMood: nextMood,
    voiceStyleHint: nextVoice,
    lastReactionBeat: nextBeat
  };
}
function setCompanionPhase(state, phase) {
  return state.phase === phase ? state : { ...state, phase };
}
function setCompanionDefaultMood(state, mood) {
  const next = trimmed(mood);
  return state.defaultMood === next ? state : { ...state, defaultMood: next };
}
function restoreCompanionMood(state) {
  return state.presenceMood ?? state.defaultMood;
}
function moodFromTurns(turns) {
  for (let i = turns.length - 1; i >= 0; i -= 1) {
    const turn = turns[i];
    if (turn.role !== "assistant") continue;
    const mood = trimmed(turn.presenceMood);
    const voice = trimmed(turn.voiceStyleHint);
    if (mood || voice) return { presenceMood: mood, voiceStyleHint: voice };
  }
  return { presenceMood: null, voiceStyleHint: null };
}
function applyTurnsToCompanionState(state, turns) {
  const { presenceMood, voiceStyleHint } = moodFromTurns(turns);
  if (!presenceMood && !voiceStyleHint) return state;
  return {
    ...state,
    presenceMood: presenceMood ?? state.presenceMood,
    voiceStyleHint: voiceStyleHint ?? state.voiceStyleHint
  };
}
function pendingReactionBeat(state, playedSeq) {
  const beat = state.lastReactionBeat;
  if (!beat) return null;
  if (playedSeq != null && beat.seq <= playedSeq) return null;
  return beat;
}
function phaseFromPanel(panel) {
  if (!panel) return "idle";
  if (panel.streaming || panel.generationInProgress) return "thinking";
  return "idle";
}

// src/capabilities.ts
var CHAT_COMMAND_CAPABILITIES = {
  /** Send and read conversations. */
  chat: [
    "anx.communicate.conversations.list",
    "anx.communicate.conversations.create",
    "anx.communicate.conversations.get",
    "anx.communicate.conversations.messages.list",
    "anx.communicate.message.send",
    "anx.communicate.stream-init",
    "anx.communicate.client-tool.result"
  ],
  /** The agent/contact directory behind the "Message agent" and DM pickers. */
  directory: [
    "anx.communicate.contacts.list",
    "anx.communicate.contacts.asset-agents.list",
    "anx.ai-agents.virtual-employees.list",
    "anx.ai-agents.virtual-employees.list-public"
  ],
  /** Text-to-speech and speech-to-text (speak a turn, dictation, live STT). */
  voice: [
    "anx.inference.tts.create",
    "anx.inference.tts.voices.list",
    "anx.inference.stt.create",
    "anx.inference.stt.get",
    "anx.inference.stt.live-session.create",
    "anx.inference.stt.models.list",
    "anx.inference.workloads.get"
  ],
  /** Attachments upload into the user's Nexus storage. */
  files: [
    "anx.file.upload-init",
    "anx.file.upload-complete",
    "anx.file.upload-complete-presign",
    "anx.storage.presign.put"
  ]
};
function chatCommandsFor(...capabilities) {
  const out = /* @__PURE__ */ new Set();
  for (const capability of capabilities) {
    for (const command of CHAT_COMMAND_CAPABILITIES[capability]) out.add(command);
  }
  return [...out];
}

// src/prompt-forward.ts
var MAX_PENDING = 8;
var forwarder = null;
var pending = [];
function resolvePromptTarget(request) {
  const contactId = request.contactId?.trim();
  if (contactId) return contactId;
  const agentId = request.agentId?.trim();
  if (agentId) return agentId;
  const preferred = request.preferredAgentId?.trim();
  return preferred || void 0;
}
function registerChatPromptForwarder(next) {
  forwarder = next;
  if (next) drainPending();
  return () => {
    if (forwarder === next) forwarder = null;
  };
}
function drainPending() {
  if (!forwarder) return;
  const queued = pending;
  pending = [];
  for (const request of queued) {
    try {
      void forwarder(request);
    } catch {
    }
  }
}
function forwardChatPrompt(request) {
  const text = typeof request.text === "string" ? request.text : "";
  if (!text.trim()) return { queued: false };
  const normalized = {
    ...request,
    text,
    ...resolvePromptTarget(request) ? { contactId: resolvePromptTarget(request) } : {}
  };
  if (forwarder) {
    try {
      void forwarder(normalized);
      return { queued: false };
    } catch {
    }
  }
  pending.push(normalized);
  if (pending.length > MAX_PENDING) pending.shift();
  return { queued: true };
}
function hasChatPromptForwarder() {
  return forwarder !== null;
}
function resetChatPromptForwarderForTests() {
  forwarder = null;
  pending = [];
}
function chatPromptToPrefillMessage(request) {
  const contactId = resolvePromptTarget(request);
  return contactId ? { type: "prefillComposer", text: request.text, contactId } : { type: "prefillComposer", text: request.text };
}

// src/surface-binding.ts
var SURFACE_SAVE_TOOL = "surface_save";
var SURFACE_DISCARD_TOOL = "surface_discard";
var SURFACE_LIST_TOOL = "surface_list";
var bindings = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
function emit() {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
    }
  }
}
function registerSurfaceBinding(binding) {
  bindings.set(binding.id, binding);
  emit();
  return () => clearSurfaceBinding(binding.id);
}
function updateSurfaceBinding(id, patch) {
  const existing = bindings.get(id);
  if (!existing) return;
  bindings.set(id, { ...existing, ...patch, id });
  emit();
}
function clearSurfaceBinding(id) {
  if (bindings.delete(id)) emit();
}
function listSurfaceBindings() {
  return [...bindings.values()];
}
function getSurfaceBinding(id) {
  return bindings.get(id);
}
function subscribeSurfaceBindings(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function resetSurfaceBindingsForTests() {
  bindings.clear();
  listeners.clear();
}
function surfaceBindingContextNote(list = listSurfaceBindings()) {
  if (!list.length) return "";
  const lines = [];
  for (const binding of list) {
    const tools = binding.tools.map((tool) => tool.name).join(", ");
    const ids = binding.context ? Object.entries(binding.context).filter(([, value]) => value !== void 0 && value !== null).map(([key, value]) => `${key}=${String(value)}`).join(", ") : "";
    lines.push(
      `- ${binding.kind} "${binding.label}"${ids ? ` (${ids})` : ""}: ${tools || "no tools"}. Calls update the open client live but are NOT persisted.` + (binding.save ? ` Call ${SURFACE_SAVE_TOOL} (asks the user) to save.` : "")
    );
  }
  return [
    "## Open client surface(s)",
    "These page tools mirror the same objects as the backend commands. Use them for",
    "live previews; use the backend commands when the change must be saved without UI",
    "confirmation. The tools share names/schemas on purpose.",
    ...lines
  ].join("\n");
}
function buildSurfacePageTools(options = {}) {
  const getBindings = options.bindings ?? listSurfaceBindings;
  const findForTool = (name) => getBindings().find((b) => b.tools.some((t) => t.name === name));
  return {
    schemas() {
      const list = getBindings();
      const byName = /* @__PURE__ */ new Map();
      for (const binding of list) {
        for (const tool of binding.tools) {
          if (byName.has(tool.name)) continue;
          byName.set(tool.name, {
            ...tool,
            description: `[LIVE surface: ${binding.label}] ${tool.description ?? ""}`.trim() + " Applies to the open client immediately but is NOT persisted; call surface_save to persist."
          });
        }
      }
      if (list.some((b) => b.save)) {
        byName.set(SURFACE_SAVE_TOOL, {
          name: SURFACE_SAVE_TOOL,
          description: "Persist the live changes on the open client surface. Only call after the user agrees; it shows a confirmation prompt.",
          parameters: {
            type: "object",
            properties: { surfaceId: { type: "string", description: "Surface id when several are open" } },
            required: []
          }
        });
      }
      if (list.some((b) => b.discard)) {
        byName.set(SURFACE_DISCARD_TOOL, {
          name: SURFACE_DISCARD_TOOL,
          description: "Discard unsaved live changes on the open client surface.",
          parameters: {
            type: "object",
            properties: { surfaceId: { type: "string" } },
            required: []
          }
        });
      }
      byName.set(SURFACE_LIST_TOOL, {
        name: SURFACE_LIST_TOOL,
        description: "List the live client surfaces currently open and the tools they mirror.",
        parameters: { type: "object", properties: {}, required: [] }
      });
      return [...byName.values()];
    },
    canExecute(name) {
      if (name === SURFACE_LIST_TOOL) return true;
      if (name === SURFACE_SAVE_TOOL) return getBindings().some((b) => !!b.save);
      if (name === SURFACE_DISCARD_TOOL) return getBindings().some((b) => !!b.discard);
      return Boolean(findForTool(name));
    },
    async execute(name, args) {
      const list = getBindings();
      if (name === SURFACE_LIST_TOOL) {
        return {
          ok: true,
          surfaces: list.map((b) => ({
            id: b.id,
            kind: b.kind,
            label: b.label,
            dirty: b.dirty ?? false,
            tools: b.tools.map((t) => t.name),
            context: b.context ?? {}
          }))
        };
      }
      const targetId = typeof args.surfaceId === "string" ? args.surfaceId : "";
      const pick = () => targetId ? list.find((b) => b.id === targetId) : list.find((b) => b.dirty) ?? list[0];
      if (name === SURFACE_SAVE_TOOL) {
        const binding2 = pick();
        if (!binding2?.save) return { ok: false, message: "No open surface can be saved" };
        if (options.confirmSave) {
          const confirmed = await options.confirmSave(binding2);
          if (!confirmed) return { ok: false, message: "The user declined to save" };
        }
        return binding2.save();
      }
      if (name === SURFACE_DISCARD_TOOL) {
        const binding2 = pick();
        if (!binding2?.discard) return { ok: false, message: "No open surface can be discarded" };
        binding2.discard();
        return { ok: true };
      }
      const binding = findForTool(name);
      if (!binding) return { ok: false, message: `No live surface mirrors ${name}` };
      const data = await binding.apply(name, args);
      return {
        ok: true,
        live: true,
        persisted: false,
        surfaceId: binding.id,
        ...data !== void 0 ? { data } : {}
      };
    }
  };
}

// src/crm-lead-surface.ts
var CRM_LEAD_EDITABLE_FIELDS = [
  "title",
  "summary",
  "priority",
  "expectedValue",
  "currency",
  "tags",
  "fitScore",
  "wave",
  "waveLabel",
  "primaryLanguage"
];
var UPDATE_COMMAND = "anx.crm.lead.update";
var GET_COMMAND = "anx.crm.lead.get";
var EDITABLE_SET = new Set(CRM_LEAD_EDITABLE_FIELDS);
function unwrap(result) {
  if (!result || typeof result !== "object") return { ok: false, payload: null, message: "empty response" };
  const rec = result;
  const code = Number(rec.responseCode ?? 200);
  if (Number.isFinite(code) && code >= 400) {
    const errors = rec.errorObjects;
    const first = Array.isArray(errors) && errors[0] && typeof errors[0] === "object" ? errors[0] : null;
    const message = typeof first?.message === "string" && first.message || typeof rec.message === "string" && rec.message || `command failed (${code})`;
    return { ok: false, payload: null, message };
  }
  return { ok: true, payload: rec.responseObject ?? rec.data ?? rec };
}
function pickEditable(args) {
  const out = {};
  for (const [key, value] of Object.entries(args)) {
    if (key === "leadId" || key === "metadata" || key === "metadataMerge") continue;
    if (EDITABLE_SET.has(key)) out[key] = value;
  }
  return out;
}
function sameValue(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((value, index) => sameValue(value, b[index]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const ak = Object.keys(a);
    const bk = Object.keys(b);
    if (ak.length !== bk.length) return false;
    return ak.every(
      (key) => sameValue(a[key], b[key])
    );
  }
  return false;
}
function changedCrmLeadFields(saved, draft) {
  const changed = {};
  for (const field of CRM_LEAD_EDITABLE_FIELDS) {
    if (!sameValue(saved[field], draft[field])) changed[field] = draft[field];
  }
  return changed;
}
var UPDATE_SCHEMA = {
  name: UPDATE_COMMAND,
  description: "Update the open CRM lead live (not persisted until surface_save). Field-scoped: only the fields you pass change. Lifecycle fields (status/closedReason) are not editable here \u2014 use the dedicated submit/engage/accept/decline/close commands.",
  parameters: {
    type: "object",
    properties: {
      leadId: { type: "string", description: "The open lead id." },
      title: { type: "string" },
      summary: { type: "string" },
      priority: { type: "string", enum: ["low", "normal", "high", "urgent"] },
      expectedValue: { type: ["number", "null"] },
      currency: { type: "string" },
      tags: { type: "array", items: { type: "string" } },
      fitScore: { type: ["number", "null"] },
      wave: { type: ["number", "null"] },
      waveLabel: { type: ["string", "null"] },
      primaryLanguage: { type: ["string", "null"] }
    },
    required: ["leadId"]
  }
};
var GET_SCHEMA = {
  name: GET_COMMAND,
  description: "Read the open CRM lead as currently shown in the detail view (live draft).",
  parameters: {
    type: "object",
    properties: { leadId: { type: "string" } },
    required: ["leadId"]
  }
};
function buildCrmLeadSurfaceBinding(options) {
  const { leadId } = options;
  let saved = { ...options.lead, leadId };
  let draft = { ...saved };
  let saving = false;
  const emit2 = () => options.onDraftChange?.({ ...draft });
  const binding = {
    id: `crm-lead:${leadId}`,
    kind: "crm-lead",
    label: draft.title || "CRM lead",
    tools: [UPDATE_SCHEMA, GET_SCHEMA],
    context: { leadId },
    get dirty() {
      return Object.keys(changedCrmLeadFields(saved, draft)).length > 0;
    },
    apply(name, args) {
      if (name === GET_COMMAND) {
        return { ok: true, lead: { ...draft } };
      }
      if (name !== UPDATE_COMMAND) {
        return { ok: false, error: `unsupported live tool: ${name}` };
      }
      const patch = pickEditable(args || {});
      draft = { ...draft, ...patch, leadId };
      emit2();
      return { ok: true, live: true, lead: { ...draft } };
    },
    async save() {
      if (saving) return { ok: false, message: "A save is already in progress." };
      const changed = changedCrmLeadFields(saved, draft);
      if (Object.keys(changed).length === 0) {
        return { ok: true, message: "No changes to save." };
      }
      saving = true;
      try {
        const result = await options.sendCommand(UPDATE_COMMAND, { leadId, ...changed });
        const { ok, payload, message } = unwrap(result);
        if (!ok) return { ok: false, message: message || "Could not save the lead." };
        const lead = payload && typeof payload === "object" && "lead" in payload ? payload.lead : payload;
        if (lead && typeof lead === "object") {
          saved = { ...lead, leadId };
          draft = { ...saved };
          emit2();
        } else {
          saved = { ...draft };
        }
        options.onSaved?.(lead);
        return { ok: true };
      } catch (error) {
        return {
          ok: false,
          message: error instanceof Error ? error.message : "Could not save the lead."
        };
      } finally {
        saving = false;
      }
    },
    discard() {
      draft = { ...saved };
      emit2();
    }
  };
  return binding;
}

// src/stream/stream-endpoint-resolver.ts
var StreamEndpointResolver = class {
  constructor() {
    this.endpoints = [];
    this.token = null;
    this.purpose = null;
    this.resourceId = null;
    this.lastRequestId = null;
  }
  setFromStreamInit(streamInitResponse) {
    const obj = streamInitResponse || {};
    const urls = obj.endpoints || obj.urls || obj.streamEndpoints || (obj.baseUrl ? [obj.baseUrl] : []);
    this.endpoints = Array.isArray(urls) ? urls.filter(Boolean).map(String) : [];
    this.token = typeof obj.token === "string" && obj.token || typeof obj.streamToken === "string" && obj.streamToken || typeof obj.accessToken === "string" && obj.accessToken || null;
    this.purpose = typeof obj.purpose === "string" && obj.purpose.trim() ? obj.purpose.trim() : null;
    this.resourceId = typeof obj.resourceId === "string" && obj.resourceId.trim() ? obj.resourceId.trim() : null;
    this.lastRequestId = typeof obj.requestId === "string" ? obj.requestId : null;
  }
  getOrderedEndpoints() {
    return [...this.endpoints];
  }
  getToken() {
    return this.token;
  }
  resolveWebSocketUrl(index = 0) {
    const base = this.endpoints[index];
    if (!base) return null;
    const params = new URLSearchParams();
    if (this.token) params.set("token", this.token);
    if (this.purpose) params.set("purpose", this.purpose);
    if (this.resourceId) params.set("resourceId", this.resourceId);
    const qs = params.toString();
    if (!qs) return base;
    const sep = base.includes("?") ? "&" : "?";
    return `${base}${sep}${qs}`;
  }
  async connectWebSocket(handlers = {}) {
    let lastError = null;
    for (let i = 0; i < this.endpoints.length; i++) {
      const url = this.resolveWebSocketUrl(i);
      if (!url) continue;
      try {
        const ws = await this.openSocket(url, handlers);
        return ws;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
      }
    }
    throw lastError || new Error("No stream endpoints available");
  }
  openSocket(url, handlers) {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url);
      let settled = false;
      const fail = (message, closeCode) => {
        const error = new Error(message);
        error.url = url;
        error.closeCode = closeCode;
        reject(error);
      };
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        try {
          ws.close();
        } catch {
        }
        fail(`WebSocket connect timeout: ${url}`, null);
      }, 1e4);
      ws.onopen = (ev) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        handlers.onOpen?.(ev);
        resolve(ws);
      };
      ws.onmessage = (ev) => handlers.onMessage?.(ev);
      ws.onerror = (ev) => {
        handlers.onError?.(ev);
        setTimeout(() => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          try {
            ws.close();
          } catch {
          }
          fail(`WebSocket error: ${url}`, null);
        }, 0);
      };
      ws.onclose = (ev) => {
        handlers.onClose?.(ev);
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          fail(`WebSocket closed (${ev.code}) before open: ${url}`, ev.code);
        }
      };
    });
  }
};

// src/stream/live-attach.ts
var LIVE_ATTACH_IDLE_CHECK_MS = 15e3;
function liveAttachOutcomeForEvent(type) {
  switch (type) {
    case "done":
      return "done";
    case "error":
      return "error";
    case "paused":
    case "permission_elevation_request":
    case "data_access_approval_request":
      return "paused";
    default:
      return null;
  }
}
var LiveAttachSession = class {
  constructor(o) {
    this.o = o;
    this.settled = false;
    this.pendingOutcome = null;
    this.timer = null;
    this.checking = false;
    this.promise = new Promise((res) => {
      this.resolve = res;
    });
    this.idleMs = Math.max(1e3, o.idleMs ?? LIVE_ATTACH_IDLE_CHECK_MS);
    this.now = o.now ?? (() => Date.now());
    this.clearIntervalFn = o.clearIntervalFn ?? ((h) => clearInterval(h));
    this.lastEventAt = this.now();
    const setIntervalFn = o.setIntervalFn ?? ((fn, ms) => setInterval(fn, ms));
    this.timer = setIntervalFn(() => {
      void this.tick();
    }, this.idleMs);
  }
  get isSettled() {
    return this.settled;
  }
  /** Record an inbound stream event; terminal types fix the eventual outcome. */
  noteEvent(type) {
    this.lastEventAt = this.now();
    const outcome = liveAttachOutcomeForEvent(type);
    if (outcome) this.pendingOutcome = outcome;
  }
  /** Settle once. A terminal event seen earlier wins over the close reason. */
  settle(fallback) {
    if (this.settled) return;
    this.settled = true;
    if (this.timer != null) {
      this.clearIntervalFn(this.timer);
      this.timer = null;
    }
    this.resolve({ attached: true, outcome: this.pendingOutcome ?? fallback });
  }
  /** @internal exposed for tests */
  async tick() {
    if (this.settled || this.checking) return;
    if (this.now() - this.lastEventAt < this.idleMs) return;
    this.checking = true;
    try {
      const live = await this.o.checkLive();
      if (!live && !this.settled) {
        this.pendingOutcome = this.pendingOutcome ?? "ended";
        this.o.onEnded();
      } else {
        this.lastEventAt = this.now();
      }
    } finally {
      this.checking = false;
    }
  }
};

// src/stream/tool-events.ts
var STATUS_SET = /* @__PURE__ */ new Set([
  "running",
  "success",
  "error",
  "needs_approval",
  "approved",
  "reverted",
  "paused",
  // P8-8: refused by the region tool bridge under the current chat mode —
  // must not fall through to the `d.result != null` -> 'success' default below.
  "mode_blocked"
]);
function normalizeToolRunStatus(raw, opts) {
  if (opts?.hasError) return "error";
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (s === "needs_approval" || s === "approval_required" || s === "pending_approval") {
    return "needs_approval";
  }
  if (STATUS_SET.has(s)) return s;
  if (opts?.hasResult) return "success";
  return "running";
}
function parseArgs(raw) {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    return raw;
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw || "{}");
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
      return { raw };
    } catch {
      return { raw };
    }
  }
  return {};
}
function commandFromToolPayload(result) {
  if (!result || typeof result !== "object") return "";
  const r = result;
  if (typeof r.command === "string" && r.command.trim().startsWith("anx.")) {
    return r.command.trim();
  }
  const resume = r.resume;
  if (resume && typeof resume === "object") {
    const c = resume.command;
    if (typeof c === "string" && c.trim().startsWith("anx.")) return c.trim();
  }
  return "";
}
function approvalFromResult(result, data) {
  if (data.approvalRequired) return true;
  if (!result || typeof result !== "object") return false;
  const r = result;
  return !!(r.approvalRequired || r.requiresApproval || r.needsApproval);
}
function approvalIdFrom(data) {
  if (typeof data.approvalId === "string" && data.approvalId) return data.approvalId;
  const result = data.result;
  if (result && typeof result === "object") {
    const id = result.approvalId;
    if (typeof id === "string" && id) return id;
    const grantId = result.grantId;
    if (typeof grantId === "string" && grantId) return grantId;
    const details = result.details;
    if (details && typeof details.grantId === "string" && details.grantId) return details.grantId;
  }
  return null;
}
function toolBodyIsForbidden(result, depth = 0) {
  if (depth > 2 || !result || typeof result !== "object") return false;
  const row = result;
  for (const key of ["responseCode", "httpStatus", "statusCode", "status"]) {
    const value = row[key];
    if (value === 403 || value === "403") return true;
  }
  const nested = row.response ?? row.data ?? row.body;
  if (nested && nested !== result) return toolBodyIsForbidden(nested, depth + 1);
  return false;
}
function forbiddenToolError(result) {
  if (!toolBodyIsForbidden(result) || !result || typeof result !== "object") return null;
  const message = result.message;
  return typeof message === "string" && message.trim() ? message.trim() : "Request was denied (403).";
}
function statusFromToolResult(d, existing) {
  if (d.error || toolBodyIsForbidden(d.result)) return "error";
  if (approvalFromResult(d.result, d) || d.status === "needs_approval") {
    return "needs_approval";
  }
  if (d.status) {
    return normalizeToolRunStatus(d.status, {
      hasError: false,
      hasResult: d.result != null
    });
  }
  if (d.result != null) return "success";
  return existing?.status === "running" ? "success" : existing?.status ?? "success";
}
function formatError(error) {
  if (error == null) return null;
  if (typeof error === "string") return error;
  if (typeof error === "object" && error && "message" in error) {
    return String(error.message);
  }
  try {
    return JSON.stringify(error);
  } catch {
    return String(error);
  }
}
var SUB_AGENT_FINAL_SET = /* @__PURE__ */ new Set([
  "completed",
  "error",
  "timeout",
  "cancelled",
  "interrupted",
  "paused"
]);
function resolveSubAgentFinalStatus(raw, evType) {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  if (SUB_AGENT_FINAL_SET.has(s)) return s;
  return evType.endsWith("error") ? "error" : "completed";
}
function pickRunMeta(d) {
  const result = d.result && typeof d.result === "object" ? d.result : null;
  const runId = typeof d.runId === "string" && d.runId || typeof d.subAgentRunId === "string" && d.subAgentRunId || typeof result?.runId === "string" && result.runId || typeof result?.subAgentRunId === "string" && result.subAgentRunId || null;
  const linkedConversationId = typeof d.linkedConversationId === "string" && d.linkedConversationId || typeof result?.linkedConversationId === "string" && result.linkedConversationId || null;
  const subAgentName = typeof d.subAgentName === "string" && d.subAgentName || typeof result?.subAgentName === "string" && result.subAgentName || typeof result?.name === "string" && result.name || null;
  const subAgentDescription = typeof d.subAgentDescription === "string" && d.subAgentDescription || typeof result?.subAgentDescription === "string" && result.subAgentDescription || typeof result?.description === "string" && result.description || null;
  const plan = (d.plan && typeof d.plan === "object" ? d.plan : null) || (result?.plan && typeof result.plan === "object" ? result.plan : null);
  const tasks = Array.isArray(d.tasks) ? d.tasks : Array.isArray(result?.tasks) ? result.tasks : void 0;
  const costLimitMinor = typeof d.costLimitMinor === "number" ? d.costLimitMinor : typeof result?.costLimitMinor === "number" ? result.costLimitMinor : void 0;
  return {
    ...runId ? { subAgentRunId: String(runId) } : {},
    ...subAgentName ? { subAgentName: String(subAgentName) } : {},
    ...subAgentDescription ? { subAgentDescription: String(subAgentDescription) } : {},
    ...linkedConversationId ? { linkedConversationId: String(linkedConversationId) } : {},
    ...plan ? { plan } : {},
    ...tasks ? { tasks } : {},
    ...costLimitMinor != null ? { costLimitMinor } : {},
    ...typeof d.startedAtMs === "number" ? { startedAtMs: d.startedAtMs } : typeof d.startedAt === "string" && !Number.isNaN(Date.parse(d.startedAt)) ? { startedAtMs: Date.parse(d.startedAt) } : {}
  };
}
function subAgentRunIdOf(d) {
  if (typeof d.subAgentRunId === "string" && d.subAgentRunId) return d.subAgentRunId;
  if (typeof d.runId === "string" && d.runId) return d.runId;
  return null;
}
function findSubAgentOwnerId(byId, runId) {
  if (!runId) return null;
  for (const [id, row] of byId) {
    if (row.subAgentRunId === runId && (row.tool === "run_sub_agent" || row.kind === "sub_agent")) {
      return id;
    }
  }
  return null;
}
function isNestedSubAgentToolEvent(d, name) {
  if (name === "run_sub_agent" || d.topLevel === true) return false;
  return Boolean(d.parentCallId) || Boolean(subAgentRunIdOf(d));
}
function resolveSubAgentRowId(byId, d) {
  const own = String(d.callId || d.id || "").trim();
  if (own && byId.has(own)) return own;
  const parent = typeof d.parentCallId === "string" ? d.parentCallId.trim() : "";
  if (parent && byId.has(parent)) return parent;
  return findSubAgentOwnerId(byId, subAgentRunIdOf(d)) || own || parent;
}
function pendingApprovalFromPayload(d) {
  if (d.status !== "awaiting_approval") return null;
  const str6 = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
  const approvalKind = str6(d.approvalKind) || (d.elevationId ? "permission_elevation" : null);
  if (!approvalKind && !d.elevationId && !d.authRequestId) return null;
  return {
    approvalKind: approvalKind || "permission_elevation",
    elevationId: d.elevationId != null ? String(d.elevationId) : null,
    pack: str6(d.pack),
    command: str6(d.command),
    reason: str6(d.reason),
    resourceRef: d.resourceRef && typeof d.resourceRef === "object" ? d.resourceRef : null,
    authRequestId: str6(d.authRequestId),
    requiredOnboardingType: str6(d.requiredOnboardingType),
    ...typeof d.onboardingSatisfied === "boolean" ? { onboardingSatisfied: d.onboardingSatisfied } : {}
  };
}
function applySubAgentPhase(row, d) {
  if (d.status === "awaiting_approval") {
    row.subAgentPhase = "awaiting_approval";
    const pending2 = pendingApprovalFromPayload(d);
    if (pending2) row.subAgentPendingApproval = pending2;
  } else if (d.status === "paused") {
    row.subAgentPhase = "paused";
  } else if (d.status === "running" || d.status == null) {
    row.subAgentPhase = "running";
    row.subAgentPendingApproval = null;
  }
}
function mergeToolStreamEvents(events, seed = []) {
  const byId = /* @__PURE__ */ new Map();
  for (const run of seed) byId.set(run.id, { ...run });
  for (const ev of events) {
    if (!ev?.type) continue;
    if (ev.type === "tool_call" || ev.type === "sub_agent_tool_call") {
      const d = ev.data || {};
      const name = String(d.name || d.tool || "tool");
      if (ev.type === "sub_agent_tool_call" && isNestedSubAgentToolEvent(d, name)) continue;
      const callId = String(d.callId || d.id || "").trim() || `call-${byId.size}-${name}`;
      const meta = pickRunMeta(d);
      const args = parseArgs(d.arguments);
      if (typeof d.command === "string" && d.command.trim().startsWith("anx.") && typeof args.command !== "string") {
        args.command = d.command.trim();
      }
      byId.set(callId, {
        id: callId,
        tool: name,
        label: name,
        status: "running",
        args,
        round: d.round,
        approvalRequired: !!d.approvalRequired,
        approvalId: d.approvalId || null,
        parentCallId: d.parentCallId || null,
        kind: ev.type.startsWith("sub_agent") || name === "run_sub_agent" ? "sub_agent" : "tool",
        startedAtMs: Date.now(),
        ...meta
      });
      continue;
    }
    if (ev.type === "tool_result" || ev.type === "sub_agent_tool_result") {
      const d = ev.data || {};
      if (ev.type === "sub_agent_tool_result" && isNestedSubAgentToolEvent(d, String(d.name || d.tool || ""))) {
        continue;
      }
      const callId = String(d.callId || d.id || "").trim() || `call-${byId.size}-tool`;
      const existing = byId.get(callId);
      const incomingName = typeof d.name === "string" && d.name.trim() || typeof d.tool === "string" && d.tool.trim() || "";
      const name = incomingName || existing?.tool || "tool";
      const status = statusFromToolResult(d, existing);
      const approvalRequired = status === "needs_approval" || approvalFromResult(d.result, d);
      const meta = pickRunMeta(d);
      const existingArgs = { ...existing?.args || {} };
      const commandFromResult = commandFromToolPayload(d.result);
      const promotedCommand = (typeof d.command === "string" && d.command.trim().startsWith("anx.") ? d.command.trim() : "") || commandFromResult;
      if (promotedCommand && typeof existingArgs.command !== "string") {
        existingArgs.command = promotedCommand;
      }
      const patch = {
        id: callId,
        tool: name,
        label: existing?.label && !incomingName ? existing.label : name,
        status,
        args: existingArgs,
        result: d.result !== void 0 ? d.result : existing?.result,
        error: formatError(d.error) ?? forbiddenToolError(d.result) ?? existing?.error ?? null,
        round: d.round ?? existing?.round,
        approvalRequired,
        approvalId: approvalIdFrom(d) || existing?.approvalId || null,
        parentCallId: d.parentCallId || existing?.parentCallId || null,
        kind: ev.type.startsWith("sub_agent") || name === "run_sub_agent" || existing?.kind === "sub_agent" ? "sub_agent" : "tool",
        ...meta
      };
      byId.set(callId, existing ? { ...existing, ...patch, args: existingArgs } : patch);
      continue;
    }
    if (ev.type === "sub_agent_progress" || ev.type === "sub_agent_token") {
      const d = ev.data || {};
      const callId = resolveSubAgentRowId(byId, d);
      if (!callId) continue;
      const existing = byId.get(callId);
      const meta = pickRunMeta(d);
      if (existing) {
        existing.status = "running";
        existing.kind = "sub_agent";
        Object.assign(existing, meta);
        if (ev.type === "sub_agent_progress") applySubAgentPhase(existing, d);
        if (ev.type === "sub_agent_token" && d.text) {
          existing.subAgentText = (existing.subAgentText || "") + d.text;
        }
        if (typeof d.tokensUsed === "number") {
          existing.subAgentTokensUsed = d.tokensUsed;
        }
        if (typeof d.currentTool === "string") {
          existing.subAgentCurrentTool = d.currentTool;
        }
      } else {
        byId.set(callId, {
          id: callId,
          tool: String(d.name || "sub_agent"),
          label: String(d.name || "sub_agent"),
          status: "running",
          args: {},
          kind: "sub_agent",
          parentCallId: d.parentCallId || null,
          subAgentText: ev.type === "sub_agent_token" && d.text ? d.text : void 0,
          subAgentTokensUsed: typeof d.tokensUsed === "number" ? d.tokensUsed : void 0,
          subAgentCurrentTool: typeof d.currentTool === "string" ? d.currentTool : void 0,
          ...meta
        });
        const created = byId.get(callId);
        if (created && ev.type === "sub_agent_progress") applySubAgentPhase(created, d);
      }
      continue;
    }
    if (ev.type === "sub_agent_done" || ev.type === "sub_agent_error") {
      const d = ev.data || {};
      const callId = resolveSubAgentRowId(byId, d);
      if (!callId) continue;
      const existing = byId.get(callId);
      const status = ev.type.endsWith("error") ? "error" : "success";
      const finalStatus = resolveSubAgentFinalStatus(d.finalStatus || d.status, ev.type);
      const meta = pickRunMeta(d);
      if (existing) {
        existing.status = status;
        existing.error = formatError(d.error) || existing.error;
        existing.kind = "sub_agent";
        existing.subAgentSummary = d.summary ?? d.result;
        existing.subAgentFinalStatus = finalStatus;
        existing.subAgentPhase = null;
        existing.subAgentPendingApproval = null;
        Object.assign(existing, meta);
      } else {
        byId.set(callId, {
          id: callId,
          tool: String(d.name || "sub_agent"),
          label: String(d.name || "sub_agent"),
          status,
          args: {},
          error: formatError(d.error),
          kind: "sub_agent",
          subAgentSummary: d.summary ?? d.result,
          subAgentFinalStatus: finalStatus,
          ...meta
        });
      }
    }
  }
  return [...byId.values()].sort((a, b) => {
    const ra = a.round ?? 0;
    const rb = b.round ?? 0;
    if (ra !== rb) return ra - rb;
    return a.id.localeCompare(b.id);
  });
}
function isSubAgentHistoryRow(row) {
  const name = String(row.name || row.tool || "");
  return row.kind === "sub_agent" || name === "run_sub_agent" || row.subAgentFinalStatus != null;
}
function rehydrateToolRunsFromHistory(toolCalls) {
  if (!Array.isArray(toolCalls) || !toolCalls.length) return [];
  const events = [];
  for (const row of toolCalls) {
    const callId = String(row.callId || row.id || "");
    const name = String(row.name || row.tool || "tool");
    const sub = isSubAgentHistoryRow(row);
    const callType = sub ? "sub_agent_tool_call" : "tool_call";
    const resultType = sub ? "sub_agent_tool_result" : "tool_result";
    const meta = {
      runId: row.runId || row.subAgentRunId,
      subAgentRunId: row.subAgentRunId || row.runId,
      subAgentName: row.subAgentName ?? row.runName ?? null,
      subAgentDescription: row.subAgentDescription ?? row.runDescription ?? null,
      linkedConversationId: row.linkedConversationId,
      plan: row.plan,
      tasks: row.tasks,
      costLimitMinor: row.costLimitMinor
    };
    events.push({
      type: callType,
      data: {
        callId,
        name,
        arguments: row.arguments ?? row.args ?? {},
        round: row.round,
        topLevel: true,
        ...meta
      }
    });
    if (row.result != null || row.error != null || row.status || row.subAgentFinalStatus) {
      const argsObj = parseArgs(row.arguments ?? row.args ?? {});
      const commandHint = (typeof row.command === "string" && row.command.trim().startsWith("anx.") ? row.command.trim() : "") || (typeof argsObj.command === "string" && argsObj.command.trim().startsWith("anx.") ? argsObj.command.trim() : "") || commandFromToolPayload(row.result);
      events.push({
        type: resultType,
        data: {
          callId,
          name,
          result: row.result,
          error: row.error,
          status: row.status,
          approvalId: row.approvalId,
          approvalRequired: row.approvalRequired,
          summary: row.subAgentSummary ?? row.summary,
          finalStatus: row.subAgentFinalStatus,
          topLevel: true,
          ...commandHint ? { command: commandHint } : {},
          ...meta
        }
      });
    }
    if (sub && (row.subAgentText || row.subAgentFinalStatus || row.subAgentSummary)) {
      if (row.subAgentText) {
        events.push({
          type: "sub_agent_token",
          data: { callId, text: String(row.subAgentText), ...meta }
        });
      }
      if (row.subAgentFinalStatus || row.subAgentSummary) {
        events.push({
          type: row.subAgentFinalStatus === "error" ? "sub_agent_error" : "sub_agent_done",
          data: {
            callId,
            name,
            summary: row.subAgentSummary ?? row.summary,
            finalStatus: row.subAgentFinalStatus || "completed",
            result: row.result,
            ...meta
          }
        });
      }
    }
  }
  return mergeToolStreamEvents(events);
}
function patchToolRunStatus(runs, callId, patch) {
  return runs.map((run) => run.id === callId ? { ...run, ...patch } : run);
}

// src/billing/classify-billing-issue.ts
var BILLING_CODES = /* @__PURE__ */ new Set([
  "INSUFFICIENT_CREDITS",
  "SUBSCRIPTION_INACTIVE",
  "SPENDING_LIMIT",
  "AGENT_USAGE_LIMIT",
  "CREDIT_DISPATCH_SUSPENDED"
]);
function isChatBillingIssueCode(code) {
  return typeof code === "string" && BILLING_CODES.has(code);
}
function classifyChatBillingIssue(input) {
  const rawCode = String(input.code || "").trim();
  const upper = rawCode.toUpperCase().replace(/-/g, "_");
  if (isChatBillingIssueCode(upper)) {
    return {
      code: upper,
      message: typeof input.message === "string" ? input.message : null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  const kind = String(input.kind || "").toLowerCase();
  if (kind === "insufficient_credits") {
    return {
      code: "INSUFFICIENT_CREDITS",
      message: typeof input.message === "string" ? input.message : null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  if (kind === "subscription_inactive") {
    return {
      code: "SUBSCRIPTION_INACTIVE",
      message: typeof input.message === "string" ? input.message : null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  if (kind === "spending_limit") {
    return {
      code: "SPENDING_LIMIT",
      message: typeof input.message === "string" ? input.message : null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  if (kind === "agent_usage_limit") {
    return {
      code: "AGENT_USAGE_LIMIT",
      message: typeof input.message === "string" ? input.message : null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  const text = String(input.message || "");
  if (/subscription.*(inactive|required)|requires an active matching ai subscription/i.test(text)) {
    return { code: "SUBSCRIPTION_INACTIVE", message: text || null, at: (/* @__PURE__ */ new Date()).toISOString() };
  }
  if (/insufficient credits|spendable credit balance is too low/i.test(text)) {
    return { code: "INSUFFICIENT_CREDITS", message: text || null, at: (/* @__PURE__ */ new Date()).toISOString() };
  }
  if (/spending limit reached/i.test(text)) {
    return { code: "SPENDING_LIMIT", message: text || null, at: (/* @__PURE__ */ new Date()).toISOString() };
  }
  if (/agent usage limit reached/i.test(text)) {
    return { code: "AGENT_USAGE_LIMIT", message: text || null, at: (/* @__PURE__ */ new Date()).toISOString() };
  }
  if (/credit.*dispatch.*suspend|dispatch suspended/i.test(text)) {
    return {
      code: "CREDIT_DISPATCH_SUSPENDED",
      message: text || null,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  return null;
}

// src/stream/stream-events.ts
var REPLAY_DROPPED_UNTIL_GENERATION_START = /* @__PURE__ */ new Set([
  "token",
  "sub_agent_token",
  "turn_snapshot",
  "assistant_final"
]);
function isGenerationStartStreamEvent(ev) {
  if (ev.type !== "conversation" || !ev.data || typeof ev.data !== "object") return false;
  return ev.data.generationStart === true;
}
function shouldDropReplayedStreamEvent(ev, acceptStreamTokens) {
  if (acceptStreamTokens || isGenerationStartStreamEvent(ev)) return false;
  return REPLAY_DROPPED_UNTIL_GENERATION_START.has(String(ev.type || ""));
}
function parseStreamMessage(raw) {
  try {
    const ev = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!ev || typeof ev !== "object" || typeof ev.type !== "string") return null;
    return ev;
  } catch {
    return null;
  }
}
function isToolish(type) {
  return type === "tool_call" || type === "tool_result" || type === "tool_consent_request" || type.startsWith("sub_agent_");
}
function eventCallId(ev) {
  if (!ev.data || typeof ev.data !== "object") return null;
  const id = ev.data.callId;
  return typeof id === "string" && id ? id : null;
}
function owningTurnIndex(turns, assistantTurnId, ev) {
  const ownIdx = turns.findIndex((t) => t.id === assistantTurnId);
  if (!isToolish(ev.type) && ev.type !== "paused") return ownIdx;
  const findRow = (match) => {
    if (ownIdx >= 0 && (turns[ownIdx].toolEvents || []).some(match)) return ownIdx;
    for (let i = turns.length - 1; i >= 0; i--) {
      if (i === ownIdx) continue;
      if ((turns[i].toolEvents || []).some(match)) return i;
    }
    return -1;
  };
  const callId = eventCallId(ev);
  if (callId) {
    const idx = findRow((r) => r.id === callId);
    if (idx >= 0) return idx;
  }
  if (ev.type.startsWith("sub_agent_") && ev.data && typeof ev.data === "object") {
    const d = ev.data;
    const parentCallId = typeof d.parentCallId === "string" ? d.parentCallId : "";
    if (parentCallId) {
      const idx = findRow((r) => r.id === parentCallId);
      if (idx >= 0) return idx;
    }
    const runId = typeof d.subAgentRunId === "string" && d.subAgentRunId || typeof d.runId === "string" && d.runId || "";
    if (runId) {
      const idx = findRow(
        (r) => r.subAgentRunId === runId && (r.tool === "run_sub_agent" || r.kind === "sub_agent")
      );
      if (idx >= 0) return idx;
    }
  }
  return ownIdx;
}
function patchForeignTurnRow(turn, ev) {
  const callId = eventCallId(ev);
  const rows = turn.toolEvents || [];
  const existing = rows.find((r) => r.id === callId);
  if (!callId || !existing) return turn;
  const event = ev.type === "paused" ? {
    type: "tool_result",
    data: {
      callId,
      status: "paused",
      name: existing.tool,
      ...ev.data.reason ? { reason: ev.data.reason } : {}
    }
  } : { type: ev.type, data: ev.data };
  const [patched] = mergeToolStreamEvents([event], [existing]);
  return {
    ...turn,
    toolEvents: rows.map((r) => r.id === callId && patched ? patched : r)
  };
}
function isEmptyAssistantTurn(turn) {
  if (!turn || turn.role !== "assistant") return false;
  return !(turn.text || "").trim() && !(turn.toolEvents || []).length;
}
function applyStreamEventToTurns(turns, assistantTurnId, ev) {
  const idx = owningTurnIndex(turns, assistantTurnId, ev);
  if (idx < 0) return turns;
  const turn = { ...turns[idx] };
  const next = [...turns];
  if (turns[idx].id !== assistantTurnId) {
    if (ev.type.startsWith("sub_agent_")) {
      const event = { type: ev.type, data: ev.data };
      next[idx] = {
        ...turn,
        rawToolStream: [...turn.rawToolStream || [], event],
        toolEvents: mergeToolStreamEvents([event], turn.toolEvents || [])
      };
      return next;
    }
    next[idx] = patchForeignTurnRow(turn, ev);
    return next;
  }
  if (ev.type === "token") {
    const text = ev.data && typeof ev.data === "object" && "text" in ev.data ? String(ev.data.text ?? "") : "";
    turn.text = (turn.text || "") + text;
  } else if (ev.type === "turn_snapshot") {
    const text = ev.data && typeof ev.data === "object" && "text" in ev.data ? ev.data.text : void 0;
    if (typeof text === "string") turn.text = text;
  } else if (ev.type === "sub_agent_token") {
    const raw = [...turn.rawToolStream || [], { type: ev.type, data: ev.data }];
    turn.rawToolStream = raw;
    turn.toolEvents = mergeToolStreamEvents(raw);
  } else if (isToolish(ev.type)) {
    const raw = [...turn.rawToolStream || [], { type: ev.type, data: ev.data }];
    turn.rawToolStream = raw;
    turn.toolEvents = mergeToolStreamEvents(raw);
  } else if (ev.type === "paused") {
    const data = ev.data && typeof ev.data === "object" ? ev.data : {};
    if (data.callId) {
      const existingName = (turn.toolEvents || []).find((r) => r.id === data.callId)?.tool;
      turn.toolEvents = (turn.toolEvents || []).map(
        (r) => r.id === data.callId ? { ...r, status: "paused" } : r
      );
      turn.rawToolStream = [
        ...turn.rawToolStream || [],
        {
          type: "tool_result",
          data: {
            callId: data.callId,
            status: "paused",
            ...existingName ? { name: existingName } : {},
            ...data.reason ? { reason: data.reason } : {}
          }
        }
      ];
    }
  } else if (ev.type === "usage") {
    const data = ev.data && typeof ev.data === "object" ? ev.data : {};
    const contextSnapshot = data.contextSnapshot && typeof data.contextSnapshot === "object" ? data.contextSnapshot : void 0;
    turn.usage = {
      tokensUsed: typeof data.tokensUsed === "number" ? data.tokensUsed : void 0,
      maxContextTokens: typeof data.maxContextTokens === "number" ? data.maxContextTokens : void 0,
      cacheHitRate: typeof data.cacheHitRate === "number" ? data.cacheHitRate : typeof contextSnapshot?.cacheHitRate === "number" ? contextSnapshot.cacheHitRate : void 0,
      costCents: typeof data.costCents === "number" ? data.costCents : void 0,
      creditsCents: typeof data.creditsCents === "number" ? data.creditsCents : void 0,
      displayCostMinor: typeof data.displayCostMinor === "number" ? data.displayCostMinor : void 0,
      displayCurrency: typeof data.displayCurrency === "string" && data.displayCurrency.trim() ? data.displayCurrency.trim().toUpperCase() : void 0,
      billingMode: typeof data.billingMode === "string" && data.billingMode.trim() ? data.billingMode.trim() : void 0,
      creditsChargedCents: typeof data.creditsChargedCents === "number" ? data.creditsChargedCents : void 0,
      contextSnapshot,
      subscriberType: typeof data.subscriberType === "string" && data.subscriberType.trim() ? data.subscriberType.trim() : void 0,
      side: data.side === "edge" || data.side === "twin" ? data.side : void 0,
      registryName: typeof data.registryName === "string" && data.registryName.trim() ? data.registryName.trim() : void 0
    };
  } else if (ev.type === "conversation") {
    const data = ev.data && typeof ev.data === "object" ? ev.data : {};
    if (data.generationStart === true) {
      turn.text = "";
    }
    if (data.compaction && typeof data.compaction === "object") {
      const c = data.compaction;
      turn.compaction = {
        beforeTokens: typeof c.beforeTokens === "number" ? c.beforeTokens : void 0,
        afterTokens: typeof c.afterTokens === "number" ? c.afterTokens : void 0,
        summary: typeof c.summary === "string" ? c.summary : void 0
      };
    }
  } else if (ev.type === "error") {
    const data = ev.data && typeof ev.data === "object" ? ev.data : null;
    const msg = typeof ev.data === "string" && ev.data || (data && "message" in data ? String(data.message ?? "Stream error") : "Stream error");
    const billing = classifyChatBillingIssue({
      code: data?.code,
      message: msg
    });
    if (!billing) {
      turn.text = `${turn.text || ""}
[Error: ${msg}]`;
    } else if (!(turn.text || "").trim()) {
      turn.text = "";
    }
  } else if (ev.type === "assistant_final") {
    const content = ev.data && typeof ev.data === "object" ? ev.data.content : void 0;
    if (typeof content === "string" && content.trim() && !(turn.text || "").trim()) {
      turn.text = content;
    }
  } else if (ev.type === "activity") {
  }
  next[idx] = turn;
  return next;
}

// src/stream/pending-reply.ts
function fingerprintListedMessage(message) {
  const created = typeof message.createdAt === "string" ? message.createdAt : "";
  const content = typeof message.content === "string" ? message.content : "";
  return `${message.role || ""}|${created}|${content}`;
}
function watermarkFromMessages(messages) {
  const assistants = messages.filter((message) => message.role === "assistant");
  return {
    ids: assistants.map((message) => typeof message.id === "string" ? message.id : "").filter(Boolean),
    fingerprints: assistants.map(fingerprintListedMessage),
    snapshotted: true
  };
}
function emptyWatermark(snapshotted) {
  return { ids: [], fingerprints: [], snapshotted };
}
function assistantReplyReady(message) {
  if (typeof message.content === "string" && message.content.trim()) return true;
  return Array.isArray(message.toolCalls) && message.toolCalls.length > 0;
}
function createdAtMs(message) {
  if (typeof message.createdAt !== "string" || !message.createdAt) return null;
  const parsed = Date.parse(message.createdAt);
  return Number.isFinite(parsed) ? parsed : null;
}
function findNewerAssistantMessage(messages, watermark, sentAtMs) {
  const ids = new Set(watermark.ids);
  const fingerprints = new Set(watermark.fingerprints);
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i];
    if (!message || message.role !== "assistant") continue;
    const id = typeof message.id === "string" ? message.id : "";
    if (watermark.snapshotted && id && !ids.has(id)) return message;
    const created = createdAtMs(message);
    const afterSend = created != null && created >= sentAtMs;
    if (!afterSend) continue;
    if (!id && fingerprints.has(fingerprintListedMessage(message))) continue;
    if (!watermark.snapshotted || !id) return message;
  }
  return null;
}
async function pollNewerAssistantMessage(input) {
  const maxAttempts = Math.max(1, input.maxAttempts);
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0 && input.intervalMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, input.intervalMs));
    }
    let messages = [];
    try {
      messages = await input.list();
    } catch (err) {
      input.onListError?.(err, attempt);
      continue;
    }
    const found = findNewerAssistantMessage(messages, input.watermark, input.sentAtMs);
    if (found && assistantReplyReady(found)) return found;
  }
  return null;
}

// src/history-turns.ts
function mergePrependedTurns(existing, incoming) {
  const seen = new Set(existing.map((turn) => turn.id));
  const older = incoming.filter((turn) => turn?.id && !seen.has(turn.id));
  return [...older, ...existing];
}
function mergeAppendedTurns(existing, incoming) {
  if (!incoming.length) return existing;
  const index = new Map(existing.map((turn, i) => [turn.id, i]));
  const next = [...existing];
  for (const turn of incoming) {
    if (!turn?.id) continue;
    const at = index.get(turn.id);
    if (at == null) {
      index.set(turn.id, next.length);
      next.push(turn);
    } else {
      next[at] = turn;
    }
  }
  return next;
}
function shouldKeepRoomAssistantPlaceholder(aiDispatch) {
  if (!aiDispatch || !Array.isArray(aiDispatch.responders)) return true;
  return aiDispatch.responders.length > 0;
}
function applyRoomDispatchPlan(turns, assistantId, plan) {
  if (shouldKeepRoomAssistantPlaceholder(plan)) {
    return { turns, lastDispatchSkip: null, dropped: false };
  }
  const skip = plan && typeof plan.skippedReason === "string" && plan.skippedReason ? plan.skippedReason : "no_ai_participants";
  if (!assistantId) return { turns, lastDispatchSkip: skip, dropped: false };
  const next = turns.filter((turn) => turn.id !== assistantId);
  return { turns: next, lastDispatchSkip: skip, dropped: next.length !== turns.length };
}

// src/stream/data-access-approval.ts
function isDataAccessApprovalResult(result) {
  if (!result || typeof result !== "object") return false;
  const r = result;
  return r.needsApproval === true && (r.approvalKind === "data_access" || r.status === "data_access_approval_required");
}
function dataAccessApprovalInfoFrom(payload, fallbackCallId = null) {
  const p = payload && typeof payload === "object" ? payload : {};
  const details = p.details && typeof p.details === "object" ? p.details : {};
  const str6 = (v) => typeof v === "string" && v ? v : null;
  return {
    callId: str6(p.callId) ?? fallbackCallId,
    grantId: str6(p.grantId) ?? str6(details.grantId),
    resource: p.resource ?? details.resource ?? null,
    parents: Array.isArray(p.parents) ? p.parents : Array.isArray(details.parents) ? details.parents : [],
    access: str6(p.access) ?? str6(details.access) ?? "read",
    details,
    resume: p.resume ?? null,
    message: str6(p.message) ?? str6(p.reason) ?? "Data access requires your approval."
  };
}

// src/stream/rehydrate-collapse.ts
var TOOL_ONLY_PLACEHOLDERS = /* @__PURE__ */ new Set(["[tool update]", "[tools]"]);
function isToolOnlyPlaceholderText(text) {
  return TOOL_ONLY_PLACEHOLDERS.has(String(text ?? "").trim());
}
function mergeRun(original, update) {
  return {
    ...original,
    ...update,
    // Later updates are often status-only rows (resume / retry / follow-up patch).
    args: Object.keys(update.args || {}).length ? update.args : original.args,
    tool: update.tool && update.tool !== "tool" ? update.tool : original.tool,
    label: original.label || update.label,
    round: original.round ?? update.round
  };
}
function collapseRepeatedToolRows(turns) {
  const ownerByCallId = /* @__PURE__ */ new Map();
  const out = turns.map((t) => ({ ...t, toolEvents: [...t.toolEvents || []] }));
  const dropped = /* @__PURE__ */ new Set();
  out.forEach((turn, idx) => {
    if (turn.role !== "assistant") return;
    const kept = [];
    for (const run of turn.toolEvents || []) {
      const ownerIdx = ownerByCallId.get(run.id);
      if (ownerIdx === void 0) {
        ownerByCallId.set(run.id, idx);
        kept.push(run);
        continue;
      }
      const owner = out[ownerIdx];
      owner.toolEvents = (owner.toolEvents || []).map(
        (r) => r.id === run.id ? mergeRun(r, run) : r
      );
    }
    turn.toolEvents = kept;
    if (isToolOnlyPlaceholderText(turn.text)) {
      turn.text = "";
      if (!kept.length && !(turn.attachments || []).length) dropped.add(idx);
    }
  });
  return out.filter((_, idx) => !dropped.has(idx));
}

// src/workloads.ts
var TERMINAL_STATUSES = /* @__PURE__ */ new Set([
  "completed",
  "complete",
  "succeeded",
  "success",
  "failed",
  "error",
  "cancelled",
  "canceled"
]);
function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    if (!signal) return;
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason instanceof Error ? signal.reason : new Error("Polling aborted"));
    };
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
function unwrapData(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  if (r.response && typeof r.response === "object") {
    const response = r.response;
    if (response.responseObject && typeof response.responseObject === "object") {
      return response.responseObject;
    }
  }
  return r;
}
async function pollWorkload(client, workloadId, opts = {}) {
  const intervalMs = Math.max(250, opts.intervalMs ?? 1200);
  const maxAttempts = Math.max(1, opts.maxAttempts ?? 60);
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const result = await client.send(
      "anx.inference.workloads.get",
      { workloadId },
      { requestId: opts.requestId }
    );
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      const failure = result;
      const code = String(failure.error?.code || "");
      const message = failure.message || `workload.get failed: ${failure.kind}`;
      if (code === "WORKLOAD_NOT_FOUND" || /workload not found/i.test(message)) {
        throw Object.assign(new Error(message), { code: "WORKLOAD_NOT_FOUND" });
      }
      throw Object.assign(new Error(message), { code });
    }
    const data = unwrapData(result);
    const bodyCode = String(data.code || "");
    if (bodyCode === "WORKLOAD_NOT_FOUND" || /workload not found/i.test(String(data.message || ""))) {
      throw Object.assign(new Error(String(data.message || "Workload not found")), {
        code: "WORKLOAD_NOT_FOUND"
      });
    }
    const status = String(data.status || data.state || "").toLowerCase();
    if (TERMINAL_STATUSES.has(status)) {
      return data;
    }
    if (attempt < maxAttempts) {
      await sleep(intervalMs, opts.signal);
    }
  }
  throw new Error(`Timed out waiting for workload ${workloadId}`);
}

// src/voice/types.ts
var CONNECT_TIMEOUT_MS = 45e3;
var ICE_GATHER_TIMEOUT_MS = 5e3;

// src/voice/ice.ts
function waitForIceGatheringComplete(pc, timeoutMs = ICE_GATHER_TIMEOUT_MS) {
  if (!pc) return Promise.resolve();
  if (pc.iceGatheringState === "complete") return Promise.resolve();
  return new Promise((resolve) => {
    const onChange = () => {
      if (pc.iceGatheringState === "complete") {
        cleanup();
        resolve();
      }
    };
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, timeoutMs);
    const cleanup = () => {
      try {
        pc.removeEventListener?.("icegatheringstatechange", onChange);
      } catch {
      }
      clearTimeout(timer);
    };
    try {
      pc.addEventListener?.("icegatheringstatechange", onChange);
    } catch {
      cleanup();
      resolve();
    }
  });
}

// src/voice/runtime.ts
var activeRuntime = null;
var remoteStreamHandler = null;
function getBrowserRealtimeCallRuntime() {
  return activeRuntime;
}
function setBrowserRealtimeCallRuntime(runtime) {
  activeRuntime = runtime;
}
function clearBrowserRealtimeCallRuntime() {
  activeRuntime = null;
}
function setBrowserRealtimeRemoteStreamHandler(handler) {
  remoteStreamHandler = handler;
  const rt = activeRuntime;
  if (handler && rt?.remoteStream) {
    handler(rt.remoteStream, {
      agentId: rt.agentId,
      conversationId: rt.conversationId,
      source: "webrtc"
    });
  }
}
function getBrowserRealtimeRemoteStream() {
  return activeRuntime?.remoteStream ?? null;
}
function notifyBrowserRealtimeRemoteStream(stream, meta) {
  const rt = activeRuntime;
  if (rt) rt.remoteStream = stream;
  remoteStreamHandler?.(stream, {
    agentId: meta?.agentId ?? rt?.agentId ?? "",
    conversationId: meta?.conversationId !== void 0 ? meta.conversationId : rt?.conversationId ?? null,
    source: meta?.source ?? "webrtc"
  });
}
function destroyBrowserRealtimeCallRuntime() {
  const rt = activeRuntime;
  if (!rt) return;
  if (rt.timerInterval) {
    clearInterval(rt.timerInterval);
    rt.timerInterval = null;
  }
  if (rt.connectTimeout) {
    clearTimeout(rt.connectTimeout);
    rt.connectTimeout = null;
  }
  try {
    rt.dc?.close?.();
  } catch {
  }
  try {
    rt.pc?.close?.();
  } catch {
  }
  try {
    rt.localStream?.getTracks?.().forEach((track) => {
      try {
        track.stop();
      } catch {
      }
    });
  } catch {
  }
  if (rt.audioEl) {
    try {
      rt.audioEl.srcObject = null;
      rt.audioEl.remove?.();
    } catch {
    }
  }
  rt.remoteStream = null;
  notifyBrowserRealtimeRemoteStream(null, {
    agentId: rt.agentId,
    conversationId: rt.conversationId,
    source: "webrtc"
  });
  clearBrowserRealtimeCallRuntime();
}
function isPeerConnectionUsable(pc) {
  const state = pc?.connectionState;
  return state !== "closed" && state !== "failed";
}
function isBrowserRealtimeCallConnected(agentId) {
  const rt = activeRuntime;
  if (!rt?.pc || !isPeerConnectionUsable(rt.pc)) return false;
  if (agentId && rt.agentId !== agentId) return false;
  const pcState = rt.pc.connectionState;
  if (pcState === "connected" || pcState === "connecting") return true;
  if (rt.dc?.readyState === "open") return true;
  if (rt.status === "live" || rt.status === "paused") return true;
  return rt.status === "connecting";
}
function computeRuntimeElapsedSec(runtime) {
  if (runtime.liveStartedAtMs == null) return runtime.elapsedSec;
  const liveSec = Math.floor((Date.now() - runtime.liveStartedAtMs) / 1e3);
  return runtime.elapsedSec + liveSec;
}
function syncRuntimeElapsed(runtime) {
  const next = computeRuntimeElapsedSec(runtime);
  runtime.elapsedSec = next;
  runtime.liveStartedAtMs = Date.now();
  return next;
}
var dcMessageHandler = null;
var pcConnectionFailedHandler = null;
function setBrowserRealtimeCallHandlers(handlers) {
  dcMessageHandler = handlers.onDcMessage;
  pcConnectionFailedHandler = handlers.onPcFailed;
}
function attachBrowserRealtimePeerConnectionHandlers(pc) {
  if (!pc) return;
  pc.onconnectionstatechange = () => {
    const state = pc.connectionState;
    if (state === "failed" || state === "closed") {
      pcConnectionFailedHandler?.("WebRTC connection failed");
    }
  };
}
var attachedRealtimeDataChannels = /* @__PURE__ */ new WeakSet();
function attachBrowserRealtimeDataChannelHandlers(dc) {
  if (!dc || attachedRealtimeDataChannels.has(dc)) return;
  attachedRealtimeDataChannels.add(dc);
  dc.addEventListener?.("message", (e) => {
    dcMessageHandler?.(String(e.data ?? ""));
  });
  dc.addEventListener?.("close", () => {
  });
  dc.addEventListener?.("error", () => {
  });
}
function applyLocalMute(runtime, muted) {
  if (!runtime) return;
  runtime.muted = muted;
  if (runtime.localTrack) {
    runtime.localTrack.enabled = !muted;
  }
}
function applyLocalPause(runtime, paused) {
  if (!runtime) return;
  runtime.paused = paused;
  runtime.status = paused ? "paused" : "live";
  if (paused) {
    applyLocalMute(runtime, true);
    try {
      runtime.audioEl?.pause?.();
    } catch {
    }
    if (runtime.timerInterval) {
      clearInterval(runtime.timerInterval);
      runtime.timerInterval = null;
    }
    syncRuntimeElapsed(runtime);
  } else {
    applyLocalMute(runtime, false);
    runtime.liveStartedAtMs = Date.now();
    void runtime.audioEl?.play?.()?.catch?.(() => {
    });
  }
}
function applyRemoteMute(runtime, muted) {
  if (!runtime) return;
  const el = runtime.audioEl;
  if (el) {
    try {
      el.muted = muted;
    } catch {
    }
  }
  const stream = runtime.remoteStream;
  if (stream) {
    for (const track of stream.getAudioTracks?.() ?? []) {
      track.enabled = !muted;
    }
  }
}

// src/voice/transcript.ts
function extractUserTranscript(event) {
  const type = String(event.type ?? "");
  if (type === "conversation.item.input_audio_transcription.completed" || type === "input_audio_transcription.completed") {
    const transcript = String(event.transcript ?? "").trim();
    if (!transcript) return null;
    const dedupeKey = String(event.item_id ?? event.event_id ?? transcript);
    return { text: transcript, dedupeKey };
  }
  return null;
}
function extractAssistantTranscript(event) {
  const type = String(event.type ?? "");
  if (type === "response.output_audio_transcript.done" || type === "response.audio_transcript.done") {
    const transcript = String(event.transcript ?? "").trim();
    if (!transcript) return null;
    const dedupeKey = String(event.item_id ?? event.response_id ?? transcript);
    return { text: transcript, dedupeKey };
  }
  if (type === "response.output_text.done") {
    const text = String(event.text ?? "").trim();
    if (!text) return null;
    const dedupeKey = String(event.item_id ?? event.response_id ?? text);
    return { text, dedupeKey };
  }
  return null;
}
function parseRealtimeDataChannelMessage(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed;
  } catch {
  }
  return null;
}

// src/voice/realtime-vad.ts
function buildRealtimeTurnDetection(overrides = {}) {
  const { interrupt_response: _ignored, ...rest } = overrides;
  return {
    type: "server_vad",
    threshold: 0.5,
    prefix_padding_ms: 300,
    silence_duration_ms: 700,
    create_response: true,
    ...rest,
    // Plan Part C14 — barge-in parity with PSTN. Not overridable: a caller must
    // never be able to silently disable barge-in and diverge from the phone path.
    interrupt_response: true
  };
}

// src/voice/session.ts
var BrowserCallSession = class {
  constructor(hooks = {}) {
    this.seenUser = /* @__PURE__ */ new Set();
    this.seenAssistant = /* @__PURE__ */ new Set();
    this.mode = "browser";
    this.failConnectRef = () => {
    };
    this.hooks = hooks;
    this.bindHandlers();
  }
  setHooks(hooks) {
    this.hooks = { ...this.hooks, ...hooks };
    this.bindHandlers();
  }
  getSurface() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt || !isBrowserRealtimeCallConnected(rt.agentId)) {
      return {
        status: "idle",
        elapsedSec: 0,
        muted: false,
        paused: false,
        errorMessage: null,
        agentId: null,
        callSid: null,
        mode: this.mode
      };
    }
    const status = rt.dc?.readyState === "open" && rt.status === "connecting" ? "live" : rt.status;
    return {
      status,
      elapsedSec: computeRuntimeElapsedSec(rt),
      muted: rt.muted,
      paused: rt.paused,
      errorMessage: null,
      agentId: rt.agentId,
      callSid: rt.callSid,
      mode: this.mode
    };
  }
  /** Reattach listeners after UI remount without recreating the PeerConnection. */
  reattach(agentId) {
    this.bindHandlers();
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt || !isBrowserRealtimeCallConnected(agentId ?? rt.agentId)) return false;
    if (rt.connectTimeout) {
      clearTimeout(rt.connectTimeout);
      rt.connectTimeout = null;
    }
    syncRuntimeElapsed(rt);
    this.emitSurface();
    if (rt.status === "live" && !rt.timerInterval) {
      this.startElapsedTimer();
    }
    return true;
  }
  isConnected(agentId) {
    return isBrowserRealtimeCallConnected(agentId);
  }
  async start(input) {
    this.mode = "browser";
    if (this.reattach(input.agentId)) {
      const existing = getBrowserRealtimeCallRuntime();
      if (existing) return existing;
    }
    this.teardownLocal(false);
    this.seenUser.clear();
    this.seenAssistant.clear();
    const opts = input.runtimeOptions || {};
    const createPeerConnection = opts.createPeerConnection || ((config) => new globalThis.RTCPeerConnection(config));
    const getUserMedia = opts.getUserMedia || ((constraints) => {
      const mediaDevices = globalThis?.navigator?.mediaDevices;
      if (!mediaDevices?.getUserMedia) {
        throw new Error("getUserMedia is unavailable in this environment");
      }
      return mediaDevices.getUserMedia(constraints);
    });
    const connectTimeout = setTimeout(() => {
      this.failConnectRef("Voice call timed out while connecting. Check microphone permission and try again.");
    }, CONNECT_TIMEOUT_MS);
    this.failConnectRef = (message) => {
      clearTimeout(connectTimeout);
      this.teardownLocal(true);
      this.hooks.onError?.(message);
      this.hooks.onBridgeEvent?.({ event: "stream_error", text: message });
      this.emitSurface({ status: "error", errorMessage: message });
    };
    try {
      void this.hooks.onBridgeEvent?.({ event: "call_state", state: "starting" });
      const stream = await getUserMedia(
        input.mediaConstraints || {
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        }
      );
      const localTrack = stream.getAudioTracks?.()?.[0] ?? null;
      const pc = createPeerConnection(opts.rtcConfig);
      attachBrowserRealtimePeerConnectionHandlers(pc);
      const audioEl = opts.createAudioElement?.() || (globalThis.document ? (() => {
        const el = globalThis.document.createElement("audio");
        el.autoplay = true;
        el.setAttribute("playsinline", "true");
        el.style.display = "none";
        (opts.documentBody || globalThis.document.body)?.appendChild?.(el);
        return el;
      })() : null);
      pc.ontrack = (e) => {
        const streamFromEvent = e.streams?.[0] ?? (e.track && typeof MediaStream !== "undefined" ? new MediaStream([e.track]) : null);
        if (audioEl) {
          audioEl.srcObject = streamFromEvent;
          void audioEl.play?.()?.catch?.(() => {
          });
        }
        const live = getBrowserRealtimeCallRuntime();
        if (live) live.remoteStream = streamFromEvent;
        notifyBrowserRealtimeRemoteStream(streamFromEvent, {
          agentId: input.agentId,
          conversationId: input.conversationId ?? null,
          source: "webrtc"
        });
      };
      if (localTrack) pc.addTrack(localTrack, stream);
      const dc = pc.createDataChannel("oai-events");
      attachBrowserRealtimeDataChannelHandlers(dc);
      dc.addEventListener?.("open", () => {
        this.markLive();
      });
      const runtime = {
        agentId: input.agentId,
        callSid: input.callSid,
        conversationId: input.conversationId ?? null,
        status: "connecting",
        elapsedSec: 0,
        muted: false,
        paused: false,
        pc,
        dc,
        audioEl,
        localStream: stream,
        localTrack,
        remoteStream: null,
        timerInterval: null,
        connectTimeout,
        liveStartedAtMs: null
      };
      setBrowserRealtimeCallRuntime(runtime);
      this.emitSurface();
      const offer = await pc.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: false
      });
      await pc.setLocalDescription(offer);
      await waitForIceGatheringComplete(pc);
      const localSdp = String(pc.localDescription?.sdp || "").trim();
      if (!localSdp) throw new Error("Failed to create WebRTC offer");
      const negotiated = await input.negotiateAnswer(
        localSdp.endsWith("\n") ? localSdp : `${localSdp}
`
      );
      await pc.setRemoteDescription({ type: "answer", sdp: negotiated.answerSdp });
      if (negotiated.postConnectSessionUpdate && dc.readyState === "open") {
        this.sendDc(negotiated.postConnectSessionUpdate);
      }
      if (dc.readyState === "open") {
        this.markLive();
      }
      return runtime;
    } catch (err) {
      clearTimeout(connectTimeout);
      const message = err instanceof Error ? err.message : "Voice call failed";
      this.teardownLocal(true);
      this.hooks.onError?.(message);
      this.hooks.onBridgeEvent?.({ event: "stream_error", text: message });
      this.emitSurface({ status: "error", errorMessage: message });
      throw err;
    }
  }
  toggleMute() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt) return false;
    const next = !rt.muted;
    applyLocalMute(rt, next);
    this.emitSurface();
    return next;
  }
  pause() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt || rt.status !== "live" && rt.status !== "paused") return;
    applyLocalPause(rt, true);
    void this.hooks.onBridgeEvent?.({ event: "call_state", state: "paused" });
    this.emitSurface();
  }
  resume() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt || rt.status !== "paused") return;
    applyLocalPause(rt, false);
    this.startElapsedTimer();
    void this.hooks.onBridgeEvent?.({ event: "call_state", state: "live" });
    this.emitSurface();
  }
  pauseOrResume() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt) return;
    if (rt.paused || rt.status === "paused") this.resume();
    else this.pause();
  }
  /** Billing signal from region (no sidecar SCA). Ends live call when credits are exhausted. */
  signalCreditsAvailable(available) {
    if (available == null) return;
    if (available > 0) return;
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt) return;
    if (rt.status !== "live" && rt.status !== "connecting" && rt.status !== "paused") return;
    this.hooks.onCreditsExhausted?.();
    this.failConnectRef("Call ended \u2014 insufficient credits.");
  }
  stop() {
    const rt = getBrowserRealtimeCallRuntime();
    if (rt) {
      void this.hooks.onBridgeEvent?.({ event: "call_state", state: "ended" });
    }
    this.teardownLocal(true);
    this.emitSurface({
      status: "idle",
      elapsedSec: 0,
      muted: false,
      paused: false,
      errorMessage: null,
      agentId: null,
      callSid: null
    });
  }
  bindHandlers() {
    setBrowserRealtimeCallHandlers({
      onDcMessage: (raw) => this.handleDcMessage(raw),
      onPcFailed: (reason) => this.failConnectRef(reason)
    });
  }
  handleDcMessage(raw) {
    const event = parseRealtimeDataChannelMessage(raw);
    if (!event) return;
    const user = extractUserTranscript(event);
    if (user && !this.seenUser.has(user.dedupeKey)) {
      this.seenUser.add(user.dedupeKey);
      this.hooks.onTranscript?.({ role: "user", text: user.text, dedupeKey: user.dedupeKey });
      void this.hooks.onBridgeEvent?.({
        event: "user_utterance",
        text: user.text,
        utteranceId: user.dedupeKey
      });
    }
    const assistant = extractAssistantTranscript(event);
    if (assistant && !this.seenAssistant.has(assistant.dedupeKey)) {
      this.seenAssistant.add(assistant.dedupeKey);
      this.hooks.onTranscript?.({
        role: "assistant",
        text: assistant.text,
        dedupeKey: assistant.dedupeKey
      });
      void this.hooks.onBridgeEvent?.({
        event: "assistant_utterance",
        text: assistant.text,
        utteranceId: assistant.dedupeKey
      });
    }
  }
  markLive() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt) return;
    if (rt.connectTimeout) {
      clearTimeout(rt.connectTimeout);
      rt.connectTimeout = null;
    }
    rt.status = "live";
    rt.paused = false;
    rt.liveStartedAtMs = Date.now();
    this.startElapsedTimer();
    void this.hooks.onBridgeEvent?.({ event: "call_state", state: "live" });
    this.sendDc({
      type: "session.update",
      session: {
        type: "realtime",
        audio: {
          input: {
            // Plan Part C14 — shared, test-enforced barge-in defaults.
            turn_detection: buildRealtimeTurnDetection()
          }
        }
      }
    });
    this.emitSurface();
  }
  sendDc(payload) {
    const rt = getBrowserRealtimeCallRuntime();
    const dc = rt?.dc;
    if (!dc || dc.readyState !== "open") return false;
    try {
      dc.send(JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }
  startElapsedTimer() {
    const rt = getBrowserRealtimeCallRuntime();
    if (!rt) return;
    if (rt.timerInterval) {
      clearInterval(rt.timerInterval);
      rt.timerInterval = null;
    }
    rt.timerInterval = setInterval(() => {
      const current = getBrowserRealtimeCallRuntime();
      if (!current) return;
      current.elapsedSec = computeRuntimeElapsedSec(current);
      current.liveStartedAtMs = Date.now();
      this.emitSurface();
    }, 1e3);
  }
  teardownLocal(destroyRuntime) {
    const rt = getBrowserRealtimeCallRuntime();
    if (rt?.connectTimeout) {
      clearTimeout(rt.connectTimeout);
      rt.connectTimeout = null;
    }
    if (destroyRuntime) {
      destroyBrowserRealtimeCallRuntime();
    }
  }
  emitSurface(patch = {}) {
    const base = this.getSurface();
    this.hooks.onSurfaceChange?.({ ...base, ...patch });
  }
};
var BrowserCallRuntime = class {
  constructor(opts = {}) {
    this.localStream = null;
    const createPeerConnection = opts.createPeerConnection || ((config) => new globalThis.RTCPeerConnection(config));
    const getUserMedia = opts.getUserMedia || ((constraints) => {
      const mediaDevices = globalThis?.navigator?.mediaDevices;
      if (!mediaDevices?.getUserMedia) {
        throw new Error("getUserMedia is unavailable in this environment");
      }
      return mediaDevices.getUserMedia(constraints);
    });
    this.peer = createPeerConnection(opts.rtcConfig);
    this.getUserMediaImpl = getUserMedia;
  }
  async startLocalAudio(constraints = { audio: true }) {
    const stream = await this.getUserMediaImpl(constraints);
    this.localStream = stream;
    for (const track of stream.getTracks()) {
      this.peer.addTrack(track, stream);
    }
    return stream;
  }
  async createOffer() {
    const offer = await this.peer.createOffer({
      offerToReceiveAudio: true,
      offerToReceiveVideo: false
    });
    await this.peer.setLocalDescription(offer);
    await waitForIceGatheringComplete(this.peer);
    return offer.sdp || "";
  }
  async acceptAnswer(sdp, type = "answer") {
    await this.peer.setRemoteDescription({ type, sdp });
  }
  setMuted(muted) {
    this.localStream?.getAudioTracks?.().forEach((track) => {
      track.enabled = !muted;
    });
  }
  close() {
    try {
      this.localStream?.getTracks().forEach((track) => track.stop());
      this.peer.close();
    } catch {
    } finally {
      this.localStream = null;
    }
  }
};

// src/voice/stt-tts.ts
function unwrapData2(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  if (r.response && typeof r.response === "object") {
    const response = r.response;
    if (response.responseObject && typeof response.responseObject === "object") {
      return response.responseObject;
    }
  }
  return r;
}
function assertOk(result, fallback) {
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    throw new Error(fail.message || fallback);
  }
}
async function blobToBase64(blob) {
  const mimeType = blob.type || "audio/webm";
  const byteLength = blob.size;
  if (typeof FileReader !== "undefined") {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error || new Error("Failed to read audio blob"));
      reader.onload = () => {
        const dataUrl = String(reader.result || "");
        const comma = dataUrl.indexOf(",");
        const dataBase642 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
        resolve({ dataBase64: dataBase642, byteLength, mimeType });
      };
      reader.readAsDataURL(blob);
    });
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  const dataBase64 = typeof btoa === "function" ? btoa(binary) : Buffer.from(bytes).toString("base64");
  return { dataBase64, byteLength, mimeType };
}
async function listAudioModelsWithDefault(client, modality = "both") {
  const result = await client.send("anx.inference.stt.models.list", { modality });
  assertOk(result, "stt.models.list failed");
  const data = unwrapData2(result);
  const rows = Array.isArray(data.models) ? data.models : [];
  const models = rows.map((row) => {
    const r = row && typeof row === "object" ? row : {};
    const id = String(r.id || r._id || "");
    if (!id) return null;
    const modalityRaw = String(r.modality || "").toLowerCase();
    const m = modalityRaw === "tts" ? "tts" : "stt";
    const modalitiesRaw = Array.isArray(r.modalities) ? r.modalities.map((x) => String(x).toLowerCase()).filter((x) => x === "stt" || x === "tts") : [m];
    const transportRaw = r.modalityTransport != null ? String(r.modalityTransport) : "";
    const modalityTransport = [
      "stt_batch",
      "stt_stream",
      "tts_batch",
      "tts_stream",
      "realtime_duplex"
    ].includes(transportRaw) ? transportRaw : null;
    return {
      id,
      displayName: String(r.displayName || r.externalModelId || id),
      modality: m,
      modalities: modalitiesRaw.length ? modalitiesRaw : [m],
      modalityTransport,
      capabilities: Array.isArray(r.capabilities) ? r.capabilities : [],
      runnable: r.runnable !== false,
      externalModelId: r.externalModelId != null ? String(r.externalModelId) : null,
      dataPolicyBadges: Array.isArray(r.dataPolicyBadges) ? r.dataPolicyBadges : []
    };
  }).filter((x) => Boolean(x)).filter((x) => {
    if (modality === "both") return true;
    return x.modality === modality || x.modalities.includes(modality);
  });
  const defaultModelId = typeof data.defaultModelId === "string" && data.defaultModelId ? data.defaultModelId : null;
  return { models, defaultModelId };
}
async function listAudioModels(client, modality = "both") {
  return (await listAudioModelsWithDefault(client, modality)).models;
}
async function createSttJob(client, input) {
  const encoded = await blobToBase64(input.audio);
  const payload = {
    model: input.model,
    audio: {
      kind: "inline",
      dataBase64: encoded.dataBase64,
      mimeType: encoded.mimeType,
      byteLength: encoded.byteLength
    }
  };
  if (input.language) payload.language = input.language;
  if (input.prompt) payload.prompt = input.prompt;
  const result = await client.send("anx.inference.stt.create", payload);
  assertOk(result, "stt.create failed");
  const data = unwrapData2(result);
  const text = typeof data.text === "string" && data.text.trim() ? data.text.trim() : typeof data.resultText === "string" && data.resultText.trim() ? data.resultText.trim() : null;
  return {
    jobId: String(data.jobId || data.workloadId || data.id || ""),
    workloadId: String(data.workloadId || data.jobId || data.id || ""),
    status: String(data.status || "queued"),
    model: data.model != null ? String(data.model) : null,
    text
  };
}
function pickTranscriptText(data) {
  if (typeof data.text === "string" && data.text.trim()) return data.text.trim();
  if (typeof data.resultText === "string" && data.resultText.trim()) return data.resultText.trim();
  const payload = data.resultPayload && typeof data.resultPayload === "object" ? data.resultPayload : data.result && typeof data.result === "object" ? data.result : null;
  if (payload && typeof payload.text === "string" && payload.text.trim()) {
    return payload.text.trim();
  }
  return null;
}
async function createAndPollStt(client, input, pollOpts) {
  const started = await createSttJob(client, input);
  if (started.text) return started;
  const workloadId = started.workloadId || started.jobId;
  if (!workloadId) {
    return { ...started, error: "STT create returned no workload id" };
  }
  try {
    const done = await pollWorkload(client, workloadId, pollOpts);
    const status = String(done.status || "").toLowerCase();
    const text = pickTranscriptText(done);
    if (status === "failed" || status === "error") {
      const err = typeof done.errorMessage === "string" && done.errorMessage || (typeof done.resultPayload?.error === "string" ? done.resultPayload.error : null) || "Transcription failed";
      return {
        ...started,
        workloadId,
        jobId: workloadId,
        status,
        text,
        error: err
      };
    }
    return {
      ...started,
      workloadId,
      jobId: workloadId,
      status: status || started.status,
      text
    };
  } catch (err) {
    return {
      ...started,
      workloadId,
      jobId: workloadId,
      error: err instanceof Error ? err.message : "STT poll failed"
    };
  }
}
async function createLiveSttSession(client, input = {}) {
  const payload = {};
  if (input.bookId) payload.bookId = input.bookId;
  if (input.modelId) payload.modelId = input.modelId;
  if (input.agentId) payload.agentId = input.agentId;
  if (input.difficultWords?.length) payload.difficultWords = input.difficultWords;
  if (input.language) payload.language = input.language;
  const result = await client.send("anx.inference.stt.live-session.create", payload);
  assertOk(result, "stt.live-session.create failed");
  return unwrapData2(result);
}
function connectLiveSttWebSocket(params) {
  const url = new URL(params.wsUrl);
  url.searchParams.set("token", params.token);
  if (params.modelId) url.searchParams.set("modelId", params.modelId);
  const ws = new WebSocket(url.toString());
  ws.binaryType = "arraybuffer";
  const pending2 = [];
  let readyResolve = () => void 0;
  let readyReject = () => void 0;
  const ready = new Promise((resolve, reject) => {
    readyResolve = resolve;
    readyReject = reject;
  });
  ws.onopen = () => {
    for (const frame of pending2) {
      try {
        ws.send(frame);
      } catch {
      }
    }
    pending2.length = 0;
    readyResolve();
  };
  ws.onmessage = (ev) => {
    try {
      const msg = JSON.parse(
        typeof ev.data === "string" ? ev.data : new TextDecoder().decode(ev.data)
      );
      if (msg.type === "partial" && msg.text) params.onPartial?.(msg.text);
      else if (msg.type === "final" && msg.text) params.onFinal?.(msg.text);
      else if (msg.type === "error" && msg.error) params.onError?.(msg.error);
      else if (msg.type === "closed") params.onClosed?.();
    } catch {
    }
  };
  ws.onerror = () => {
    const err = new Error("WebSocket connection error");
    params.onError?.(err.message);
    readyReject(err);
  };
  ws.onclose = () => params.onClosed?.();
  return {
    send(audioFrame) {
      if (ws.readyState === WebSocket.OPEN) ws.send(audioFrame);
      else pending2.push(audioFrame);
    },
    close() {
      if (ws.readyState === WebSocket.OPEN) {
        try {
          ws.send(JSON.stringify({ type: "close" }));
        } catch {
        }
      }
      try {
        ws.close();
      } catch {
      }
    },
    ready
  };
}
async function getSttJobResult(client, jobId) {
  const result = await client.send("anx.inference.stt.get", { jobId });
  assertOk(result, "stt.get failed");
  const data = unwrapData2(result);
  return {
    jobId: String(data.jobId || data.id || jobId),
    status: String(data.status || "unknown"),
    text: typeof data.text === "string" && data.text.trim() ? data.text.trim() : null,
    model: data.model != null ? String(data.model) : null,
    progressPercent: typeof data.progressPercent === "number" ? data.progressPercent : 0,
    ...typeof data.error === "string" ? { error: data.error } : {}
  };
}
var STT_TERMINAL = /* @__PURE__ */ new Set(["completed", "failed", "cancelled", "canceled"]);
function sttSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    if (!signal) return;
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason instanceof Error ? signal.reason : new Error("STT polling aborted"));
    };
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
async function pollSttJob(client, jobId, opts = {}) {
  const intervalMs = Math.max(250, opts.intervalMs ?? 800);
  const maxAttempts = Math.max(1, opts.maxAttempts ?? 60);
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const result = await getSttJobResult(client, jobId);
    if (STT_TERMINAL.has(result.status)) {
      return result;
    }
    if (attempt < maxAttempts) {
      await sttSleep(intervalMs, opts.signal);
    }
  }
  throw new Error(`Timed out waiting for STT job ${jobId}`);
}
function pickAudioUrl(data) {
  const result = data.result && typeof data.result === "object" ? data.result : null;
  const payload = data.resultPayload && typeof data.resultPayload === "object" ? data.resultPayload : null;
  const inlineB64 = typeof payload?.dataBase64 === "string" && payload.dataBase64 || typeof result?.dataBase64 === "string" && result.dataBase64 || typeof data.dataBase64 === "string" && data.dataBase64 || null;
  const mime = typeof payload?.mimeType === "string" && payload.mimeType || typeof result?.mimeType === "string" && result.mimeType || typeof data.resultMime === "string" && data.resultMime || "audio/mpeg";
  if (inlineB64) {
    return `data:${mime};base64,${inlineB64}`;
  }
  if (typeof data.audioUrl === "string" && data.audioUrl) return data.audioUrl;
  if (typeof data.resultServeUrl === "string" && data.resultServeUrl) return data.resultServeUrl;
  if (result) {
    if (typeof result.audioUrl === "string" && result.audioUrl) return result.audioUrl;
    if (typeof result.resultServeUrl === "string" && result.resultServeUrl) return result.resultServeUrl;
  }
  if (payload) {
    if (typeof payload.audioUrl === "string" && payload.audioUrl) return payload.audioUrl;
    if (typeof payload.resultServeUrl === "string" && payload.resultServeUrl) {
      return payload.resultServeUrl;
    }
  }
  return null;
}
async function resolvePlayableAudioUrl(client, url) {
  if (!url || /^(data|blob):/i.test(url)) return url;
  if (typeof client.fetchAudio !== "function") return url;
  try {
    const playable = await client.fetchAudio(url);
    return playable || url;
  } catch {
    return url;
  }
}
async function createAndPollTts(client, input, pollOpts) {
  const trimmed3 = input.text.trim().slice(0, 4e3);
  if (!trimmed3) {
    return { ok: false, errorMessage: "Nothing to read aloud." };
  }
  const payload = {
    text: trimmed3,
    outputFormat: input.outputFormat || "mp3",
    output: { kind: "inline" }
  };
  if (input.model && input.model !== "default") payload.model = input.model;
  if (input.voice) payload.voice = input.voice;
  if (typeof input.speed === "number") payload.speed = input.speed;
  if (input.voiceSampleRef?.bucketId && input.voiceSampleRef?.objectKey) {
    payload.voiceSampleRef = {
      bucketId: input.voiceSampleRef.bucketId,
      objectKey: input.voiceSampleRef.objectKey
    };
  }
  if (input.voiceSampleTranscript) {
    payload.voiceSampleTranscript = String(input.voiceSampleTranscript).slice(0, 2e3);
  }
  let started;
  try {
    const result = await client.send("anx.inference.tts.create", payload);
    assertOk(result, "tts.create failed");
    started = unwrapData2(result);
  } catch (err) {
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : "TTS create failed"
    };
  }
  const workloadId = String(started.workloadId || started.id || "");
  if (!workloadId) {
    return { ok: false, errorMessage: "TTS create returned no workload id" };
  }
  const immediate = pickAudioUrl(started);
  if (immediate) {
    return { ok: true, audioUrl: await resolvePlayableAudioUrl(client, immediate), workloadId };
  }
  try {
    const done = await pollWorkload(client, workloadId, pollOpts);
    const status = String(done.status || "").toLowerCase();
    if (status === "failed" || status === "error") {
      return {
        ok: false,
        errorMessage: String(
          done.errorMessage || done.resultPayload?.error || "Voice generation failed"
        ),
        workloadId
      };
    }
    if (status === "cancelled" || status === "canceled") {
      return { ok: false, errorMessage: "Voice generation was cancelled.", workloadId };
    }
    const audioUrl = pickAudioUrl(done);
    if (!audioUrl) {
      return {
        ok: false,
        errorMessage: "TTS completed without an audio URL. The partner tts_gen path may not emit audio yet.",
        workloadId
      };
    }
    return { ok: true, audioUrl: await resolvePlayableAudioUrl(client, audioUrl), workloadId };
  } catch (err) {
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : "TTS poll failed",
      workloadId
    };
  }
}
var audioOutputSinkProvider = null;
function setAudioOutputSinkProvider(provider) {
  audioOutputSinkProvider = provider;
}
function resolvePlaybackSinks(opts) {
  const explicit = opts?.sinkIds;
  if (Array.isArray(explicit)) return explicit.filter((id) => Boolean(id));
  const fromProvider = audioOutputSinkProvider?.() ?? null;
  return Array.isArray(fromProvider) ? fromProvider.filter((id) => Boolean(id)) : [];
}
async function applySink(el, deviceId) {
  const setSinkId = el.setSinkId;
  if (typeof setSinkId !== "function") return false;
  try {
    await setSinkId.call(el, deviceId);
    return true;
  } catch {
    return false;
  }
}
function resolveAudioContextCtor() {
  if (typeof globalThis === "undefined") return null;
  const g = globalThis;
  return g.AudioContext || g.webkitAudioContext || null;
}
async function playAudioUrl(audioUrl, opts) {
  if (!audioUrl || typeof audioUrl !== "string") {
    throw new Error("No audio URL to play.");
  }
  const audio = new Audio(audioUrl);
  let ctx = null;
  let notified = false;
  const mirrors = [];
  const notify = (stream) => {
    if (!opts?.onPlaybackStream) return;
    if (!stream && notified && !ctx) {
      opts.onPlaybackStream(null, null);
      return;
    }
    notified = true;
    opts.onPlaybackStream(stream, ctx);
  };
  const endNotify = () => notify(null);
  try {
    const sinks = resolvePlaybackSinks(opts);
    const graphActive = Boolean(resolveAudioContextCtor() && opts?.onPlaybackStream);
    const applied = sinks.filter((id) => id);
    if (applied.length) {
      if (graphActive) {
        for (const id of applied) {
          const mirror = new Audio(audioUrl);
          if (await applySink(mirror, id)) {
            mirrors.push(mirror);
          }
        }
        await applySink(audio, applied[0]);
        void Promise.all(
          mirrors.map(
            (mirror) => mirror.play().catch(() => {
            })
          )
        );
      } else {
        await applySink(audio, applied[0]);
        for (const id of applied.slice(1)) {
          const mirror = new Audio(audioUrl);
          if (await applySink(mirror, id)) {
            mirrors.push(mirror);
            void mirror.play().catch(() => {
            });
          }
        }
      }
    }
    const AudioCtx = resolveAudioContextCtor();
    if (AudioCtx && opts?.onPlaybackStream) {
      ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
        }
      }
      const source = ctx.createMediaElementSource(audio);
      const dest = ctx.createMediaStreamDestination();
      source.connect(dest);
      source.connect(ctx.destination);
      notify(dest.stream);
    }
    await audio.play();
  } catch (err) {
    endNotify();
    const msg = err instanceof Error ? err.message : String(err);
    if (/no supported source|not supported|decode/i.test(msg)) {
      throw new Error(
        "Audio playback failed: the TTS result was not playable inline. Try again or reconfigure voice."
      );
    }
    throw err instanceof Error ? err : new Error(msg || "Audio playback failed");
  }
  audio.addEventListener("ended", () => {
    for (const mirror of mirrors) {
      try {
        mirror.pause();
        mirror.src = "";
      } catch {
      }
    }
    endNotify();
  }, { once: true });
  audio.addEventListener("error", endNotify, { once: true });
  return audio;
}
async function listTtsVoices(client, input) {
  const result = await client.send("anx.inference.tts.voices.list", {
    modelId: input.modelId
  });
  assertOk(result, "tts.voices.list failed");
  const data = unwrapData2(result);
  const voicesRaw = Array.isArray(data.voices) ? data.voices : [];
  const voices = voicesRaw.map((row) => {
    const r = row && typeof row === "object" ? row : {};
    const id = String(r.id || "").trim();
    if (!id) return null;
    return {
      id,
      title: String(r.title || id),
      ...Array.isArray(r.languages) ? { languages: r.languages.map(String) } : {}
    };
  }).filter((x) => Boolean(x));
  const modeRaw = data.voiceSelectMode != null ? String(data.voiceSelectMode) : null;
  const voiceSelectMode = modeRaw === "reference_id" || modeRaw === "name" ? modeRaw : null;
  const sourceRaw = String(data.source || "static");
  const source = sourceRaw === "live" || sourceRaw === "catalog" || sourceRaw === "static" ? sourceRaw : "static";
  return { voices, voiceSelectMode, source };
}
function ttsVoicesForPicker(input) {
  const allowCustom = input.customAllowed !== false;
  let voices = Array.isArray(input.voices) ? [...input.voices] : [];
  if (!voices.length && Array.isArray(input.catalogPreview) && input.catalogPreview.length) {
    voices = [...input.catalogPreview];
  }
  const options = voices.map((v) => ({
    id: v.id,
    title: v.title || v.id
  }));
  const current = String(input.currentVoiceId || "").trim();
  if (current && !options.some((o) => o.id === current)) {
    options.unshift({ id: current, title: `${current} (custom)` });
  }
  return {
    options,
    selectedId: current || (options[0]?.id ?? ""),
    allowCustom
  };
}
async function transcribeOrNull(client, input) {
  if (!client || !input.modelId || !input.audioBlob) {
    return { text: null, jobId: null, usedStt: false };
  }
  const result = await createAndPollStt(
    client,
    {
      model: input.modelId,
      audio: input.audioBlob,
      ...input.language ? { language: input.language } : {}
    },
    { intervalMs: 800, maxAttempts: 60 }
  );
  if (result.error && !result.text) {
    throw new Error(result.error);
  }
  return {
    text: result.text || null,
    jobId: result.jobId || result.workloadId || null,
    workloadId: result.workloadId || result.jobId || null,
    usedStt: true,
    status: result.status
  };
}
async function speakText(client, input) {
  if (!client) {
    return { ok: false, errorMessage: "No command client" };
  }
  if (!input.modelId) {
    return { ok: false, errorMessage: "No TTS model selected" };
  }
  const result = await createAndPollTts(
    client,
    { model: input.modelId, text: input.text, voice: input.voice || void 0 },
    { intervalMs: 1e3, maxAttempts: 60 }
  );
  if (!result.ok) return result;
  try {
    await playAudioUrl(result.audioUrl, {
      onPlaybackStream: input.onPlaybackStream
    });
  } catch (err) {
    return {
      ok: false,
      errorMessage: err instanceof Error ? err.message : "Audio playback failed",
      workloadId: result.workloadId
    };
  }
  return result;
}

// src/voice/speak-turn.ts
function unwrapData3(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function parseVoiceSampleRef(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  const bucketId = typeof r.bucketId === "string" ? r.bucketId.trim() : "";
  const objectKey = typeof r.objectKey === "string" ? r.objectKey.trim() : "";
  if (!bucketId || !objectKey) return null;
  return { bucketId, objectKey };
}
function mapContactTtsView(data, agentId) {
  return {
    agentId: String(data.agentId || agentId),
    virtualAgentId: data.virtualAgentId != null && String(data.virtualAgentId).trim() ? String(data.virtualAgentId) : null,
    isOwner: Boolean(data.isOwner),
    canAdjust: Boolean(data.canAdjust),
    canSetVoiceSample: data.canSetVoiceSample !== false,
    ttsModelId: data.ttsModelId != null ? String(data.ttsModelId) : null,
    ttsVoiceConfigId: data.ttsVoiceConfigId != null ? String(data.ttsVoiceConfigId) : null,
    ttsVoicePreset: data.ttsVoicePreset != null ? String(data.ttsVoicePreset) : null,
    voiceSampleRef: parseVoiceSampleRef(data.voiceSampleRef),
    voiceSampleTranscript: data.voiceSampleTranscript != null ? String(data.voiceSampleTranscript) : null,
    effectiveTtsModelId: data.effectiveTtsModelId != null ? String(data.effectiveTtsModelId) : null,
    effectiveTtsVoiceConfigId: data.effectiveTtsVoiceConfigId != null ? String(data.effectiveTtsVoiceConfigId) : null,
    effectiveVoicePreset: data.effectiveVoicePreset != null ? String(data.effectiveVoicePreset) : null,
    effectiveVoiceSampleRef: parseVoiceSampleRef(data.effectiveVoiceSampleRef),
    effectiveVoiceSampleTranscript: data.effectiveVoiceSampleTranscript != null ? String(data.effectiveVoiceSampleTranscript) : null
  };
}
async function fetchContactTts(client, agentId, virtualAgentId) {
  const result = await client.send("anx.agents.contact-tts.get", {
    agentId,
    ...virtualAgentId ? { virtualAgentId } : {}
  });
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    return null;
  }
  const data = unwrapData3(result);
  if (!data.agentId && !data.effectiveTtsModelId) return null;
  return mapContactTtsView(data, agentId);
}
async function tryFetchContactTts(client, agentId, virtualAgentId) {
  try {
    return await fetchContactTts(client, agentId, virtualAgentId);
  } catch (error) {
    console.warn("anx.chat.speak: contact-tts lookup failed; continuing without override", error);
    return null;
  }
}
async function getContactTts(client, input) {
  return fetchContactTts(client, input.agentId, input.virtualAgentId);
}
function contactTtsNeedsSetup(view) {
  return !view?.effectiveTtsModelId;
}
var SPEAK_NEEDS_SETUP_MESSAGE = "Configure a TTS model to speak replies.";
async function resolveSubscriptionTtsModel(client) {
  try {
    const { defaultModelId } = await listAudioModelsWithDefault(client, "tts");
    return defaultModelId;
  } catch {
    return null;
  }
}
async function probeSpeakSetup(client, input) {
  const contact = input.agentId ? await tryFetchContactTts(client, input.agentId, input.virtualAgentId) : null;
  if (contact?.effectiveTtsModelId) {
    return { ready: true, modelId: contact.effectiveTtsModelId, source: "contact", contact };
  }
  const fallback = input.fallbackModelId?.trim() || null;
  if (fallback) return { ready: true, modelId: fallback, source: "fallback", contact };
  const subscription = await resolveSubscriptionTtsModel(client);
  if (subscription) {
    return { ready: true, modelId: subscription, source: "subscription", contact };
  }
  return { ready: false, modelId: null, source: "none", contact };
}
async function setContactTts(client, input) {
  const payload = {
    agentId: input.agentId,
    ttsModelId: input.ttsModelId
  };
  if (input.ttsVoiceConfigId != null) payload.ttsVoiceConfigId = input.ttsVoiceConfigId;
  if (input.ttsVoicePreset != null) payload.ttsVoicePreset = input.ttsVoicePreset;
  if (input.clearVoiceSample) {
    payload.voiceSampleRef = null;
    payload.voiceSampleTranscript = null;
  } else if (input.voiceSampleRef) {
    payload.voiceSampleRef = input.voiceSampleRef;
    if (input.voiceSampleTranscript != null) {
      payload.voiceSampleTranscript = input.voiceSampleTranscript;
    }
  } else if (input.voiceSampleRef === null) {
    payload.voiceSampleRef = null;
    payload.voiceSampleTranscript = null;
  } else if (input.voiceSampleTranscript != null) {
    payload.voiceSampleTranscript = input.voiceSampleTranscript;
  }
  if (input.virtualAgentId) payload.virtualAgentId = input.virtualAgentId;
  const result = await client.send("anx.agents.contact-tts.set", payload);
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    throw new Error(fail.message || "Failed to save voice settings");
  }
  return mapContactTtsView(unwrapData3(result), input.agentId);
}
async function clearContactTts(client, input) {
  const result = await client.send("anx.agents.contact-tts.clear", {
    agentId: input.agentId,
    ...input.virtualAgentId ? { virtualAgentId: input.virtualAgentId } : {}
  });
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    throw new Error(fail.message || "Failed to clear voice settings");
  }
  return mapContactTtsView(unwrapData3(result), input.agentId);
}
function createSpeakTurnController(opts) {
  let state = {
    phase: "idle",
    errorMessage: null,
    audioUrl: null,
    workloadId: null,
    text: null
  };
  const listeners2 = /* @__PURE__ */ new Set();
  let abort = null;
  let audio = null;
  let disposed = false;
  const emit2 = (patch) => {
    state = { ...state, ...patch };
    listeners2.forEach((l) => l(state));
  };
  const stopAudio = () => {
    if (!audio) return;
    try {
      audio.pause();
      audio.src = "";
    } catch {
    }
    audio = null;
    opts.onPlaybackStream?.(null, null);
  };
  const cancelWorkload = async (workloadId) => {
    if (!workloadId) return;
    try {
      await opts.client.send("anx.inference.workloads.cancel", { workloadId });
    } catch {
    }
  };
  const playUrl = async (url) => {
    stopAudio();
    emit2({ phase: "playing", errorMessage: null, audioUrl: url });
    try {
      const el = opts.onPlaybackStream ? await playAudioUrl(url, { onPlaybackStream: opts.onPlaybackStream }) : await playAudioUrl(url);
      audio = el;
      await new Promise((resolve) => {
        const done = () => {
          el.removeEventListener("ended", done);
          el.removeEventListener("error", done);
          resolve();
        };
        el.addEventListener("ended", done);
        el.addEventListener("error", done);
      });
      if (!disposed && state.phase === "playing") {
        emit2({ phase: "done" });
      }
    } catch (err) {
      emit2({
        phase: "error",
        errorMessage: err instanceof Error ? err.message : "Audio playback failed"
      });
    }
  };
  let cachedContactView;
  async function resolveVoiceSettings() {
    let modelId = opts.fallbackModelId || null;
    const usingFallback = Boolean(modelId);
    let voice = modelId ? opts.fallbackVoiceId || null : null;
    let voiceSampleRef = usingFallback ? opts.fallbackVoiceSampleRef ?? null : null;
    let voiceSampleTranscript = usingFallback ? opts.fallbackVoiceSampleTranscript ?? null : null;
    if (opts.agentId) {
      if (cachedContactView === void 0) {
        cachedContactView = await tryFetchContactTts(
          opts.client,
          opts.agentId,
          opts.virtualAgentId
        );
      }
      const contactView = cachedContactView;
      if (contactView?.effectiveTtsModelId) {
        modelId = contactView.effectiveTtsModelId;
        voice = null;
        voiceSampleRef = null;
        voiceSampleTranscript = null;
      }
      if (contactView?.effectiveVoicePreset) voice = contactView.effectiveVoicePreset;
      if (contactView?.effectiveVoiceSampleRef) {
        voiceSampleRef = contactView.effectiveVoiceSampleRef;
      }
      if (contactView?.effectiveVoiceSampleTranscript) {
        voiceSampleTranscript = contactView.effectiveVoiceSampleTranscript;
      }
    }
    return { modelId, voice, voiceSampleRef, voiceSampleTranscript };
  }
  async function synthesize(text, signal) {
    const trimmed3 = String(text || "").trim();
    if (!trimmed3) return { ok: false, errorMessage: "Nothing to read aloud." };
    const { modelId, voice, voiceSampleRef, voiceSampleTranscript } = await resolveVoiceSettings();
    const result = await createAndPollTts(
      opts.client,
      { model: modelId, text: trimmed3, voice, voiceSampleRef, voiceSampleTranscript },
      { signal, intervalMs: 800, maxAttempts: 60 }
    );
    if (!result.ok) {
      return {
        ok: false,
        errorMessage: result.errorMessage || "Voice generation failed",
        workloadId: result.workloadId
      };
    }
    return { ok: true, audioUrl: result.audioUrl, workloadId: result.workloadId };
  }
  return {
    getState: () => state,
    subscribe(listener) {
      listeners2.add(listener);
      listener(state);
      return () => listeners2.delete(listener);
    },
    async speak(text, speakOpts) {
      if (disposed) return;
      const trimmed3 = String(text || "").trim();
      if (!trimmed3) {
        emit2({ phase: "error", errorMessage: "Nothing to read aloud." });
        return;
      }
      if (!speakOpts?.forceRecreate && state.audioUrl && state.phase === "done" && // Only replay the cached audio for the SAME text. A different chunk must
      // be synthesised, or the queue repeats the previous output.
      state.text === trimmed3) {
        await playUrl(state.audioUrl);
        return;
      }
      if (abort) {
        abort.abort();
        abort = null;
      }
      stopAudio();
      abort = typeof AbortController !== "undefined" ? new AbortController() : null;
      emit2({ phase: "processing", errorMessage: null, workloadId: null, text: trimmed3 });
      const result = await synthesize(trimmed3, abort?.signal);
      if (disposed) return;
      if (!result.ok) {
        emit2({
          phase: result.needsSetup ? "needs_setup" : "error",
          errorMessage: result.errorMessage,
          workloadId: result.workloadId || null
        });
        return;
      }
      emit2({ workloadId: result.workloadId, audioUrl: result.audioUrl });
      await playUrl(result.audioUrl);
    },
    async prepare(text, prepareOpts) {
      if (disposed) return null;
      const result = await synthesize(text, prepareOpts?.signal);
      if (!result.ok) return null;
      return { audioUrl: result.audioUrl, workloadId: result.workloadId };
    },
    async playPrepared(audioUrl) {
      if (disposed) return;
      await playUrl(audioUrl);
    },
    async cancel() {
      if (abort) {
        abort.abort();
        abort = null;
      }
      const workloadId = state.workloadId;
      stopAudio();
      await cancelWorkload(workloadId);
      emit2({ phase: "idle", errorMessage: null, text: null });
    },
    async replay() {
      if (state.audioUrl) {
        await playUrl(state.audioUrl);
        return;
      }
      emit2({ phase: "error", errorMessage: "Nothing to replay yet." });
    },
    dispose() {
      disposed = true;
      if (abort) abort.abort();
      stopAudio();
      state = { ...state, text: null };
      listeners2.clear();
    }
  };
}

// src/voice/api.ts
function assertOk2(result, fallback) {
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    throw new Error(fail.message || fallback);
  }
}
function upsertCall(deps, call) {
  const calls = [...deps.getState().calls.filter((row) => row.callSid !== call.callSid), call];
  deps.setState({ calls });
  deps.patchCurrentPanel({ activeCall: call });
  return call;
}
function patchCall(deps, callSid, patch) {
  const calls = deps.getState().calls.map((call) => call.callSid === callSid ? { ...call, ...patch } : call);
  deps.setState({ calls });
  const next = calls.find((call) => call.callSid === callSid) || null;
  deps.patchCurrentPanel({ activeCall: next });
  return next;
}
function dialInFromChannel(data) {
  const phone = data.phone && typeof data.phone === "object" ? data.phone : {};
  return {
    phoneE164: typeof phone.phoneE164 === "string" ? phone.phoneE164 : null,
    phoneDisplay: typeof phone.friendlyName === "string" ? phone.friendlyName : typeof phone.phoneE164 === "string" ? phone.phoneE164 : null,
    accessCode: typeof data.accessCode === "string" ? data.accessCode : null,
    channelId: typeof data.id === "string" ? data.id : typeof data._id === "string" ? data._id : null,
    resolvedPricing: data.resolvedPricing && typeof data.resolvedPricing === "object" ? data.resolvedPricing : null
  };
}
function createVoiceApi(deps) {
  const session = new BrowserCallSession({
    logger: deps.logger,
    onSurfaceChange: (surface) => {
      deps.hooks?.onVoiceSurfaceChange?.(surface);
      if (surface.callSid) {
        patchCall(deps, surface.callSid, {
          status: surface.status === "live" ? "live" : surface.status === "paused" ? "paused" : surface.status === "connecting" ? "connecting" : surface.status === "error" ? "error" : surface.status === "idle" ? "ended" : "active",
          muted: surface.muted,
          paused: surface.paused,
          elapsedSec: surface.elapsedSec,
          errorMessage: surface.errorMessage
        });
      }
    },
    onTranscript: ({ role, text, dedupeKey }) => {
      const turns = deps.getState().turns;
      if (turns.some((t) => t.id === `voice_${dedupeKey}`)) return;
      deps.syncMessagesFromTurns([
        ...turns,
        {
          id: `voice_${dedupeKey}`,
          role,
          text
        }
      ]);
    },
    onBridgeEvent: async (payload) => {
      const rtCallSid = deps.getState().calls.find(
        (c) => c.status === "live" || c.status === "connecting" || c.status === "paused"
      )?.callSid || null;
      if (!rtCallSid) return;
      try {
        await deps.client.send("anx.agents.voice-channel.event.append", {
          callSid: rtCallSid,
          event: payload.event,
          text: payload.text,
          toolName: payload.toolName,
          toolCallId: payload.toolCallId,
          toolArgs: payload.toolArgs,
          toolResult: payload.toolResult,
          state: payload.state
        });
      } catch (err) {
        deps.logger?.warn?.("[voice] event.append failed", err);
      }
    },
    onError: (message) => {
      deps.hooks?.onError?.(new Error(message));
    },
    onCreditsExhausted: () => {
      const active = deps.getState().calls.find(
        (c) => c.status === "live" || c.status === "connecting" || c.status === "paused"
      ) || null;
      deps.hooks?.onCreditsExhausted?.({
        callSid: active?.callSid ?? null,
        agentId: active?.agentId ?? null
      });
    }
  });
  async function createBrowserCall(agentId, conversationId, roomId) {
    const result = await deps.client.send("anx.agents.voice-channel.browser-call.create", {
      agentId,
      conversationId: conversationId ?? void 0,
      roomId: roomId ?? void 0
    });
    assertOk2(result, "voice-channel.browser-call.create failed");
    const data = deps.unwrapData(result);
    return upsertCall(deps, {
      agentId,
      callSid: String(data.callSid || data.id || ""),
      conversationId: typeof data.conversationId === "string" ? data.conversationId : conversationId ?? null,
      mode: "browser",
      status: "connecting",
      roomId: roomId ?? (typeof data.roomId === "string" ? data.roomId : null)
    });
  }
  async function createRealtimeCall(input) {
    const result = await deps.client.send("anx.inference.realtime.call.create", {
      agentId: input.agentId,
      callSid: input.callSid,
      sdp: input.sdp,
      conversationId: input.conversationId ?? void 0,
      virtualAgentId: input.virtualAgentId ?? void 0,
      pageContext: input.pageContext,
      instructions: input.instructions
    });
    assertOk2(result, "realtime.call.create failed");
    const data = deps.unwrapData(result);
    patchCall(deps, input.callSid, {
      status: "live",
      answerSdp: String(data.answerSdp || data.sdp || ""),
      realtime: data
    });
    return data;
  }
  async function getVoiceChannel(agentId) {
    const result = await deps.client.send("anx.agents.voice-channel.get", { agentId });
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      return null;
    }
    const data = deps.unwrapData(result);
    return Object.keys(data).length ? data : null;
  }
  async function endVoiceCall(input) {
    session.stop();
    const result = await deps.client.send("anx.agents.voice-channel.active-call.end", input);
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      patchCall(deps, input.callSid, { status: "ended" });
      return false;
    }
    patchCall(deps, input.callSid, { status: "ended" });
    return true;
  }
  return {
    session,
    getVoiceSurface() {
      return session.getSurface();
    },
    /**
     * Subscribe to WebRTC remote audio (and optionally receive the current stream).
     * Used by avatar lip-sync; analysis-only — does not replace HTMLAudioElement playback.
     */
    subscribeRemotePlaybackStream(handler) {
      setBrowserRealtimeRemoteStreamHandler(handler);
      return () => {
        if (getBrowserRealtimeRemoteStream() != null) {
        }
        setBrowserRealtimeRemoteStreamHandler(null);
      };
    },
    getRemotePlaybackStream() {
      return getBrowserRealtimeRemoteStream();
    },
    /**
     * Phase 7d — silence/restore the inbound (remote agent) audio without
     * ending the call. A moderator's "disable listening" / "mute" on an agent
     * seat calls this so the local client stops playing that agent immediately.
     */
    setRemoteMuted(muted) {
      applyRemoteMute(getBrowserRealtimeCallRuntime(), muted);
    },
    /** TTS speak-turn with optional lip-sync MediaStream callback. */
    createSpeakTurn(opts) {
      return createSpeakTurnController({
        client: deps.client,
        agentId: opts.agentId,
        virtualAgentId: opts.virtualAgentId,
        fallbackModelId: opts.fallbackModelId,
        fallbackVoiceId: opts.fallbackVoiceId,
        fallbackVoiceSampleRef: opts.fallbackVoiceSampleRef,
        fallbackVoiceSampleTranscript: opts.fallbackVoiceSampleTranscript,
        onPlaybackStream: opts.onPlaybackStream
      });
    },
    probeSpeakSetup(opts) {
      return probeSpeakSetup(deps.client, opts);
    },
    reattachVoice(agentId) {
      return session.reattach(agentId);
    },
    createBrowserCall,
    createRealtimeCall,
    async createLiveSttSession(input = {}) {
      const result = await deps.client.send("anx.inference.stt.live-session.create", input);
      assertOk2(result, "stt.live-session.create failed");
      return deps.unwrapData(result);
    },
    /**
     * Connect to the live STT WebSocket and return a session handle.
     * Prefer `session.endpoints[0]` + `session.token` from createLiveSttSession.
     */
    connectLiveSttWebSocket(params) {
      const url = new URL(params.wsUrl);
      url.searchParams.set("token", params.token);
      const ws = new WebSocket(url.toString());
      ws.binaryType = "arraybuffer";
      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(typeof ev.data === "string" ? ev.data : new TextDecoder().decode(ev.data));
          if (msg.type === "partial" && msg.text) params.onPartial?.(msg.text);
          else if (msg.type === "final" && msg.text) params.onFinal?.(msg.text);
          else if (msg.type === "error" && msg.error) params.onError?.(msg.error);
          else if (msg.type === "closed") params.onClosed?.();
        } catch {
        }
      };
      ws.onerror = () => params.onError?.("WebSocket connection error");
      ws.onclose = () => params.onClosed?.();
      return {
        send(audioFrame) {
          if (ws.readyState === WebSocket.OPEN) ws.send(audioFrame);
        },
        close() {
          if (ws.readyState === WebSocket.OPEN) {
            try {
              ws.send(JSON.stringify({ type: "close" }));
            } catch {
            }
          }
          try {
            ws.close();
          } catch {
          }
        }
      };
    },
    /**
     * Full browser WebRTC path:
     * browser-call.create → getUserMedia → offer → realtime.call.create → acceptAnswer
     */
    async startBrowserCall(input) {
      if (session.isConnected(input.agentId)) {
        session.reattach(input.agentId);
        const existing = deps.getState().calls.find((c) => c.agentId === input.agentId && c.mode === "browser") || null;
        if (existing) return existing;
      }
      const call = await createBrowserCall(input.agentId, input.conversationId, input.roomId ?? null);
      try {
        await session.start({
          agentId: input.agentId,
          callSid: call.callSid,
          conversationId: call.conversationId,
          negotiateAnswer: async (localSdp) => {
            const data = await createRealtimeCall({
              agentId: input.agentId,
              callSid: call.callSid,
              sdp: localSdp,
              conversationId: call.conversationId,
              virtualAgentId: input.virtualAgentId,
              pageContext: input.pageContext,
              instructions: input.instructions
            });
            return {
              answerSdp: String(data.answerSdp || data.sdp || ""),
              postConnectSessionUpdate: data.postConnectSessionUpdate && typeof data.postConnectSessionUpdate === "object" ? data.postConnectSessionUpdate : null
            };
          }
        });
        return patchCall(deps, call.callSid, { status: "live" }) || {
          ...call,
          status: "live"
        };
      } catch (err) {
        patchCall(deps, call.callSid, {
          status: "error",
          errorMessage: err instanceof Error ? err.message : "Browser call failed"
        });
        try {
          await endVoiceCall({ agentId: input.agentId, callSid: call.callSid });
        } catch {
          session.stop();
        }
        throw err;
      }
    },
    async createOutboundCall(input) {
      const result = await deps.client.send("anx.agents.voice-channel.outbound-call.create", {
        agentId: input.agentId,
        conversationId: input.conversationId ?? void 0,
        virtualAgentId: input.virtualAgentId ?? void 0,
        continueConversation: input.continueConversation ?? true
      });
      assertOk2(result, "voice-channel.outbound-call.create failed");
      const data = deps.unwrapData(result);
      return upsertCall(deps, {
        agentId: input.agentId,
        callSid: String(data.callSid || data.id || ""),
        conversationId: typeof data.conversationId === "string" ? data.conversationId : input.conversationId ?? null,
        mode: "outbound",
        status: "ringing",
        toMasked: typeof data.toMasked === "string" ? data.toMasked : typeof data.to === "string" ? data.to : null
      });
    },
    getVoiceChannel,
    async getDialInOptions(agentId, opts = {}) {
      const result = await deps.client.send("anx.agents.voice-channel.dial-in-options.get", {
        agentId,
        country: opts.country ?? void 0,
        virtualAgentId: opts.virtualAgentId ?? void 0
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        return null;
      }
      const data = deps.unwrapData(result);
      return Object.keys(data).length ? data : null;
    },
    async prepareInboundCall(agentId) {
      const options = await (async () => {
        try {
          const result = await deps.client.send("anx.agents.voice-channel.dial-in-options.get", {
            agentId
          });
          if (result && typeof result === "object" && "ok" in result && result.ok === false) {
            return null;
          }
          return deps.unwrapData(result);
        } catch {
          return null;
        }
      })();
      const numbers = Array.isArray(options?.numbers) ? options.numbers : [];
      const first = numbers[0] || null;
      let dialIn = null;
      if (first) {
        dialIn = {
          phoneE164: typeof first.phoneE164 === "string" ? first.phoneE164 : null,
          phoneDisplay: typeof first.friendlyName === "string" ? first.friendlyName : typeof first.phoneE164 === "string" ? first.phoneE164 : null,
          accessCode: typeof options?.accessCode === "string" ? options.accessCode : typeof first.accessCode === "string" ? first.accessCode : typeof first.routingCode === "string" ? first.routingCode : null,
          channelId: null,
          resolvedPricing: options?.telephonyPricing && typeof options.telephonyPricing === "object" ? options.telephonyPricing : null
        };
      } else {
        const channel = await getVoiceChannel(agentId);
        dialIn = channel ? dialInFromChannel(channel) : null;
      }
      return upsertCall(deps, {
        agentId,
        callSid: `inbound-wait-${agentId}`,
        conversationId: deps.getState().conversationId,
        mode: "inbound",
        status: "waiting_inbound",
        dialIn
      });
    },
    async getActiveVoiceCall(agentId, virtualAgentId) {
      const result = await deps.client.send("anx.agents.voice-channel.active-call.get", {
        agentId,
        virtualAgentId: virtualAgentId ?? void 0
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        return null;
      }
      const data = deps.unwrapData(result);
      return Object.keys(data).length ? data : null;
    },
    async appendVoiceEvent(payload) {
      const result = await deps.client.send("anx.agents.voice-channel.event.append", payload);
      assertOk2(result, "voice-channel.event.append failed");
      return deps.unwrapData(result);
    },
    async injectCallText(input) {
      const result = await deps.client.send("anx.agents.voice-channel.active-call.inject-text", {
        agentId: input.agentId,
        callSid: input.callSid,
        text: input.text,
        conversationId: input.conversationId ?? void 0
      });
      assertOk2(result, "active-call.inject-text failed");
      return deps.unwrapData(result);
    },
    endVoiceCall,
    endCall: endVoiceCall,
    toggleMute() {
      return session.toggleMute();
    },
    pauseCall() {
      session.pause();
    },
    resumeCall() {
      session.resume();
    },
    pauseOrResumeCall() {
      session.pauseOrResume();
    },
    /** Host passes region billing balance; ends call when available <= 0 (no sidecar SCA). */
    signalBillingCredits(availableCents) {
      session.signalCreditsAvailable(availableCents);
    }
  };
}

// src/voice/stt-models-picker.ts
function lowerCaps(model) {
  return Array.isArray(model?.capabilities) ? model.capabilities.map((c) => String(c).toLowerCase()) : [];
}
function categoryOf(model) {
  return String(model?.category || "").toLowerCase();
}
function modelHasSttCapability(model) {
  if (!model || typeof model !== "object") return false;
  const category = categoryOf(model);
  const caps = lowerCaps(model);
  return category === "stt" || category.includes("speech_to_text") || caps.some(
    (cap) => cap === "stt" || cap === "stt_stream" || cap === "transcribe" || cap.includes("speech_to_text") || cap.includes("stt") && !cap.includes("tts")
  );
}
function modelSupportsSttStream(model) {
  if (!modelHasSttCapability(model)) return false;
  const caps = lowerCaps(model);
  const transport = String(model?.modalityTransport || "").toLowerCase();
  return caps.includes("stt_stream") || transport === "stt_stream" || transport === "realtime_duplex";
}
function filterSttModelsForPicker(models) {
  return (Array.isArray(models) ? models : []).filter(modelHasSttCapability);
}
function findSttModel(models, modelId) {
  const id = String(modelId || "").trim();
  if (!id) return null;
  return filterSttModelsForPicker(models).find(
    (m) => m && (m.id === id || m.modelRef === id)
  ) || null;
}

// src/voice/voice-mode.ts
var DEFAULT_VOICE_MODE = {
  layout: "avatar",
  splitRatio: 0.5,
  active: false
};
function createVoiceModeState(initial) {
  let state = { ...DEFAULT_VOICE_MODE, ...initial };
  const listeners2 = /* @__PURE__ */ new Set();
  return {
    get: () => state,
    set: (patch) => {
      state = { ...state, ...patch };
      listeners2.forEach((l) => l(state));
    },
    subscribe: (listener) => {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    }
  };
}

// src/voice/dictation-outcome.ts
var MIN_CAPTURE_MS = 300;
function dictationFailureMessage(code) {
  switch (code) {
    case "mic-denied":
      return "Microphone access is blocked. Allow it for this device, then hold to talk again.";
    case "mic-missing":
      return "No microphone was found. Connect one and hold to talk again.";
    case "mic-unavailable":
      return "This device cannot record audio.";
    case "too-short":
      return "That press was too short. Hold the mic button while you speak, then release.";
    case "no-audio":
      return "Nothing was recorded. Hold the mic button while you speak.";
    case "no-transcript":
      return "No speech was recognised. Try again and speak clearly.";
    case "no-speech-model":
      return "No speech model is available on this subscription. Choose one in Chat options, or switch dictation to the phone microphone.";
    case "speech-unavailable":
      return "Speech recognition is not available on this device. Choose a speech model in Chat options.";
    case "network":
      return "Speech recognition could not reach the speech service. Check your connection, or choose a speech model in Chat options.";
    case "transcription-failed":
      return "The speech service could not transcribe the recording. Try again in a moment.";
  }
}
var DictationFailure = class extends Error {
  /**
   * `message` overrides the canned copy — used when the host already computed a
   * more specific hint (e.g. the dictation note explaining which rail is missing).
   */
  constructor(code, options = {}) {
    super(options.message?.trim() || dictationFailureMessage(code));
    this.name = "DictationFailure";
    this.code = code;
  }
};
function transcriptionFailureCode(error) {
  const detail = error instanceof Error ? error.message : String(error ?? "");
  if (/unreachable|could not be reached|network|timeout|timed out|econn|socket|50[0-9]\b/i.test(
    detail
  )) {
    return "network";
  }
  return "transcription-failed";
}
function transcriptionFailureMessage(error) {
  return dictationFailureMessage(transcriptionFailureCode(error));
}
function micFailureCode(error) {
  const name = error && typeof error === "object" && "name" in error ? String(error.name || "") : "";
  if (name === "NotAllowedError" || name === "SecurityError") return "mic-denied";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "mic-missing";
  return "mic-unavailable";
}
function micFailureMessage(error) {
  return dictationFailureMessage(micFailureCode(error));
}
function recognitionFailureCode(error) {
  const raw = String(error || "").trim().toLowerCase();
  if (!raw) return "no-transcript";
  if (raw.includes("network")) return "network";
  if (raw.includes("service-not-allowed") || raw.includes("not-allowed")) return "mic-denied";
  if (raw.includes("audio-capture")) return "mic-missing";
  if (raw.includes("no-speech")) return "no-transcript";
  return "transcription-failed";
}
function decideDictationCapture(input) {
  const live = input.liveText.trim();
  if (live) return { action: "insert", text: live, source: "live" };
  const fail = (code) => ({
    action: "fail",
    code,
    message: dictationFailureMessage(code)
  });
  if (input.rail === "phone") {
    return fail(recognitionFailureCode(input.recognitionError));
  }
  if (input.blobBytes <= 0) {
    return fail(input.captureMs < MIN_CAPTURE_MS ? "too-short" : "no-audio");
  }
  if (input.rail === "direct") return { action: "send-audio" };
  if (!input.hasSpeechModel) return fail("no-speech-model");
  return { action: "transcribe" };
}

// src/voice/wake.ts
function normalizeConfig(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.enabled !== true) return null;
  return { ...raw, enabled: true };
}
function createWakeController(deps) {
  let config = normalizeConfig(deps.config);
  let engine = deps.engine ?? null;
  let optedIn = false;
  let state = "off";
  let armed = false;
  let message = null;
  let disposed = false;
  const listeners2 = /* @__PURE__ */ new Set();
  const isUnlocked = deps.isUnlocked ?? (() => true);
  const isSurfaceOpen = deps.isSurfaceOpen ?? (() => true);
  function snapshot() {
    const status = engine?.getStatus();
    const detecting = Boolean(status?.detecting) && armed;
    return {
      state,
      listening: state === "wake_listening" && detecting,
      micActive: state === "wake_listening" && detecting,
      optedIn,
      phrase: config?.phrase ?? null,
      message,
      surface: deps.surface
    };
  }
  function emit2() {
    const snap = snapshot();
    deps.onStateChange?.(snap);
    listeners2.forEach((l) => l(snap));
  }
  function setState(next, nextMessage = null) {
    if (state === next && message === nextMessage) return;
    state = next;
    message = nextMessage;
    emit2();
  }
  function gatesOpen() {
    if (!config?.enabled) return false;
    if (config.requireUnlocked && !isUnlocked()) return false;
    if (config.surfaces && !config.surfaces.includes(deps.surface)) return false;
    if (!isSurfaceOpen()) return false;
    return true;
  }
  async function arm() {
    if (disposed || !optedIn) return false;
    if (!engine) {
      setState("unavailable", "Wake word is not available on this surface.");
      return false;
    }
    if (!gatesOpen()) {
      setState(state === "off" ? "off" : "suspended");
      return false;
    }
    if (!armed) {
      await engine.load(config, deps.fetchArtifact ?? void 0);
      await engine.start((detection) => handleWake(detection));
      armed = true;
    }
    const status = engine.getStatus();
    if (status.detecting) {
      setState("wake_listening");
      return true;
    }
    setState(
      status.status === "unavailable" ? "unavailable" : "off",
      status.message ?? (engine.available === false ? "Wake word is unavailable." : null)
    );
    return false;
  }
  function disarm() {
    if (!armed) return;
    try {
      engine?.stop();
    } catch {
    }
    armed = false;
  }
  function handleWake(detection) {
    disarm();
    setState("opening");
    try {
      void Promise.resolve(
        deps.openVoiceSession({
          reason: "wake_word",
          detection,
          surface: deps.surface,
          authenticated: false
        })
      ).catch(() => {
        if (optedIn) void arm();
      });
    } catch {
      if (optedIn) void arm();
    }
  }
  return {
    getState() {
      return snapshot();
    },
    subscribe(listener) {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    },
    /** Install / replace the agent-level wake config (from the presence payload). */
    configure(next, nextEngine) {
      config = normalizeConfig(next);
      if (nextEngine !== void 0) {
        disarm();
        engine = nextEngine;
      }
      if (!config?.enabled) {
        optedIn = false;
        disarm();
        setState("off");
        return;
      }
      if (optedIn) {
        disarm();
        void arm();
      } else {
        setState(state === "off" ? "off" : "off");
      }
      emit2();
    },
    /** User opts in to wake listening (portal/app toggle). */
    async optIn() {
      if (disposed) return false;
      if (!config?.enabled) {
        setState("off", "Wake word is disabled for this agent.");
        return false;
      }
      optedIn = true;
      return arm();
    },
    optOut() {
      optedIn = false;
      disarm();
      setState("off");
    },
    /** Re-arm after the surface reopens / app unlocks. */
    async refresh() {
      if (!optedIn) return false;
      return arm();
    },
    /** Voice session started; pause listening while it runs. */
    suspendForSession() {
      disarm();
      setState(optedIn && gatesOpen() ? "active" : "suspended");
    },
    /** Voice session ended; re-arm if the user is still opted in. */
    async resumeAfterSession() {
      if (!optedIn) return false;
      return arm();
    },
    /** Surface hidden or app locked: gate off without losing the opt-in. */
    suspend() {
      disarm();
      setState(optedIn ? "suspended" : "off");
    },
    dispose() {
      disposed = true;
      disarm();
      try {
        engine?.dispose();
      } catch {
      }
      listeners2.clear();
      setState("off");
    }
  };
}

// src/voice/voice-activity-store.ts
var CHANNEL_NAME = "anx-voice-activity";
var STORAGE_PREFIX = "anx-voice-auto:";
var SPOKEN_KEY = "anx-voice-spoken-v1";
var LOCAL_USER_KEY = "anx-voice-local-user-v1";
var LAST_ACTIVITY_KEY = "anx-voice-last-activity-v1";
var VOICE_MEMORY_TTL_MS = 24 * 60 * 60 * 1e3;
function hashContent(text) {
  const trimmed3 = String(text || "").trim();
  let hash = 5381;
  for (let i = 0; i < trimmed3.length; i += 1) {
    hash = (hash << 5) + hash + trimmed3.charCodeAt(i) | 0;
  }
  return `${trimmed3.length}:${hash}`;
}
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}
function emptyState(conversationId) {
  return {
    conversationId,
    autoVoice: false,
    speaking: false,
    source: null,
    agentId: null,
    turnId: null,
    text: null,
    audioUrl: null,
    chunk: null
  };
}
function readPersistedAutoVoice(conversationId) {
  try {
    return localStorage.getItem(`${STORAGE_PREFIX}${conversationId}`) === "1";
  } catch {
    return false;
  }
}
function writePersistedAutoVoice(conversationId, enabled) {
  try {
    if (enabled) localStorage.setItem(`${STORAGE_PREFIX}${conversationId}`, "1");
    else localStorage.removeItem(`${STORAGE_PREFIX}${conversationId}`);
  } catch {
  }
}
var VoiceActivityStore = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
    this.states = /* @__PURE__ */ new Map();
    /** `conversationId:contentKey` → expiry epoch ms of utterances already spoken. */
    this.spoken = /* @__PURE__ */ new Map();
    /** `conversationId:contentKey` → expiry epoch ms of user turns sent here. */
    this.localUserTurns = /* @__PURE__ */ new Map();
    /** Last local chat activity (epoch ms), for the idle standby rail. */
    this.lastLocalActivityAt = null;
    this.channel = null;
    /** `storage`-event fallback for cross-window sync (see constructor). */
    this.storageListener = null;
    this.spoken = new Map(Object.entries(readJson(SPOKEN_KEY, {})));
    this.localUserTurns = new Map(
      Object.entries(readJson(LOCAL_USER_KEY, {}))
    );
    const lastActivity = readJson(LAST_ACTIVITY_KEY, null);
    this.lastLocalActivityAt = typeof lastActivity === "number" ? lastActivity : null;
    if (typeof BroadcastChannel !== "undefined") {
      try {
        this.channel = new BroadcastChannel(CHANNEL_NAME);
        this.channel.onmessage = (event) => {
          const data = event.data;
          if (data && typeof data.type === "string" && typeof data.conversationId === "string") {
            this.apply(data, false);
          }
        };
      } catch {
        this.channel = null;
      }
    }
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      const listener = (event) => {
        if (!event.key || !event.key.startsWith(STORAGE_PREFIX)) return;
        const conversationId = event.key.slice(STORAGE_PREFIX.length);
        if (!conversationId) return;
        this.apply(
          { type: "auto-voice-toggle", conversationId, enabled: event.newValue === "1" },
          false
        );
      };
      window.addEventListener("storage", listener);
      this.storageListener = listener;
    }
  }
  /** Subscribe to every event. Returns an unsubscribe function. */
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  /** Current state for a conversation (auto-voice read lazily from storage). */
  getState(conversationId) {
    const existing = this.states.get(conversationId);
    if (existing) return existing;
    const state = {
      ...emptyState(conversationId),
      autoVoice: readPersistedAutoVoice(conversationId)
    };
    this.states.set(conversationId, state);
    return state;
  }
  /** Emit an event locally and mirror it to sibling windows when possible. */
  emit(event) {
    this.apply(event, true);
  }
  /** Toggle auto-voice for a conversation. */
  setAutoVoice(conversationId, enabled) {
    this.emit({ type: "auto-voice-toggle", conversationId, enabled });
  }
  /** Report that an agent started speaking. */
  speakingStart(conversationId, turnId, text, opts = {}) {
    this.emit({
      type: "speaking-start",
      conversationId,
      turnId,
      text,
      agentId: opts.agentId ?? null,
      source: opts.source ?? "auto",
      chunk: opts.chunk ?? null,
      audioUrl: opts.audioUrl ?? null
    });
  }
  /**
   * Report that speaking stopped. When `source` is supplied, a stop from a rail
   * that does not own the current utterance is ignored, so the auto rail ending
   * cannot clear a manual utterance (and vice versa).
   */
  speakingEnd(conversationId, opts = {}) {
    this.emit({ type: "speaking-end", conversationId, source: opts.source });
  }
  /** Report the chunk currently being played (or null when none). */
  chunkProgress(conversationId, chunk, audioUrl) {
    this.emit({ type: "chunk-progress", conversationId, chunk, audioUrl });
  }
  /** Ask the owning surface to cancel playback. */
  cancelSpeech(conversationId, opts = {}) {
    this.emit({ type: "cancel-speech", conversationId, source: opts.source });
  }
  /**
   * Whether this exact utterance was already spoken in the conversation.
   *
   * A history reload can hand the same reply back under a fresh turn id, so an
   * id-only guard would replay it. The content fingerprint lets the guard
   * survive id churn, and the fingerprint is persisted (expiring) so a reload or
   * a second window does not replay either.
   */
  isSpoken(conversationId, contentKey) {
    const key = `${conversationId}:${contentKey}`;
    const inMemory = this.spoken.get(key);
    const expiresAt = inMemory ?? readJson(SPOKEN_KEY, {})[key];
    if (expiresAt == null) return false;
    if (expiresAt <= Date.now()) {
      this.spoken.delete(key);
      return false;
    }
    if (inMemory == null) this.spoken.set(key, expiresAt);
    return true;
  }
  /** Remember that an utterance was spoken (see {@link isSpoken}). */
  markSpoken(conversationId, contentKey) {
    this.spoken.set(`${conversationId}:${contentKey}`, Date.now() + VOICE_MEMORY_TTL_MS);
    this.persistSpoken();
  }
  /**
   * Remember a user turn this client sent. A reply whose preceding user turn is
   * NOT in this set was sent from another client (portal, another device), so
   * this client must not autoplay it.
   */
  markLocalUserTurn(conversationId, contentKey) {
    this.localUserTurns.set(
      `${conversationId}:${contentKey}`,
      Date.now() + VOICE_MEMORY_TTL_MS
    );
    this.persistLocalUserTurns();
  }
  /** Whether this client sent the user turn (see {@link markLocalUserTurn}). */
  isLocalUserTurn(conversationId, contentKey) {
    const key = `${conversationId}:${contentKey}`;
    const inMemory = this.localUserTurns.get(key);
    const expiresAt = inMemory ?? readJson(LOCAL_USER_KEY, {})[key];
    if (expiresAt == null) return false;
    if (expiresAt <= Date.now()) {
      this.localUserTurns.delete(key);
      return false;
    }
    if (inMemory == null) this.localUserTurns.set(key, expiresAt);
    return true;
  }
  /** Record local chat activity (a user send or a reply in this client). */
  noteLocalActivity(at = Date.now()) {
    this.lastLocalActivityAt = at;
    writeJson(LAST_ACTIVITY_KEY, at);
  }
  /** Last local chat activity (epoch ms), or null when never seen. */
  getLastLocalActivityAt() {
    return this.lastLocalActivityAt;
  }
  /**
   * Whether auto-voice is in standby: no local chat activity for `timeoutMs`.
   * Remote messages/notifications deliberately do not reset this.
   */
  isStandby(timeoutMs, now = Date.now()) {
    if (this.lastLocalActivityAt == null) return false;
    return now - this.lastLocalActivityAt >= timeoutMs;
  }
  /** Drop all in-memory state (identity switch / sign-out). */
  reset() {
    this.states.clear();
    this.spoken.clear();
    this.localUserTurns.clear();
    this.lastLocalActivityAt = null;
    try {
      localStorage.removeItem(SPOKEN_KEY);
      localStorage.removeItem(LOCAL_USER_KEY);
      localStorage.removeItem(LAST_ACTIVITY_KEY);
    } catch {
    }
  }
  /** Close the cross-window channel (tests / teardown). */
  close() {
    try {
      this.channel?.close();
    } catch {
    }
    this.channel = null;
    if (this.storageListener && typeof window !== "undefined" && typeof window.removeEventListener === "function") {
      window.removeEventListener("storage", this.storageListener);
    }
    this.storageListener = null;
    this.listeners.clear();
    this.states.clear();
    this.spoken.clear();
    this.localUserTurns.clear();
  }
  persistSpoken() {
    const now = Date.now();
    const out = {};
    for (const [key, expiresAt] of this.spoken) {
      if (expiresAt > now) out[key] = expiresAt;
    }
    this.spoken = new Map(Object.entries(out));
    writeJson(SPOKEN_KEY, out);
  }
  persistLocalUserTurns() {
    const now = Date.now();
    const out = {};
    for (const [key, expiresAt] of this.localUserTurns) {
      if (expiresAt > now) out[key] = expiresAt;
    }
    this.localUserTurns = new Map(Object.entries(out));
    writeJson(LOCAL_USER_KEY, out);
  }
  apply(event, broadcast) {
    const state = { ...this.getState(event.conversationId) };
    switch (event.type) {
      case "auto-voice-toggle":
        state.autoVoice = event.enabled;
        writePersistedAutoVoice(event.conversationId, event.enabled);
        break;
      case "speaking-start":
        state.speaking = true;
        state.source = event.source ?? "auto";
        state.agentId = event.agentId ?? null;
        state.turnId = event.turnId;
        state.text = event.text;
        state.chunk = event.chunk ?? null;
        state.audioUrl = event.audioUrl ?? null;
        break;
      case "chunk-progress":
        state.chunk = event.chunk;
        if (event.audioUrl !== void 0) state.audioUrl = event.audioUrl;
        break;
      case "speaking-end":
      case "cancel-speech":
        if (event.source && state.source && event.source !== state.source) break;
        state.speaking = false;
        state.source = null;
        state.agentId = null;
        state.turnId = null;
        state.text = null;
        state.audioUrl = null;
        state.chunk = null;
        break;
    }
    this.states.set(event.conversationId, state);
    this.listeners.forEach((listener) => {
      try {
        listener(event);
      } catch {
      }
    });
    if (broadcast && this.channel) {
      try {
        this.channel.postMessage(event);
      } catch {
      }
    }
  }
};
var voiceActivityStore = new VoiceActivityStore();

// src/voice/streaming-speech.ts
var TERMINATORS = [". ", "! ", "? ", "\u2026 ", ".\n", "!\n", "?\n", "\u2026\n"];
var END_TERMINATORS = [".", "!", "?", "\u2026"];
function lastSentenceBoundary(text, streaming) {
  let boundary = 0;
  for (const terminator of TERMINATORS) {
    const index = text.lastIndexOf(terminator);
    if (index >= 0) {
      const end = index + terminator.length;
      if (end > boundary) boundary = end;
    }
  }
  if (!streaming) return text.length;
  const trimmed3 = text.replace(/\s+$/, "");
  for (const terminator of END_TERMINATORS) {
    if (!trimmed3.endsWith(terminator)) continue;
    const end = trimmed3.length;
    if (terminator === "." && /\d$/.test(trimmed3.slice(0, end - 1))) continue;
    if (end > boundary) boundary = end;
  }
  return boundary;
}

// src/voice/speech-chunker.ts
function isTableLine(line) {
  const trimmed3 = line.trim();
  if (!trimmed3) return false;
  return trimmed3.startsWith("|") && trimmed3.endsWith("|");
}
function isFence(line) {
  return /^\s*(```|~~~)/.test(line);
}
function classifyChunk(text, from, to) {
  const body = text.slice(from, to).trim();
  const lines = body.split("\n").filter((line) => line.trim());
  const tableLines = lines.filter(isTableLine).length;
  if (lines.length > 0 && tableLines === lines.length) {
    return { text: body, from, to, kind: "table", skip: true };
  }
  if (lines.some(isFence)) {
    return { text: body, from, to, kind: "code", skip: true };
  }
  if (lines.length === 1 && /^\s*#{1,6}\s/.test(lines[0])) {
    return { text: body, from, to, kind: "heading", skip: false };
  }
  if (lines.length > 0 && lines.every((line) => /^\s*([-*+]|\d+[.)])\s/.test(line))) {
    return { text: body, from, to, kind: "list", skip: false };
  }
  return { text: body, from, to, kind: "paragraph", skip: false };
}
function applyRules(chunk, rules) {
  for (const rule of rules) {
    try {
      if (rule.skip?.(chunk)) return { ...chunk, skip: true };
    } catch {
    }
  }
  return chunk;
}
function splitSpeechChunks(text, config = { rules: [] }) {
  const chunks = [];
  const push = (from, to) => {
    if (to <= from) return;
    const chunk = applyRules(classifyChunk(text, from, to), config.rules);
    if (chunk.text.trim()) chunks.push(chunk);
  };
  let cursor = 0;
  while (cursor < text.length) {
    const paragraphEnd = text.indexOf("\n\n", cursor);
    const end = paragraphEnd >= 0 ? paragraphEnd + 2 : text.length;
    if (end - cursor > 600) {
      let sentenceCursor = cursor;
      while (sentenceCursor < end) {
        const boundary = lastSentenceBoundary(text.slice(sentenceCursor, end), false);
        const next = boundary > 0 ? sentenceCursor + boundary : end;
        push(sentenceCursor, next);
        sentenceCursor = next;
      }
    } else {
      push(cursor, end);
    }
    cursor = end;
  }
  return chunks;
}
function nextSpeechChunk(text, spokenChars, streaming, config = {
  enabled: true,
  rules: [],
  minChunkChars: 160
}) {
  if (!config.enabled) {
    const boundary2 = lastSentenceBoundary(text, streaming);
    if (boundary2 <= spokenChars) return null;
    const chunk2 = applyRules(
      classifyChunk(text, spokenChars, boundary2),
      config.rules
    );
    return chunk2.text.trim() ? chunk2 : null;
  }
  const rest = text.slice(spokenChars);
  if (!rest.trim()) return null;
  if (!streaming) {
    const [first] = splitSpeechChunks(rest, config);
    if (!first) return null;
    return { ...first, from: spokenChars + first.from, to: spokenChars + first.to };
  }
  const paragraphEnd = rest.indexOf("\n\n");
  if (paragraphEnd >= 0) {
    const to2 = spokenChars + paragraphEnd + 2;
    const chunk2 = applyRules(classifyChunk(text, spokenChars, to2), config.rules);
    return chunk2.text.trim() ? chunk2 : null;
  }
  const boundary = lastSentenceBoundary(rest, true);
  if (boundary <= 0) return null;
  if (boundary < Math.max(1, config.minChunkChars)) return null;
  const to = spokenChars + boundary;
  const chunk = applyRules(classifyChunk(text, spokenChars, to), config.rules);
  return chunk.text.trim() ? chunk : null;
}
var DEFAULT_SPEECH_CHUNKING_CONFIG = {
  enabled: true,
  parallel: true,
  rules: [],
  highlight: true,
  minChunkChars: 160
};

// src/tools/upload-attachment.ts
var UploadCommandError = class extends Error {
  constructor(command, message, code) {
    super(message || `${command} failed`);
    this.name = "UploadCommandError";
    this.command = command;
    this.code = code;
  }
};
function unwrapData4(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function failInfo(result) {
  if (!result || typeof result !== "object") return null;
  const r = result;
  if (r.ok === false) {
    const nested = r.error || r.errorObjects?.[0] || r.response?.errorObjects?.[0];
    return {
      code: nested?.code,
      message: r.message || nested?.message
    };
  }
  if ("responseCode" in r) {
    const code = Number(r.responseCode);
    if (Number.isFinite(code) && code !== 200) {
      const nested = r.errorObjects?.[0] || r.error;
      return { code: nested?.code, message: nested?.message || `${code}` };
    }
  }
  return null;
}
function assertCommandOk(result, command) {
  const fail = failInfo(result);
  if (fail) {
    throw new UploadCommandError(
      command,
      fail.message || `${command} failed`,
      fail.code
    );
  }
  return unwrapData4(result);
}
function advertisedPresignPut(init) {
  const v = init.presignPut;
  if (v === true || v === "true") return true;
  if (v === false || v === "false") return false;
  return void 0;
}
function errorCode(err) {
  if (!err || typeof err !== "object" || !("code" in err)) return "";
  return String(err.code || "");
}
function isPresignUnsupported(err) {
  const code = errorCode(err);
  const msg = err instanceof Error ? err.message : String(err);
  return code === "STORAGE_CAPABILITY_UNSUPPORTED" || /presignPut|does not support ['"]?presignPut/i.test(msg);
}
function presignBlockedForApp(err) {
  const code = errorCode(err);
  const msg = err instanceof Error ? err.message : String(err);
  return code === "APP_ACCESS_FORBIDDEN" || /not available to app identities/i.test(msg);
}
async function bodyToBase64(body) {
  if (typeof body === "string") {
    if (typeof Buffer !== "undefined") return Buffer.from(body, "utf8").toString("base64");
    return btoa(body);
  }
  let bytes;
  if (body instanceof Uint8Array) {
    bytes = body;
  } else if (typeof ArrayBuffer !== "undefined" && body instanceof ArrayBuffer) {
    bytes = new Uint8Array(body);
  } else if (typeof Blob !== "undefined" && typeof body.arrayBuffer === "function") {
    bytes = new Uint8Array(await body.arrayBuffer());
  } else {
    throw new Error("uploadAttachment: unsupported file body");
  }
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  let binary = "";
  const chunk = 32768;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}
function conversationAttachmentDescriptor(fileId, opts) {
  return {
    kind: "entity",
    entityType: "conversation_attachment",
    ref: fileId,
    ...opts?.mimeType ? { mimeType: opts.mimeType } : {},
    ...opts?.filename ? { filename: opts.filename } : {}
  };
}
async function linkConversationWorkspaceItem(client, args) {
  const conversationId = args.conversationId ? String(args.conversationId).trim() : "";
  const workspaceId = args.workspaceId ? String(args.workspaceId).trim() : "";
  const fileId = String(args.fileId || "").trim();
  if (!fileId || !conversationId && !workspaceId) return;
  assertCommandOk(
    await client.send("anx.workspace.items.add", {
      ...workspaceId ? { workspaceId } : {},
      ...conversationId ? { conversationId } : {},
      fileId,
      source: args.source || "conversation_media",
      ...args.label ? { label: args.label } : {},
      ...args.mimeType ? { mimeType: args.mimeType } : {}
    }),
    "anx.workspace.items.add"
  );
}
async function linkConversationAttachments(client, args) {
  const conversationId = args.conversationId ? String(args.conversationId).trim() : "";
  if (!conversationId || !args.attachments?.length) return;
  for (const attachment of args.attachments) {
    if (attachment.kind !== "entity" || attachment.entityType !== "conversation_attachment") {
      continue;
    }
    const fileId = String(attachment.ref || "").trim();
    if (!fileId) continue;
    try {
      await linkConversationWorkspaceItem(client, {
        conversationId,
        fileId,
        source: "conversation_media",
        label: attachment.filename,
        mimeType: attachment.mimeType
      });
    } catch (err) {
      if (args.onError) args.onError({ fileId, err });
      else throw err;
    }
  }
}
function isUploadAbortError(err) {
  if (!err || typeof err !== "object") return false;
  const name = String(err.name || "");
  const code = String(err.code || "");
  return name === "AbortError" || code === "ABORT_ERR";
}
function throwIfAborted(signal) {
  if (signal?.aborted) {
    const err = new Error("Upload cancelled");
    err.name = "AbortError";
    throw err;
  }
}
function reportProgress(onProgress, fraction, stage) {
  if (typeof onProgress !== "function") return;
  onProgress({ fraction: Math.max(0, Math.min(1, fraction)), stage });
}
function putWithXhr(url, body, args) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", args.contentType);
    xhr.upload.onprogress = (ev) => {
      if (!ev.lengthComputable) return;
      reportProgress(args.onProgress, 0.15 + 0.7 * (ev.loaded / ev.total), "put");
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve();
      else reject(new Error(`Presigned upload failed (HTTP ${xhr.status})`));
    };
    xhr.onerror = () => reject(new Error("Presigned upload failed (network)"));
    xhr.onabort = () => {
      const err = new Error("Upload cancelled");
      err.name = "AbortError";
      reject(err);
    };
    const onAbort = () => xhr.abort();
    if (args.signal) {
      if (args.signal.aborted) {
        onAbort();
        return;
      }
      args.signal.addEventListener("abort", onAbort, { once: true });
    }
    xhr.send(body);
  });
}
async function putObjectBytes(url, body, args) {
  const canXhr = typeof XMLHttpRequest !== "undefined" && typeof args.onProgress === "function";
  if (canXhr) {
    await putWithXhr(url, body, args);
    return;
  }
  const putHttp = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": args.contentType },
    body,
    signal: args.signal
  });
  if (!putHttp.ok) {
    throw new Error(`Presigned upload failed (HTTP ${putHttp.status})`);
  }
}
async function uploadAttachment(client, file, opts) {
  const isBrowserFile = typeof File !== "undefined" && file instanceof File ? file : typeof Blob !== "undefined" && file instanceof Blob ? file : null;
  const filename = opts?.originalName || (isBrowserFile && "name" in isBrowserFile && typeof isBrowserFile.name === "string" ? isBrowserFile.name : null) || file.name || "attachment.bin";
  const mimeType = isBrowserFile && isBrowserFile.type || file.type || "application/octet-stream";
  const sizeBytes = isBrowserFile ? isBrowserFile.size : Number(file.size || 0);
  const body = isBrowserFile ? isBrowserFile : file.body;
  if (!sizeBytes || sizeBytes < 1) {
    throw new Error("uploadAttachment requires a non-empty file");
  }
  throwIfAborted(opts?.signal);
  reportProgress(opts?.onProgress, 0.02, "init");
  const module2 = opts?.module || "chat-attachment";
  const init = assertCommandOk(
    await client.send("anx.file.upload-init", {
      ...opts?.workspaceId ? { workspaceId: opts.workspaceId } : {},
      ...opts?.folderId ? { folderId: opts.folderId } : {},
      originalName: filename,
      contentType: mimeType,
      expectedSize: sizeBytes,
      module: module2,
      ...opts?.encryptionTier ? { encryptionTier: opts.encryptionTier } : {},
      ...opts?.retentionPolicy ? { retentionPolicy: opts.retentionPolicy } : {}
    }),
    "anx.file.upload-init"
  );
  const fileId = String(init.fileId || "");
  const storageKey = String(init.storageKey || "");
  const workspaceId = String(init.workspaceId || opts?.workspaceId || "");
  if (!fileId || !storageKey || !workspaceId) {
    throw new Error("upload-init did not return fileId/storageKey/workspaceId");
  }
  throwIfAborted(opts?.signal);
  reportProgress(opts?.onProgress, 0.12, "init");
  const usePresign = advertisedPresignPut(init) !== false;
  try {
    if (usePresign) {
      try {
        await uploadViaPresign(client, {
          fileId,
          workspaceId,
          storageKey,
          mimeType,
          sizeBytes,
          body,
          signal: opts?.signal,
          onProgress: opts?.onProgress
        });
      } catch (err) {
        const advertised = advertisedPresignPut(init) === true;
        const fallback = presignBlockedForApp(err) || !advertised && isPresignUnsupported(err);
        if (!fallback) throw err;
        if (presignBlockedForApp(err)) {
          console.warn(
            "chat attachment presign refused for this app identity; completing through upload-complete"
          );
        }
        await uploadViaComplete(client, {
          fileId,
          body,
          signal: opts?.signal,
          onProgress: opts?.onProgress
        });
      }
    } else {
      await uploadViaComplete(client, {
        fileId,
        body,
        signal: opts?.signal,
        onProgress: opts?.onProgress
      });
    }
  } catch (err) {
    try {
      await client.send("anx.storage.bucket.trash-file", { fileId });
    } catch {
    }
    throw err;
  }
  if (opts?.conversationId) {
    await linkConversationWorkspaceItem(client, {
      conversationId: opts.conversationId,
      fileId,
      source: opts.module === "storage-browser" ? "storage_bucket" : "conversation_media",
      label: filename,
      mimeType
    });
  }
  return {
    fileId,
    storageKey,
    workspaceId,
    mimeType,
    filename,
    descriptor: conversationAttachmentDescriptor(fileId, { mimeType, filename })
  };
}
async function uploadViaPresign(client, args) {
  throwIfAborted(args.signal);
  const put = assertCommandOk(
    await client.send("anx.storage.presign.put", {
      workspaceId: args.workspaceId,
      objectKey: args.storageKey,
      fileId: args.fileId,
      contentType: args.mimeType,
      contentLength: args.sizeBytes
    }),
    "anx.storage.presign.put"
  );
  const url = String(put.url || "");
  if (!url) throw new Error("presign.put did not return url");
  throwIfAborted(args.signal);
  reportProgress(args.onProgress, 0.15, "put");
  await putObjectBytes(url, args.body, {
    contentType: args.mimeType,
    signal: args.signal,
    onProgress: args.onProgress
  });
  throwIfAborted(args.signal);
  reportProgress(args.onProgress, 0.9, "complete");
  assertCommandOk(
    await client.send("anx.file.upload-complete-presign", {
      fileId: args.fileId,
      sizeBytes: args.sizeBytes,
      contentType: args.mimeType
    }),
    "anx.file.upload-complete-presign"
  );
  reportProgress(args.onProgress, 1, "complete");
}
async function uploadViaComplete(client, args) {
  throwIfAborted(args.signal);
  reportProgress(args.onProgress, 0.25, "put");
  const base64Data = await bodyToBase64(args.body);
  throwIfAborted(args.signal);
  reportProgress(args.onProgress, 0.7, "complete");
  assertCommandOk(
    await client.send("anx.file.upload-complete", {
      fileId: args.fileId,
      base64Data
    }),
    "anx.file.upload-complete"
  );
  reportProgress(args.onProgress, 1, "complete");
}

// src/contact-identity.ts
function norm(value) {
  return value == null ? "" : String(value).trim();
}
function trimUrl(value) {
  if (typeof value !== "string") return null;
  const v = value.trim();
  return v || null;
}
function chatContactIdentityKeys(contact) {
  const keys = /* @__PURE__ */ new Set();
  if (!contact) return keys;
  const add = (value) => {
    const s = norm(value);
    if (s) keys.add(s);
  };
  add(contact.id);
  add(contact.virtualEmployeeId);
  const agentId = norm(contact.agentId);
  for (const alias of contact.aliases || []) {
    const s = norm(alias);
    if (!s || agentId && s === agentId) continue;
    keys.add(s);
  }
  return keys;
}
function chatContactsAreSameIdentity(a, b) {
  if (!a || !b) return false;
  const aVe = norm(a.virtualEmployeeId);
  const bVe = norm(b.virtualEmployeeId);
  if (aVe && bVe && aVe !== bVe) return false;
  const aId = norm(a.id);
  const bId = norm(b.id);
  if (aId && bId && aId === bId) return true;
  if (aVe && bVe && aVe === bVe) return true;
  if (aVe && (bId === aVe || chatContactIdentityKeys(b).has(aVe))) return true;
  if (bVe && (aId === bVe || chatContactIdentityKeys(a).has(bVe))) return true;
  const aKeys = chatContactIdentityKeys(a);
  const bKeys = chatContactIdentityKeys(b);
  for (const key of aKeys) {
    if (bKeys.has(key)) return true;
  }
  return false;
}
function mergeContactAvatarUrl(prev, incoming, sameIdentity) {
  const next = trimUrl(incoming);
  const old = trimUrl(prev);
  if (!sameIdentity) return next;
  return next || old;
}
function applyPanelAvatarOnContactSwitch(args) {
  const prevId = norm(args.prevContactId);
  const nextId = norm(args.nextContactId);
  const nextUrl = trimUrl(args.nextAvatarUrl);
  if (prevId && nextId && prevId !== nextId) return nextUrl;
  return nextUrl || trimUrl(args.prevAvatarUrl);
}
function resolveConversationAvatarUrl(contact, panel) {
  const contactUrl = trimUrl(contact?.avatarUrl);
  const panelUrl = trimUrl(panel?.avatarUrl);
  const panelId = panel?.contactId != null ? String(panel.contactId) : "";
  const panelMatchesContact = Boolean(panelUrl && panelId && contact) && chatContactsAreSameIdentity(contact, {
    id: panelId,
    virtualEmployeeId: panel?.virtualEmployeeId || null
  });
  if (panelMatchesContact) return panelUrl;
  if (contactUrl) return contactUrl;
  if (panelUrl && !contact) return panelUrl;
  return null;
}
function indexChatContactsById(contacts) {
  const map = /* @__PURE__ */ new Map();
  const put = (key, contact) => {
    const k = norm(key);
    if (!k || map.has(k)) return;
    map.set(k, contact);
  };
  for (const contact of contacts || []) {
    if (!contact?.id) continue;
    put(contact.id, contact);
    put(contact.virtualEmployeeId, contact);
    const agentId = norm(contact.agentId);
    for (const alias of contact.aliases || []) {
      if (agentId && norm(alias) === agentId) continue;
      put(alias, contact);
    }
    put(contact.agentId, contact);
  }
  return map;
}
function findChatContact(contacts, contactId) {
  const id = contactId == null ? "" : String(contactId).trim();
  if (!id || !Array.isArray(contacts)) return null;
  const byId = contacts.find((c) => c.id === id);
  if (byId) return byId;
  const byVe = contacts.find((c) => c.virtualEmployeeId === id);
  if (byVe) return byVe;
  const byAlias = contacts.find(
    (c) => Array.isArray(c.aliases) && c.aliases.includes(id) && norm(c.agentId) !== id
  );
  if (byAlias) return byAlias;
  return contacts.find((c) => c.agentId === id) || null;
}

// src/stream/sub-agent-observer.ts
var SUB_AGENT_OBSERVER_RECONNECT_BASE_MS = 1e3;
var SUB_AGENT_OBSERVER_RECONNECT_MAX_MS = 3e4;
var SUB_AGENT_OBSERVER_MAX_RECONNECTS = 8;
var OBSERVED_TYPES = /* @__PURE__ */ new Set([
  "permission_elevation_request",
  "data_access_approval_request",
  "activity"
]);
function isObservedEventType(type) {
  return type.startsWith("sub_agent_") || OBSERVED_TYPES.has(type);
}
function isGenerationStart(ev) {
  return ev.type === "conversation" && !!ev.data && typeof ev.data === "object" && ev.data.generationStart === true;
}
var SubAgentObserver = class {
  constructor(deps) {
    this.deps = deps;
    this.target = null;
    this.socket = null;
    this.socketConversationId = null;
    this.connecting = false;
    /** Bumped on every suspend/stop so stale connects discard themselves. */
    this.generation = 0;
    this.reconnectAttempts = 0;
    this.reconnectTimer = null;
  }
  get observing() {
    return this.socket ? this.socketConversationId : null;
  }
  get targetConversationId() {
    return this.target;
  }
  /** Desired conversation (null stops). Idempotent. */
  setTarget(conversationId) {
    const next = conversationId ? String(conversationId).trim() || null : null;
    if (next !== this.target) {
      this.target = next;
      this.reconnectAttempts = 0;
      this.closeSocket("retarget");
    }
    if (next) void this.ensure();
  }
  stop() {
    this.target = null;
    this.closeSocket("stop");
  }
  /** Primary socket is taking over; keep the target so `ensure()` can resume. */
  suspend() {
    this.closeSocket("suspend");
  }
  async ensure() {
    const conversationId = this.target;
    if (!conversationId) return;
    if (!this.deps.canObserve(conversationId)) {
      this.closeSocket("primary_active");
      return;
    }
    if (this.socket || this.connecting) return;
    this.connecting = true;
    const gen = ++this.generation;
    try {
      const ready = await this.deps.prepare(conversationId);
      if (!ready || gen !== this.generation || !this.stillWanted(conversationId)) return;
      const socket = await this.deps.connect({
        onMessage: (ev) => this.handleFrame(conversationId, gen, ev),
        onClose: () => this.handleClose(conversationId, gen)
      });
      if (!socket) {
        this.deps.logger?.warn?.("sub_agent_observer_connect_failed", { conversationId });
        this.scheduleReconnect(conversationId);
        return;
      }
      if (gen !== this.generation || !this.stillWanted(conversationId)) {
        safeClose(socket);
        return;
      }
      this.socket = socket;
      this.socketConversationId = conversationId;
      this.deps.logger?.debug?.("sub_agent_observer_open", { conversationId });
    } catch (err) {
      this.deps.logger?.warn?.("sub_agent_observer_error", { conversationId, message: String(err) });
      if (gen === this.generation) this.scheduleReconnect(conversationId);
    } finally {
      if (gen === this.generation) this.connecting = false;
    }
  }
  stillWanted(conversationId) {
    return this.target === conversationId && this.deps.canObserve(conversationId);
  }
  handleFrame(conversationId, gen, ev) {
    if (gen !== this.generation) return;
    const parsed = parseStreamMessage(ev.data);
    if (!parsed) return;
    this.reconnectAttempts = 0;
    if (isGenerationStart(parsed)) {
      this.deps.logger?.debug?.("sub_agent_observer_generation_start", { conversationId });
      this.suspend();
      this.deps.onGenerationStart(conversationId);
      return;
    }
    if (!isObservedEventType(parsed.type)) return;
    try {
      this.deps.onEvent(conversationId, parsed);
    } catch (err) {
      this.deps.logger?.warn?.("sub_agent_observer_apply_failed", {
        conversationId,
        type: parsed.type,
        message: String(err)
      });
    }
  }
  handleClose(conversationId, gen) {
    if (gen !== this.generation) return;
    this.socket = null;
    this.socketConversationId = null;
    this.connecting = false;
    this.deps.logger?.debug?.("sub_agent_observer_closed", { conversationId });
    this.scheduleReconnect(conversationId);
  }
  scheduleReconnect(conversationId) {
    if (this.target !== conversationId || this.reconnectTimer) return;
    if (this.reconnectAttempts >= SUB_AGENT_OBSERVER_MAX_RECONNECTS) {
      this.deps.logger?.warn?.("sub_agent_observer_gave_up", { conversationId });
      return;
    }
    const delay = Math.min(
      SUB_AGENT_OBSERVER_RECONNECT_BASE_MS * 2 ** this.reconnectAttempts,
      SUB_AGENT_OBSERVER_RECONNECT_MAX_MS
    );
    this.reconnectAttempts += 1;
    const setTimer = this.deps.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
    this.reconnectTimer = setTimer(() => {
      this.reconnectTimer = null;
      this.connecting = false;
      void this.ensure();
    }, delay);
  }
  closeSocket(reason) {
    this.generation += 1;
    this.connecting = false;
    if (this.reconnectTimer) {
      const clearTimer = this.deps.clearTimer ?? ((h) => clearTimeout(h));
      clearTimer(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (!this.socket) return;
    const conversationId = this.socketConversationId;
    safeClose(this.socket);
    this.socket = null;
    this.socketConversationId = null;
    this.deps.logger?.debug?.("sub_agent_observer_close", { conversationId, reason });
  }
};
function safeClose(socket) {
  try {
    socket.close();
  } catch {
  }
}

// src/stream/sub-agent-seq-tracker.ts
var SUB_AGENT_SEQ_MARK_TTL_MS = 10 * 60 * 1e3;
var SubAgentSeqTracker = class _SubAgentSeqTracker {
  constructor(ttlMs = SUB_AGENT_SEQ_MARK_TTL_MS, now = () => Date.now()) {
    this.ttlMs = ttlMs;
    this.now = now;
    this.applied = /* @__PURE__ */ new Map();
  }
  mark(conversationId) {
    const mark = this.applied.get(conversationId);
    if (!mark) return null;
    if (this.now() - mark.at > this.ttlMs) {
      this.applied.delete(conversationId);
      return null;
    }
    return mark;
  }
  static isTracked(type) {
    return type.startsWith("sub_agent_") || type === "permission_elevation_request" || type === "data_access_approval_request";
  }
  static seqOf(ev) {
    if (!ev || typeof ev !== "object") return null;
    const seq = ev.seq;
    return typeof seq === "number" && Number.isFinite(seq) && seq > 0 ? seq : null;
  }
  /** True when this frame was already applied by another socket. Frames without seq are never skipped. */
  alreadyApplied(conversationId, ev) {
    if (!conversationId || !_SubAgentSeqTracker.isTracked(ev.type)) return false;
    const seq = _SubAgentSeqTracker.seqOf(ev);
    if (seq == null) return false;
    const mark = this.mark(conversationId);
    return mark != null && seq <= mark.high;
  }
  record(conversationId, ev) {
    if (!conversationId || !_SubAgentSeqTracker.isTracked(ev.type)) return;
    const seq = _SubAgentSeqTracker.seqOf(ev);
    if (seq == null) return;
    const high = this.mark(conversationId)?.high ?? 0;
    this.applied.set(conversationId, { high: Math.max(high, seq), at: this.now() });
  }
  /** Drop state when turns are rebuilt from history (rows no longer carry the old raw stream). */
  reset(conversationId) {
    if (conversationId) this.applied.delete(conversationId);
    else this.applied.clear();
  }
};

// src/stream/elevation-prompt-tracker.ts
var ELEVATION_PROMPT_TTL_MS = 60 * 60 * 1e3;
function normalizeId(elevationId) {
  const id = typeof elevationId === "string" ? elevationId.trim() : "";
  return id.length > 0 ? id : null;
}
var ElevationPromptTracker = class {
  constructor(ttlMs = ELEVATION_PROMPT_TTL_MS, now = () => Date.now()) {
    this.ttlMs = ttlMs;
    this.now = now;
    this.raised = /* @__PURE__ */ new Map();
  }
  bucket(conversationId) {
    const entry = this.raised.get(conversationId);
    if (!entry) return null;
    if (this.now() - entry.at > this.ttlMs) {
      this.raised.delete(conversationId);
      return null;
    }
    return entry;
  }
  hasRaised(conversationId, elevationId) {
    const id = normalizeId(elevationId);
    if (!conversationId || !id) return false;
    const bucket = this.bucket(conversationId);
    return bucket != null && bucket.ids.has(id);
  }
  markRaised(conversationId, elevationId) {
    const id = normalizeId(elevationId);
    if (!conversationId || !id) return;
    const bucket = this.bucket(conversationId);
    if (bucket) {
      bucket.ids.add(id);
      bucket.at = this.now();
      return;
    }
    this.raised.set(conversationId, { ids: /* @__PURE__ */ new Set([id]), at: this.now() });
  }
  /**
   * True the first time this elevation id is seen for the conversation (and
   * records it). A frame without an id can never be deduped, so it always passes.
   */
  shouldRaise(conversationId, elevationId) {
    const id = normalizeId(elevationId);
    if (!conversationId || !id) return true;
    if (this.hasRaised(conversationId, id)) return false;
    this.markRaised(conversationId, id);
    return true;
  }
  /** Drop state for one conversation (or all) — used when the chat is torn down. */
  forget(conversationId) {
    if (conversationId) this.raised.delete(conversationId);
    else this.raised.clear();
  }
};

// src/agent-runs/apply-run-states.ts
var LIVE_STATUSES = /* @__PURE__ */ new Set(["queued", "pending", "running"]);
var FINAL_STATUS = {
  completed: "completed",
  failed: "error",
  error: "error",
  timeout: "timeout",
  cost_limit: "error",
  cancelled: "cancelled",
  canceled: "cancelled",
  interrupted: "interrupted"
};
function subAgentPhaseForRunStatus(status) {
  const st = String(status || "").toLowerCase();
  if (st === "awaiting_approval") return "awaiting_approval";
  if (st === "paused") return "paused";
  if (LIVE_STATUSES.has(st)) return "running";
  return null;
}
function isSubAgentRow(row) {
  return row.tool === "run_sub_agent" || row.kind === "sub_agent";
}
function patchRow(row, run) {
  const phase = subAgentPhaseForRunStatus(run.status);
  const next = { ...row };
  if (!next.subAgentRunId) next.subAgentRunId = run.runId;
  if (!next.linkedConversationId && run.linkedConversationId) {
    next.linkedConversationId = run.linkedConversationId;
  }
  if (!next.subAgentName && run.name) next.subAgentName = run.name;
  if (!next.subAgentDescription && run.description) next.subAgentDescription = run.description;
  if (phase) {
    next.subAgentPhase = phase;
    next.subAgentPendingApproval = phase === "awaiting_approval" ? run.pendingApproval ?? row.subAgentPendingApproval ?? null : null;
    if (next.status !== "running" && next.status !== "paused") next.status = "running";
  } else {
    const final = FINAL_STATUS[String(run.status || "").toLowerCase()];
    next.subAgentPhase = null;
    next.subAgentPendingApproval = null;
    if (final && !next.subAgentFinalStatus) next.subAgentFinalStatus = final;
    if (final && (next.status === "running" || next.status === "paused")) {
      next.status = final === "completed" ? "success" : "error";
    }
  }
  const same = (a, b) => (a ?? null) === (b ?? null);
  const changed = !same(next.subAgentRunId, row.subAgentRunId) || !same(next.linkedConversationId, row.linkedConversationId) || !same(next.subAgentName, row.subAgentName) || !same(next.subAgentDescription, row.subAgentDescription) || !same(next.subAgentPhase, row.subAgentPhase) || JSON.stringify(next.subAgentPendingApproval ?? null) !== JSON.stringify(row.subAgentPendingApproval ?? null) || !same(next.subAgentFinalStatus, row.subAgentFinalStatus) || next.status !== row.status;
  return changed ? next : null;
}
function applySubAgentRunStatesToTurns(turns, runs) {
  const valid = runs.filter((r) => r && typeof r.runId === "string" && r.runId);
  if (!valid.length || !turns.length) return turns;
  const byRunId = new Map(valid.map((r) => [r.runId, r]));
  const byCallId = new Map(
    valid.filter((r) => r.parentCallId).map((r) => [String(r.parentCallId), r])
  );
  let anyChanged = false;
  const nextTurns = turns.map((turn) => {
    const rows = turn.toolEvents;
    if (!rows?.length) return turn;
    let turnChanged = false;
    const nextRows = rows.map((row) => {
      if (!isSubAgentRow(row)) return row;
      const run = (row.subAgentRunId ? byRunId.get(row.subAgentRunId) : void 0) || byCallId.get(row.id);
      if (!run) return row;
      const patched = patchRow(row, run);
      if (!patched) return row;
      turnChanged = true;
      return patched;
    });
    if (!turnChanged) return turn;
    anyChanged = true;
    return { ...turn, toolEvents: nextRows };
  });
  return anyChanged ? nextTurns : turns;
}

// src/stream/approval-events.ts
function elevationCommandNames(elev) {
  const names = Array.isArray(elev.commandNames) ? elev.commandNames.filter((c) => typeof c === "string" && c.trim().length > 0) : [];
  const single = typeof elev.command === "string" && elev.command.trim() || typeof elev.resume?.command === "string" && elev.resume.command.trim() || "";
  if (single && !names.includes(single)) names.unshift(single);
  return names;
}
var str = (v) => typeof v === "string" && v ? v : null;
function permissionElevationInfoFromEvent(data) {
  const elev = data && typeof data === "object" ? data : {};
  const runId = str(elev.runId) ?? str(elev.subAgentRunId);
  return {
    elevationId: str(elev.elevationId),
    pack: str(elev.pack),
    command: str(elev.command),
    commandNames: elevationCommandNames(elev),
    callId: str(elev.callId),
    resourceRef: elev.resourceRef && typeof elev.resourceRef === "object" ? elev.resourceRef : null,
    reason: str(elev.reason),
    requiredOnboardingType: str(elev.requiredOnboardingType),
    onboardingSatisfied: typeof elev.onboardingSatisfied === "boolean" ? elev.onboardingSatisfied : void 0,
    runId,
    subAgentRunId: str(elev.subAgentRunId) ?? runId,
    linkedConversationId: str(elev.linkedConversationId),
    parentConversationId: str(elev.parentConversationId) ?? str(elev.conversationId)
  };
}
function isSubAgentApprovalEvent(data) {
  if (!data || typeof data !== "object") return false;
  const d = data;
  return Boolean(str(d.subAgentRunId));
}

// src/attachments.ts
var DISPLAY_KEYS = /* @__PURE__ */ new Set(["previewUrl", "thumbnailUrl", "url", "downloadUrl"]);
function attachmentsForCommand(attachments) {
  return (attachments || []).map((attachment) => {
    if (attachment.kind === "entity") {
      const mimeType = typeof attachment.mimeType === "string" && attachment.mimeType.trim() ? attachment.mimeType.trim() : void 0;
      const filename = typeof attachment.filename === "string" && attachment.filename.trim() ? attachment.filename.trim() : void 0;
      return {
        kind: "entity",
        entityType: attachment.entityType,
        ref: attachment.ref,
        ...mimeType ? { mimeType } : {},
        ...filename ? { filename } : {}
      };
    }
    if (attachment.kind === "bucket") {
      const mimeType = typeof attachment.mimeType === "string" && attachment.mimeType.trim() ? attachment.mimeType.trim() : void 0;
      return {
        kind: "bucket",
        bucketId: attachment.bucketId,
        path: attachment.path,
        ...mimeType ? { mimeType } : {}
      };
    }
    if (attachment.kind === "inline") {
      return {
        kind: "inline",
        dataBase64: attachment.dataBase64,
        mimeType: attachment.mimeType,
        byteLength: attachment.byteLength
      };
    }
    const leftover = attachment;
    const next = { ...leftover };
    for (const key of DISPLAY_KEYS) delete next[key];
    return next;
  });
}
function attachmentDisplayUrl(attachment) {
  if (!attachment) return "";
  const url = attachment.previewUrl || attachment.thumbnailUrl || attachment.url || attachment.downloadUrl || "";
  return typeof url === "string" && url.trim() ? url.trim() : "";
}
function entityRef(attachment) {
  if (!attachment || attachment.kind !== "entity") return "";
  return typeof attachment.ref === "string" ? attachment.ref.trim() : "";
}
function mergeAttachmentDisplay(previous, incoming) {
  if (!incoming?.length) return incoming;
  const previewByRef = /* @__PURE__ */ new Map();
  for (const turn of previous || []) {
    for (const attachment of turn.attachments || []) {
      const ref = entityRef(attachment);
      const url = attachmentDisplayUrl(attachment);
      if (ref && url) previewByRef.set(ref, url);
    }
  }
  return incoming.map((attachment) => {
    const existing = attachmentDisplayUrl(attachment);
    if (existing) return attachment;
    const ref = entityRef(attachment);
    const previewUrl = ref ? previewByRef.get(ref) : "";
    return previewUrl ? { ...attachment, previewUrl } : attachment;
  });
}

// src/session/contact-threads.ts
function norm2(value) {
  return value == null ? "" : String(value).trim();
}
function conversationIdFromRow(row) {
  if (!row) return "";
  return norm2(row.conversationId || row.id || row._id);
}
function contactIdFromRow(row) {
  return norm2(
    row.virtualEmployeeId || row.anxVeId || row.virtualAgentId || row.agentId || row.peerUserId || row.contactId
  );
}
var ROW_CONTACT_FIELDS = [
  "virtualEmployeeId",
  "anxVeId",
  "virtualAgentId",
  "agentId",
  "peerUserId",
  "contactId"
];
function rowHasMessages(row) {
  if (row.hasMessages === true) return true;
  const count = Number(row.messageCount);
  if (Number.isFinite(count) && count > 0) return true;
  if (row.lastMessageAt != null && norm2(row.lastMessageAt)) return true;
  if (typeof row.oneLineSummary === "string" && row.oneLineSummary.trim()) return true;
  return false;
}
function parseActivityAt(row) {
  const v = row.lastActivityAt ?? row.lastMessageAt ?? row.updatedAt ?? row.createdAt;
  return v != null && norm2(v) ? String(v) : null;
}
function compareActivityDesc(a, b) {
  const ta = parseActivityAt(a);
  const tb = parseActivityAt(b);
  if (!ta && !tb) return 0;
  if (!ta) return 1;
  if (!tb) return -1;
  return tb.localeCompare(ta);
}
function conversationBelongsToContact(row, contactId, contact) {
  const id = norm2(contactId);
  if (!id || !row) return false;
  const keys = contact ? chatContactIdentityKeys(contact) : /* @__PURE__ */ new Set();
  if (!contact) keys.add(id);
  else keys.add(id);
  const primary = contactIdFromRow(row);
  if (primary && keys.has(primary)) return true;
  for (const field of ROW_CONTACT_FIELDS) {
    const v = norm2(row[field]);
    if (v && keys.has(v)) return true;
  }
  if (!contact) {
    if (primary === id) return true;
    for (const field of ROW_CONTACT_FIELDS) {
      if (norm2(row[field]) === id) return true;
    }
  }
  return false;
}
function pickLatestOpenConversation(conversations, contactId, contact) {
  const matching = (conversations || []).filter((row) => {
    if (!conversationBelongsToContact(row, contactId, contact)) return false;
    const status = norm2(row.status).toLowerCase();
    if (status && status !== "active") return false;
    return Boolean(conversationIdFromRow(row));
  });
  matching.sort(compareActivityDesc);
  return matching[0] || null;
}
function historyForContact(conversations, contactId, contact) {
  const matching = (conversations || []).filter(
    (row) => conversationBelongsToContact(row, contactId, contact) && conversationIdFromRow(row)
  );
  matching.sort(compareActivityDesc);
  return matching.map((row) => ({
    conversationId: conversationIdFromRow(row),
    title: typeof row.title === "string" ? row.title : null,
    displayTitle: typeof row.displayTitle === "string" ? row.displayTitle : null,
    agentName: typeof row.agentName === "string" ? row.agentName : null,
    status: row.status != null ? String(row.status) : null,
    lastActivityAt: parseActivityAt(row),
    oneLineSummary: typeof row.oneLineSummary === "string" ? row.oneLineSummary : null,
    unreadCount: Number(row.unreadCount || 0) || void 0
  }));
}
function buildContactThreadIndex(contacts, conversations) {
  const entries = [];
  for (const contact of contacts || []) {
    const contactId = norm2(contact.id);
    if (!contactId) continue;
    const rows = (conversations || []).filter(
      (row) => conversationBelongsToContact(row, contactId, contact)
    );
    let unreadCount = 0;
    let hasMessages = false;
    for (const row of rows) {
      unreadCount += Number(row.unreadCount || 0) || 0;
      if (rowHasMessages(row)) hasMessages = true;
    }
    const sorted = [...rows].sort(compareActivityDesc);
    const latest = sorted[0];
    const lastActivityAt = latest ? parseActivityAt(latest) : null;
    if (lastActivityAt) hasMessages = true;
    entries.push({
      contactId,
      contactType: contact.type,
      displayName: contact.name,
      avatarUrl: contact.avatarUrl ?? null,
      lastActivityAt,
      unreadCount,
      latestConversationId: latest ? conversationIdFromRow(latest) : null,
      latestStatus: latest?.status != null ? String(latest.status) : null,
      hasMessages
    });
  }
  entries.sort((a, b) => {
    if (a.hasMessages && !b.hasMessages) return -1;
    if (!a.hasMessages && b.hasMessages) return 1;
    if (a.hasMessages && b.hasMessages) {
      return (b.lastActivityAt || "").localeCompare(a.lastActivityAt || "");
    }
    return (a.displayName || a.contactId).localeCompare(b.displayName || b.contactId);
  });
  return entries;
}

// src/session/locked-agent.ts
var CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID = true;
var MAX_VIRTUAL_EMPLOYEE_ID = 200;
var MAX_DISPLAY_NAME = 80;
function cleanLabel(value) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ");
}
function humanAgentLabel(value, virtualEmployeeId) {
  const label = cleanLabel(value);
  const id = cleanLabel(virtualEmployeeId);
  if (!label || id && label === id) return null;
  return label;
}
function usableAvatarUrl(value) {
  if (typeof value !== "string") return null;
  const url = value.trim();
  if (!url || url.length > 2048) return null;
  if (/^(javascript|vbscript):/i.test(url)) return null;
  return url;
}
function resolveDisplayAvatar(hostAvatarUrl, serverAvatarUrl) {
  return usableAvatarUrl(hostAvatarUrl) || usableAvatarUrl(serverAvatarUrl);
}
function lockedAgentVisibleName(locked, resolvedName) {
  const id = cleanLabel(locked?.virtualEmployeeId);
  return humanAgentLabel(locked?.displayName, id) || humanAgentLabel(resolvedName, id) || (locked ? "Agent" : "Nexus Chat");
}
function threadEmptyLabel(input) {
  if (cleanLabel(input.lockedAgent?.virtualEmployeeId) || input.contactSelected) {
    return "Send a message to start.";
  }
  return "Select a contact to start chatting.";
}
function parseLockedAgent(input) {
  if (input == null) return null;
  if (typeof input !== "object") {
    throw new Error("lockedAgent must be { virtualEmployeeId: string }");
  }
  const raw = input.virtualEmployeeId;
  if (typeof raw !== "string") {
    throw new Error("lockedAgent.virtualEmployeeId is required");
  }
  const virtualEmployeeId = raw.trim();
  if (!virtualEmployeeId) {
    throw new Error("lockedAgent.virtualEmployeeId is required");
  }
  if (virtualEmployeeId.length > MAX_VIRTUAL_EMPLOYEE_ID) {
    throw new Error("lockedAgent.virtualEmployeeId is too long");
  }
  const displayName = cleanLabel(input.displayName);
  if (displayName.length > MAX_DISPLAY_NAME) {
    throw new Error("lockedAgent.displayName is too long");
  }
  const avatarUrl = usableAvatarUrl(input.avatarUrl);
  const visible = humanAgentLabel(displayName, virtualEmployeeId);
  return {
    virtualEmployeeId,
    ...visible ? { displayName: visible } : {},
    ...avatarUrl ? { avatarUrl } : {}
  };
}
function lockedAgentContact(locked) {
  return {
    id: locked.virtualEmployeeId,
    name: lockedAgentVisibleName(locked),
    type: "agent",
    virtualEmployeeId: locked.virtualEmployeeId,
    ...locked.avatarUrl ? { avatarUrl: locked.avatarUrl } : {}
  };
}
function lockedAgentAllowsContact(locked, contact) {
  if (!locked) return true;
  const id = locked.virtualEmployeeId;
  return contact.id === id || contact.virtualEmployeeId === id || contact.agentId === id;
}
function withLockedAgentListFilter(payload, locked) {
  if (!locked || !CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID) return payload;
  return { ...payload, virtualEmployeeId: locked.virtualEmployeeId };
}
function filterConversationsForLockedAgent(rows, locked) {
  if (!locked) return rows || [];
  const contact = lockedAgentContact(locked);
  return (rows || []).filter(
    (row) => conversationBelongsToContact(row, locked.virtualEmployeeId, contact)
  );
}
function resolveConversationListMode(input) {
  const requested = input.conversationList;
  if (requested === "sidebar" || requested === "hidden" || requested === "drawer") return requested;
  return cleanLabel(input.lockedAgent?.virtualEmployeeId) ? "hidden" : "sidebar";
}
function parseHighlightAgentId(value) {
  if (typeof value !== "string") return null;
  const id = value.trim();
  if (!id || id.length > MAX_VIRTUAL_EMPLOYEE_ID) return null;
  return id;
}
function conversationHighlightsAgent(row, highlightAgentId) {
  const id = parseHighlightAgentId(highlightAgentId);
  if (!id) return false;
  const keys = [row.virtualEmployeeId, row.agentId, row.contactId, row.id].map((value) => typeof value === "string" ? value.trim() : "").filter(Boolean);
  return keys.includes(id);
}
function rehydrateRowsFromMessages(messages) {
  return (messages || []).map((message) => {
    const row = message && typeof message === "object" ? message : {};
    return {
      id: typeof row.id === "string" ? row.id : typeof row.messageId === "string" ? row.messageId : void 0,
      role: String(row.role || "assistant"),
      content: String(row.content ?? row.text ?? ""),
      toolCalls: Array.isArray(row.toolCalls) ? row.toolCalls : void 0,
      attachments: Array.isArray(row.attachments) ? row.attachments : void 0,
      createdAt: typeof row.createdAt === "string" ? row.createdAt : null,
      senderId: typeof row.senderId === "string" ? row.senderId : null,
      senderName: typeof row.senderName === "string" ? row.senderName : null
    };
  });
}

// src/session/locked-agent-send.ts
var LOCKED_AGENT_SEND_ROOM = "locked_agent_room";
var LOCKED_AGENT_SEND_CONVERSATION = "locked_agent_conversation";
var LOCKED_AGENT_SEND_UNKNOWN = "locked_agent_unknown_conversation";
function clean(value) {
  if (typeof value !== "string") return null;
  const trimmed3 = value.trim();
  return trimmed3 || null;
}
function lockedMessage(locked) {
  return `Chat is locked to agent ${locked.virtualEmployeeId}`;
}
function conversationAgentNoteFromRow(row) {
  const conversationId = conversationIdFromRow(row);
  if (!conversationId) return null;
  return {
    conversationId,
    virtualEmployeeId: clean(row.virtualEmployeeId) || clean(row.anxVeId) || clean(row.virtualAgentId),
    agentId: clean(row.agentId),
    contactId: clean(row.contactId) || clean(row.peerUserId)
  };
}
function conversationAgentNotesFromRows(rows) {
  const notes = [];
  for (const row of rows || []) {
    const note = conversationAgentNoteFromRow(row);
    if (note) notes.push(note);
  }
  return notes;
}
function conversationAgentNoteFromContact(conversationId, contact) {
  const id = clean(conversationId);
  if (!id) return null;
  const virtualEmployeeId = clean(contact.virtualEmployeeId) || (contact.type === "agent" ? clean(contact.id) : null);
  return {
    conversationId: id,
    virtualEmployeeId,
    agentId: clean(contact.agentId),
    contactId: clean(contact.id)
  };
}
function prefer(incoming, previous) {
  return incoming || previous || null;
}
var ConversationAgentIndex = class {
  constructor() {
    this.byId = /* @__PURE__ */ new Map();
  }
  remember(note) {
    if (!note) return;
    const conversationId = clean(note.conversationId);
    if (!conversationId) return;
    const prev = this.byId.get(conversationId);
    this.byId.set(conversationId, {
      conversationId,
      virtualEmployeeId: prefer(clean(note.virtualEmployeeId), prev?.virtualEmployeeId),
      agentId: prefer(clean(note.agentId), prev?.agentId),
      contactId: prefer(clean(note.contactId), prev?.contactId)
    });
  }
  rememberAll(notes) {
    for (const note of notes || []) this.remember(note);
  }
  get(conversationId) {
    const id = clean(conversationId);
    if (!id) return null;
    return this.byId.get(id) || null;
  }
};
function noteMatchesLockedAgent(note, locked) {
  return conversationBelongsToContact(
    {
      conversationId: note.conversationId,
      virtualEmployeeId: note.virtualEmployeeId,
      agentId: note.agentId,
      contactId: note.contactId
    },
    locked.virtualEmployeeId,
    lockedAgentContact(locked)
  );
}
function decideLockedAgentSend(input) {
  if (!input.locked) return { ok: true, conversationId: clean(input.conversationId) || void 0 };
  const roomId = clean(input.roomId);
  if (roomId) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_ROOM,
      message: `${lockedMessage(input.locked)} and cannot post to a room`,
      roomId,
      conversationId: clean(input.conversationId)
    };
  }
  const conversationId = clean(input.conversationId);
  if (!conversationId) return { ok: true };
  const known = input.known && input.known.conversationId === conversationId ? input.known : null;
  if (!known) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_UNKNOWN,
      message: `${lockedMessage(input.locked)}; the conversation agent is unknown`,
      conversationId
    };
  }
  if (noteMatchesLockedAgent(known, input.locked)) {
    return { ok: true, conversationId };
  }
  if (known.virtualEmployeeId || known.contactId) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_CONVERSATION,
      message: lockedMessage(input.locked),
      conversationId
    };
  }
  return {
    ok: false,
    code: LOCKED_AGENT_SEND_UNKNOWN,
    message: `${lockedMessage(input.locked)}; the conversation agent is unknown`,
    conversationId
  };
}
function guardLockedAgentChannel(input) {
  const decision = decideLockedAgentSend({
    locked: input.locked,
    roomId: input.roomId,
    conversationId: input.conversationId,
    known: input.known
  });
  if (!input.locked) return decision;
  if (!decision.ok) return decision;
  const adopted = clean(input.adoptedConversationId);
  const authorized = decision.conversationId || clean(input.conversationId);
  if (adopted && adopted !== authorized) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_UNKNOWN,
      message: `${lockedMessage(input.locked)}; the conversation agent is unknown`,
      conversationId: adopted
    };
  }
  if (input.requireKnownConversation && !decision.conversationId) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_UNKNOWN,
      message: `${lockedMessage(input.locked)}; the conversation agent is unknown`,
      conversationId: clean(input.conversationId)
    };
  }
  return decision;
}
function acceptLockedAgentSendConversation(input) {
  const returned = clean(input.returnedConversationId);
  if (!input.locked) return { ok: true, conversationId: returned || void 0 };
  const known = input.known && input.known.conversationId === returned ? input.known : null;
  const decision = guardLockedAgentChannel({
    locked: input.locked,
    conversationId: returned,
    known
  });
  if (decision.ok && decision.conversationId) return decision;
  const created = clean(input.createdConversationId);
  if (returned && created && returned === created && !decision.ok && decision.code === LOCKED_AGENT_SEND_UNKNOWN) {
    return { ok: true, conversationId: returned };
  }
  return decision;
}
async function resolveLockedAgentSendTarget(input) {
  const first = guardLockedAgentChannel({
    locked: input.locked,
    roomId: input.roomId,
    conversationId: input.conversationId,
    known: input.lookup(String(input.conversationId || ""))
  });
  if (!input.locked) return first;
  if (!first.ok) return first;
  if (first.conversationId) return first;
  const contactId = clean(input.contactId);
  if (!contactId) return first;
  const contact = input.contact;
  if (!lockedAgentAllowsContact(input.locked, {
    id: contactId,
    virtualEmployeeId: contact?.virtualEmployeeId || contactId,
    agentId: contact?.agentId
  })) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_CONVERSATION,
      message: lockedMessage(input.locked),
      conversationId: null
    };
  }
  if (!input.openContact) {
    return {
      ok: false,
      code: LOCKED_AGENT_SEND_UNKNOWN,
      message: `${lockedMessage(input.locked)}; the conversation agent is unknown`,
      conversationId: null
    };
  }
  const opened = await input.openContact(contactId);
  const conversationId = clean(opened?.conversationId);
  return guardLockedAgentChannel({
    locked: input.locked,
    conversationId,
    known: conversationId ? input.lookup(conversationId) : null,
    requireKnownConversation: true
  });
}

// src/session/contact-thread-api.ts
var CONVERSATIONS_LIST_LIMIT_MAX = 100;
function conversationsListLimit(value) {
  if (value == null || !Number.isFinite(value)) return void 0;
  const rounded = Math.floor(value);
  if (rounded < 1) return 1;
  return Math.min(rounded, CONVERSATIONS_LIST_LIMIT_MAX);
}
function unwrapData5(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function commandCode(result) {
  if (!result || typeof result !== "object") return "";
  const row = result;
  if (row.ok !== false) return "";
  return typeof row.code === "string" ? row.code.trim() : "";
}
function commandDenied(result) {
  return commandCode(result) === "APP_COMMAND_FORBIDDEN";
}
function assertCommandOk2(result, command) {
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    const error = new Error(fail.message || `${command} failed`);
    if (typeof fail.code === "string" && fail.code.trim()) error.code = fail.code.trim();
    throw error;
  }
}
function buildConversationCreatePayload(contact, contactId) {
  const virtualEmployeeId = contact.type === "agent" ? contact.virtualEmployeeId || contact.id : void 0;
  const agentId = contact.agentId || void 0;
  const fallbackId = contact.id || contactId || "";
  return virtualEmployeeId ? { virtualEmployeeId } : { agentId: agentId || fallbackId };
}
function readLastModelId(row) {
  const value = row?.lastModelId;
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
async function listConversationRows(client, opts) {
  const payload = {};
  if (opts?.status) payload.status = opts.status;
  const limit = conversationsListLimit(opts?.limit);
  if (limit != null) payload.limit = limit;
  if (opts?.contactId) payload.contactId = opts.contactId;
  const result = await client.send(
    "anx.communicate.conversations.list",
    withLockedAgentListFilter(payload, opts?.lockedAgent ?? null)
  );
  if (opts?.lockedAgent && commandDenied(result)) {
    return [];
  }
  assertCommandOk2(result, "anx.communicate.conversations.list");
  const data = unwrapData5(result);
  const rows = Array.isArray(data.conversations) ? data.conversations : Array.isArray(data.items) ? data.items : [];
  opts?.onConversationAgents?.(conversationAgentNotesFromRows(rows));
  return filterConversationsForLockedAgent(rows, opts?.lockedAgent ?? null);
}
async function createConversationForContact(client, contact, opts) {
  const result = await client.send("anx.communicate.conversations.create", {
    ...buildConversationCreatePayload(contact, contact.id),
    ...opts?.title ? { title: opts.title } : {}
  });
  assertCommandOk2(result, "anx.communicate.conversations.create");
  const data = unwrapData5(result);
  const conversationId = String(data.conversationId || "");
  const requestedTitle = typeof opts?.title === "string" ? opts.title.trim() : "";
  if (conversationId && requestedTitle) {
    const renamed = await client.send("anx.communicate.conversations.update", {
      conversationId,
      title: requestedTitle
    });
    assertCommandOk2(renamed, "anx.communicate.conversations.update");
  }
  if (conversationId) {
    const note = conversationAgentNoteFromContact(conversationId, contact);
    if (note) opts?.onConversationAgents?.([note]);
  }
  return conversationId;
}
function readCursor(value) {
  if (!value || typeof value !== "object") return null;
  const row = value;
  if (typeof row.messageId !== "string" || !row.messageId.trim()) return null;
  if (typeof row.createdAt !== "string" || !row.createdAt.trim()) return null;
  return { messageId: row.messageId.trim(), createdAt: row.createdAt.trim() };
}
async function listMessagesPage(client, conversationId, opts) {
  const payload = { conversationId };
  if (opts?.limit != null) payload.limit = opts.limit;
  if (opts?.after) payload.after = opts.after;
  else if (opts?.before) payload.before = opts.before;
  const result = await client.send("anx.communicate.conversations.messages.list", payload);
  assertCommandOk2(result, "anx.communicate.conversations.messages.list");
  const data = unwrapData5(result);
  return {
    messages: Array.isArray(data.messages) ? data.messages : [],
    hasMore: Boolean(data.hasMore),
    oldest: readCursor(data.oldest),
    newest: readCursor(data.newest),
    hasNewer: Boolean(data.hasNewer)
  };
}
function createContactThreadApi(client, options) {
  const lockedAgent = options?.lockedAgent ?? null;
  const rememberAgents = (notes) => {
    options?.onConversationAgents?.(notes);
  };
  const assertLockedContact = (contact) => {
    if (lockedAgentAllowsContact(lockedAgent, contact)) return;
    throw new Error(`Chat is locked to agent ${lockedAgent?.virtualEmployeeId ?? ""}`);
  };
  return {
    async listConversations(opts) {
      return listConversationRows(client, {
        ...opts,
        lockedAgent,
        onConversationAgents: rememberAgents
      });
    },
    async listMessages(conversationId, opts) {
      const page = await listMessagesPage(client, conversationId, opts);
      return page.messages;
    },
    async archiveConversation(conversationId) {
      const result = await client.send("anx.communicate.conversations.update", {
        conversationId,
        status: "archived"
      });
      assertCommandOk2(result, "anx.communicate.conversations.update");
    },
    async reopenConversation(conversationId) {
      const result = await client.send("anx.communicate.conversations.update", {
        conversationId,
        status: "active"
      });
      assertCommandOk2(result, "anx.communicate.conversations.update");
    },
    async deleteConversation(conversationId) {
      const result = await client.send("anx.communicate.conversations.delete", {
        conversationId
      });
      assertCommandOk2(result, "anx.communicate.conversations.delete");
    },
    /**
     * Resume the latest active thread for a contact.
     *
     * `createIfMissing: false` makes this a *pure lookup*: it returns an empty
     * `conversationId` when the contact has no active thread instead of minting
     * one. Callers that must resume an existing session without ever triggering
     * `anx.communicate.conversations.create` (companion windows opening against an
     * agent the viewer may not own) use that so a denied create cannot surface as
     * "conversations.create failed" from the reuse path.
     */
    async openLatest(contact, opts) {
      assertLockedContact(contact);
      const rows = await listConversationRows(client, {
        status: "active",
        contactId: contact.id,
        lockedAgent,
        onConversationAgents: rememberAgents
      });
      const forContact = rows.filter((row) => conversationBelongsToContact(row, contact.id, contact));
      const latest = pickLatestOpenConversation(forContact, contact.id, contact);
      if (latest) {
        return {
          conversationId: conversationIdFromRow(latest),
          created: false,
          lastModelId: readLastModelId(latest)
        };
      }
      if (opts?.createIfMissing === false) {
        return { conversationId: "", created: false };
      }
      const conversationId = await createConversationForContact(client, contact, {
        ...opts,
        onConversationAgents: rememberAgents
      });
      return { conversationId, created: true };
    },
    async resetConversation(contact, currentConversationId) {
      assertLockedContact(contact);
      let archivedId = null;
      if (currentConversationId) {
        await client.send("anx.communicate.conversations.update", {
          conversationId: currentConversationId,
          status: "archived"
        }).then((result) => {
          assertCommandOk2(result, "anx.communicate.conversations.update");
        });
        archivedId = currentConversationId;
      }
      const conversationId = await createConversationForContact(client, contact, {
        onConversationAgents: rememberAgents
      });
      return { conversationId, archivedId };
    },
    async history(contact, opts) {
      assertLockedContact(contact);
      const rows = await listConversationRows(client, {
        contactId: contact.id,
        lockedAgent,
        onConversationAgents: rememberAgents
      });
      const forContact = rows.filter((row) => conversationBelongsToContact(row, contact.id, contact));
      const filtered = opts?.includeArchived === false ? forContact.filter((row) => String(row.status || "active").toLowerCase() !== "archived") : forContact;
      return historyForContact(filtered, contact.id, contact);
    }
  };
}

// src/session/command-failure.ts
function trimmed2(value) {
  return typeof value === "string" ? value.trim() : "";
}
function readCommandFailureCode(result) {
  if (!result || typeof result !== "object") return void 0;
  const row = result;
  const top = trimmed2(row.code);
  if (top) return top;
  if (!row.error || typeof row.error !== "object") return void 0;
  const nested = trimmed2(row.error.code);
  return nested || void 0;
}
function nexusSessionCode(code) {
  if (code === "NO_NEXUS_GRANT" || code === "NEEDS_NEXUS_LOGIN") return code;
  return void 0;
}
function commandFailureError(result, fallback) {
  const row = result && typeof result === "object" ? result : {};
  const message = trimmed2(row.message) || fallback;
  const error = new Error(message);
  const code = readCommandFailureCode(result);
  if (code) error.code = code;
  return error;
}

// src/fallback/fallback-transport.ts
function fallbackTransportSelected(transport) {
  if (!transport || typeof transport.complete !== "function") return false;
  const flag = transport.nexusUnavailable;
  try {
    return typeof flag === "function" ? flag() === true : flag === true;
  } catch {
    return false;
  }
}
function fallbackMessagesFromTurns(turns) {
  const messages = [];
  for (const turn of turns || []) {
    const role = turn.role === "assistant" || turn.role === "system" ? turn.role : turn.role === "user" ? "user" : null;
    const content = typeof turn.text === "string" ? turn.text : "";
    if (!role || !content.trim()) continue;
    messages.push({ role, content });
  }
  return messages;
}
function cardText(value) {
  if (typeof value !== "string") return void 0;
  const text = value.trim();
  return text || void 0;
}
function normalizeFallbackCards(cards) {
  if (!Array.isArray(cards)) return [];
  const out = [];
  for (const item of cards) {
    if (!item || typeof item !== "object") continue;
    const row = item;
    const title = cardText(row.title);
    const body = cardText(row.body) || cardText(row.text) || cardText(row.summary);
    const kind = cardText(row.kind);
    const id = cardText(row.id);
    if (!title && !body) continue;
    out.push({
      ...id ? { id } : {},
      ...title ? { title } : {},
      ...body ? { body } : {},
      ...kind ? { kind } : {}
    });
  }
  return out;
}
function assistantFromFallbackCompletion(completion) {
  const choice = completion?.choices?.[0]?.message?.content;
  const text = typeof choice === "string" ? choice : "";
  return { text, cards: normalizeFallbackCards(completion?.cards) };
}

// src/session/resume-inflight.ts
var RESUME_IN_FLIGHT_CODES = /* @__PURE__ */ new Set([
  "RESUME_IN_FLIGHT",
  "GENERATION_IN_PROGRESS",
  "ALREADY_IN_FLIGHT"
]);
var RESUME_IN_FLIGHT_MESSAGE = /(?:resume(?: is)? already in flight|already in flight|generation already in progress)/i;
function readCode(result) {
  if (!result || typeof result !== "object") return "";
  const row = result;
  const top = typeof row.code === "string" ? row.code : "";
  const nested = row.error && typeof row.error === "object" && typeof row.error.code === "string" ? row.error.code : "";
  const kind = typeof row.kind === "string" ? row.kind : "";
  return (top || nested || kind).trim();
}
function readMessage(result) {
  if (!result || typeof result !== "object") return "";
  const row = result;
  const top = typeof row.message === "string" ? row.message : "";
  const nested = row.error && typeof row.error === "object" && typeof row.error.message === "string" ? row.error.message : "";
  return (top || nested).trim();
}
function isResumeInFlight(result) {
  if (!result || typeof result !== "object") return false;
  const code = readCode(result);
  if (code && RESUME_IN_FLIGHT_CODES.has(code)) return true;
  return RESUME_IN_FLIGHT_MESSAGE.test(readMessage(result));
}

// src/model-capabilities.ts
var NON_CHAT_AGENT_CAPABILITIES = [
  "image_gen",
  "t2i",
  "i2i",
  "image_edit",
  "image_to_text",
  "i2t",
  "stt",
  "tts",
  "embedding",
  "video",
  "t2v",
  "i2v",
  "realtime_voice"
];
var NON_CHAT_AGENT_CATEGORIES = ["image", "video", "tts", "stt", "embedding"];
var ALL_REASONING_EFFORT_LEVELS = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh"
];
function normalizeCaps(capabilities) {
  return (capabilities ?? []).map((c) => c.trim().toLowerCase()).filter(Boolean);
}
function normalizeReasoningModelId(externalModelId) {
  return String(externalModelId || "").toLowerCase().trim().replace(/^~+/, "").replace(/^openrouter\//, "");
}
function hasReasoningCapability(capabilities) {
  return normalizeCaps(capabilities).some(
    (c) => c === "reasoning" || c === "thinking" || c === "reasoning_effort" || c.includes("extended_thinking")
  );
}
function isBatchVariantModelId(id) {
  return /:batch\b/.test(id);
}
function isImageOrientedModelId(id) {
  return /gpt-image/.test(id) || /:image\b/.test(id) || /-image(\b|[.-])/.test(id) || /\/image-/.test(id);
}
function inferSupportsReasoning(externalModelId, category, capabilities) {
  const id = normalizeReasoningModelId(externalModelId);
  const cat = String(category ?? "chat").trim().toLowerCase();
  if (cat && cat !== "chat" && cat !== "vl") return false;
  if (isBatchVariantModelId(id) || isImageOrientedModelId(id)) return false;
  if (!id && !hasReasoningCapability(capabilities)) return false;
  if (hasReasoningCapability(capabilities)) return true;
  if (/(^|\/)gpt-[5-9](\b|[.-])/.test(id)) return true;
  if (/(^|\/)gpt-(?:astra|sol|terra|luna|mini)(\b|[.-])/.test(id)) return true;
  if (/(^|\/)o[1-9](\b|[.-])/.test(id)) return true;
  if (/(^|\/)claude-/.test(id)) {
    if (/haiku/.test(id) && !/thinking|:thinking/.test(id)) return false;
    return true;
  }
  if (/grok-(?:[4-9]|latest)(\b|[.-])/.test(id)) return true;
  if (/:thinking\b/.test(id) || /\bthinking\b/.test(id) || /deepseek-r1/.test(id) || /deepseek-reasoner/.test(id) || /qwen3/.test(id) && /thinking/.test(id)) {
    return true;
  }
  return false;
}
function resolveReasoningEffortLevels(externalModelId, category, capabilities) {
  if (!inferSupportsReasoning(externalModelId, category, capabilities)) return null;
  const id = normalizeReasoningModelId(externalModelId);
  if (/(?:^|\/)gpt-(?:astra|sol|terra|luna)(\b|[.-])/.test(id) || /(?:^|\/)gpt-[6-9](\b|[.-])/.test(id) || /gpt-5\.(?:[2-9]|\d{2,})/.test(id) || /codex-max/.test(id) || /gpt-5\.5/.test(id)) {
    return ["none", "minimal", "low", "medium", "high", "xhigh"];
  }
  if (/gpt-5\.1/.test(id)) {
    return ["none", "low", "medium", "high"];
  }
  if (/(^|\/)gpt-5(\b|[.-])/.test(id) || /(?:^|\/)gpt-mini(\b|[.-])/.test(id)) {
    return ["minimal", "low", "medium", "high"];
  }
  if (/(^|\/)claude-/.test(id)) {
    return ["none", "low", "medium", "high"];
  }
  return ["low", "medium", "high"];
}
function modelSupportsToolCalling(capabilities, supportsTools) {
  if (supportsTools === true) return true;
  if (supportsTools === false) return false;
  const caps = capabilities ?? [];
  if (!caps.length) return true;
  return caps.includes("tool_calling") || caps.includes("chat_agent");
}
function isChatAgentPickerModel(model) {
  if (!model) return false;
  if (model.dedicatedGpu) return false;
  const caps = normalizeCaps(model.capabilities);
  const category = String(model.category ?? "").trim().toLowerCase();
  const externalModelId = String(model.externalModelId ?? "").trim().toLowerCase();
  if (/gpt-4o-audio|gpt-audio/.test(externalModelId)) return false;
  if (/:batch\b/.test(externalModelId)) return false;
  if (/-image(\b|[.-])|gpt-image|:image\b/.test(externalModelId)) return false;
  const hasAgentCap = caps.includes("chat_agent") || caps.includes("tool_calling");
  if (hasAgentCap) return true;
  if (!caps.includes("text_gen")) return false;
  if (caps.includes("content_writing")) return false;
  if (NON_CHAT_AGENT_CAPABILITIES.some((c) => caps.includes(c))) return false;
  if (NON_CHAT_AGENT_CATEGORIES.includes(category)) return false;
  return true;
}
function formatCatalogModelLabel(name, vendorLabel) {
  const base = (name ?? "").trim() || "Model";
  const vendor = (vendorLabel ?? "").trim();
  return vendor ? `${base} \xB7 ${vendor}` : base;
}

// src/models/available-models.ts
function unwrapData6(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function hosting(value) {
  const v = String(value || "").trim();
  if (v === "public_cloud" || v === "managed_cloud" || v === "private_cloud" || v === "edge_processing") {
    return v;
  }
  return null;
}
function mapAvailableChatModels(raw) {
  const data = raw && typeof raw === "object" && !Array.isArray(raw) ? unwrapData6(raw) : {};
  const rows = Array.isArray(raw) ? raw : Array.isArray(data.models) ? data.models : Array.isArray(data.items) ? data.items : [];
  const priceScale = data.priceScaleReference && typeof data.priceScaleReference === "object" ? data.priceScaleReference : null;
  const models = [];
  const seen = /* @__PURE__ */ new Set();
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const m = row;
    const id = String(m.id || m._id || m.modelId || "").trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const caps = Array.isArray(m.capabilities) ? m.capabilities.map((c) => String(c)) : [];
    const mapped = {
      capabilities: caps,
      category: m.category != null ? String(m.category) : null,
      dedicatedGpu: m.dedicatedGpu === true,
      externalModelId: m.externalModelId != null ? String(m.externalModelId) : null,
      supportsTools: typeof m.supportsTools === "boolean" ? m.supportsTools : null
    };
    if (!isChatAgentPickerModel(mapped)) continue;
    const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    const modelRef = uuidRe.test(id) || id.startsWith("static:") ? id : `static:${id}`;
    models.push({
      id,
      modelRef,
      displayName: String(m.displayName || m.name || m.label || mapped.externalModelId || id),
      externalModelId: mapped.externalModelId,
      providerId: m.providerId != null ? String(m.providerId) : null,
      intelligenceIndex: typeof m.intelligenceIndex === "number" && Number.isFinite(m.intelligenceIndex) ? m.intelligenceIndex : null,
      chatPriceCreditsPerMillion: typeof m.chatPriceCreditsPerMillion === "number" && Number.isFinite(m.chatPriceCreditsPerMillion) ? m.chatPriceCreditsPerMillion : null,
      preferredHostingType: hosting(m.preferredHostingType),
      availableHostingTypes: Array.isArray(m.availableHostingTypes) ? m.availableHostingTypes.map((t) => String(t)) : [],
      visionSupported: m.visionSupported === true,
      reasoningSupported: m.reasoningSupported === true,
      reasoningEffortLevels: Array.isArray(m.reasoningEffortLevels) ? m.reasoningEffortLevels.map((x) => String(x)) : null,
      capabilities: caps,
      category: mapped.category,
      supportsTools: mapped.supportsTools,
      dataPolicyBadges: Array.isArray(m.dataPolicyBadges) ? m.dataPolicyBadges.map((b) => String(b)) : []
    });
  }
  return { models, priceScaleReference: priceScale };
}
function buildChatModelOverride(selectedId, models) {
  const id = String(selectedId || "").trim();
  if (!id || id === "__agent_default__") return null;
  const hit = models.find((m) => m.id === id || m.modelRef === id);
  if (!hit) {
    return { modelId: id.startsWith("static:") || id.includes("/") ? id : `static:${id}` };
  }
  const override = { modelId: hit.modelRef };
  if (hit.externalModelId) override.externalModelId = hit.externalModelId;
  if (hit.preferredHostingType) override.preferredHostingType = hit.preferredHostingType;
  if (hit.visionSupported) override.visionSupported = true;
  return override;
}
async function listAvailableChatModels(client, payload) {
  const result = await client.send("anx.inference.models.available", {
    ...payload?.agentId ? { agentId: payload.agentId } : {},
    ...payload?.category ? { category: payload.category } : {},
    ...payload?.role ? { role: payload.role } : {}
  });
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const fail = result;
    throw new Error(fail.message || "anx.inference.models.available failed");
  }
  return mapAvailableChatModels(result);
}

// src/outgoing/unsent-turns.ts
function isDiscardableUnsentUserTurn(turn) {
  return turn.role === "user" && (turn.deliveryStatus === "failed" || turn.deliveryStatus === "sending");
}
function latestUnsentUserTurnId(turns) {
  for (let i = turns.length - 1; i >= 0; i -= 1) {
    const turn = turns[i];
    if (turn && isDiscardableUnsentUserTurn(turn)) return turn.id;
  }
  return null;
}
function discardableUnsentTurnIds(turns, requested) {
  const wanted = new Set(requested.filter((id) => typeof id === "string" && id.trim()));
  if (!wanted.size) return [];
  return turns.filter((turn) => wanted.has(turn.id) && isDiscardableUnsentUserTurn(turn)).map((turn) => turn.id);
}

// src/session/locked-thread-memory.ts
var STORAGE_KEY = "nexus.chat.lockedThread.v1";
function clean2(value) {
  return typeof value === "string" ? value.trim() : "";
}
function readMap(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed;
  } catch {
    return {};
  }
}
function readLockedThread(storage, virtualEmployeeId) {
  const id = clean2(virtualEmployeeId);
  if (!storage || !id) return null;
  const row = readMap(storage)[id];
  const conversationId = clean2(row?.conversationId);
  if (!conversationId) return null;
  const agentId = clean2(row?.agentId);
  const greetingText = clean2(row?.greetingText);
  return { conversationId, agentId: agentId || null, ...greetingText ? { greetingText } : {} };
}
function writeLockedThread(storage, virtualEmployeeId, memory) {
  const id = clean2(virtualEmployeeId);
  const conversationId = clean2(memory.conversationId);
  if (!storage || !id || !conversationId) return;
  try {
    const map = readMap(storage);
    const previous = map[id];
    const sameThread = clean2(previous?.conversationId) === conversationId;
    const greetingText = clean2(memory.greetingText) || (sameThread ? clean2(previous?.greetingText) : "");
    map[id] = {
      conversationId,
      agentId: clean2(memory.agentId) || null,
      ...greetingText ? { greetingText } : {}
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
  }
}
function browserLockedThreadStorage() {
  try {
    const storage = globalThis.localStorage;
    if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
      return null;
    }
    return storage;
  } catch {
    return null;
  }
}

// src/tools/schedule-check-back.ts
var SCHEDULE_CHECK_BACK_TOOL_NAME = "schedule_check_back";
function parseScheduleCheckBackResult(result) {
  if (!result || typeof result !== "object") return null;
  const row = result;
  if (row.scheduled !== true) return null;
  if (typeof row.delaySec !== "number" || !Number.isFinite(row.delaySec)) return null;
  if (typeof row.reason !== "string" || !row.reason.trim()) return null;
  if (typeof row.wakeAt !== "string" || !row.wakeAt.trim()) return null;
  return {
    scheduled: true,
    delaySec: row.delaySec,
    reason: row.reason.trim(),
    wakeAt: row.wakeAt,
    watchIds: Array.isArray(row.watchIds) ? row.watchIds.filter((id) => typeof id === "string") : void 0,
    iteration: typeof row.iteration === "number" ? row.iteration : void 0,
    message: typeof row.message === "string" ? row.message : void 0,
    wakeUp: row.wakeUp === true,
    elapsedSinceStartSec: typeof row.elapsedSinceStartSec === "number" ? row.elapsedSinceStartSec : void 0,
    jobStatuses: Array.isArray(row.jobStatuses) ? row.jobStatuses : void 0
  };
}
function isScheduleCheckBackTool(toolName) {
  return toolName === SCHEDULE_CHECK_BACK_TOOL_NAME;
}
function selectPromotedCheckBackRun(runs) {
  let promoted = null;
  for (const run of runs) {
    if (!isScheduleCheckBackTool(run.tool)) continue;
    const parsed = parseScheduleCheckBackResult(run.result);
    if (!parsed || parsed.wakeUp) continue;
    promoted = run;
  }
  return promoted;
}
function checkBackWakeAtMs(result) {
  const parsed = Date.parse(result.wakeAt);
  return Number.isFinite(parsed) ? parsed : Date.now() + result.delaySec * 1e3;
}
function checkBackRemainingMs(result, nowMs = Date.now()) {
  if (result.wakeUp) return 0;
  return Math.max(0, checkBackWakeAtMs(result) - nowMs);
}
function isCheckBackWaiting(result, _nowMs = Date.now()) {
  return !result.wakeUp;
}
function isCheckBackOverdue(result, nowMs = Date.now()) {
  return !result.wakeUp && checkBackRemainingMs(result, nowMs) <= 0;
}
function formatCheckBackCountdown(totalSec) {
  const sec = Math.max(0, Math.ceil(totalSec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
function checkBackProgress(result, nowMs = Date.now()) {
  if (result.wakeUp) return 1;
  const totalMs = Math.max(result.delaySec * 1e3, 1);
  const remaining = checkBackRemainingMs(result, nowMs);
  return Math.min(1, Math.max(0, 1 - remaining / totalMs));
}
function checkBackErrorMessage(err) {
  return (err instanceof Error ? err.message : String(err ?? "")).toLowerCase();
}
function isCheckBackInProgressError(err) {
  const hay = checkBackErrorMessage(err);
  return hay.includes("already processing") || hay.includes("state=active");
}
function isCheckBackAlreadyCompletedError(err) {
  const hay = checkBackErrorMessage(err);
  return hay.includes("already completed");
}
function isCheckBackNoPendingError(err) {
  const hay = checkBackErrorMessage(err);
  return hay.includes("no pending check-back") || hay.includes("check-back job no longer exists");
}
function isCheckBackTriggerSettledError(err) {
  return isCheckBackInProgressError(err) || isCheckBackAlreadyCompletedError(err) || isCheckBackNoPendingError(err);
}

// src/tools/present-file.ts
function asRecord(v) {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  return v;
}
function nonEmptyString(value) {
  return typeof value === "string" && value.trim() ? value.trim() : void 0;
}
var FILE_IDENTITY_KEYS = [
  "fileId",
  "objectKey",
  "presignedUrl",
  "storageReference",
  "explorerUrl",
  "bucketId"
];
function hasPresentFileIdentity(data) {
  return FILE_IDENTITY_KEYS.some((key) => nonEmptyString(data[key]) != null);
}
function currentConsolePath(pathname) {
  if (typeof pathname === "string") return pathname;
  if (typeof window !== "undefined" && window.location) return window.location.pathname || "";
  return "";
}
function storageConsolePrefix(pathname) {
  return currentConsolePath(pathname).startsWith("/b2b") ? "/b2b" : "/user";
}
function buildStorageExplorerUrl(workspaceId, fileId, pathname) {
  if (!workspaceId || !fileId) return null;
  const prefix = storageConsolePrefix(pathname);
  return `${prefix}/storage/browser/${encodeURIComponent(workspaceId)}?file=${encodeURIComponent(fileId)}`;
}
function toConsoleStorageExplorerUrl(url, pathname) {
  if (typeof url !== "string" || !url.trim()) return null;
  const trimmed3 = url.trim();
  const prefix = storageConsolePrefix(pathname);
  try {
    const parsed = new URL(trimmed3, "https://portal.local");
    if (!/^\/(user|b2b)\/storage\/browser\//.test(parsed.pathname)) return trimmed3;
    parsed.pathname = parsed.pathname.replace(/^\/(user|b2b)/, prefix);
    if (/^https?:\/\//i.test(trimmed3)) return parsed.toString();
    return `${parsed.pathname}${parsed.search}`;
  } catch {
    return trimmed3;
  }
}
function fileIdFromStorageExplorerUrl(url) {
  if (typeof url !== "string" || !url.trim()) return null;
  try {
    const file = new URL(url.trim(), "https://portal.local").searchParams.get("file");
    return file && file.trim() ? file.trim() : null;
  } catch {
    return null;
  }
}
function parsePresentFileItem(row) {
  const data = asRecord(row);
  if (!data || !hasPresentFileIdentity(data)) return null;
  const objectKey = nonEmptyString(data.objectKey);
  const fileId = nonEmptyString(data.fileId);
  const workspaceId = nonEmptyString(data.workspaceId);
  const label = typeof data.label === "string" && data.label.trim() ? data.label.trim() : objectKey?.split("/").pop() || fileId || "File";
  const mimeType = typeof data.mimeType === "string" ? data.mimeType : "application/octet-stream";
  const presignedUrl = typeof data.presignedUrl === "string" ? data.presignedUrl : null;
  const explorerUrl = toConsoleStorageExplorerUrl(
    typeof data.explorerUrl === "string" && data.explorerUrl || buildStorageExplorerUrl(workspaceId, fileId)
  );
  return {
    label,
    mimeType,
    presignedUrl,
    explorerUrl,
    storageReference: typeof data.storageReference === "string" ? data.storageReference : null,
    displayMode: data.displayMode === "download" ? "download" : "inline",
    bucketId: typeof data.bucketId === "string" ? data.bucketId : void 0,
    objectKey,
    workspaceId,
    fileId
  };
}
function parsePresentFileItems(result) {
  const root = asRecord(result);
  if (!root) return [];
  if (Array.isArray(root.files)) {
    return root.files.map((row) => parsePresentFileItem(row)).filter((x) => x != null);
  }
  const single = parsePresentFileItem(root);
  return single ? [single] : [];
}
function presentFileKind(mime, label) {
  const n = label.toLowerCase();
  if (mime.startsWith("image/") || /\.(jpe?g|png|gif|webp|svg)$/i.test(n)) return "image";
  if (mime.startsWith("audio/") || /\.(mp3|wav|ogg|m4a|flac)$/i.test(n)) return "audio";
  if (mime.startsWith("video/") || /\.(mp4|webm|mov|m4v)$/i.test(n)) return "video";
  if (mime === "application/pdf" || n.endsWith(".pdf")) return "pdf";
  return "other";
}

// src/tools/tool-call-display.ts
var RESULT_TEXT_MAX = 12e3;
function displayToolCallName(raw) {
  const tool = String(raw || "").trim();
  if (!tool) return { name: "tool", server: null };
  if (!tool.startsWith("mcp__")) return { name: tool, server: null };
  const parts = tool.split("__");
  const server = parts[1]?.trim() || "";
  const name = parts.slice(2).join("__").trim();
  if (parts[0] !== "mcp" || !server || !name) return { name: tool, server: null };
  return { name, server };
}
function clipResultText(text) {
  if (text.length <= RESULT_TEXT_MAX) return text;
  return `${text.slice(0, RESULT_TEXT_MAX)}
\u2026`;
}
function formatToolResultText(result) {
  if (result == null) return null;
  if (typeof result === "string") {
    const text = result.trim();
    if (!text) return null;
    if (text.startsWith("{") && text.endsWith("}") || text.startsWith("[") && text.endsWith("]")) {
      try {
        return clipResultText(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        return clipResultText(text);
      }
    }
    return clipResultText(text);
  }
  if (typeof result === "number" || typeof result === "boolean") return String(result);
  try {
    return clipResultText(JSON.stringify(result, null, 2));
  } catch {
    return null;
  }
}
function presentToolRunRow(run) {
  const named = displayToolCallName(run.tool || run.label);
  const files = parsePresentFileItems(run.result);
  return {
    name: named.name,
    server: named.server,
    status: run.status || "running",
    files,
    resultText: files.length > 0 ? null : formatToolResultText(run.result)
  };
}

// src/tools/media-result.ts
function asRecord2(v) {
  return v && typeof v === "object" ? v : null;
}
function isWorkloadResultApiPath(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  return /\/api\/inference\/workloads\/[^/?#]+\/result(?:\.[a-z0-9]+)?(?:[?#]|$)/i.test(url.trim());
}
function workloadResultPathsNeedFileUrl(images) {
  return images.length > 0 && images.every((img) => isWorkloadResultApiPath(img.imageUrl));
}
function pickUrl(item) {
  if (!item) return "";
  if (typeof item.serveUrl === "string" && item.serveUrl) return item.serveUrl;
  if (typeof item.imageUrl === "string" && item.imageUrl) return item.imageUrl;
  if (typeof item.previewDataUrl === "string" && item.previewDataUrl) return item.previewDataUrl;
  if (typeof item.url === "string" && item.url) return item.url;
  if (typeof item.presignedUrl === "string" && item.presignedUrl) return item.presignedUrl;
  return "";
}
function parseMediaImages(result) {
  const r = asRecord2(result);
  if (!r) return [];
  if (Array.isArray(r.images)) {
    const out = [];
    for (let i = 0; i < r.images.length; i += 1) {
      const item = asRecord2(r.images[i]);
      const imageUrl = pickUrl(item);
      if (!imageUrl) continue;
      const index = typeof item?.index === "number" ? item.index : i + 1;
      const label = typeof item?.label === "string" ? item.label : `Image ${index}`;
      out.push({
        index,
        label,
        imageUrl,
        explorerUrl: typeof item?.explorerUrl === "string" ? item.explorerUrl : null,
        storageReference: typeof item?.storageReference === "string" ? item.storageReference : null,
        bucketId: typeof item?.bucketId === "string" ? item.bucketId : null,
        objectKey: typeof item?.objectKey === "string" ? item.objectKey : null,
        workspaceId: typeof item?.workspaceId === "string" ? item.workspaceId : null,
        fileId: typeof item?.fileId === "string" ? item.fileId : null
      });
    }
    return out;
  }
  const single = pickUrl(r);
  if (single) {
    return [
      {
        index: 1,
        label: "Image 1",
        imageUrl: single,
        explorerUrl: typeof r.explorerUrl === "string" ? r.explorerUrl : null
      }
    ];
  }
  return [];
}
function parseWorkloadMediaImages(workload) {
  const workloadId = typeof workload._id === "string" ? workload._id : typeof workload.workloadId === "string" ? workload.workloadId : String(workload._id ?? workload.workloadId ?? "");
  const payload = asRecord2(workload.resultPayload) ?? {};
  const urls = Array.isArray(payload.batchAcceptedImageUrls) ? payload.batchAcceptedImageUrls : [];
  if (urls.length) {
    return urls.map((raw, i) => ({
      index: i + 1,
      label: `Image ${i + 1}`,
      imageUrl: raw,
      explorerUrl: null
    }));
  }
  const fallback = typeof workload.resultImageUrl === "string" && workload.resultImageUrl || typeof workload.resultServeUrl === "string" && workload.resultServeUrl || typeof payload.resultServeUrl === "string" && payload.resultServeUrl || null;
  if (fallback) {
    return [
      {
        index: 1,
        label: "Image 1",
        imageUrl: fallback,
        explorerUrl: null
      }
    ];
  }
  void workloadId;
  return [];
}
function parseMediaAudioUrl(result) {
  const r = asRecord2(result);
  if (!r) return null;
  if (typeof r.audioUrl === "string" && r.audioUrl) return r.audioUrl;
  if (typeof r.resultServeUrl === "string" && r.resultServeUrl) return r.resultServeUrl;
  return null;
}
function parseMediaWorkloadId(result) {
  const r = asRecord2(result);
  if (!r) return null;
  return typeof r.workloadId === "string" ? r.workloadId : null;
}
function parseUserChoiceOptions(run) {
  const raw = run.args?.options ?? run.result;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (o) => typeof o === "object" && o != null && "label" in o
  ).map((o) => ({
    id: String(o.id ?? o.label),
    label: String(o.label),
    ...typeof o.description === "string" ? { description: o.description } : {},
    ...o.recommended === true ? { recommended: true } : {}
  }));
}

// src/tools/attachment-ingest.ts
var MAX_CHAT_ATTACHMENTS_PER_MESSAGE = 10;
var MAX_CHAT_ATTACHMENT_BYTES = 100 * 1024 * 1024;
var CHAT_CONVERSATION_ATTACHMENT_TTL_MS = 7 * 24 * 60 * 60 * 1e3;
var MIME_EXT = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/gif": ".gif",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
  "image/bmp": ".bmp",
  "image/heic": ".heic",
  "image/heif": ".heif",
  "application/pdf": ".pdf",
  "text/plain": ".txt",
  "text/csv": ".csv",
  "application/json": ".json",
  "audio/webm": ".webm",
  "audio/mpeg": ".mp3",
  "audio/wav": ".wav"
};
function extFromMime(mime) {
  const key = String(mime || "").toLowerCase().split(";")[0]?.trim() || "";
  return MIME_EXT[key] || "";
}
function looksLikeImageFile(file) {
  if (!file) return false;
  const mime = String(file.type || "").toLowerCase();
  if (mime.startsWith("image/")) return true;
  return /\.(png|jpe?g|gif|webp|bmp|svg|heic|heif)$/i.test(String(file.name || ""));
}
function fileDedupeKey(file) {
  return `${file.name || ""}:${file.size}:${file.type || ""}:${file.lastModified || 0}`;
}
function addUniqueFile(out, seen, file) {
  if (!file) return;
  const key = fileDedupeKey(file);
  if (seen.has(key)) return;
  seen.add(key);
  out.push(file);
}
function collectFilesFromClipboard(clipboard) {
  if (!clipboard) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const items = clipboard.items;
  if (items && typeof items.length === "number") {
    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (!item || item.kind !== "file" || typeof item.getAsFile !== "function") continue;
      addUniqueFile(out, seen, item.getAsFile());
    }
  }
  const files = clipboard.files;
  if (files && typeof files.length === "number") {
    for (let i = 0; i < files.length; i += 1) {
      addUniqueFile(out, seen, files[i] || null);
    }
  }
  return out;
}
function collectFilesFromDataTransfer(transfer) {
  return collectFilesFromClipboard(transfer);
}
function dataTransferHasFiles(transfer) {
  const types = transfer?.types;
  if (!types) return false;
  const list = typeof types === "string" ? [types] : Array.from(types);
  return list.some((t) => String(t).toLowerCase() === "files");
}
function ensureNamedFile(file, index = 0) {
  const name = String(file.name || "").trim();
  if (name && name !== "blob") return file;
  if (typeof File === "undefined") return file;
  const ext = extFromMime(file.type) || ".bin";
  return new File([file], `pasted-file-${Date.now()}-${index}${ext}`, {
    type: file.type || "application/octet-stream",
    lastModified: file.lastModified || Date.now()
  });
}
async function snapshotChatFiles(files) {
  const out = [];
  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    if (!file) continue;
    const buf = await file.arrayBuffer();
    const copy = new File([buf], file.name || "blob", {
      type: file.type || "application/octet-stream",
      lastModified: file.lastModified || Date.now()
    });
    out.push(ensureNamedFile(copy, i));
  }
  return out;
}
function partitionChatAttachmentFiles(files, opts) {
  const maxCount = opts?.maxCount ?? MAX_CHAT_ATTACHMENTS_PER_MESSAGE;
  const maxBytes = opts?.maxBytes ?? MAX_CHAT_ATTACHMENT_BYTES;
  const already = Math.max(0, opts?.alreadyPending ?? 0);
  const remainingSlots = Math.max(0, maxCount - already);
  const accepted = [];
  const rejected = [];
  for (const file of files) {
    if (!file || !Number(file.size) || file.size < 1) {
      rejected.push({ file, reason: "empty" });
      continue;
    }
    if (file.size > maxBytes) {
      rejected.push({ file, reason: "too_large" });
      continue;
    }
    if (accepted.length >= remainingSlots) {
      rejected.push({ file, reason: "too_many" });
      continue;
    }
    accepted.push(file);
  }
  return { accepted, rejected };
}
function uploadOptsForChatFileDestination(destination, extra) {
  if (destination === "bucket") {
    return {
      module: "storage-browser",
      ...extra?.workspaceId ? { workspaceId: extra.workspaceId } : {},
      ...extra?.folderId ? { folderId: extra.folderId } : {},
      ...extra?.conversationId ? { conversationId: extra.conversationId } : {}
    };
  }
  const retentionPolicy = extra?.retentionPolicy || (extra?.withExpiry ? { kind: "temporary", maxRetentionMs: CHAT_CONVERSATION_ATTACHMENT_TTL_MS } : void 0);
  return {
    module: "chat-attachment",
    ...extra?.conversationId ? { conversationId: extra.conversationId } : {},
    ...retentionPolicy ? { retentionPolicy } : {}
  };
}

// src/tools/pending-pause.ts
var asRecord3 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var str2 = (value) => typeof value === "string" && value.trim() ? value.trim() : null;
function normalizePendingPauseKind(raw) {
  return raw === "approval" || raw === "mode_switch" || raw === "org_context" ? raw : "client_tool";
}
function normalizeClientToolAccess(raw) {
  return raw === "read" ? "read" : "write";
}
function parsePendingApprovalCard(data) {
  const d = asRecord3(data);
  if (!d) return null;
  const callId = str2(d.callId);
  if (!callId) return null;
  return {
    callId,
    kind: "approval",
    name: str2(d.name) ?? str2(d.command) ?? "action",
    command: str2(d.command) ?? str2(d.name) ?? "action",
    arguments: asRecord3(d.arguments) ?? {},
    mutationClass: str2(d.mutationClass),
    mode: str2(d.mode),
    preview: d.preview ?? null
  };
}
function parsePendingModeSwitchCard(data) {
  const d = asRecord3(data);
  if (!d) return null;
  const callId = str2(d.callId);
  if (!callId) return null;
  return {
    callId,
    kind: "mode_switch",
    from: str2(d.from),
    to: str2(d.to),
    reason: str2(d.reason),
    planRef: str2(d.planRef)
  };
}
function parsePendingOrgContextCard(data) {
  const d = asRecord3(data);
  if (!d) return null;
  const callId = str2(d.callId);
  const orgId = str2(d.orgId);
  if (!callId || !orgId) return null;
  return {
    callId,
    kind: "org_context",
    name: str2(d.name) ?? "companion_handoff",
    orgId,
    orgName: str2(d.orgName),
    agentName: str2(d.agentName),
    reason: str2(d.reason)
  };
}
function parsePendingClientToolCard(data) {
  const d = asRecord3(data);
  if (!d) return null;
  const callId = str2(d.callId);
  const name = str2(d.name);
  if (!callId || !name) return null;
  return {
    callId,
    kind: "client_tool",
    name,
    arguments: asRecord3(d.arguments) ?? {},
    access: normalizeClientToolAccess(d.access),
    requiresApproval: d.requiresApproval === true,
    action: d.action === "bind" ? "bind" : "request"
  };
}
function parsePendingPauseCard(eventType, data) {
  if (eventType === "approval_request") return parsePendingApprovalCard(data);
  if (eventType === "mode_switch_request") return parsePendingModeSwitchCard(data);
  if (eventType === "org_context_request") return parsePendingOrgContextCard(data);
  if (eventType === "client_tool_request") return parsePendingClientToolCard(data);
  return null;
}
function normalizePendingResumeDecision(kind, result) {
  const r = asRecord3(result) ?? {};
  const approved = r.approved === true;
  const to = r.to === "plan" || r.to === "agent" || r.to === "ask" ? r.to : null;
  const switchToMode = r.switchToMode === "agent" || r.switchToMode === "plan" || r.switchToMode === "ask" ? r.switchToMode : null;
  if (kind === "org_context") {
    const allow = r.decision === "allow_thread" || r.decision === void 0 && approved;
    return { approved: allow, to: null, switchToMode: null };
  }
  if (kind === "mode_switch") return { approved, to, switchToMode: null };
  if (kind === "approval") return { approved, to: null, switchToMode };
  return { approved, to: null, switchToMode: null };
}

// src/tools/ask-user-choice.ts
var asRecord4 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var str3 = (value) => typeof value === "string" && value.trim() ? value.trim() : null;
var num = (value) => typeof value === "number" && Number.isFinite(value) ? value : typeof value === "string" && value.trim() && Number.isFinite(Number(value)) ? Number(value) : null;
function parseOptions(raw) {
  if (!Array.isArray(raw)) return [];
  const options = [];
  for (const entry of raw) {
    const o = asRecord4(entry);
    if (!o) continue;
    const label = str3(o.label);
    if (!label) continue;
    options.push({
      id: str3(o.id) ?? label,
      label,
      ...str3(o.description) ? { description: str3(o.description) } : {},
      ...o.recommended === true ? { recommended: true } : {}
    });
  }
  return options;
}
function parseTarget(raw) {
  const o = asRecord4(raw);
  const groupId = o ? str3(o.groupId) : null;
  if (groupId) return { kind: "group", groupId };
  return { kind: "chatter" };
}
function parseUserChoiceQuestion(raw) {
  const d = asRecord4(raw);
  if (!d) return null;
  const questionId = str3(d.questionId);
  const question = str3(d.question);
  if (!questionId || !question) return null;
  const status = str3(d.status);
  return {
    questionId,
    question,
    options: parseOptions(d.options),
    multiSelect: d.multiSelect === true,
    target: parseTarget(d.target),
    rememberDecision: d.rememberDecision === true,
    topicKey: str3(d.topicKey),
    summary: str3(d.summary),
    urgency: str3(d.urgency) ?? "normal",
    deadlineSeconds: num(d.deadlineSeconds),
    onTimeout: str3(d.onTimeout) ?? "wait",
    status: status === "answered" || status === "expired" || status === "cancelled" ? status : "open",
    askedAt: str3(d.askedAt) ?? "",
    deadlineAt: str3(d.deadlineAt),
    answeredAt: str3(d.answeredAt)
  };
}
function buildQuestionAnswer(input) {
  const seen = /* @__PURE__ */ new Set();
  const selectedIds = [];
  for (const raw of input.selectedIds ?? []) {
    const id = str3(raw);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    selectedIds.push(id);
  }
  const scope = input.persist?.scope;
  const persist = input.persist ? {
    ...input.persist.enabled === void 0 ? {} : { enabled: input.persist.enabled },
    ...scope === "user" || scope === "org" || scope === "agent" ? { scope } : {},
    why: str3(input.persist.why)
  } : null;
  return {
    questionId: input.questionId,
    selectedIds,
    customText: str3(input.customText),
    explanation: str3(input.explanation),
    ...persist ? { persist } : {}
  };
}
function questionAnswerIsActionable(answer) {
  return answer.selectedIds.length > 0 || !!str3(answer.customText);
}
function userChoiceQuestionIsExpired(question, nowMs = Date.now()) {
  if (!question || question.status !== "open") return false;
  const at = question.deadlineAt ? Date.parse(question.deadlineAt) : NaN;
  return Number.isFinite(at) ? nowMs > at : false;
}

// src/tools/plan-card.ts
var asRecord5 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var str4 = (value) => typeof value === "string" && value.trim() ? value.trim() : null;
var num2 = (value) => typeof value === "number" && Number.isFinite(value) ? value : null;
var TODO_LINE_RE = /^(\s*)-\s*\[([ xX>/-])\]\s*(.*)$/;
var STATUS_BY_MARKER = {
  " ": "pending",
  ">": "in_progress",
  "/": "in_progress",
  x: "done",
  X: "done",
  "-": "cancelled"
};
function parsePlanTodos(markdown) {
  const items = [];
  const lines = (markdown ?? "").split("\n");
  for (const line of lines) {
    const match = TODO_LINE_RE.exec(line ?? "");
    if (!match) continue;
    const marker = match[2] ?? " ";
    items.push({
      index: items.length + 1,
      status: STATUS_BY_MARKER[marker] ?? "pending",
      text: (match[3] ?? "").trim()
    });
  }
  return items;
}
function summarizePlanTodos(markdown) {
  const summary = { pending: 0, in_progress: 0, done: 0, cancelled: 0, total: 0 };
  for (const todo of parsePlanTodos(markdown)) {
    summary[todo.status] += 1;
    summary.total += 1;
  }
  return summary;
}
function parsePlanCard(raw) {
  const d = asRecord5(raw);
  if (!d) return null;
  const planId = str4(d.planId);
  const title = str4(d.title);
  if (!planId || !title) return null;
  const markdown = typeof d.markdown === "string" ? d.markdown : void 0;
  const todos = markdown != null ? parsePlanTodos(markdown) : parsePlanTodoArray(d.todos);
  return {
    planId,
    title,
    ...str4(d.description) ? { description: str4(d.description) } : {},
    status: str4(d.status) ?? "draft",
    revision: num2(d.revision),
    ...markdown != null ? { markdown } : {},
    todos,
    updatedAt: str4(d.updatedAt)
  };
}
function parsePlanTodoArray(raw) {
  if (!Array.isArray(raw)) return [];
  const items = [];
  for (const entry of raw) {
    const o = asRecord5(entry);
    if (!o) continue;
    const text = str4(o.text);
    if (!text) continue;
    items.push({
      index: items.length + 1,
      status: normalizePlanTodoStatus(o.status),
      text
    });
  }
  return items;
}
function normalizePlanTodoStatus(raw) {
  const s = str4(raw);
  if (s === "in_progress" || s === "done" || s === "cancelled") return s;
  return "pending";
}
function parsePlanPointer(raw) {
  const d = asRecord5(raw);
  if (!d) return null;
  const planId = str4(d.planId);
  if (!planId) return null;
  return {
    planId,
    ...str4(d.title) ? { title: str4(d.title) } : {},
    ...str4(d.status) ? { status: str4(d.status) } : {},
    revision: num2(d.revision),
    todos: parsePlanTodoArray(d.todos)
  };
}
function planProgressLabel(todos) {
  const total = todos.length;
  const done = todos.filter((t) => t.status === "done" || t.status === "cancelled").length;
  return { done, total, label: `${done}/${total} done` };
}

// src/tools/precedent.ts
var asRecord6 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var str5 = (value) => typeof value === "string" && value.trim() ? value.trim() : null;
function labelsOf(value) {
  if (!Array.isArray(value)) return [];
  return value.map((entry) => str5(entry) ?? str5(asRecord6(entry)?.label)).filter((label) => Boolean(label));
}
function parsePrecedentUse(result) {
  const data = asRecord6(result);
  if (!data) return null;
  const nested = asRecord6(data.decision) ?? asRecord6(data.match) ?? data;
  const decisionId = str5(nested.decisionId) ?? str5(nested.id) ?? str5(data.decisionId) ?? str5(data.decision_id);
  if (!decisionId) return null;
  return {
    decisionId,
    summary: str5(nested.summary) ?? str5(data.summary),
    usageId: str5(data.usageId) ?? str5(nested.usageId),
    scope: str5(nested.scope) ?? str5(data.scope),
    chosenLabels: labelsOf(nested.chosenLabels ?? data.chosenLabels)
  };
}
var PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON = "Did not fit this case";

// src/tools/client-tool-registry.ts
function normalizeName(name) {
  return typeof name === "string" ? name.trim() : "";
}
function clientToolAccessOf(descriptor) {
  return descriptor?.access === "read" ? "read" : "write";
}
function clientToolAvailabilityOf(descriptor) {
  return descriptor?.availability === "discoverable" ? "discoverable" : "pinned";
}
function resolveClientToolEntry(name, registered) {
  const n = normalizeName(name);
  if (!n) return void 0;
  const exact = registered.get(n);
  if (exact) return exact;
  const wire = n.replace(/\./g, "_");
  for (const [key, entry] of registered.entries()) {
    if (key.replace(/\./g, "_") === wire) return entry;
  }
  return void 0;
}
function normalizeConceptSlugs(raw) {
  if (!Array.isArray(raw)) return void 0;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const value of raw) {
    if (typeof value !== "string") continue;
    const slug = value.trim();
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    out.push(slug);
  }
  return out.length ? out : void 0;
}
var ClientToolRegistry = class {
  constructor() {
    this.tools = /* @__PURE__ */ new Map();
  }
  /** Register (or replace) a tool by name. A blank name is ignored. */
  register(input) {
    const name = normalizeName(input?.name);
    if (!name || typeof input.handler !== "function") return;
    const conceptSlugs = normalizeConceptSlugs(input.conceptSlugs);
    const descriptor = {
      name,
      ...input.description ? { description: input.description } : {},
      ...input.parameters ? { parameters: input.parameters } : {},
      ...input.access ? { access: input.access } : {},
      ...input.availability ? { availability: input.availability } : {},
      ...conceptSlugs ? { conceptSlugs } : {}
    };
    this.tools.set(name, { descriptor, handler: input.handler });
  }
  /** Register from an existing `ChatToolDescriptor` + handler (legacy shape). */
  registerDescriptor(descriptor, handler) {
    const name = normalizeName(descriptor?.name);
    if (!name || typeof handler !== "function") return;
    const conceptSlugs = normalizeConceptSlugs(descriptor?.conceptSlugs);
    this.tools.set(name, {
      descriptor: {
        ...descriptor,
        name,
        ...conceptSlugs ? { conceptSlugs } : { conceptSlugs: void 0 }
      },
      handler
    });
  }
  has(name) {
    return this.tools.has(normalizeName(name)) || // A wire-form name (`app_xcamp_suggestion_show`) must resolve to the tool
    // registered under its dotted host name, or the pause that names it in
    // wire form reports "no handler" and the tool silently never runs.
    this.resolveEntry(name) !== void 0;
  }
  /**
   * Resolve an entry by exact name, or by wire form (dots ↔ underscores).
   * Mirrors `isIndexedClientTool`, so a name that passes the index gate always
   * resolves to the same tool here instead of returning null.
   */
  resolveEntry(name) {
    return resolveClientToolEntry(name, this.tools);
  }
  get(name) {
    return this.resolveEntry(name);
  }
  get size() {
    return this.tools.size;
  }
  /** The underlying map, so the existing resolution helper keeps working. */
  map() {
    return this.tools;
  }
  entries() {
    return [...this.tools.entries()];
  }
  /** Pinned tools (and pinned only), in the `browserFunctionCalls` shape. */
  pinnedSchemas() {
    const out = [];
    for (const { descriptor } of this.tools.values()) {
      if (clientToolAvailabilityOf(descriptor) !== "pinned") continue;
      out.push({
        name: descriptor.name,
        description: descriptor.description || `Client tool ${descriptor.name}`,
        // Carry the declared access here too, for the same reason the bind
        // result does: without it the server treats a `read` pinned tool as
        // `write` and wrongly pauses it for approval in Plan mode.
        access: clientToolAccessOf(descriptor),
        parameters: {
          type: "object",
          properties: {},
          ...descriptor.parameters || {}
        }
      });
    }
    return out;
  }
  /** Discoverable tools as the compact index sent with a message. */
  indexEntries() {
    const out = [];
    for (const { descriptor } of this.tools.values()) {
      if (clientToolAvailabilityOf(descriptor) !== "discoverable") continue;
      const conceptSlugs = normalizeConceptSlugs(descriptor.conceptSlugs);
      out.push({
        name: descriptor.name,
        description: descriptor.description || `Client tool ${descriptor.name}`,
        access: clientToolAccessOf(descriptor),
        ...conceptSlugs ? { conceptSlugs } : {}
      });
    }
    return out;
  }
  /**
   * Full schema for one tool (used to answer a `bind_client_tool` pause), or
   * null when the name is unknown / not registered.
   */
  schemaFor(name) {
    const entry = this.resolveEntry(name);
    if (!entry) return null;
    return {
      name: entry.descriptor.name,
      description: entry.descriptor.description || `Client tool ${entry.descriptor.name}`,
      // Preserve the declared access across the bind round-trip so a `read`
      // discoverable tool does not become a plan-mode write after binding.
      access: clientToolAccessOf(entry.descriptor),
      parameters: {
        type: "object",
        properties: {},
        ...entry.descriptor.parameters || {}
      }
    };
  }
  /** `bind_client_tool` result the server expects: `{ extraFunctionSchemas: [...] }`. */
  bindResult(name) {
    const schema = this.schemaFor(name);
    return schema ? { extraFunctionSchemas: [schema] } : null;
  }
};
function isIndexedClientTool(name, index) {
  const n = normalizeName(name);
  if (!n || !index?.length) return false;
  const wire = n.replace(/\./g, "_");
  return index.some(
    (e) => e?.name === n || e?.name === wire || e?.name?.replace(/\./g, "_") === wire
  );
}
function localClientToolIndexFingerprint(index) {
  if (!index?.length) return null;
  const canonical = [...index].filter((e) => e?.name).map((e) => {
    const slugs = normalizeConceptSlugs(e.conceptSlugs);
    return `${e.name}${e.description ?? ""}${e.access ?? "write"}${e.pack ?? ""}${slugs ? [...slugs].sort().join(",") : ""}`;
  }).sort();
  if (!canonical.length) return null;
  let h = 5381;
  const joined = canonical.join("");
  for (let i = 0; i < joined.length; i += 1) {
    h = (h << 5) + h + joined.charCodeAt(i) | 0;
  }
  return `f${(h >>> 0).toString(16)}`;
}

// src/mode-transition.ts
var asRecord7 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var asMode = (value) => value === "plan" || value === "agent" ? value : "ask";
function parseModeChangedEvent(data) {
  const d = asRecord7(data);
  if (!d) return null;
  const conversationId = typeof d.conversationId === "string" ? d.conversationId : "";
  if (!conversationId) return null;
  const switchedBy = d.switchedBy === "agent" || d.switchedBy === "system" ? d.switchedBy : "user";
  return {
    conversationId,
    from: asMode(d.from),
    to: asMode(d.to),
    switchedBy,
    reason: typeof d.reason === "string" ? d.reason : "",
    catalogRevision: typeof d.catalogRevision === "number" && Number.isFinite(d.catalogRevision) ? d.catalogRevision : 0,
    planRef: typeof d.planRef === "string" ? d.planRef : null
  };
}
function detectReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
function idleState(reducedMotion) {
  return {
    from: null,
    to: null,
    startedAt: null,
    durationMs: 0,
    phase: "idle",
    progress: 0,
    remainingMs: 0,
    reducedMotion
  };
}
function useModeTransition(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const durationMs = Math.max(0, opts.durationMs ?? 600);
  const tickMs = Math.max(16, opts.tickMs ?? 50);
  const reducedMotion = opts.reducedMotion ?? detectReducedMotion();
  let state = idleState(reducedMotion);
  const listeners2 = /* @__PURE__ */ new Set();
  let timer = null;
  const emit2 = () => listeners2.forEach((l) => l(state));
  const clearTimer = () => {
    if (timer != null) clearInterval(timer);
    timer = null;
  };
  const settle = () => {
    clearTimer();
    state = { ...state, phase: "settled", progress: 1, remainingMs: 0 };
    emit2();
  };
  const tick = () => {
    if (state.phase !== "transitioning" || state.startedAt == null) {
      clearTimer();
      return;
    }
    const elapsed = now() - state.startedAt;
    const progress = state.durationMs > 0 ? Math.min(1, elapsed / state.durationMs) : 1;
    state = { ...state, progress, remainingMs: Math.max(0, state.durationMs - elapsed) };
    emit2();
    if (progress >= 1) settle();
  };
  const start = (to, startOpts) => {
    clearTimer();
    const from = startOpts?.from ?? state.to ?? state.from ?? null;
    if (reducedMotion) {
      state = {
        from,
        to,
        startedAt: now(),
        durationMs,
        phase: "settled",
        progress: 1,
        remainingMs: 0,
        reducedMotion: true
      };
      emit2();
      return;
    }
    state = {
      from,
      to,
      startedAt: now(),
      durationMs,
      phase: "transitioning",
      progress: 0,
      remainingMs: durationMs,
      reducedMotion: false
    };
    emit2();
    timer = setInterval(tick, tickMs);
  };
  const cancel = () => {
    clearTimer();
    state = idleState(reducedMotion);
    emit2();
  };
  return {
    getState: () => state,
    subscribe: (listener) => {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    },
    start,
    cancel,
    destroy: () => {
      clearTimer();
      listeners2.clear();
    }
  };
}
function formatModeTransitionCountdown(remainingMs) {
  const sec = Math.max(0, remainingMs) / 1e3;
  return `${sec.toFixed(1)}s`;
}
function modeLabel(mode) {
  if (mode === "ask") return "Ask";
  if (mode === "plan") return "Plan";
  if (mode === "agent") return "Agent";
  return "unset";
}

// src/session/chat-cache.ts
var DEFAULT_CHAT_CACHE_MAX_BYTES = 100 * 1024 * 1024;
var CHAT_CACHE_KEY_PREFIX = "nexus:chat-cache:v1";
function listKey(parts, status) {
  const scope = parts.scope?.trim() || "anon";
  const variant = status?.trim() || "active";
  return `${CHAT_CACHE_KEY_PREFIX}:list:${scope}:${variant}`;
}
function threadKey(parts, conversationId) {
  const scope = parts.scope?.trim() || "anon";
  return `${CHAT_CACHE_KEY_PREFIX}:thread:${scope}:${conversationId}`;
}
var chatCacheListKey = listKey;
var chatCacheThreadKey = threadKey;
var MemoryChatCacheAdapter = class {
  constructor() {
    this.map = /* @__PURE__ */ new Map();
  }
  get(key) {
    return this.map.get(key) ?? null;
  }
  set(key, value) {
    this.map.set(key, value);
  }
  delete(key) {
    this.map.delete(key);
  }
  keys() {
    return [...this.map.keys()];
  }
};
var ChatCacheStore = class {
  constructor(options) {
    this.tracked = /* @__PURE__ */ new Map();
    this.bytes = 0;
    this.evictions = 0;
    this.writeFailures = 0;
    this.ready = null;
    this.adapter = options.adapter;
    this.maxBytes = Number.isFinite(options.maxBytes) && options.maxBytes > 0 ? Math.floor(options.maxBytes) : DEFAULT_CHAT_CACHE_MAX_BYTES;
    this.ttlMs = Number.isFinite(options.ttlMs) && options.ttlMs > 0 ? Math.floor(options.ttlMs) : 7 * 24 * 60 * 60 * 1e3;
    this.now = options.now ?? (() => Date.now());
  }
  async ensureIndexed() {
    if (this.ready) return this.ready;
    this.ready = (async () => {
      try {
        const keys = await this.adapter.keys();
        for (const key of keys) {
          const entry = await this.safeReadIndexEntry(key);
          if (!entry) continue;
          this.tracked.set(key, entry);
          this.bytes += entry.bytes;
        }
      } catch {
      }
    })();
    return this.ready;
  }
  async safeReadIndexEntry(key) {
    try {
      const raw = await this.adapter.get(key);
      if (raw == null) return null;
      return { bytes: raw.length, touched: this.now() };
    } catch {
      return null;
    }
  }
  async get(key) {
    await this.ensureIndexed();
    let raw;
    try {
      raw = await this.adapter.get(key);
    } catch {
      return null;
    }
    if (raw == null) {
      this.tracked.delete(key);
      return null;
    }
    const entry = this.tracked.get(key);
    if (entry && this.now() - entry.touched > this.ttlMs) {
      await this.delete(key);
      return null;
    }
    if (entry) entry.touched = this.now();
    else {
      this.tracked.set(key, { bytes: raw.length, touched: this.now() });
      this.bytes += raw.length;
    }
    return raw;
  }
  async set(key, value) {
    await this.ensureIndexed();
    try {
      await this.adapter.set(key, value);
    } catch {
      this.writeFailures += 1;
      return;
    }
    const prev = this.tracked.get(key);
    if (prev) this.bytes -= prev.bytes;
    this.tracked.set(key, { bytes: value.length, touched: this.now() });
    this.bytes += value.length;
    await this.evictToBudget();
  }
  async delete(key) {
    try {
      await this.adapter.delete(key);
    } catch {
    }
    const prev = this.tracked.get(key);
    if (prev) {
      this.bytes = Math.max(0, this.bytes - prev.bytes);
      this.tracked.delete(key);
    }
  }
  /** Drop every entry this store owns (`keys()` prefix-filtered). */
  async clear() {
    let keys;
    try {
      keys = await this.adapter.keys();
    } catch {
      keys = [...this.tracked.keys()];
    }
    for (const key of keys) {
      if (key.startsWith(CHAT_CACHE_KEY_PREFIX)) await this.delete(key);
    }
    this.tracked.clear();
    this.bytes = 0;
  }
  stats() {
    return {
      bytes: this.bytes,
      maxBytes: this.maxBytes,
      entries: this.tracked.size,
      evictions: this.evictions,
      writeFailures: this.writeFailures
    };
  }
  async evictToBudget() {
    if (this.bytes <= this.maxBytes) return;
    const ordered = [...this.tracked.entries()].sort((a, b) => a[1].touched - b[1].touched);
    for (const [key] of ordered) {
      if (this.bytes <= this.maxBytes) break;
      await this.delete(key);
      this.evictions += 1;
    }
  }
  async getConversationList(parts, status) {
    const raw = await this.get(listKey(parts, status));
    if (!raw) return null;
    return safeJson(raw);
  }
  async putConversationList(parts, list, status) {
    await this.set(listKey(parts, status), JSON.stringify(list));
  }
  async getThreadSkeleton(parts, conversationId) {
    const raw = await this.get(threadKey(parts, conversationId));
    if (!raw) return null;
    return safeJson(raw);
  }
  async putThreadSkeleton(parts, skeleton) {
    await this.set(threadKey(parts, skeleton.conversationId), JSON.stringify(skeleton));
  }
  /**
   * Update only the cached usage meter for a conversation, leaving the turns
   * untouched. A no-op when no skeleton is cached yet (the next full persist
   * will carry the usage). Keeps a new turn's context/cache reading fresh
   * without re-serializing the whole transcript.
   */
  async putThreadUsage(parts, conversationId, usage) {
    const existing = await this.getThreadSkeleton(parts, conversationId);
    if (!existing) return;
    await this.putThreadSkeleton(parts, { ...existing, usage });
  }
  async invalidateConversation(parts, conversationId) {
    await this.delete(threadKey(parts, conversationId));
  }
};
function safeJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
var PREVIEW_MAX = 160;
function buildThreadSkeleton(conversationId, turns, opts) {
  const skeletons = turns.map((turn) => ({
    id: String(turn.id),
    role: turn.role,
    createdAt: turn.createdAt ?? null,
    preview: typeof turn.text === "string" ? turn.text.slice(0, PREVIEW_MAX) : null,
    senderId: turn.senderId ?? null,
    senderName: turn.senderName ?? null
  }));
  return {
    conversationId,
    cachedAt: opts?.cachedAt ?? Date.now(),
    lastMessageId: skeletons.length ? skeletons[skeletons.length - 1].id : null,
    firstMessageId: skeletons.length ? skeletons[0].id : null,
    hasMore: Boolean(opts?.hasMore),
    turns: skeletons,
    usage: opts?.usage ?? null
  };
}

// src/agent-runs/api.ts
function unwrapData7(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  if (r.response && typeof r.response === "object") {
    const response = r.response;
    if (response.responseObject && typeof response.responseObject === "object") {
      return response.responseObject;
    }
  }
  return r;
}
function assertOk3(result, fallback) {
  if (result && typeof result === "object" && "ok" in result && result.ok === false) {
    const failure = result;
    throw new Error(failure.message || `${fallback}: ${failure.kind}`);
  }
  return unwrapData7(result);
}
function runIdPayload(id) {
  const runId = typeof id.runId === "string" && id.runId.trim() ? id.runId.trim() : "";
  const workloadId = typeof id.workloadId === "string" && id.workloadId.trim() ? id.workloadId.trim() : "";
  const resolved = workloadId || runId;
  if (!resolved) throw new Error("runId or workloadId is required");
  return { workloadId: resolved, runId: runId || resolved };
}
function mapPendingApproval(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw;
  const str6 = (v) => typeof v === "string" && v.trim() ? v.trim() : null;
  const approvalKind = str6(r.approvalKind);
  if (!approvalKind) return null;
  return {
    approvalKind,
    elevationId: str6(r.elevationId),
    pack: str6(r.pack),
    command: str6(r.command),
    reason: str6(r.reason),
    resourceRef: r.resourceRef && typeof r.resourceRef === "object" && !Array.isArray(r.resourceRef) ? r.resourceRef : null,
    authRequestId: str6(r.authRequestId),
    requiredOnboardingType: str6(r.requiredOnboardingType),
    ...typeof r.onboardingSatisfied === "boolean" ? { onboardingSatisfied: r.onboardingSatisfied } : {}
  };
}
function mapAgentRunRow(row) {
  if (!row || typeof row !== "object") return null;
  const runId = String(row.runId || row.workloadId || row._id || row.id || "").trim();
  if (!runId) return null;
  const plan = row.plan && typeof row.plan === "object" ? row.plan : null;
  const tasks = Array.isArray(row.tasks) ? row.tasks : [];
  return {
    runId,
    workloadId: row.workloadId != null ? String(row.workloadId) : runId,
    origin: row.origin != null ? String(row.origin) : null,
    status: String(row.status || row.state || "unknown"),
    mission: typeof row.mission === "string" ? row.mission : typeof row.params?.mission === "string" ? String(row.params.mission) : null,
    name: typeof row.name === "string" && row.name.trim() ? row.name.trim() : typeof row.runName === "string" && row.runName.trim() ? row.runName.trim() : null,
    description: typeof row.description === "string" && row.description.trim() ? row.description.trim() : typeof row.runDescription === "string" && row.runDescription.trim() ? row.runDescription.trim() : null,
    parentConversationId: row.parentConversationId != null ? String(row.parentConversationId) : null,
    linkedConversationId: row.linkedConversationId != null ? String(row.linkedConversationId) : null,
    costLimitMinor: typeof row.costLimitMinor === "number" ? row.costLimitMinor : typeof row.costLimit === "number" ? row.costLimit : null,
    costUsedMinor: typeof row.costUsedMinor === "number" ? row.costUsedMinor : typeof row.costCents === "number" ? row.costCents : null,
    plan,
    tasks,
    toolCallsSummary: row.toolCallsSummary ?? null,
    parentCallId: typeof row.parentCallId === "string" && row.parentCallId.trim() ? row.parentCallId.trim() : null,
    pendingApproval: mapPendingApproval(row.pendingApproval),
    createdAt: row.createdAt != null ? String(row.createdAt) : null,
    updatedAt: row.updatedAt != null ? String(row.updatedAt) : null
  };
}
async function listAgentRuns(client, payload = {}) {
  const result = await client.send("anx.inference.workloads.list", payload);
  const data = assertOk3(result, "workloads.list failed");
  const rows = Array.isArray(data.items) ? data.items : Array.isArray(data.workloads) ? data.workloads : Array.isArray(data) ? data : [];
  return {
    items: rows.map((r) => mapAgentRunRow(r)).filter(Boolean),
    raw: data
  };
}
async function getAgentRun(client, id) {
  const result = await client.send("anx.inference.workloads.get", runIdPayload(id));
  const data = assertOk3(result, "workloads.get failed");
  const mapped = mapAgentRunRow(data);
  if (!mapped) throw new Error("workloads.get returned no run");
  return mapped;
}
async function pauseAgentRun(client, id) {
  const result = await client.send("anx.inference.workloads.pause", runIdPayload(id));
  return assertOk3(result, "workloads.pause failed");
}
async function cancelAgentRun(client, id) {
  const result = await client.send("anx.inference.workloads.cancel", runIdPayload(id));
  return assertOk3(result, "workloads.cancel failed");
}
async function resumeAgentRun(client, id) {
  const result = await client.send("anx.inference.workloads.resume", runIdPayload(id));
  return assertOk3(result, "workloads.resume failed");
}
async function messageAgentRun(client, input) {
  const result = await client.send("anx.inference.workloads.message", {
    ...runIdPayload(input),
    text: String(input.text || ""),
    delivery: input.delivery
  });
  return assertOk3(result, "workloads.message failed");
}
async function getAgentRunPlan(client, id) {
  const result = await client.send("anx.inference.workloads.plan.get", runIdPayload(id));
  const data = assertOk3(result, "workloads.plan.get failed");
  if (data.plan && typeof data.plan === "object") return data.plan;
  if (data.title || data.steps) return data;
  return null;
}
async function listAgentRunTasks(client, id) {
  const result = await client.send("anx.inference.workloads.tasks.list", runIdPayload(id));
  const data = assertOk3(result, "workloads.tasks.list failed");
  const rows = Array.isArray(data.tasks) ? data.tasks : Array.isArray(data.items) ? data.items : [];
  return rows;
}
async function updateAgentRunTask(client, input) {
  const result = await client.send("anx.inference.workloads.tasks.update", {
    ...runIdPayload(input),
    taskId: input.taskId,
    ...input.status != null ? { status: input.status } : {},
    ...input.title != null ? { title: input.title } : {},
    ...input.detail !== void 0 ? { detail: input.detail } : {}
  });
  return assertOk3(result, "workloads.tasks.update failed");
}

// src/agent-runs/collect-runs.ts
var ACTIVE_STRIP_STATUSES = /* @__PURE__ */ new Set([
  "running",
  "paused",
  "queued",
  "pending",
  "awaiting_approval"
]);
function isSubAgentRun(run) {
  return run.kind === "sub_agent" || run.tool === "run_sub_agent" || Boolean(run.subAgentRunId) || run.subAgentFinalStatus != null;
}
function missionFrom(run) {
  if (typeof run.args?.mission === "string" && run.args.mission.trim()) {
    return run.args.mission.trim();
  }
  if (typeof run.subAgentName === "string" && run.subAgentName.trim()) {
    return run.subAgentName.trim();
  }
  if (typeof run.label === "string" && run.label && run.label !== "run_sub_agent") {
    return run.label;
  }
  return "Subagent";
}
function nameFrom(run) {
  if (typeof run.subAgentName === "string" && run.subAgentName.trim()) {
    return run.subAgentName.trim();
  }
  if (typeof run.args?.name === "string" && run.args.name.trim()) return run.args.name.trim();
  if (run.result && typeof run.result === "object" && typeof run.result.name === "string") {
    const n = String(run.result.name).trim();
    return n || null;
  }
  return null;
}
function descriptionFrom(run) {
  if (typeof run.subAgentDescription === "string" && run.subAgentDescription.trim()) {
    return run.subAgentDescription.trim();
  }
  if (typeof run.args?.description === "string" && run.args.description.trim()) {
    return run.args.description.trim();
  }
  if (run.result && typeof run.result === "object" && typeof run.result.description === "string") {
    const d = String(run.result.description).trim();
    return d || null;
  }
  return null;
}
function statusFrom(run) {
  if (run.subAgentFinalStatus) return run.subAgentFinalStatus;
  if (run.status === "running" || run.status === "paused") return run.status;
  if (run.status === "error") return "error";
  if (run.status === "success") return "completed";
  return run.status || "running";
}
function errorFrom(run) {
  if (typeof run.error === "string" && run.error.trim()) return run.error.trim();
  if (run.result && typeof run.result === "object" && typeof run.result.error === "string") {
    const msg = String(run.result.error).trim();
    return msg || null;
  }
  if (run.result && typeof run.result === "object" && typeof run.result.message === "string" && (statusFrom(run) === "error" || statusFrom(run) === "failed")) {
    const msg = String(run.result.message).trim();
    return msg || null;
  }
  return null;
}
function isActiveSubAgentStripStatus(status) {
  return ACTIVE_STRIP_STATUSES.has(String(status || "").toLowerCase());
}
function collectSubAgentRuns(turns) {
  if (!Array.isArray(turns) || !turns.length) return [];
  const byId = /* @__PURE__ */ new Map();
  for (const turn of turns) {
    for (const run of turn.toolEvents || []) {
      if (!isSubAgentRun(run)) continue;
      const runId = typeof run.subAgentRunId === "string" && run.subAgentRunId.trim() || (typeof run.result === "object" && run.result && typeof run.result.runId === "string" ? String(run.result.runId) : null) || (typeof run.result === "object" && run.result && typeof run.result.subAgentRunId === "string" ? String(run.result.subAgentRunId) : null);
      const linkedConversationId = typeof run.linkedConversationId === "string" && run.linkedConversationId.trim() || (typeof run.result === "object" && run.result && typeof run.result.linkedConversationId === "string" ? String(run.result.linkedConversationId) : null);
      const key = runId || run.id;
      byId.set(key, {
        id: key,
        runId,
        parentCallId: run.id,
        mission: missionFrom(run),
        name: nameFrom(run),
        description: descriptionFrom(run),
        status: statusFrom(run),
        finalStatus: run.subAgentFinalStatus || null,
        linkedConversationId,
        startedAtMs: typeof run.startedAtMs === "number" ? run.startedAtMs : null,
        plan: run.plan || null,
        tasks: run.tasks || [],
        error: errorFrom(run)
      });
    }
  }
  return [...byId.values()];
}
function visibleSubAgentStripRuns(runs, dismissedIds) {
  const list = Array.isArray(runs) ? runs : [];
  if (!list.length) return [];
  const dismissed = new Set(
    [...dismissedIds || []].map((id) => String(id)).filter(Boolean)
  );
  const active = list.filter((r) => isActiveSubAgentStripStatus(r.status));
  if (active.length) return active;
  return list.filter((r) => !dismissed.has(String(r.id)) && !dismissed.has(String(r.runId || "")));
}
function activeSubAgentCountFromTurns(turns) {
  return collectSubAgentRuns(turns).filter((r) => isActiveSubAgentStripStatus(r.status)).length;
}

// src/session/session-summary.ts
function truthy(value) {
  return value === true || value === 1 || value === "true" || value === "1";
}
function mapConversationListItem(row) {
  if (!row || typeof row !== "object") return null;
  const conversationId = String(row.conversationId || row.id || row._id || "").trim();
  if (!conversationId) return null;
  const generationInProgress = truthy(row.generationInProgress) || truthy(row.isStreaming) || truthy(row.streaming);
  return {
    conversationId,
    title: typeof row.title === "string" ? row.title : null,
    displayTitle: typeof row.displayTitle === "string" ? row.displayTitle : null,
    agentName: typeof row.agentName === "string" ? row.agentName : null,
    generationInProgress,
    isStreaming: generationInProgress,
    unreadCount: Number(row.unreadCount || 0) || 0,
    activeSubAgentCount: Number(
      row.activeSubAgentCount ?? row.activeSubagentCount ?? row.subagentCount ?? 0
    ) || 0,
    backgroundSubAgentCompleted: truthy(row.backgroundSubAgentCompleted),
    conversationRole: typeof row.conversationRole === "string" ? row.conversationRole : row.parentConversationId ? "subagent" : null,
    parentConversationId: row.parentConversationId != null ? String(row.parentConversationId) : null,
    subAgentRunId: row.subAgentRunId != null ? String(row.subAgentRunId) : row.agentRunId != null ? String(row.agentRunId) : null,
    linkedConversationId: row.linkedConversationId != null ? String(row.linkedConversationId) : null,
    contactStatus: row.contactStatus === "available" || row.contactStatus === "away" || row.contactStatus === "disabled" || row.agentContactStatus === "available" || row.agentContactStatus === "away" || row.agentContactStatus === "disabled" ? row.contactStatus || row.agentContactStatus : null
  };
}
function sessionBadgeFieldsFromSummary(summary) {
  return {
    generationInProgress: summary.generationInProgress,
    isStreaming: summary.isStreaming,
    unreadCount: summary.unreadCount,
    activeSubAgentCount: summary.activeSubAgentCount,
    backgroundSubAgentCompleted: summary.backgroundSubAgentCompleted,
    conversationRole: summary.conversationRole || null,
    parentConversationId: summary.parentConversationId || null,
    subAgentRunId: summary.subAgentRunId || null
  };
}
function applySessionSummaryToPanel(panel, summary) {
  return {
    ...panel,
    conversationId: summary.conversationId || panel.conversationId,
    streaming: summary.generationInProgress || summary.isStreaming || panel.streaming,
    generationInProgress: summary.generationInProgress || summary.isStreaming,
    unreadCount: summary.unreadCount,
    activeSubAgentCount: summary.activeSubAgentCount,
    backgroundSubAgentCompleted: summary.backgroundSubAgentCompleted,
    conversationRole: summary.conversationRole || null,
    parentConversationId: summary.parentConversationId || null,
    subAgentRunId: summary.subAgentRunId || null
  };
}
function mergeSessionRowWithListItem(row, listItem) {
  const summary = mapConversationListItem({ ...listItem, ...row });
  if (!summary) {
    return {
      ...row,
      generationInProgress: false,
      isStreaming: false,
      unreadCount: Number(row.unreadCount || 0) || 0,
      activeSubAgentCount: 0,
      backgroundSubAgentCompleted: false,
      conversationRole: null,
      parentConversationId: null,
      subAgentRunId: null
    };
  }
  return { ...row, ...sessionBadgeFieldsFromSummary(summary) };
}

// src/session/merge-conversation-lists.ts
function fresher(a, b) {
  const at = a.updatedAt ?? 0;
  const bt = b.updatedAt ?? 0;
  if (at !== bt) return at > bt ? a : b;
  if (a.generationInProgress !== b.generationInProgress) {
    return a.generationInProgress ? a : b;
  }
  if ((a.unreadCount || 0) !== (b.unreadCount || 0)) {
    return (a.unreadCount || 0) > (b.unreadCount || 0) ? a : b;
  }
  return a;
}
function mergeConversationLists(lists) {
  const byId = /* @__PURE__ */ new Map();
  for (const list of lists) {
    for (const row of list) {
      if (!row || !row.conversationId) continue;
      const existing = byId.get(row.conversationId);
      byId.set(row.conversationId, existing ? fresher(existing, row) : row);
    }
  }
  return [...byId.values()].sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
}

// src/session/activity-subscribe.ts
function unwrapData8(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function sleep2(ms, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    if (!signal) return;
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason instanceof Error ? signal.reason : new Error("aborted"));
    };
    if (signal.aborted) {
      onAbort();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
  });
}
function toActivityEvent(parsed, fallbackConversationId) {
  if (parsed.type !== "activity" && !parsed.type.startsWith("sub_agent_") && parsed.type !== "permission_elevation_request" && parsed.type !== "done" && parsed.type !== "complete" && parsed.type !== "finished" && parsed.type !== "error" && parsed.type !== "conversation") {
    return null;
  }
  const data = parsed.data && typeof parsed.data === "object" ? parsed.data : {};
  const conversationId = typeof data.conversationId === "string" ? data.conversationId : fallbackConversationId || "";
  const roomId = typeof data.roomId === "string" ? data.roomId : void 0;
  const orgId = data.orgId === null || typeof data.orgId === "string" ? data.orgId : void 0;
  if (!conversationId && !roomId && parsed.type !== "ready") return null;
  const runId = typeof data.runId === "string" ? data.runId : typeof data.subAgentRunId === "string" ? data.subAgentRunId : void 0;
  return {
    type: parsed.type,
    data: {
      conversationId,
      ...orgId !== void 0 ? { orgId } : {},
      ...roomId ? { roomId } : {},
      kind: typeof data.kind === "string" ? data.kind : void 0,
      activeSubAgentCount: typeof data.activeSubAgentCount === "number" ? data.activeSubAgentCount : void 0,
      backgroundSubAgentCompleted: typeof data.backgroundSubAgentCompleted === "boolean" ? data.backgroundSubAgentCompleted : void 0,
      generationInProgress: typeof data.generationInProgress === "boolean" ? data.generationInProgress : typeof data.isStreaming === "boolean" ? data.isStreaming : parsed.type === "conversation" && data.generationStart === true ? true : parsed.type === "done" || parsed.type === "complete" || parsed.type === "finished" ? false : void 0,
      unreadDelta: typeof data.unreadDelta === "number" ? data.unreadDelta : void 0,
      unreadCount: typeof data.unreadCount === "number" ? data.unreadCount : void 0,
      preview: typeof data.preview === "string" ? data.preview : void 0,
      messageId: typeof data.messageId === "string" ? data.messageId : data.messageId === null ? null : void 0,
      agentId: typeof data.agentId === "string" ? data.agentId : void 0,
      runId,
      subAgentRunId: typeof data.subAgentRunId === "string" ? data.subAgentRunId : runId,
      linkedConversationId: data.linkedConversationId != null ? String(data.linkedConversationId) : null,
      status: typeof data.status === "string" ? data.status : void 0,
      title: typeof data.title === "string" ? data.title : null,
      approvalKind: typeof data.approvalKind === "string" ? data.approvalKind : void 0,
      elevationId: data.elevationId != null && data.elevationId !== "" ? String(data.elevationId) : data.elevationId === null ? null : void 0,
      pack: typeof data.pack === "string" ? data.pack : data.pack === null ? null : void 0,
      command: typeof data.command === "string" ? data.command : data.command === null ? null : void 0,
      commandNames: Array.isArray(data.commandNames) ? data.commandNames.filter((c) => typeof c === "string") : void 0,
      reason: typeof data.reason === "string" ? data.reason : data.reason === null ? null : void 0,
      resourceRef: data.resourceRef && typeof data.resourceRef === "object" && !Array.isArray(data.resourceRef) ? data.resourceRef : data.resourceRef === null ? null : void 0,
      requiredOnboardingType: typeof data.requiredOnboardingType === "string" ? data.requiredOnboardingType : data.requiredOnboardingType === null ? null : void 0,
      onboardingSatisfied: typeof data.onboardingSatisfied === "boolean" ? data.onboardingSatisfied : void 0
    }
  };
}
function subscribeConversationActivity(opts) {
  let stopped = false;
  let inboxSocket = null;
  let inboxConnected = false;
  let status = "disconnected";
  const pollIntervalMs = Math.max(1e4, opts.pollIntervalMs ?? 3e4);
  const setStatus = (next) => {
    if (status === next) return;
    status = next;
    opts.onConnectionStatus?.(next);
  };
  const closeInbox = () => {
    inboxConnected = false;
    if (!inboxSocket) return;
    try {
      inboxSocket.close();
    } catch {
    }
    inboxSocket = null;
  };
  const ensureInboxSocket = async () => {
    if (stopped || inboxConnected || inboxSocket) return;
    setStatus("connecting");
    try {
      const result = await opts.client.send("anx.communicate.stream-init", { inbox: true });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        setStatus(opts.isLiveConnected?.() ? "connected" : "error");
        return;
      }
      const payload = unwrapData8(result);
      opts.streamResolver.setFromStreamInit(payload || {});
      if (!opts.streamResolver.getOrderedEndpoints().length) {
        setStatus(opts.isLiveConnected?.() ? "connected" : "disconnected");
        return;
      }
      const ws = await opts.streamResolver.connectWebSocket({
        onOpen: () => {
          inboxConnected = true;
          setStatus("connected");
        },
        onMessage: (ev) => {
          const parsed = parseStreamMessage(ev.data);
          if (!parsed) return;
          if (parsed.type === "ready") {
            inboxConnected = true;
            setStatus("connected");
            return;
          }
          const activity = toActivityEvent(parsed);
          if (activity) opts.onEvent(activity);
        },
        onError: () => {
          inboxConnected = false;
          setStatus("error");
        },
        onClose: () => {
          inboxConnected = false;
          inboxSocket = null;
          if (!stopped) {
            setStatus(opts.isLiveConnected?.() ? "connected" : "disconnected");
          }
        }
      });
      inboxSocket = ws;
      if (ws.readyState === WebSocket.OPEN) {
        inboxConnected = true;
        setStatus("connected");
      }
    } catch {
      closeInbox();
      setStatus(opts.isLiveConnected?.() ? "connected" : "error");
    }
  };
  const pollList = async () => {
    if (stopped) return;
    try {
      const result = await opts.client.send("anx.communicate.conversations.list", {
        limit: 50,
        status: "active"
      });
      const data = unwrapData8(result);
      const rows = Array.isArray(data.conversations) ? data.conversations : Array.isArray(data.items) ? data.items : [];
      const sessions = rows.map((row) => mapConversationListItem(row)).filter(Boolean);
      opts.onSessions?.(sessions);
      for (const s of sessions) {
        if (s.activeSubAgentCount > 0 || s.generationInProgress || s.backgroundSubAgentCompleted) {
          opts.onEvent({
            type: "activity",
            data: {
              conversationId: s.conversationId,
              kind: "sub_agent",
              activeSubAgentCount: s.activeSubAgentCount,
              backgroundSubAgentCompleted: s.backgroundSubAgentCompleted,
              generationInProgress: s.generationInProgress,
              unreadCount: s.unreadCount,
              runId: s.subAgentRunId || void 0
            }
          });
        }
      }
    } catch {
    }
  };
  const hasAnyLiveSocket = () => inboxConnected || Boolean(opts.isLiveConnected?.());
  const loop = async () => {
    await pollList();
    while (!stopped) {
      try {
        await ensureInboxSocket();
        if (hasAnyLiveSocket()) {
          if (opts.isLiveConnected?.() && !inboxConnected) {
            setStatus("connected");
          }
        } else {
          await pollList();
        }
        await sleep2(pollIntervalMs, opts.signal);
      } catch {
        break;
      }
    }
  };
  void loop();
  if (opts.signal) {
    opts.signal.addEventListener(
      "abort",
      () => {
        stopped = true;
        closeInbox();
        setStatus("disconnected");
      },
      { once: true }
    );
  }
  return () => {
    stopped = true;
    closeInbox();
    setStatus("disconnected");
  };
}

// src/session/conversation-label.ts
var UNTITLED_CONVERSATION_LABEL = "Untitled conversation";
var LABEL_KEYS = ["displayTitle"];
var TITLE_KEYS = ["title", "name", "customName", "displayName"];
var NAME_KEYS = ["agentName"];
var PARTNER_KEYS = ["participantLabel", "contactName"];
var INTERNAL_ID_PATTERNS = [
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  /^[0-9a-f]{24}$/i,
  /^\d{10,}-[a-z0-9]{6,}$/i
];
function looksLikeInternalId(value) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return false;
  return INTERNAL_ID_PATTERNS.some((re) => re.test(text));
}
function textOf(raw, keys) {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}
function labelOf(raw, keys) {
  const conversationId = textOf(raw, ["conversationId", "id", "_id"]);
  for (const key of keys) {
    const value = textOf(raw, [key]);
    if (!value) continue;
    if (looksLikeInternalId(value)) continue;
    if (conversationId && value === conversationId) continue;
    return value;
  }
  return "";
}
function conversationPartnerNameOf(raw) {
  if (!raw || typeof raw !== "object") return "";
  const single = labelOf(raw, PARTNER_KEYS);
  if (single) return single;
  const names = raw.participantNames;
  if (Array.isArray(names)) {
    return names.map((n) => typeof n === "string" ? n.trim() : "").filter((n) => n && !looksLikeInternalId(n)).join(", ");
  }
  return "";
}
function resolveConversationLabel(raw) {
  if (!raw || typeof raw !== "object") return UNTITLED_CONVERSATION_LABEL;
  return labelOf(raw, LABEL_KEYS) || labelOf(raw, TITLE_KEYS) || labelOf(raw, NAME_KEYS) || conversationPartnerNameOf(raw) || UNTITLED_CONVERSATION_LABEL;
}

// src/outgoing/agent-reachability.ts
var ASSET_PRESENCE = /* @__PURE__ */ new Set([
  "edge-online",
  "edge-offline",
  "registry-offline-edge-online",
  "both-offline"
]);
function sessionListPresence(input) {
  if (input.contactStatus === "disabled" || input.agentContactStatus === "disabled") return "disabled";
  const asset = typeof input.assetPresence === "string" ? input.assetPresence.trim() : "";
  if (asset && ASSET_PRESENCE.has(asset)) return asset;
  if (input.liveStreamConnected || input.activityConnectionStatus === "connected") return "online";
  if (input.activityConnectionStatus === "error") return "error";
  if (input.activityConnectionStatus === "connecting") return "connecting";
  return "offline";
}
var UNREACHABLE_LABEL = /could not be reached|try again shortly/i;
function isUnreachableLabel(message) {
  return UNREACHABLE_LABEL.test(typeof message === "string" ? message : "");
}
function isGrantFailureCode(code) {
  return code === "NO_NEXUS_GRANT" || code === "NEEDS_NEXUS_LOGIN" || code === "NEEDS_RELOGIN";
}
function unreachableLabelVisible(input) {
  if (input.nexusReplyDelivered || input.presence === "online" || input.presence === "disabled") return false;
  return isUnreachableLabel(input.message);
}
function reduceReachLatch(prev, event) {
  if (event.type === "nexus_reply") return true;
  if (event.type === "fallback_reply") return prev;
  if (event.type === "transport_failure" && !event.liveStreamConnected) return false;
  return prev;
}
function outgoingQueueBannerText(input) {
  if (input.count < 1) return "";
  const label = input.count === 1 ? "1 queued message" : `${input.count} queued messages`;
  const err = typeof input.lastError === "string" ? input.lastError.replace(/\s+/g, " ").trim() : "";
  if (!err) return label;
  if (!unreachableLabelVisible({ presence: input.presence, nexusReplyDelivered: input.nexusReplyDelivered, message: err })) {
    if (isUnreachableLabel(err)) return label;
  }
  return `${label} \u2014 ${err}`;
}
function shouldAutoFlushOutgoing(input) {
  if (input.pending < 1 || input.streaming || input.flushAttempted) return false;
  return input.presence === "online" || input.nexusReplyDelivered;
}
function sessionErrorAfterFailure(input) {
  if (isGrantFailureCode(input.code)) return input.message;
  if (isUnreachableLabel(input.message)) {
    return input.current && !isUnreachableLabel(input.current) ? input.current : null;
  }
  if ((input.presence === "online" || input.nexusReplyDelivered) && input.current && isUnreachableLabel(input.current)) {
    return null;
  }
  const message = input.message.trim();
  return message || input.current;
}
function shouldHoldOutgoingForNexus(input) {
  void input;
  return false;
}

// src/outgoing/outgoing-queue.ts
var TEXT_MAX = 1e5;
var THREAD_MAX = 240;
function outgoingThreadKey(input) {
  const conv = typeof input.conversationId === "string" ? input.conversationId.trim() : "";
  if (conv) return `conv:${conv.slice(0, THREAD_MAX)}`;
  const contact = typeof input.contactId === "string" ? input.contactId.trim() : "";
  if (contact) return `contact:${contact.slice(0, THREAD_MAX)}`;
  return "draft";
}
function createOutgoingSendQueue(opts) {
  let items = [];
  let seq = 0;
  const now = opts?.now ?? (() => Date.now());
  const nextId = opts?.nextId ?? (() => {
    seq += 1;
    return `q_${now()}_${seq}`;
  });
  return {
    list() {
      return items.slice();
    },
    listForThread(threadKey2) {
      return items.filter((item) => item.threadKey === threadKey2);
    },
    enqueue(entry) {
      const threadKey2 = typeof entry.threadKey === "string" ? entry.threadKey.trim() : "";
      const text = typeof entry.text === "string" ? entry.text.trim() : "";
      const attachmentRefs = Array.isArray(entry.attachmentRefs) ? entry.attachmentRefs : void 0;
      if (!threadKey2 || threadKey2.length > THREAD_MAX) return null;
      if (!text && !attachmentRefs?.length || text.length > TEXT_MAX) return null;
      const hold = entry.hold === "streaming" ? "streaming" : "unreachable";
      const id = nextId();
      items = [
        ...items,
        {
          id,
          threadKey: threadKey2,
          text,
          attachmentRefs,
          modelOverride: entry.modelOverride,
          reasoningEffort: entry.reasoningEffort ?? null,
          localTurnId: entry.localTurnId ?? null,
          createdAt: now(),
          ...entry.lastError ? { lastError: entry.lastError.replace(/\s+/g, " ").trim().slice(0, 240) } : {},
          hold
        }
      ];
      return id;
    },
    remove(id) {
      items = items.filter((item) => item.id !== id);
    },
    markError(id, message) {
      const lastError = message.replace(/\s+/g, " ").trim().slice(0, 240);
      items = items.map((item) => item.id === id ? { ...item, lastError: lastError || item.lastError } : item);
    },
    /** Drops this thread's unsent queue only. Other threads stay. */
    cancelThread(threadKey2) {
      const removed = items.filter((item) => item.threadKey === threadKey2);
      items = items.filter((item) => item.threadKey !== threadKey2);
      return removed;
    }
  };
}

// src/outgoing/flush-outgoing.ts
async function flushOutgoingMessages(opts) {
  if (!opts.items.length) return "empty";
  let flushed = 0;
  for (const item of opts.items) {
    if (opts.shouldSend && !opts.shouldSend(item)) continue;
    let result;
    try {
      result = await opts.send(item);
    } catch (err) {
      const message2 = err instanceof Error && err.message.trim() ? err.message : "Nexus could not be reached. Try again shortly.";
      opts.onFailed(item, message2);
      opts.metrics.record("flush_failed");
      opts.logger?.warn?.("outgoing_queue_flush_failed", {
        threadKey: opts.threadKey,
        reason: opts.reason,
        code: "exception"
      });
      if (flushed) opts.metrics.record("flushed", flushed);
      return "failed";
    }
    if (result.ok && result.transport === "fallback") {
      const message2 = "Nexus could not be reached. Try again shortly.";
      opts.onFailed(item, message2);
      opts.metrics.record("flush_failed");
      opts.logger?.warn?.("outgoing_queue_flush_rejected_fallback", {
        threadKey: opts.threadKey,
        reason: opts.reason
      });
      if (flushed) opts.metrics.record("flushed", flushed);
      return "failed";
    }
    if (result.ok) {
      opts.onSent(item);
      flushed += 1;
      continue;
    }
    const message = result.message?.trim() || "Nexus could not be reached. Try again shortly.";
    opts.onFailed(item, message);
    opts.metrics.record("flush_failed");
    opts.logger?.warn?.("outgoing_queue_flush_failed", {
      threadKey: opts.threadKey,
      reason: opts.reason,
      code: result.code || "error"
    });
    if (flushed) opts.metrics.record("flushed", flushed);
    return "failed";
  }
  if (!flushed) return "empty";
  opts.metrics.record("flushed", flushed);
  opts.logger?.info?.("outgoing_queue_flushed", { threadKey: opts.threadKey, reason: opts.reason, count: flushed });
  return "flushed";
}

// src/outgoing/outgoing-queue.metrics.ts
var OUTGOING_QUEUE_METRIC = "anx_chat_outgoing_queue_total";
var OUTGOING_QUEUE_OUTCOMES = ["enqueued", "flushed", "cancelled", "flush_failed"];
function isOutcome(value) {
  return OUTGOING_QUEUE_OUTCOMES.includes(value);
}
function createOutgoingQueueMetrics(opts) {
  const totals = {
    enqueued: 0,
    flushed: 0,
    cancelled: 0,
    flush_failed: 0
  };
  return {
    record(outcome, value = 1) {
      if (!isOutcome(outcome) || !Number.isInteger(value) || value < 1) {
        opts?.logger?.warn?.("outgoing_queue_metric_rejected", { outcome, value });
        return;
      }
      totals[outcome] += value;
      try {
        opts?.counter?.inc({ outcome }, value);
      } catch (err) {
        opts?.logger?.warn?.("outgoing_queue_metric_failed", {
          outcome,
          message: err instanceof Error ? err.message : "unknown"
        });
      }
      const extra = { outcome, value, total: totals[outcome] };
      if (outcome === "flush_failed") opts?.logger?.warn?.(OUTGOING_QUEUE_METRIC, extra);
      else opts?.logger?.info?.(OUTGOING_QUEUE_METRIC, extra);
    },
    snapshot() {
      return { ...totals };
    }
  };
}

// src/outgoing/outgoing-failure.ts
var RETRYABLE_CODES = /* @__PURE__ */ new Set(["NEXUS_UNAVAILABLE", "exception"]);
var TERMINAL_CODES = /* @__PURE__ */ new Set([
  "NO_NEXUS_GRANT",
  "NEEDS_NEXUS_LOGIN",
  "NEEDS_RELOGIN",
  "APP_COMMAND_FORBIDDEN",
  "client_preflight",
  "sca_required",
  "data_access_approval_required",
  "permission_elevation_required",
  "STREAM_ENDPOINTS_UNCONFIGURED"
]);
var REACHABILITY_MESSAGE = /could not be reached|failed to fetch|networkerror|network request failed|econnrefused|etimedout|socket hang up|temporarily unavailable|load failed/i;
function isRetryableOutgoingFailure(input) {
  const code = typeof input.code === "string" ? input.code.trim() : "";
  if (code && TERMINAL_CODES.has(code)) return false;
  if (code && RETRYABLE_CODES.has(code)) return true;
  const message = typeof input.message === "string" ? input.message : "";
  return REACHABILITY_MESSAGE.test(message);
}

// src/voice/chat-call-surface.ts
var EMPTY_CALL_STATE = {
  callSid: null,
  surface: null,
  chatVisible: false,
  startedAtMs: null,
  participants: []
};
var SURFACE_LABEL = {
  browser: "Browser call in progress",
  app: "Call in progress",
  pstn: "Phone call in progress"
};
function buildCallBanner(state, opts = {}) {
  if (!state?.callSid) return { visible: false, label: "", controlsVisible: false, elapsedSec: null };
  const label = SURFACE_LABEL[state.surface || ""] || "Call in progress";
  const owner = opts.viewerIsOwner === true;
  const isPstn = state.surface === "pstn";
  const elapsedSec = state.startedAtMs != null ? Math.max(0, Math.floor(((opts.nowMs ?? Date.now()) - state.startedAtMs) / 1e3)) : null;
  return {
    visible: true,
    label,
    // A PSTN call is one human on a phone plus the agent: nobody in the room can
    // mute it, so controls show only to the call's own owner.
    controlsVisible: owner || !isPstn,
    elapsedSec
  };
}
function isVoiceBubble(message) {
  return message?.modality === "voice";
}
function isPostedFromVoice(message) {
  return message?.modality === "chat_only";
}
function postedFromVoiceMarker(message) {
  return isPostedFromVoice(message) ? "posted from voice" : null;
}
function voiceSpeakerLabel(message) {
  const explicit = String(message?.speakerLabel || "").trim();
  if (explicit) return explicit;
  if (!isVoiceBubble(message)) return null;
  return message?.role === "user" ? "Caller (phone)" : null;
}
function applyTranscriptEvent(messages, event) {
  const utteranceId = String(event?.utteranceId || "").trim();
  if (!utteranceId || !event.text) return messages;
  const index = messages.findIndex((m) => m.utteranceId === utteranceId);
  const isFinal = event.kind === "final";
  const next = {
    id: index >= 0 ? messages[index].id : `voice:${utteranceId}`,
    role: event.role,
    text: event.text,
    utteranceId,
    modality: "voice",
    callSid: event.callSid ?? null,
    speakerLabel: event.speakerLabel ?? null,
    ...isFinal ? {} : { pending: true }
  };
  if (index < 0) {
    return [...messages, next];
  }
  const out = [...messages];
  out[index] = next;
  return out;
}
function mergeStoredWithLive(stored, live) {
  const storedUtterances = new Set(
    stored.map((m) => m.utteranceId).filter((u) => Boolean(u))
  );
  const keptLive = live.filter(
    (m) => !m.utteranceId || !storedUtterances.has(m.utteranceId)
  );
  return [...stored, ...keptLive];
}
function canStartCallFromRoom(input) {
  if (!String(input.roomId || "").trim()) return { ok: false, reason: "no_room" };
  if (input.viewerIsMember !== true) return { ok: false, reason: "not_a_member" };
  if (input.agentIsParticipant !== true) return { ok: false, reason: "agent_not_participant" };
  if (input.viewerMayTalkToAgent === false) return { ok: false, reason: "contact_policy" };
  return { ok: true };
}
function applyChatVisibility(state, chatVisible) {
  if (state.chatVisible === chatVisible) return state;
  return { ...state, chatVisible };
}
function deliveredHint(delivered) {
  return delivered === "stored" ? "Saved in this conversation \u2014 no chat is open right now." : "Posted to the chat.";
}

// src/turn-meta.ts
function pad2(n) {
  return String(n).padStart(2, "0");
}
var DEFAULT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function formatTurnTime(createdAt, now = /* @__PURE__ */ new Date(), monthNames) {
  if (createdAt == null || createdAt === "") return "";
  const d = createdAt instanceof Date ? createdAt : typeof createdAt === "number" ? new Date(createdAt) : new Date(String(createdAt));
  if (Number.isNaN(d.getTime())) return "";
  const time = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  if (sameDay) return time;
  const months = Array.isArray(monthNames) && monthNames.length >= 12 ? monthNames : DEFAULT_MONTHS;
  return `${d.getDate()} ${months[d.getMonth()]} ${time}`;
}
function resolveSenderName(turn, opts) {
  const you = opts.youLabel && String(opts.youLabel).trim() || "You";
  const assistant = opts.assistantLabel && String(opts.assistantLabel).trim() || "Assistant";
  const system = opts.systemLabel && String(opts.systemLabel).trim() || "System";
  const unknown = opts.unknownLabel && String(opts.unknownLabel).trim() || "Unknown";
  const viewer = opts.viewerUserId ? String(opts.viewerUserId) : "";
  const senderId = turn.senderId ? String(turn.senderId) : "";
  if (viewer && senderId && senderId === viewer) return you;
  if (turn.role === "user" && (!senderId || viewer && senderId === viewer)) return you;
  if (turn.senderName && String(turn.senderName).trim()) return String(turn.senderName).trim();
  if (senderId && opts.participantNames?.[senderId]) {
    return String(opts.participantNames[senderId]).trim();
  }
  if (turn.role === "assistant" || turn.role === "system") {
    const contact = opts.contactName ? String(opts.contactName).trim() : "";
    if (contact) return contact;
    return turn.role === "system" ? system : assistant;
  }
  if (turn.role === "user") return you;
  return unknown;
}
function formatTurnSenderLine(turn, opts = {}) {
  const name = resolveSenderName(turn, opts);
  const time = formatTurnTime(turn.createdAt, opts.now, opts.monthNames);
  if (name && time) return `${name} \xB7 ${time}`;
  if (name) return name;
  return time;
}

// src/presence/participant-presence.ts
function asValidationStatus(v) {
  if (v === null) return null;
  if (v === "pending_admin" || v === "rejected" || v === "verified") return v;
  return void 0;
}
function isRecord(v) {
  return !!v && typeof v === "object" && !Array.isArray(v);
}
function parseParticipantPresenceV1(raw) {
  if (!isRecord(raw)) return null;
  const doc = { v: 1 };
  if (typeof raw.vrmUrl === "string" || raw.vrmUrl === null) doc.vrmUrl = raw.vrmUrl;
  if (typeof raw.vrmAssetId === "string" || raw.vrmAssetId === null) {
    doc.vrmAssetId = raw.vrmAssetId;
  }
  {
    const st = asValidationStatus(raw.vrmValidationStatus);
    if (st !== void 0) doc.vrmValidationStatus = st;
  }
  if (typeof raw.profilePictureIndex === "number" && Number.isInteger(raw.profilePictureIndex)) {
    doc.profilePictureIndex = raw.profilePictureIndex;
  } else if (raw.profilePictureIndex === null) {
    doc.profilePictureIndex = null;
  }
  if (typeof raw.gestureManifestUrl === "string" || raw.gestureManifestUrl === null) {
    doc.gestureManifestUrl = raw.gestureManifestUrl;
  }
  if (typeof raw.gestureManifestAssetId === "string" || raw.gestureManifestAssetId === null) {
    doc.gestureManifestAssetId = raw.gestureManifestAssetId;
  }
  {
    const st = asValidationStatus(raw.gestureManifestValidationStatus);
    if (st !== void 0) doc.gestureManifestValidationStatus = st;
  }
  if (typeof raw.defaultMood === "string" || raw.defaultMood === null) {
    doc.defaultMood = raw.defaultMood;
  }
  if ("clothes" in raw) doc.clothes = raw.clothes;
  if (typeof raw.fishVoiceId === "string" || raw.fishVoiceId === null) {
    doc.fishVoiceId = raw.fishVoiceId;
  }
  if (typeof raw.voiceId === "string" || raw.voiceId === null) doc.voiceId = raw.voiceId;
  if (isRecord(raw.embodiment)) doc.embodiment = raw.embodiment;
  else if (raw.embodiment === null) doc.embodiment = null;
  if (isRecord(raw.wakeWord)) doc.wakeWord = raw.wakeWord;
  else if (raw.wakeWord === null) doc.wakeWord = null;
  if (isRecord(raw.settings)) {
    doc.settings = {
      lip_sync_enabled: typeof raw.settings.lip_sync_enabled === "boolean" ? raw.settings.lip_sync_enabled : void 0,
      status_motions: raw.settings.status_motions,
      routines: raw.settings.routines
    };
  }
  if (isRecord(raw.presence)) {
    return mergeParticipantPresenceV1(doc, parseParticipantPresenceV1(raw.presence));
  }
  return doc;
}
function mergeParticipantPresenceV1(base, patch) {
  const a = base || { v: 1 };
  const b = patch || {};
  return {
    v: 1,
    vrmUrl: b.vrmUrl !== void 0 ? b.vrmUrl : a.vrmUrl,
    vrmAssetId: b.vrmAssetId !== void 0 ? b.vrmAssetId : a.vrmAssetId,
    vrmValidationStatus: b.vrmValidationStatus !== void 0 ? b.vrmValidationStatus : a.vrmValidationStatus,
    profilePictureIndex: b.profilePictureIndex !== void 0 ? b.profilePictureIndex : a.profilePictureIndex,
    gestureManifestUrl: b.gestureManifestUrl !== void 0 ? b.gestureManifestUrl : a.gestureManifestUrl,
    gestureManifestAssetId: b.gestureManifestAssetId !== void 0 ? b.gestureManifestAssetId : a.gestureManifestAssetId,
    gestureManifestValidationStatus: b.gestureManifestValidationStatus !== void 0 ? b.gestureManifestValidationStatus : a.gestureManifestValidationStatus,
    defaultMood: b.defaultMood !== void 0 ? b.defaultMood : a.defaultMood,
    clothes: b.clothes !== void 0 ? b.clothes : a.clothes,
    fishVoiceId: b.fishVoiceId !== void 0 ? b.fishVoiceId : a.fishVoiceId,
    voiceId: b.voiceId !== void 0 ? b.voiceId : a.voiceId,
    embodiment: b.embodiment !== void 0 ? b.embodiment : a.embodiment,
    wakeWord: b.wakeWord !== void 0 ? b.wakeWord : a.wakeWord,
    settings: {
      ...a.settings || {},
      ...b.settings || {}
    }
  };
}
function createPresenceStore(storageKeyPrefix) {
  const keyFor = (id) => `${storageKeyPrefix}:presence:v1:${id}`;
  return {
    get(subjectId) {
      if (typeof localStorage === "undefined") return null;
      try {
        const raw = localStorage.getItem(keyFor(subjectId));
        return raw ? parseParticipantPresenceV1(JSON.parse(raw)) : null;
      } catch {
        return null;
      }
    },
    set(subjectId, doc) {
      if (typeof localStorage === "undefined") return;
      try {
        localStorage.setItem(keyFor(subjectId), JSON.stringify({ ...doc, v: 1 }));
      } catch {
      }
    },
    clear(subjectId) {
      if (typeof localStorage === "undefined") return;
      try {
        localStorage.removeItem(keyFor(subjectId));
      } catch {
      }
    }
  };
}
function readPresenceFromProfile(profileLike) {
  if (!isRecord(profileLike)) return null;
  const nested = parseParticipantPresenceV1(profileLike.presence);
  const fromTop = parseParticipantPresenceV1({
    vrmUrl: typeof profileLike.vrmUrl === "string" ? profileLike.vrmUrl : typeof profileLike.avatar3dUrl === "string" ? profileLike.avatar3dUrl : null,
    voiceId: profileLike.voiceId,
    fishVoiceId: profileLike.fishVoiceId,
    defaultMood: profileLike.defaultMood,
    gestureManifestUrl: profileLike.gestureManifestUrl,
    settings: profileLike.settings
  });
  return mergeParticipantPresenceV1(fromTop, nested);
}
function writePresenceIntoProfilePatch(doc) {
  const patch = { presence: { ...doc, v: 1 } };
  if (doc.vrmUrl) {
    patch.vrmUrl = doc.vrmUrl;
    patch.avatar3dUrl = doc.vrmUrl;
  }
  return patch;
}

// src/tools/timeline-lanes.ts
var OUTPUT_TOOLS = /* @__PURE__ */ new Set([
  "generate_image",
  "generate_audio",
  "get_illustration_status",
  "present_file",
  "present_files"
]);
function isNavigationTool(toolName) {
  const name = toolName || "";
  return name.startsWith("navigate_") || name === "open_studio_page" || name.startsWith("anx_page_") || name.startsWith("page_") || name.startsWith("anx.page.") || name.startsWith("page.");
}
function waitingCheckBack(run) {
  if (!isScheduleCheckBackTool(run.tool || "")) return false;
  const parsed = parseScheduleCheckBackResult(run.result);
  return Boolean(parsed && !parsed.wakeUp);
}
function classifyToolRun(run) {
  const tool = run.tool || "";
  const status = run.status || "";
  if (isScheduleCheckBackTool(tool)) {
    return waitingCheckBack(run) ? "interactive" : "plain";
  }
  if (tool === "ask_user_choice" || tool === "run_sub_agent" || run.kind === "sub_agent" || status === "needs_approval" || status === "mode_blocked" || status === "paused" || isNavigationTool(tool)) {
    return "interactive";
  }
  if (OUTPUT_TOOLS.has(tool)) return "output";
  return "plain";
}
function partitionTimelineRuns(runs) {
  const pinned = [];
  const plain = [];
  for (const run of runs) {
    const lane = classifyToolRun(run);
    if (lane === "plain") plain.push(run);
    else pinned.push(run);
  }
  return { pinned, plain };
}

// src/inbox/owner-mark.ts
function parseOwnerAttribution(value) {
  if (!value || typeof value !== "object") return null;
  const row = value;
  const kind = row.kind === "user" || row.kind === "org" || row.kind === "none" ? row.kind : null;
  if (!kind) return null;
  const avatarUrl = typeof row.avatarUrl === "string" ? row.avatarUrl.trim() : "";
  const label = typeof row.label === "string" ? row.label.trim() : "";
  return { kind, label: label || null, avatarUrl: avatarUrl || null };
}
function ownerMarkUrl(input) {
  const attribution = input.ownerAttribution;
  if (attribution) {
    return attribution.kind === "none" ? null : attribution.avatarUrl;
  }
  if (!input.showListingIdentity) return null;
  const logo = typeof input.listingIdentityLogo === "string" ? input.listingIdentityLogo.trim() : "";
  return logo || null;
}
function resolveOwnerAvatarUrl(input) {
  const attribution = parseOwnerAttribution(input.ownerAttribution);
  const fallback = typeof input.fallbackUrl === "string" ? input.fallbackUrl.trim() : "";
  if (!attribution) return fallback || null;
  if (attribution.kind === "none" || attribution.kind === "user") return attribution.avatarUrl;
  return attribution.avatarUrl || fallback || null;
}

// src/chat-chrome.ts
var TIER_ICONS = {
  free: "\u26A1",
  basic: "\u{1F7E2}",
  pro: "\u{1F535}",
  enterprise: "\u{1F7E3}",
  custom: "\u2699\uFE0F"
};
var TIER_ORDER = {
  free: 0,
  basic: 1,
  pro: 2,
  enterprise: 3,
  custom: 4
};
function tierIcon(tier) {
  return TIER_ICONS[tier || "free"] || TIER_ICONS.free;
}
function tierSortKey(tier) {
  return TIER_ORDER[tier || "free"] ?? 99;
}
var COMPUTE_TIER_META = {
  very_fast: { label: "VERY FAST", icon: "\u26A1", sortKey: 0 },
  fast: { label: "FAST", icon: "\u{1F680}", sortKey: 1 },
  balanced: { label: "BALANCED", icon: "\u2696\uFE0F", sortKey: 2 },
  heavy: { label: "HEAVY", icon: "\u{1F9E0}", sortKey: 3 },
  very_heavy: { label: "VERY HEAVY", icon: "\u{1F3D4}\uFE0F", sortKey: 4 }
};
function normalizeComputeTier(raw) {
  const v = String(raw || "balanced").toLowerCase();
  if (v === "very_fast" || v === "fast" || v === "balanced" || v === "heavy" || v === "very_heavy") {
    return v;
  }
  if (v === "free" || v === "basic") return "fast";
  if (v === "pro") return "balanced";
  if (v === "enterprise") return "heavy";
  return "balanced";
}
function computeTierIcon(tier) {
  return COMPUTE_TIER_META[normalizeComputeTier(tier)].icon;
}
function computeTierSortKey(tier) {
  return COMPUTE_TIER_META[normalizeComputeTier(tier)].sortKey;
}
function chatModelPriceLevel(creditsPerMillion, scale = {}) {
  if (creditsPerMillion == null || !Number.isFinite(creditsPerMillion)) return 0;
  if (creditsPerMillion <= 0) return 0;
  const platform = scale.platformCreditsPerMillionInput ?? 100;
  const floor = scale.floorCreditsPerMillionInput ?? 10;
  if (creditsPerMillion <= floor) return 1;
  if (creditsPerMillion >= platform * 4) return 5;
  if (creditsPerMillion >= platform * 2) return 4;
  if (creditsPerMillion >= platform) return 3;
  return 2;
}
function modelPriceSymbols(level) {
  const n = Math.max(0, Math.min(5, Math.round(Number(level) || 0)));
  if (n <= 0) return "\u2013";
  return "$".repeat(n);
}
var HOSTING_BADGE_LABELS = {
  public_cloud: "public",
  managed_cloud: "managed",
  private_cloud: "private",
  edge_processing: "edge"
};
var DATA_POLICY_BADGE_LABELS = {
  no_logging: { short: "no-log", label: "Provider does not log prompts" },
  no_training: { short: "no-train", label: "Provider does not train on prompts" },
  no_moderation: { short: "no-mod", label: "No content moderation filter" },
  uncensored: { short: "uncensored", label: "Uncensored model" },
  self_hosted: { short: "self-hosted", label: "Self-hosted" },
  cloud: { short: "cloud", label: "Third-party cloud" }
};
var HOSTING_PREFERENCE = [
  "private_cloud",
  "managed_cloud",
  "public_cloud",
  "edge_processing"
];
function resolveHostingFallback(preferred, available) {
  if (preferred && available.includes(preferred)) return preferred;
  for (const h of HOSTING_PREFERENCE) {
    if (available.includes(h)) return h;
  }
  return available[0] || null;
}
var MENTION_RE = /@\[([^\]]+)\]\(([^)]+)\)/g;
function parseMentions(text) {
  const mentions = [];
  let cleaned = "";
  let lastIndex = 0;
  let match;
  const re = new RegExp(MENTION_RE.source, "g");
  while ((match = re.exec(text)) !== null) {
    cleaned += text.slice(lastIndex, match.index);
    const start = cleaned.length;
    const label = match[1];
    cleaned += `@${label}`;
    mentions.push({
      id: match[2],
      label,
      start,
      end: cleaned.length
    });
    lastIndex = match.index + match[0].length;
  }
  cleaned += text.slice(lastIndex);
  return { mentions, cleanText: cleaned };
}
function computeActivityBar(panels) {
  let unreadTotal = 0;
  let activeStreams = 0;
  let activeSubAgents = 0;
  let backgroundSubAgentCompleted = 0;
  let pendingApprovals = 0;
  for (const p of panels) {
    unreadTotal += p.unreadCount || 0;
    if (p.streaming || p.generationInProgress) activeStreams += 1;
    activeSubAgents += Number(p.activeSubAgentCount || 0) || 0;
    if (p.backgroundSubAgentCompleted) backgroundSubAgentCompleted += 1;
    pendingApprovals += Number(p.pendingApprovals || 0) || 0;
  }
  return {
    unreadTotal,
    activeStreams,
    pendingApprovals,
    hasVoiceCall: false,
    activeSubAgents,
    backgroundSubAgentCompleted
  };
}
function fabBadgeCount(activity) {
  return activity.unreadTotal + activity.pendingApprovals + (activity.backgroundSubAgentCompleted || 0);
}
function fabBadgeLabel(count) {
  if (count <= 0) return "";
  if (count > 99) return "99+";
  return String(count);
}
var DRAFT_STORAGE_KEY = "anx_chat_drafts";
function saveDraft(panelId, text) {
  if (typeof localStorage === "undefined") return;
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    const drafts = raw ? JSON.parse(raw) : {};
    if (text.trim()) {
      drafts[panelId] = text;
    } else {
      delete drafts[panelId];
    }
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
  } catch {
  }
}
function loadDraft(panelId) {
  if (typeof localStorage === "undefined") return "";
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return "";
    const drafts = JSON.parse(raw);
    return drafts[panelId] || "";
  } catch {
    return "";
  }
}
function clearDraft(panelId) {
  saveDraft(panelId, "");
}
function clearAllDrafts() {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
  }
}

// src/chat-chrome-cards.ts
var MASKED_AUDIENCE = "Masked audience";
function maskAudience(entry, index = 0) {
  if (typeof entry === "string") {
    const trimmed3 = entry.trim();
    if (!trimmed3) return MASKED_AUDIENCE;
    return `${MASKED_AUDIENCE} ${index + 1}`;
  }
  if (entry && typeof entry === "object") {
    const kind = entry.kind;
    return kind ? `${MASKED_AUDIENCE} (${String(kind)})` : `${MASKED_AUDIENCE} ${index + 1}`;
  }
  return `${MASKED_AUDIENCE} ${index + 1}`;
}
function labelOf2(entry) {
  if (typeof entry === "string") return entry.trim();
  if (entry && typeof entry === "object") {
    const e = entry;
    return String(e.name || e.id || "").trim();
  }
  return "";
}
function buildPermissionSummary(input) {
  const caps = (input.capabilities || []).map(labelOf2).filter(Boolean);
  const packs = (input.toolPacks || []).map(labelOf2).filter(Boolean);
  const audiences = (input.outboundAudiences || []).map((a, i) => maskAudience(a, i));
  const channels = (input.outboundChannels || []).map((c) => String(c)).filter(Boolean);
  const approvalMode = input.toolApprovalMode || "per_command";
  const sections = [
    { key: "capabilities", label: "Capabilities", items: caps, masked: false },
    { key: "toolPacks", label: "Tool packs", items: packs, masked: false },
    { key: "outboundChannels", label: "Channels", items: channels, masked: false },
    { key: "outboundAudiences", label: "Can reach", items: audiences, masked: true }
  ].filter((s) => s.items.length);
  const totalItems = sections.reduce((n, s) => n + s.items.length, 0);
  const headline = totalItems ? `This agent has ${caps.length} capabilit${caps.length === 1 ? "y" : "ies"}, ${packs.length} tool pack${packs.length === 1 ? "" : "s"}` : "No capabilities attached yet";
  return { sections, approvalMode, headline, totalItems };
}
function permissionSummaryIsEmpty(summary) {
  return summary.totalItems === 0;
}
function humanizeTool(name) {
  const segments = name.split(".").filter(Boolean);
  const meaningful = segments.filter((s) => s !== "anx" && s !== "inference" && s !== "agents");
  const kept = meaningful.length ? meaningful : segments;
  return kept.slice(-2).join(" ").replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
}
function summarizeArgs(args) {
  if (!args || typeof args !== "object") return null;
  const keys = Object.keys(args).slice(0, 4);
  if (!keys.length) return null;
  const parts = keys.map((k) => {
    const v = args[k];
    if (v == null) return `${k}=\u2014`;
    if (typeof v === "string") return `${k}=${v.length > 24 ? `${v.slice(0, 21)}\u2026` : v}`;
    if (typeof v === "number" || typeof v === "boolean") return `${k}=${v}`;
    if (Array.isArray(v)) return `${k}[${v.length}]`;
    return `${k}={\u2026}`;
  });
  return parts.join(", ");
}
function explainLastAction(input) {
  const tool = input.toolName ? humanizeTool(input.toolName) : "Action";
  const reasons = [];
  const reason = (input.reason || "").trim();
  if (reason) reasons.push(reason);
  if (input.approvalRequired) reasons.push("Required your approval before running.");
  if (input.status) reasons.push(`Outcome: ${input.status}.`);
  if (input.resultSummary && input.resultSummary.trim()) {
    reasons.push(input.resultSummary.trim());
  }
  if (!reasons.length) reasons.push("No explanation was recorded for this action.");
  return {
    title: tool,
    reasons,
    argSummary: summarizeArgs(input.args),
    why: reasons[0],
    needsApproval: input.approvalRequired === true
  };
}
function nonEmptyString2(v) {
  return typeof v === "string" && v.trim() ? v.trim() : null;
}
function explainInputFromRun(run) {
  const result = run.result && typeof run.result === "object" ? run.result : null;
  const reason = nonEmptyString2(run.reason) || nonEmptyString2(result?.reason) || nonEmptyString2(result?.rationale) || nonEmptyString2(result?.why);
  const resultSummary = nonEmptyString2(run.resultSummary) || nonEmptyString2(result?.summary) || (run.error ? String(run.error) : null);
  return {
    toolName: run.tool || null,
    reason,
    args: run.args || null,
    resultSummary,
    status: run.status || null,
    approvalRequired: run.status === "needs_approval" || run.approvalRequired === true
  };
}
function explainHasReason(run) {
  const input = explainInputFromRun(run);
  return Boolean(input.reason || input.resultSummary || input.approvalRequired);
}
var RUN_ACTIVE = /* @__PURE__ */ new Set(["running", "queued", "in_progress", "pending", "started", "active"]);
var RUN_BLOCKED = /* @__PURE__ */ new Set(["needs_approval", "awaiting_approval", "blocked", "paused"]);
var LEDGER_OPEN = /* @__PURE__ */ new Set(["open", "in_progress", "pending", "active"]);
function isActiveRun(status) {
  if (!status) return true;
  return RUN_ACTIVE.has(status);
}
function normalizeState(status) {
  return String(status || "").toLowerCase();
}
function buildWorkingOnSummary(input) {
  const items = [];
  for (const run of input.runs || []) {
    const status = normalizeState(run.status);
    if (status && !isActiveRun(status) && !RUN_BLOCKED.has(status)) continue;
    const needsUser = RUN_BLOCKED.has(status);
    items.push({
      id: run.id,
      kind: "run",
      label: run.label?.trim() || "Sub-agent run",
      status: run.status || "running",
      needsUser
    });
  }
  for (const entry of input.ledger || []) {
    const status = normalizeState(entry.status);
    if (status && !LEDGER_OPEN.has(status)) continue;
    items.push({
      id: entry.id,
      kind: "ledger",
      label: entry.summary?.trim() || entry.kind || "Open item",
      status: entry.status || "open",
      needsUser: status === "pending"
    });
  }
  const runCount = items.filter((i) => i.kind === "run").length;
  const ledgerCount = items.filter((i) => i.kind === "ledger").length;
  const busy = runCount > 0;
  let headline = "Idle";
  if (items.length) {
    const parts = [];
    if (runCount) parts.push(`${runCount} run${runCount === 1 ? "" : "s"}`);
    if (ledgerCount) parts.push(`${ledgerCount} open item${ledgerCount === 1 ? "" : "s"}`);
    headline = `Working on ${parts.join(" \xB7 ")}`;
  }
  return { items, runCount, ledgerCount, busy, headline };
}
function workingOnRunsFromTurns(turns) {
  if (!Array.isArray(turns) || !turns.length) return [];
  const byId = /* @__PURE__ */ new Map();
  for (const turn of turns) {
    for (const run of turn?.toolEvents || []) {
      if (!run || run.kind !== "sub_agent" && !run.subAgentRunId) continue;
      const id = (run.subAgentRunId || run.id || "").trim();
      if (!id) continue;
      byId.set(id, {
        id,
        label: (run.label || run.tool || "Sub-agent run").trim(),
        status: run.status || "running",
        startedAt: typeof run.startedAtMs === "number" ? new Date(run.startedAtMs).toISOString() : null
      });
    }
  }
  return [...byId.values()];
}

// src/access/gate.ts
function initialFundingGate() {
  return {
    phase: "closed",
    decision: null,
    activeFunding: null,
    grantId: null,
    selectedFunding: null,
    switchOffer: null,
    reason: null,
    loginUrl: null
  };
}
function bothPaidModes(decision) {
  if (!decision || decision.mode !== "caller_required") return false;
  return Boolean(decision.options.byo && decision.options.ownerResale);
}
function applyAccessDecision(state, decision) {
  if (!decision || typeof decision !== "object" || !("mode" in decision)) {
    return { ...state, phase: "denied", reason: "invalid_decision" };
  }
  if (decision.mode === "owner") {
    return { ...initialFundingGate(), decision, activeFunding: "owner", phase: "closed" };
  }
  if (decision.mode === "sponsored") {
    return {
      ...initialFundingGate(),
      decision,
      activeFunding: "sponsor",
      phase: "meter"
    };
  }
  if (decision.mode === "funded") {
    return {
      ...initialFundingGate(),
      decision,
      activeFunding: decision.funding,
      grantId: decision.grantId,
      selectedFunding: decision.funding,
      phase: "closed"
    };
  }
  if (decision.mode === "denied") {
    return { ...initialFundingGate(), decision, phase: "denied", reason: decision.reason || "denied" };
  }
  return {
    ...state,
    decision,
    phase: "open",
    activeFunding: state.activeFunding === "byo" || state.activeFunding === "owner_resale" ? state.activeFunding : null,
    grantId: null,
    switchOffer: null,
    reason: decision.reason || null
  };
}
function isExpired(failure) {
  const code = String(failure.code || failure.kind || "").toUpperCase();
  if (code === "AGENT_ACCESS_REQUIRED" || code === "FUNDING_EXPIRED" || code === "EXPIRED" || code === "GRANT_EXPIRED") {
    return true;
  }
  if (failure.httpStatus === 402 && code !== "SUBSCRIPTION_LIMIT_REACHED") return true;
  return /funding\.expired/i.test(String(failure.message || ""));
}
function applyTurnFailure(state, failure) {
  const code = String(failure.code || "").toUpperCase();
  if (code === "GUEST_ALLOWANCE_EXHAUSTED" || code === "GUEST_LOGIN_REQUIRED") {
    const loginUrl = typeof failure.loginUrl === "string" && failure.loginUrl.trim() ? failure.loginUrl.trim() : null;
    return {
      ...state,
      phase: "login_required",
      loginUrl,
      grantId: null,
      switchOffer: null,
      reason: code
    };
  }
  if (code === "SUBSCRIPTION_LIMIT_REACHED") {
    const offer = failure.switchOffer;
    if (!offer || offer.alternateFunding === offer.failedFunding) {
      return {
        ...state,
        phase: "denied",
        switchOffer: null,
        reason: "subscription_limit"
      };
    }
    if (offer.failedFunding !== state.activeFunding && state.activeFunding) {
      return state;
    }
    return {
      ...state,
      phase: "switch",
      switchOffer: offer,
      reason: offer.message || "subscription_limit"
    };
  }
  if (isExpired(failure)) {
    return {
      ...state,
      phase: "open",
      grantId: null,
      switchOffer: null,
      reason: "expired"
    };
  }
  return state;
}
function selectFunding(state, funding) {
  const decision = state.decision;
  const options = decision && decision.mode === "caller_required" ? decision.options : null;
  const offered = funding === "byo" && Boolean(options?.byo) || funding === "owner_resale" && Boolean(options?.ownerResale);
  if (!offered && state.phase !== "switch") {
    return state;
  }
  if (state.phase === "switch" && state.switchOffer && funding !== state.switchOffer.alternateFunding) {
    return state;
  }
  return {
    ...state,
    selectedFunding: funding,
    phase: state.phase === "switch" ? "open" : state.phase,
    switchOffer: state.phase === "switch" ? null : state.switchOffer
  };
}
function paidModesOffered(state) {
  const decision = state.decision;
  if (!decision || decision.mode !== "caller_required") {
    return { byo: false, ownerResale: false };
  }
  return {
    byo: Boolean(decision.options.byo),
    ownerResale: Boolean(decision.options.ownerResale)
  };
}
function canSwitchFunding(state) {
  return bothPaidModes(state.decision) || state.phase === "switch";
}

// src/access/guest-continue.ts
function guestContinuePresentation(input) {
  if (input.outcome !== "login_required") return { kind: "none" };
  const url = typeof input.loginUrl === "string" ? input.loginUrl.trim() : "";
  if (!url) return { kind: "none" };
  return input.surface === "kiosk" ? { kind: "qr", url } : { kind: "link", url };
}

// src/access/coverage.ts
function rowCoversModality(row, modality, modelKey) {
  if (row.disabledReason) return false;
  const marked = row.covers?.[modality];
  if (marked === true) return true;
  if (marked === false) return false;
  if (!modelKey) return false;
  return Array.isArray(row.modelRefs) && row.modelRefs.includes(modelKey);
}
function annotateCoverage(rows, modality, modelKey) {
  return rows.map((row) => {
    const coversModel = rowCoversModality(row, modality, modelKey);
    if (coversModel) return { ...row, coversModel };
    return {
      ...row,
      coversModel: false,
      disabledReason: row.disabledReason || `does not include ${modelKey || modality}`
    };
  });
}
function coverageByModality(rows, models) {
  const out = {};
  for (const [modality, modelKey] of Object.entries(models)) {
    const annotated = annotateCoverage(rows, modality, modelKey);
    out[modality] = {
      covered: annotated.filter((row) => row.coversModel).length,
      total: annotated.length
    };
  }
  return out;
}

// src/access/commands.ts
var RESOLVE = "anx.ai.agent-access.resolve";
var GRANT_CREATE = "anx.ai.agent-access.grant.create";
var GRANT_RENEW = "anx.ai.agent-access.grant.renew";
var PASS_PURCHASE = "anx.ai.agent-access.pass.purchase";
var ROOMS_ATTACH = "anx.communicate.rooms.funding.attach";
var ENTITLEMENTS = "anx.ai-agents.entitlements.list";
var PROXY_KEYS = "anx.inference.proxy-key.list";
var BYOK_REGISTER = "anx.ai.byok.register";
var BYOK_DISCOVER = "anx.ai.byok.discover-models";
var BYOK_SAVE = "anx.ai.byok.models.save";
var BYOK_QUOTE = "anx.ai.byok.fee-quote";
var BYOK_CONSENT = "anx.ai.byok.fee-consent";
var AgentAccessCommandError = class extends Error {
  constructor(message, code, httpStatus, switchOffer = null) {
    super(message);
    this.name = "AgentAccessCommandError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.switchOffer = switchOffer;
  }
};
function asRecord8(value) {
  return value && typeof value === "object" ? value : null;
}
function readSwitch(value) {
  const row = asRecord8(value);
  if (!row) return null;
  if (row.code !== "SUBSCRIPTION_LIMIT_REACHED") return null;
  if (row.failedFunding !== "byo" && row.failedFunding !== "owner_resale") return null;
  if (row.alternateFunding !== "byo" && row.alternateFunding !== "owner_resale") return null;
  if (row.alternateFunding === row.failedFunding) return null;
  return {
    code: "SUBSCRIPTION_LIMIT_REACHED",
    failedFunding: row.failedFunding,
    alternateFunding: row.alternateFunding,
    message: typeof row.message === "string" ? row.message : "Subscription limit reached"
  };
}
function unwrapCommand(result) {
  const row = asRecord8(result);
  if (!row) return { data: result, sca: null };
  if (row.ok === false) {
    const kind = String(row.kind || "");
    if (kind === "sca_required") {
      return { data: row.data ?? {}, sca: { authRequestId: row.authRequestId || null } };
    }
    const code = String(row.code || kind || "COMMAND_FAILED");
    const status = kind === "error" ? 400 : 409;
    throw new AgentAccessCommandError(String(row.message || code), code, status, readSwitch(row.switchOffer || row.data));
  }
  const responseCode = typeof row.responseCode === "number" ? row.responseCode : null;
  if (responseCode === 202) {
    const body = asRecord8(row.responseObject) || row;
    return { data: body, sca: { authRequestId: body.authRequestId || row.authRequestId || null } };
  }
  if (responseCode != null && responseCode >= 400) {
    const errors = Array.isArray(row.errorObjects) ? row.errorObjects : [];
    const first = asRecord8(errors[0]);
    const body = asRecord8(row.responseObject);
    const code = String(first?.code || body?.code || "COMMAND_FAILED");
    const message = String(first?.message || body?.message || code);
    throw new AgentAccessCommandError(message, code, responseCode, readSwitch(body?.switch || body));
  }
  const data = row.data ?? row.responseObject ?? row;
  return { data, sca: null };
}
async function send(client, command, payload) {
  const result = await client.send(command, payload);
  return unwrapCommand(result);
}
function createAgentAccessClient(client) {
  return {
    resolve(target) {
      return send(client, RESOLVE, { target });
    },
    createGrant(payload) {
      return send(client, GRANT_CREATE, payload);
    },
    renewGrant(grantId) {
      if (!grantId) throw new AgentAccessCommandError("grantId is required", "GRANT_ID_REQUIRED", 400);
      return send(client, GRANT_RENEW, { grantId });
    },
    purchasePass(payload) {
      if (!Number.isInteger(payload.amountMinor) || payload.amountMinor <= 0) {
        throw new AgentAccessCommandError("amountMinor must be a positive integer", "PASS_AMOUNT_INVALID", 400);
      }
      if (!payload.currency || !payload.buyerWalletId || !payload.idempotencyKey || payload.idempotencyKey.length < 8) {
        throw new AgentAccessCommandError(
          "currency, buyerWalletId, and idempotencyKey are required",
          "PASS_PURCHASE_INCOMPLETE",
          400
        );
      }
      return send(client, PASS_PURCHASE, {
        target: payload.target,
        amountMinor: payload.amountMinor,
        currency: payload.currency,
        buyerWalletId: payload.buyerWalletId,
        idempotencyKey: payload.idempotencyKey
      });
    },
    attachToRoom(roomId, grantId) {
      if (!roomId || !grantId) {
        throw new AgentAccessCommandError("roomId and grantId are required", "ATTACH_REQUIRED", 400);
      }
      return send(client, ROOMS_ATTACH, { roomId, grantId });
    },
    async coverage(target) {
      const resolved = await send(client, RESOLVE, { target });
      const decision = resolved.data;
      const fromResolve = decision && decision.mode === "caller_required" && decision.options.byo ? decision.options.byo.rows : [];
      const entitlements = await send(client, ENTITLEMENTS, {}).catch(() => ({ data: { rows: [] }, sca: null }));
      const keys = await send(client, PROXY_KEYS, {}).catch(() => ({ data: { rows: [] }, sca: null }));
      return mergeCoverage(fromResolve, entitlements.data.rows || [], keys.data.rows || []);
    },
    async byokQuick(input) {
      if (!input.providerId || !input.apiKey || !input.idempotencyKey) {
        throw new AgentAccessCommandError("provider, key, and idempotencyKey are required", "BYOK_INPUT_REQUIRED", 400);
      }
      const scope = input.scope || "user";
      const registered = await send(client, BYOK_REGISTER, {
        scope,
        providerId: input.providerId,
        apiKey: input.apiKey,
        idempotencyKey: input.idempotencyKey
      });
      if (registered.sca) return { step: "register", sca: registered.sca, providerId: input.providerId };
      const providerId = registered.data.providerId || input.providerId;
      const discovered = await send(client, BYOK_DISCOVER, {
        scope,
        providerId
      });
      const models = (discovered.data.models || []).map((row) => ({
        id: row.id || row.modelKey,
        enabled: Boolean(input.agentModelKey && (row.id === input.agentModelKey || row.modelKey === input.agentModelKey))
      }));
      if (input.agentModelKey && !models.some((row) => row.enabled)) {
        models.forEach((row) => {
          if (row.id === input.agentModelKey) row.enabled = true;
        });
      }
      const quote = await send(client, BYOK_QUOTE, { scope, providerId, regionId: input.regionId });
      if (quote.data.consentRequired) {
        const consent = await send(client, BYOK_CONSENT, {
          scope,
          providerId,
          accepted: true,
          regionId: input.regionId
        });
        if (consent.sca) return { step: "fee-consent", sca: consent.sca, providerId };
      }
      const saved = await send(client, BYOK_SAVE, {
        scope,
        providerId,
        models: models.filter((row) => row.enabled && row.id),
        ...quote.data.consentRequired ? { feeConsentAccepted: true } : {},
        ...input.regionId ? { regionId: input.regionId } : {}
      });
      if (saved.sca) return { step: "models.save", sca: saved.sca, providerId };
      return { step: "saved", sca: null, providerId, models };
    }
  };
}
function mergeCoverage(...groups) {
  const byId = /* @__PURE__ */ new Map();
  for (const group of groups) {
    for (const row of group) {
      if (!row || !row.id) continue;
      const prev = byId.get(row.id);
      byId.set(row.id, prev ? { ...prev, ...row, covers: { ...prev.covers, ...row.covers } } : row);
    }
  }
  return [...byId.values()];
}

// src/access/present.ts
function formatMillicents(millicents, exponent = 2) {
  if (!Number.isFinite(millicents)) return "0";
  const minor = millicents / 1e3;
  const major = minor / 10 ** exponent;
  return major.toFixed(exponent);
}
function formatMinor(minor, exponent = 2) {
  if (!Number.isFinite(minor)) return "0";
  return (minor / 10 ** exponent).toFixed(exponent);
}
function fundingQuickSelectModel(state, exponent = 2) {
  const decision = state.decision;
  const caller = decision && decision.mode === "caller_required" ? decision : null;
  const alternate = state.phase === "switch" ? state.switchOffer?.alternateFunding : null;
  const loginRequired = state.phase === "login_required";
  const showByo = !loginRequired && (Boolean(caller?.options.byo) || alternate === "byo");
  const showResale = !loginRequired && (Boolean(caller?.options.ownerResale) || alternate === "owner_resale");
  const visible = state.phase === "open" || state.phase === "switch" || state.phase === "meter" || loginRequired;
  let meter = null;
  if (decision && decision.mode === "sponsored") {
    const daily = decision.allowanceMillicents?.daily;
    const weekly = decision.allowanceMillicents?.weekly;
    const left = formatMillicents(decision.remainingMillicents, exponent);
    if (daily != null) {
      meter = `${left} of ${formatMillicents(daily, exponent)} left today`;
      if (weekly != null) meter += `, weekly cap ${formatMillicents(weekly, exponent)}`;
    } else {
      meter = `${left} left before the allowance resets`;
    }
  }
  if (decision && decision.mode === "funded" && decision.funding === "owner_resale") {
    meter = `${formatMillicents(decision.remainingMillicents, exponent)} left on the pass`;
  }
  const gaps = [];
  if (caller?.options.byo) {
    const summary = coverageByModality(caller.options.byo.rows, caller.options.byo.models);
    for (const [modality, counts] of Object.entries(summary)) {
      if (counts.total > 0 && counts.covered === 0) gaps.push(`${modality}: not covered`);
    }
  }
  const prices = caller?.options.ownerResale?.unitPrices.map((row) => ({
    modality: row.modality,
    label: `${row.modality} ${formatMinor(row.priceMinorPerDisplayUnit, exponent)}`
  })) || [];
  const marginBps = caller?.options.byo?.marginBps ?? caller?.options.ownerResale?.marginBps ?? 0;
  return {
    visible,
    blocking: state.phase === "open" || state.phase === "switch" || state.phase === "denied" || state.phase === "login_required",
    meter,
    showByo,
    showResale,
    switchMessage: state.phase === "switch" ? state.switchOffer?.message || "Subscription limit reached" : null,
    marginLabel: marginBps > 0 ? `Owner fee ${(marginBps / 100).toFixed(2)}% plus platform fee` : null,
    modalityGaps: gaps,
    resalePrices: prices
  };
}

// src/usage-bar.ts
function finiteNonNegative(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}
function finite(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function positive(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}
function contextUsageModel(input) {
  const snapshot = input.snapshot ?? null;
  const usedTokens = finite(snapshot?.dispatchedTokens) ?? finite(snapshot?.totalTokens) ?? finiteNonNegative(input.tokensUsed) ?? 0;
  const maxTokens = positive(snapshot?.maxContextTokens) || positive(input.maxContextTokens) || positive(snapshot?.dispatchBudgetTokens) || null;
  const pct = maxTokens == null ? null : Math.min(100, Math.max(0, Math.round(usedTokens / maxTokens * 100)));
  const label = maxTokens == null ? usedTokens > 0 ? `${usedTokens} tok` : "\u2014" : `${usedTokens} / ${maxTokens} tok`;
  return { usedTokens, maxTokens, pct, label };
}
function contextFillPercent(tokensUsed, maxContextTokens) {
  const used = finite(tokensUsed);
  const max = positive(maxContextTokens);
  if (used == null || max == null) return null;
  return Math.min(100, Math.max(0, Math.round(used / max * 100)));
}
function cacheHitPercent(rate) {
  if (typeof rate !== "number" || !Number.isFinite(rate)) return null;
  const clamped = Math.min(1, Math.max(0, rate));
  return Math.floor(clamped * 100);
}
function formatUsageTokensLabel(tokensUsed, maxContextTokens) {
  const used = finiteNonNegative(tokensUsed);
  const max = positive(maxContextTokens);
  if (used == null && max == null) return "\u2014";
  if (max == null) return used != null && used > 0 ? `${used} tok` : "\u2014";
  return `${used ?? 0} / ${max} tok`;
}
function usageBarModel(usage) {
  const context = contextUsageModel({
    snapshot: usage?.contextSnapshot ?? null,
    tokensUsed: usage?.tokensUsed ?? null,
    maxContextTokens: usage?.maxContextTokens ?? null
  });
  const cacheRate = usage?.cacheHitRate ?? usage?.contextSnapshot?.cacheHitRate ?? null;
  const cachePct = cacheHitPercent(cacheRate);
  return {
    contextPct: context.pct,
    contextLabel: context.label,
    cachePct,
    cacheLabel: cachePct == null ? "\u2014" : `${cachePct}%`,
    hasAny: context.pct != null || cachePct != null
  };
}

// src/rooms/room-crypto.ts
var IV_LEN = 12;
var TAG_LEN = 16;
var P256_SPKI_LEN = 91;
var HKDF_INFO = "anx-room-key-v1";
function subtle() {
  const s = globalThis.crypto?.subtle;
  if (!s) throw new Error("WebCrypto is not available");
  return s;
}
function randomBytes(len) {
  const c = globalThis.crypto;
  if (!c?.getRandomValues) throw new Error("getRandomValues is not available");
  return c.getRandomValues(new Uint8Array(len));
}
function b64url(bytes) {
  let base64;
  if (typeof btoa === "function") {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    base64 = btoa(binary);
  } else {
    base64 = Buffer.from(bytes).toString("base64");
  }
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
  if (typeof atob === "function") {
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
    return out;
  }
  return new Uint8Array(Buffer.from(padded, "base64"));
}
function utf8(value) {
  return new Uint8Array(new TextEncoder().encode(value));
}
function fromUtf8(bytes) {
  return new TextDecoder().decode(bytes);
}
function concat(parts) {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}
async function deriveAesKey(shared) {
  const hkdf = await subtle().importKey("raw", shared, "HKDF", false, ["deriveBits"]);
  const bits = await subtle().deriveBits(
    { name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: utf8(HKDF_INFO) },
    hkdf,
    256
  );
  return subtle().importKey("raw", bits, "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function importRoomKey(roomKeyBase64) {
  return subtle().importKey("raw", fromB64url(roomKeyBase64), "AES-GCM", false, [
    "encrypt",
    "decrypt"
  ]);
}
async function wrapRoomKeyForDevice(roomKeyBase64, recipientPublicKeySpki) {
  const recipient = await subtle().importKey(
    "spki",
    fromB64url(recipientPublicKeySpki),
    { name: "ECDH", namedCurve: "P-256" },
    true,
    []
  );
  const ephemeral = await subtle().generateKey({ name: "ECDH", namedCurve: "P-256" }, true, [
    "deriveBits"
  ]);
  const shared = await subtle().deriveBits(
    { name: "ECDH", public: recipient },
    ephemeral.privateKey,
    256
  );
  const key = await deriveAesKey(shared);
  const iv = randomBytes(IV_LEN);
  const encrypted = new Uint8Array(
    await subtle().encrypt({ name: "AES-GCM", iv }, key, utf8(roomKeyBase64))
  );
  const ct = encrypted.slice(0, encrypted.length - TAG_LEN);
  const tag = encrypted.slice(encrypted.length - TAG_LEN);
  const encSpki = new Uint8Array(await subtle().exportKey("spki", ephemeral.publicKey));
  return b64url(concat([encSpki, iv, tag, ct]));
}
async function unwrapRoomKeyForDevice(wrapped, device) {
  const buf = fromB64url(wrapped);
  if (buf.length < P256_SPKI_LEN + IV_LEN + TAG_LEN) {
    throw new Error("wrapped room key is truncated");
  }
  const encSpki = buf.slice(0, P256_SPKI_LEN);
  const iv = buf.slice(P256_SPKI_LEN, P256_SPKI_LEN + IV_LEN);
  const tag = buf.slice(P256_SPKI_LEN + IV_LEN, P256_SPKI_LEN + IV_LEN + TAG_LEN);
  const ct = buf.slice(P256_SPKI_LEN + IV_LEN + TAG_LEN);
  const privateKey = await subtle().importKey(
    "jwk",
    device.privateKeyJwk,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    ["deriveBits"]
  );
  const ephemeral = await subtle().importKey(
    "spki",
    encSpki,
    { name: "ECDH", namedCurve: "P-256" },
    true,
    []
  );
  const shared = await subtle().deriveBits(
    { name: "ECDH", public: ephemeral },
    privateKey,
    256
  );
  const key = await deriveAesKey(shared);
  const plain = await subtle().decrypt(
    { name: "AES-GCM", iv },
    key,
    concat([ct, tag])
  );
  return fromUtf8(new Uint8Array(plain));
}
async function encryptRoomPayload(roomKeyBase64, plaintext) {
  const key = await importRoomKey(roomKeyBase64);
  const iv = randomBytes(IV_LEN);
  const encrypted = new Uint8Array(
    await subtle().encrypt({ name: "AES-GCM", iv }, key, utf8(plaintext))
  );
  const ct = encrypted.slice(0, encrypted.length - TAG_LEN);
  const tag = encrypted.slice(encrypted.length - TAG_LEN);
  return JSON.stringify({
    encrypted: true,
    keyScope: "client",
    ciphertext: b64url(ct),
    iv: b64url(iv),
    authTag: b64url(tag)
  });
}
async function decryptRoomPayload(roomKeyBase64, payload) {
  let parsed;
  try {
    parsed = JSON.parse(payload);
  } catch {
    return payload;
  }
  const row = parsed;
  if (!row || row.encrypted !== true || row.keyScope !== "client") return payload;
  if (!row.ciphertext || !row.iv || !row.authTag) return payload;
  const key = await importRoomKey(roomKeyBase64);
  const plain = await subtle().decrypt(
    { name: "AES-GCM", iv: fromB64url(row.iv) },
    key,
    concat([fromB64url(row.ciphertext), fromB64url(row.authTag)])
  );
  return fromUtf8(new Uint8Array(plain));
}
function unwrapData9(result) {
  if (result && typeof result === "object" && "ok" in result) {
    const r = result;
    if (!r.ok) throw new Error(r.message || "command failed");
    return r.data;
  }
  return result;
}
function newDeviceId() {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return b64url(randomBytes(16));
}
function createWebRoomCryptoStore(prefix = "anx.roomCrypto") {
  const deviceKey = `${prefix}.deviceKey`;
  const roomPrefix = `${prefix}.roomKey.`;
  const storage = globalThis.localStorage;
  const read = (key) => {
    try {
      const raw = storage?.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };
  const write = (key, value) => {
    try {
      if (value == null) storage?.removeItem(key);
      else storage?.setItem(key, JSON.stringify(value));
    } catch {
    }
  };
  return {
    async loadDeviceKey() {
      return read(deviceKey);
    },
    async saveDeviceKey(key) {
      write(deviceKey, key);
    },
    async loadRoomKey(roomId) {
      const row = read(roomPrefix + roomId);
      return row && typeof row.key === "string" ? row.key : null;
    },
    async saveRoomKey(roomId, key) {
      write(roomPrefix + roomId, key ? { key } : null);
    }
  };
}
function createRoomCrypto(opts) {
  const { client, store } = opts;
  async function ensureDeviceKey() {
    const existing = await store.loadDeviceKey();
    if (existing) return existing;
    const pair = await subtle().generateKey({ name: "ECDH", namedCurve: "P-256" }, true, [
      "deriveBits"
    ]);
    const publicKey = b64url(new Uint8Array(await subtle().exportKey("spki", pair.publicKey)));
    const privateKeyJwk = await subtle().exportKey("jwk", pair.privateKey);
    const deviceId = opts.deviceId || newDeviceId();
    const stored = {
      deviceId,
      algorithm: "p256",
      publicKey,
      privateKeyJwk
    };
    await store.saveDeviceKey(stored);
    unwrapData9(
      await client.send("anx.communicate.rooms.device-keys.upsert", {
        deviceId,
        algorithm: "p256",
        publicKey
      })
    );
    return stored;
  }
  async function getRoomKey(roomId) {
    const cached = await store.loadRoomKey(roomId);
    if (cached) return cached;
    const room = unwrapData9(await client.send("anx.communicate.rooms.get", { roomId }));
    if (room?.encryptionMode !== "client_v1") return null;
    const device = await ensureDeviceKey();
    const wrapped = Array.isArray(room?.wrappedKeys) ? room.wrappedKeys : [];
    const entry = wrapped.find(
      (row) => row && row.deviceId === device.deviceId
    );
    if (!entry?.wrappedKey) return null;
    const roomKey = await unwrapRoomKeyForDevice(entry.wrappedKey, device);
    await store.saveRoomKey(roomId, roomKey);
    try {
      await rewrapForNewDevices(roomId, roomKey, device);
    } catch {
    }
    return roomKey;
  }
  async function rewrapForNewDevices(roomId, roomKey, device) {
    const room = unwrapData9(await client.send("anx.communicate.rooms.get", { roomId }));
    if (room?.encryptionMode !== "client_v1") return;
    const existing = new Set(
      (Array.isArray(room.wrappedKeys) ? room.wrappedKeys : []).map(
        (row) => row?.deviceId
      )
    );
    const members = (Array.isArray(room.participants) ? room.participants : []).filter((p) => p && p.type === "user").map((p) => p.id);
    for (const userId of members) {
      let devices = [];
      try {
        devices = unwrapData9(
          await client.send("anx.communicate.rooms.device-keys.peer", { targetUserId: userId })
        );
      } catch {
        continue;
      }
      for (const d of devices || []) {
        if (!d?.deviceId || !d?.publicKey || existing.has(d.deviceId)) continue;
        unwrapData9(
          await client.send("anx.communicate.rooms.wrapped-keys.upsert", {
            roomId,
            recipientUserId: userId,
            deviceId: d.deviceId,
            algorithm: "p256",
            wrappedKey: await wrapRoomKeyForDevice(roomKey, d.publicKey),
            senderDeviceId: device.deviceId
          })
        );
      }
    }
  }
  async function upgradeRoom(roomId) {
    const device = await ensureDeviceKey();
    const roomKey = b64url(randomBytes(32));
    const room = unwrapData9(await client.send("anx.communicate.rooms.get", { roomId }));
    const members = (Array.isArray(room?.participants) ? room.participants : []).filter((p) => p && p.type === "user").map((p) => p.id);
    const wrappedKeys = [];
    for (const userId of members) {
      let devices = [];
      try {
        devices = unwrapData9(
          await client.send("anx.communicate.rooms.device-keys.peer", { targetUserId: userId })
        );
      } catch (err) {
        throw new Error(
          `Cannot upgrade: device keys for member ${userId} are unavailable (${err instanceof Error ? err.message : String(err)})`
        );
      }
      const usable = (devices || []).filter((d) => d?.deviceId && d?.publicKey);
      if (!usable.length) {
        throw new Error(`Cannot upgrade: member ${userId} has no published device key`);
      }
      for (const d of usable) {
        wrappedKeys.push({
          recipientUserId: userId,
          deviceId: d.deviceId,
          algorithm: "p256",
          wrappedKey: await wrapRoomKeyForDevice(roomKey, d.publicKey),
          senderDeviceId: device.deviceId
        });
      }
    }
    unwrapData9(
      await client.send("anx.communicate.rooms.encryption.upgrade", {
        roomId,
        targetMode: "client_v1"
      })
    );
    for (const row of wrappedKeys) {
      unwrapData9(
        await client.send("anx.communicate.rooms.wrapped-keys.upsert", { roomId, ...row })
      );
    }
    await store.saveRoomKey(roomId, roomKey);
  }
  async function downgradeRoom(roomId) {
    const roomKey = await getRoomKey(roomId);
    if (!roomKey) throw new Error("Room key unavailable; cannot downgrade");
    unwrapData9(
      await client.send("anx.communicate.rooms.encryption.downgrade", {
        roomId,
        targetMode: "server_group_v1",
        plainRoomKey: roomKey
      })
    );
    await store.saveRoomKey(roomId, null);
  }
  return {
    ensureDeviceKey,
    getRoomKey,
    upgradeRoom,
    downgradeRoom,
    encryptPayload: encryptRoomPayload,
    decryptPayload: decryptRoomPayload
  };
}

// src/agent-settings/presence-greeting.ts
var PRESENCE_GREETING_DEFAULTS = Object.freeze({
  enabled: false,
  minGapHours: 2,
  maxPerDay: 3
});
var PRESENCE_GREETING_MIN_GAP_HOURS_MIN = 0;
var PRESENCE_GREETING_MIN_GAP_HOURS_MAX = 720;
var PRESENCE_GREETING_MAX_PER_DAY_MIN = 1;
var PRESENCE_GREETING_MAX_PER_DAY_MAX = 24;
var PRESENCE_GREETING_MAX_CONVERSATIONS = 20;
function isRecord2(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function clampInt(value, min, max, fallback) {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(n)));
}
function normalizePresenceGreeting(raw) {
  if (!isRecord2(raw)) return null;
  const conversationIds = Array.isArray(raw.conversationIds) ? raw.conversationIds.map((id) => typeof id === "string" ? id.trim() : "").filter(Boolean).slice(0, PRESENCE_GREETING_MAX_CONVERSATIONS) : void 0;
  return {
    enabled: raw.enabled === true,
    minGapHours: clampInt(
      raw.minGapHours,
      PRESENCE_GREETING_MIN_GAP_HOURS_MIN,
      PRESENCE_GREETING_MIN_GAP_HOURS_MAX,
      PRESENCE_GREETING_DEFAULTS.minGapHours
    ),
    maxPerDay: clampInt(
      raw.maxPerDay,
      PRESENCE_GREETING_MAX_PER_DAY_MIN,
      PRESENCE_GREETING_MAX_PER_DAY_MAX,
      PRESENCE_GREETING_DEFAULTS.maxPerDay
    ),
    ...conversationIds?.length ? { conversationIds } : {}
  };
}
function presenceGreetingOrDefaults(raw) {
  return normalizePresenceGreeting(raw) ?? { ...PRESENCE_GREETING_DEFAULTS };
}
function patchPresenceGreeting(current, patch) {
  return normalizePresenceGreeting({ ...presenceGreetingOrDefaults(current), ...patch }) ?? {
    ...PRESENCE_GREETING_DEFAULTS
  };
}
function presenceGreetingSummary(raw) {
  const settings = normalizePresenceGreeting(raw);
  if (!settings?.enabled) return "off";
  const gap = settings.minGapHours === 1 ? "1 hour" : `${settings.minGapHours} hours`;
  return `on \xB7 after ${gap} away \xB7 max ${settings.maxPerDay}/day`;
}

// src/index.ts
var lockedOpenInflight = /* @__PURE__ */ new Map();
var openingRequested = /* @__PURE__ */ new Set();
var DEFAULT_I18N = {
  messageAccepted: "(message accepted)",
  awaitingResponse: "Awaiting response...",
  replyTimedOut: "The reply did not arrive. Try again."
};
function createStore(initial) {
  let state = initial;
  const listeners2 = /* @__PURE__ */ new Set();
  return {
    getState: () => state,
    setState: (patch) => {
      state = { ...state, ...patch, aiDisclosureVisible: true };
      listeners2.forEach((l) => l(state));
    },
    subscribe: (listener) => {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    }
  };
}
function emptyPanel() {
  return {
    id: "default",
    contactId: "",
    contactType: "agent",
    conversationId: null,
    roomId: null,
    roomPurpose: "conversation",
    turns: [],
    streaming: false,
    queuedMessages: [],
    unreadCount: 0,
    usage: null,
    spendLimits: null,
    throttle: null,
    credits: null,
    billingIssue: null,
    presence: [],
    activeCall: null,
    pausedCallId: null
  };
}
function unwrapData10(result) {
  if (!result || typeof result !== "object") return {};
  const r = result;
  if (r.data && typeof r.data === "object") return r.data;
  if (r.responseObject && typeof r.responseObject === "object") {
    return r.responseObject;
  }
  return r;
}
function currentPanel(state) {
  return state.panels[state.activePanelIndex] || null;
}
function usageFromData(data) {
  const hasUsage = typeof data.tokensUsed === "number" || typeof data.maxContextTokens === "number" || typeof data.costCents === "number" || typeof data.creditsCents === "number" || typeof data.displayCostMinor === "number" || typeof data.creditsChargedCents === "number" || data.contextSnapshot != null;
  if (!hasUsage) return null;
  const contextSnapshot = data.contextSnapshot && typeof data.contextSnapshot === "object" ? data.contextSnapshot : void 0;
  const cacheHitRate = typeof data.cacheHitRate === "number" ? data.cacheHitRate : typeof contextSnapshot?.cacheHitRate === "number" ? contextSnapshot.cacheHitRate : void 0;
  return {
    tokensUsed: typeof data.tokensUsed === "number" ? data.tokensUsed : void 0,
    maxContextTokens: typeof data.maxContextTokens === "number" ? data.maxContextTokens : void 0,
    cacheHitRate,
    costCents: typeof data.costCents === "number" ? data.costCents : void 0,
    creditsCents: typeof data.creditsCents === "number" ? data.creditsCents : void 0,
    displayCostMinor: typeof data.displayCostMinor === "number" ? data.displayCostMinor : void 0,
    displayCurrency: typeof data.displayCurrency === "string" && data.displayCurrency.trim() ? data.displayCurrency.trim().toUpperCase() : void 0,
    billingMode: typeof data.billingMode === "string" && data.billingMode.trim() ? data.billingMode.trim() : void 0,
    creditsChargedCents: typeof data.creditsChargedCents === "number" ? data.creditsChargedCents : void 0,
    contextSnapshot
  };
}
function throttleFromFailure(result) {
  const billing = classifyChatBillingIssue({
    kind: result.kind,
    code: result.error?.code,
    message: result.message || result.error?.code
  });
  const insufficient = Boolean(billing) || result.kind === "insufficient_credits" || /insufficient.*credit/i.test(String(result.message || result.error?.code || ""));
  if (typeof result.retryAfterMs !== "number" && !result.lockedUntil && !insufficient) return null;
  return {
    retryAfterMs: typeof result.retryAfterMs === "number" ? result.retryAfterMs : void 0,
    remainingMs: typeof result.retryAfterMs === "number" ? result.retryAfterMs : void 0,
    lockedUntil: result.lockedUntil ?? null,
    reason: result.message ?? (billing?.code ? billing.code.toLowerCase() : insufficient ? "insufficient_credits" : null)
  };
}
function billingPatchFromIssue(issue) {
  if (!issue) return {};
  const zerosCredits = issue.code === "INSUFFICIENT_CREDITS" || issue.code === "CREDIT_DISPATCH_SUSPENDED";
  return {
    billingIssue: issue,
    ...zerosCredits ? {
      credits: {
        availableCents: 0,
        usedCents: null,
        billingMode: "credits"
      }
    } : {},
    ...issue.code === "SPENDING_LIMIT" || issue.code === "AGENT_USAGE_LIMIT" ? {
      spendLimits: {
        reached: true,
        scope: issue.code === "AGENT_USAGE_LIMIT" ? "agent" : "spend"
      }
    } : {}
  };
}
function mapHumanContacts(rows) {
  return rows.map((row) => {
    const peer = row?.peer || {};
    const id = String(peer?.contactUserId || peer?.userId || peer?.id || row?.id || "");
    if (!id) return null;
    const aliases = [peer?.userId, peer?.id, row?.id].map((v) => v == null ? "" : String(v)).filter((v) => v && v !== id);
    const avatarUrl = row?.avatarUrl || peer?.avatarUrl || peer?.profilePicture || null;
    return {
      id,
      name: String(row?.displayName || peer?.displayName || peer?.name || "Contact"),
      type: "user",
      unreadCount: Number(row?.unreadCount || 0) || void 0,
      avatarUrl: avatarUrl ? String(avatarUrl) : null,
      aliases: aliases.length ? Array.from(new Set(aliases)) : void 0
    };
  }).filter(Boolean);
}
function mapAssetAgentContacts(rows) {
  return rows.map((row) => {
    const assetId = String(row?.assetId || "").trim();
    const assetAgentKey = String(row?.assetAgentKey || row?.agentKey || "").trim();
    if (!assetId || !assetAgentKey) return null;
    const id = String(row?.id || `${assetId}:${assetAgentKey}`);
    return {
      id,
      name: String(row?.name || assetAgentKey),
      type: "asset_agent",
      assetId,
      assetAgentKey,
      assetName: row?.assetName != null ? String(row.assetName) : assetId,
      relation: row?.relation === "operator" ? "operator" : row?.relation === "owner" ? "owner" : null
    };
  }).filter(Boolean);
}
function isFetchableAvatarUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  const v = value.trim();
  if (v.startsWith("data:")) return false;
  return /^(https?:\/\/|\/|blob:)/i.test(v);
}
function isRelativePublicFilePath(value) {
  return typeof value === "string" && /^\/public-files(\/|\?|$)/i.test(value.trim());
}
function isVeMediaHttpPath(value) {
  return typeof value === "string" && /^\/ai-agents\/ve\/[^/]+\/(avatar|avatar3d)(\?|$)/i.test(value.trim());
}
function absolutizeAvatarUrl(value, publicFilesBaseUrl) {
  if (typeof value !== "string" || !value.trim()) return null;
  const v = value.trim();
  if (/^(https?:\/\/|blob:|data:)/i.test(v)) return v;
  if (!v.startsWith("/")) return v;
  const base = String(publicFilesBaseUrl || "").trim().replace(/\/$/, "");
  if (!base) return v;
  return `${base}${v}`;
}
function avatarFromVeRow(row, publicFilesBaseUrl) {
  const ref = row?.profilePictureRef;
  if (ref && typeof ref === "object" && typeof ref.kind === "string") {
    const avatarRef = {
      kind: String(ref.kind),
      value: typeof ref.value === "string" ? ref.value : void 0,
      fileId: typeof ref.fileId === "string" ? ref.fileId : void 0,
      slot: typeof ref.slot === "string" ? ref.slot : "profilePicture"
    };
    if (avatarRef.kind === "url" && isRelativePublicFilePath(avatarRef.value)) {
      return {
        avatarUrl: null,
        avatarRef: { ...avatarRef, kind: "deferred" }
      };
    }
    if (avatarRef.kind === "deferred") {
      return { avatarUrl: null, avatarRef };
    }
    const rawUrl = avatarRef.kind === "url" && isFetchableAvatarUrl(avatarRef.value) ? String(avatarRef.value) : null;
    const avatarUrl = rawUrl && /^https?:\/\//i.test(rawUrl) ? absolutizeAvatarUrl(rawUrl, publicFilesBaseUrl) : rawUrl && rawUrl.startsWith("blob:") ? rawUrl : rawUrl && isVeMediaHttpPath(rawUrl) ? absolutizeAvatarUrl(rawUrl, publicFilesBaseUrl) : null;
    if (rawUrl && !avatarUrl) {
      return {
        avatarUrl: null,
        avatarRef: { ...avatarRef, kind: "deferred" }
      };
    }
    return { avatarUrl, avatarRef };
  }
  const raw = row?.profilePicture || row?.avatarUrl || row?.avatar || row?.imageUrl || null;
  if (typeof raw === "string" && isRelativePublicFilePath(raw)) {
    return { avatarUrl: null, avatarRef: { kind: "deferred", slot: "profilePicture", value: raw } };
  }
  if (typeof raw === "string" && isVeMediaHttpPath(raw)) {
    return {
      avatarUrl: absolutizeAvatarUrl(raw, publicFilesBaseUrl),
      avatarRef: { kind: "url", value: raw, slot: "profilePicture" }
    };
  }
  if (typeof raw === "string" && /^https?:\/\//i.test(raw.trim())) {
    return {
      avatarUrl: absolutizeAvatarUrl(raw, publicFilesBaseUrl),
      avatarRef: { kind: "url", value: raw, slot: "profilePicture" }
    };
  }
  if (typeof raw === "string" && raw.trim()) {
    return { avatarUrl: null, avatarRef: { kind: "deferred", slot: "profilePicture" } };
  }
  return { avatarUrl: null, avatarRef: null };
}
function mapVeAgents(rows, opts) {
  return rows.map((row, i) => {
    const employeeId = String(row?.employeeId || "").trim();
    const mongoId = String(row?._id || row?.id || "").trim();
    const id = employeeId || mongoId || `ve_${i}`;
    if (!id) return null;
    const aliases = [mongoId, employeeId, row?.virtualEmployeeId, row?.agentId].map((v) => v == null ? "" : String(v).trim()).filter((v) => v && v !== id);
    const { avatarUrl, avatarRef } = avatarFromVeRow(row, opts?.publicFilesBaseUrl);
    return {
      id,
      name: String(row?.name || row?.title || row?.publicRole || "Agent"),
      type: "agent",
      virtualEmployeeId: employeeId || id,
      agentId: row?.agentId ? String(row.agentId) : null,
      contactStatus: row?.contactStatus === "available" || row?.contactStatus === "away" || row?.contactStatus === "disabled" ? row.contactStatus : row?.availability?.status === "offline" ? "disabled" : row?.availability?.status === "away" ? "away" : row?.availability?.available === false ? "away" : null,
      avatarUrl,
      avatarRef,
      aliases: aliases.length ? Array.from(new Set(aliases)) : void 0,
      canConfigure: opts?.canConfigure === true,
      responsibleUserId: row?.responsibleUserId ? String(row.responsibleUserId) : null,
      orgId: row?.orgId ? String(row.orgId) : null,
      scope: row?.scope === "global" || row?.scope === "org" || row?.scope === "user" ? row.scope : null
    };
  }).filter(Boolean);
}
async function hydrateAgentAvatars(contacts, client, publicFilesBaseUrl) {
  const pending2 = contacts.filter(
    (c) => c.type === "agent" && !c.avatarUrl && c.avatarRef?.kind === "deferred"
  );
  if (!pending2.length) return contacts;
  const srcById = /* @__PURE__ */ new Map();
  let cursor = 0;
  const worker = async () => {
    while (cursor < pending2.length) {
      const idx = cursor;
      cursor += 1;
      const contact = pending2[idx];
      const id = contact.virtualEmployeeId || contact.id;
      try {
        const result = await client.send("anx.ai-agents.virtual-employees.media.get", {
          id,
          slot: contact.avatarRef?.slot || "profilePicture"
        });
        if (result && typeof result === "object" && "ok" in result && result.ok === false) {
          continue;
        }
        const data = unwrapData10(result);
        const media = data.media && typeof data.media === "object" ? data.media : data;
        const src = typeof media.src === "string" ? media.src : null;
        if (src && (isFetchableAvatarUrl(src) || src.startsWith("data:image/"))) {
          const resolved = src.startsWith("data:") ? src : absolutizeAvatarUrl(src, publicFilesBaseUrl) || src;
          srcById.set(contact.id, resolved);
        }
      } catch {
      }
    }
  };
  const n = Math.min(4, pending2.length);
  await Promise.all(Array.from({ length: n }, () => worker()));
  if (!srcById.size) return contacts;
  return contacts.map((c) => srcById.has(c.id) ? { ...c, avatarUrl: srcById.get(c.id) || null } : c);
}
function readAiDispatch(data) {
  const raw = data.aiDispatch;
  if (!raw || typeof raw !== "object") return null;
  return raw;
}
function emitSendOutcome(hooks, code) {
  try {
    hooks?.onSendOutcome?.(code);
  } catch {
  }
}
function warnNexusSession(logger, failure, command) {
  const code = nexusSessionCode(readCommandFailureCode(failure));
  if (!code) return void 0;
  logger?.warn?.("nexus_session_required", { code, command });
  return code;
}
function selectClientToolHandler(name, registered, pageTools) {
  const entry = resolveClientToolEntry(name, registered);
  if (entry) return (args) => entry.handler(args);
  if (pageTools?.canExecute?.(name)) return (args, context) => pageTools.execute(name, args, context);
  return void 0;
}
function mergePageToolSources(...sources) {
  const list = sources.filter((source) => Boolean(source));
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  return {
    schemas() {
      const byName = /* @__PURE__ */ new Map();
      for (const source of list) {
        for (const schema of source.schemas()) {
          if (!byName.has(schema.name)) byName.set(schema.name, schema);
        }
      }
      return [...byName.values()];
    },
    canExecute(name) {
      return list.some((source) => source.canExecute(name));
    },
    async execute(name, args, context) {
      const hit = list.find((source) => source.canExecute(name));
      if (!hit) throw new Error(`No page tool source can execute ${name}`);
      return hit.execute(name, args, context);
    },
    async afterResult(result, context) {
      for (const source of list) {
        if (source.afterResult) await source.afterResult(result, context);
      }
    },
    pointer() {
      for (const source of list) {
        const pointer = source.pointer?.();
        if (pointer) return pointer;
      }
      return null;
    }
  };
}
function resolveClientTimezone(preferred) {
  if (preferred === null) return void 0;
  if (typeof preferred === "string" && preferred.trim()) return preferred.trim();
  return detectClientTimezone();
}
function isSteerDelivery(mode) {
  return mode === "steer" || mode === "interrupt";
}
function createNexusChat(opts) {
  const features = { ...DEFAULT_FEATURES, ...opts.features || {} };
  const lockedAgent = parseLockedAgent(opts.lockedAgent);
  let hostPageContext;
  let appRouteContext;
  const streamResolver = new StreamEndpointResolver();
  const translate = (key) => opts.i18n?.[key] || DEFAULT_I18N[key];
  const store = createStore({
    panels: [emptyPanel()],
    activePanelIndex: 0,
    contacts: [],
    rooms: [],
    roomPresence: {},
    calls: [],
    messages: [],
    turns: [],
    streaming: false,
    history: { hasMore: false, oldest: null, newest: null, hasNewer: false, loading: false, loadingMore: false },
    lastDispatchSkip: null,
    companionState: INITIAL_COMPANION_STATE,
    selectedAgentId: null,
    conversationId: null,
    features,
    agentSource: opts.agentSource || "nexus",
    transport: opts.transport || "direct",
    aiDisclosureVisible: true
  });
  const syncMessagesFromTurns = (turns) => {
    store.setState({
      turns,
      messages: turns.map((t) => ({
        id: t.id,
        role: t.role,
        content: t.text,
        toolEvents: t.toolEvents,
        compaction: t.compaction,
        usage: t.usage,
        deliveryStatus: t.deliveryStatus,
        deliveryError: t.deliveryError
      })),
      panels: store.getState().panels.map(
        (panel, index) => index === store.getState().activePanelIndex ? { ...panel, turns } : panel
      )
    });
  };
  const patchTurnById = (turnId, patch) => {
    const turns = store.getState().turns.map((t) => t.id === turnId ? { ...t, ...patch } : t);
    syncMessagesFromTurns(turns);
  };
  const markUserDeliveryFailed = (turnId, code, message, details) => {
    const turns = store.getState().turns.filter((t) => !(t.role === "assistant" && !String(t.text || "").trim() && !t.toolEvents?.length)).map(
      (t) => t.id === turnId ? {
        ...t,
        deliveryStatus: "failed",
        deliveryError: { code, message, details: details || void 0 }
      } : t
    );
    syncMessagesFromTurns(turns);
  };
  const sendWithFallback = async (text) => {
    const transport = opts.fallbackTransport;
    if (!transport) {
      return { ok: false, code: "client_preflight", message: "Fallback transport is not configured." };
    }
    const id = `m_${Date.now()}`;
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const userTurn = {
      id,
      role: "user",
      text,
      deliveryStatus: "sending",
      deliveryError: null,
      createdAt: nowIso
    };
    const prior = store.getState().turns;
    syncMessagesFromTurns([...prior, userTurn]);
    store.setState({ streaming: true });
    patchCurrentPanel({ streaming: true, billingIssue: null });
    opts.hooks?.onStreamState?.("streaming");
    opts.logger?.debug?.("fallback_transport_send", { turns: prior.length + 1 });
    try {
      const completion = await transport.complete({ messages: fallbackMessagesFromTurns([...prior, userTurn]) });
      const assistant = assistantFromFallbackCompletion(completion);
      if (!assistant.text.trim() && !assistant.cards.length) {
        throw new Error("The assistant returned an empty reply.");
      }
      const assistantTurn = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: assistant.text,
        ...assistant.cards.length ? { cards: assistant.cards } : {},
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      syncMessagesFromTurns([
        ...store.getState().turns.map(
          (turn) => turn.id === id ? { ...turn, deliveryStatus: "sent", deliveryError: null } : turn
        ),
        assistantTurn
      ]);
      store.setState({ streaming: false });
      patchCurrentPanel({ streaming: false });
      opts.hooks?.onStreamState?.("idle");
      emitSendOutcome(opts.hooks, "ok");
      return { ok: true, transport: "fallback" };
    } catch (err) {
      store.setState({ streaming: false });
      patchCurrentPanel({ streaming: false });
      opts.hooks?.onStreamState?.("error");
      const message = err instanceof Error && err.message.trim() ? err.message : "Fallback chat failed.";
      const code = err && typeof err === "object" && typeof err.code === "string" ? err.code : "fallback_transport";
      markUserDeliveryFailed(id, code, message);
      opts.logger?.warn?.("fallback_transport_failed", { code });
      opts.hooks?.onError?.(err);
      emitSendOutcome(opts.hooks, "exception");
      return { ok: false, code, message };
    }
  };
  const setCompanionPhaseState = (phase) => {
    const current = store.getState().companionState;
    const next = setCompanionPhase(current, phase);
    if (next !== current) store.setState({ companionState: next });
  };
  const patchCurrentPanel = (patch) => {
    store.setState({
      panels: store.getState().panels.map(
        (panel, index) => index === store.getState().activePanelIndex ? { ...panel, ...patch } : panel
      )
    });
    const active = store.getState().panels[store.getState().activePanelIndex];
    setCompanionPhaseState(phaseFromPanel(active));
  };
  const mergePanelPatch = (panelId, patch) => {
    store.setState({
      panels: store.getState().panels.map(
        (panel) => panel.id === panelId ? { ...panel, ...patch } : panel
      )
    });
  };
  const applyUsageToPanel = (panelId, usage) => {
    if (!usage) return;
    const panel = store.getState().panels.find((entry) => entry.id === panelId);
    if (!panel) return;
    const usedMinor = usage.displayCostMinor ?? usage.creditsCents ?? usage.costCents ?? panel.credits?.usedCents ?? null;
    const billingMode = usage.billingMode ?? panel.credits?.billingMode ?? null;
    mergePanelPatch(panelId, {
      usage,
      credits: {
        ...panel.credits || {},
        usedCents: usedMinor,
        displayCurrency: usage.displayCurrency ?? panel.credits?.displayCurrency ?? null,
        billingMode
      }
    });
    opts.hooks?.onUsage?.(usage);
  };
  const applyThrottleToPanel = (panelId, throttle) => {
    if (!throttle) return;
    const panel = store.getState().panels.find((entry) => entry.id === panelId);
    if (!panel) return;
    mergePanelPatch(panelId, { throttle });
  };
  const toolRegistry = new ClientToolRegistry();
  let pageTools = opts.pageTools ?? null;
  let activeSocket = null;
  let pausedClientToolReq = null;
  let clientToolIndexHashState = null;
  for (const tool of opts.tools || []) {
    if (tool?.descriptor?.name) toolRegistry.registerDescriptor(tool.descriptor, tool.handler);
  }
  for (const tool of opts.clientTools || []) {
    if (tool?.name && typeof tool.handler === "function") toolRegistry.register(tool);
  }
  const registeredToolSchemas = () => toolRegistry.pinnedSchemas();
  const clientToolIndexEntries = () => toolRegistry.indexEntries();
  const pageToolSchemas = () => {
    const list = pageTools?.schemas?.() || [];
    return list.filter((schema) => schema && typeof schema.name === "string" && schema.name.trim()).map((schema) => ({
      name: schema.name,
      description: schema.description || `Page tool ${schema.name}`,
      parameters: {
        type: schema.parameters?.type || "object",
        properties: schema.parameters?.properties || {},
        ...schema.parameters?.required ? { required: schema.parameters.required } : {}
      }
    }));
  };
  const resumeClientToolPause = async (req, registry, opts2 = { fallbackToHook: true }) => {
    if (req.action === "bind") {
      const indexed = isIndexedClientTool(req.name, registry.indexEntries());
      const bind = indexed ? registry.bindResult(req.name) : null;
      await controller.resumeClientTool({
        callId: req.callId,
        result: bind ?? { error: `Unknown client tool "${req.name}"` },
        conversationId: req.conversationId ?? void 0
      });
      return { ok: true, ran: false, code: "BIND", message: void 0 };
    }
    const usedPageTool = !registry.has(req.name) && !!pageTools?.canExecute?.(req.name);
    const handler = selectClientToolHandler(req.name, registry.map(), pageTools);
    if (!handler) {
      if (!opts2.fallbackToHook) {
        return {
          ok: false,
          ran: false,
          code: "NO_CLIENT_TOOL_HANDLER",
          message: `No handler registered for client tool "${req.name}"`
        };
      }
      await opts.hooks?.onClientToolRequest?.({
        callId: req.callId,
        name: req.name,
        arguments: req.arguments,
        conversationId: req.conversationId
      });
      return { ok: true, ran: false, code: "HOST_HOOK" };
    }
    let result;
    try {
      result = await handler(req.arguments, { conversationId: req.conversationId });
    } catch (err) {
      result = { error: err instanceof Error ? err.message : String(err) };
    }
    await controller.resumeClientTool({
      callId: req.callId,
      result,
      conversationId: req.conversationId ?? void 0
    });
    if (usedPageTool) {
      try {
        await pageTools?.afterResult?.(result, { conversationId: req.conversationId });
      } catch (err) {
        log("client_tool_after_result_failed", { message: String(err), name: req.name });
      }
    }
    return { ok: true, ran: true };
  };
  const hydratePausedClientToolArguments = async (conversationId, callId, toolName, wireArgs) => {
    if (!conversationId || !callId) return wireArgs;
    if (wireArgs && Object.keys(wireArgs).length > 0) return wireArgs;
    const descriptor = toolRegistry.get(toolName)?.descriptor;
    const declaredProps = descriptor?.parameters?.properties;
    if (!declaredProps || !Object.keys(declaredProps).length) return wireArgs;
    try {
      const got = await opts.client.send("anx.communicate.conversations.get", { conversationId });
      const data = unwrapData10(got);
      const pendingPause = data.pendingPause ?? null;
      if (pendingPause && pendingPause.kind === "client_tool" && pendingPause.callId === callId && pendingPause.arguments && typeof pendingPause.arguments === "object" && Object.keys(pendingPause.arguments).length > 0) {
        log("client_tool_args_hydrated_from_row", { callId, tool: toolName });
        return pendingPause.arguments;
      }
    } catch (err) {
      log("client_tool_args_hydrate_failed", {
        message: err instanceof Error ? err.message : String(err),
        callId
      });
    }
    return wireArgs;
  };
  const handlePendingPause = async (req) => {
    const resolvedArguments = req.kind === "client_tool" ? await hydratePausedClientToolArguments(
      req.conversationId,
      req.callId,
      req.name,
      req.arguments
    ) : req.arguments;
    const card = parsePendingPauseCard(
      req.kind === "approval" ? "approval_request" : req.kind === "mode_switch" ? "mode_switch_request" : req.kind === "org_context" ? "org_context_request" : "client_tool_request",
      {
        callId: req.callId,
        name: req.name,
        arguments: resolvedArguments,
        ...req.kind === "client_tool" ? {
          access: clientToolAccessOf(toolRegistry.get(req.name)?.descriptor),
          requiresApproval: req.requiresApproval,
          action: req.action
        } : {},
        ...req.kind === "org_context" ? {
          orgId: req.orgId ?? null,
          orgName: req.orgName ?? null,
          agentName: req.agentName ?? null,
          reason: req.reason ?? null
        } : {}
      }
    );
    pausedClientToolReq = req.kind === "client_tool" ? {
      callId: req.callId,
      name: req.name,
      arguments: resolvedArguments,
      conversationId: req.conversationId,
      action: req.action
    } : null;
    store.setState({
      streaming: false,
      pausedCallId: req.callId,
      pendingPauseKind: req.kind,
      pendingPause: card
    });
    patchCurrentPanel({ streaming: false, pausedCallId: req.callId });
    opts.hooks?.onStreamState?.("paused");
    if (card) opts.hooks?.onPendingPause?.(card);
    if (req.kind === "client_tool" && !req.requiresApproval) {
      void resumeClientToolPause(
        {
          callId: req.callId,
          name: req.name,
          arguments: resolvedArguments,
          conversationId: req.conversationId,
          action: req.action
        },
        toolRegistry
      ).catch((err) => {
        log("client_tool_hook_failed", { message: String(err), callId: req.callId, name: req.name });
        opts.hooks?.onError?.(err);
      });
    }
  };
  const voice = createVoiceApi({
    client: opts.client,
    hooks: opts.hooks,
    logger: opts.logger,
    getState: () => store.getState(),
    setState: (patch) => store.setState(patch),
    patchCurrentPanel,
    syncMessagesFromTurns,
    unwrapData: unwrapData10
  });
  let wakeAgentId = null;
  let wakeUnlocked = true;
  const wake = createWakeController({
    surface: "app",
    config: null,
    engine: opts.wakeEngine ?? null,
    fetchArtifact: opts.wakeArtifactFetcher ?? null,
    isUnlocked: () => wakeUnlocked,
    openVoiceSession: async () => {
      const agentId = wakeAgentId;
      if (!agentId) {
        wake.suspend();
        return;
      }
      await voice.startBrowserCall({
        agentId,
        conversationId: store.getState().conversationId
      });
    },
    logger: opts.logger,
    onStateChange: (snapshot) => opts.hooks?.onWakeStateChange?.(snapshot)
  });
  const agentIndex = new ConversationAgentIndex();
  const contactThreads = createContactThreadApi(
    { send: opts.client.send.bind(opts.client) },
    {
      lockedAgent,
      onConversationAgents: (notes) => agentIndex.rememberAll(notes)
    }
  );
  const cacheScope = typeof opts.cacheScope === "string" && opts.cacheScope.trim() ? opts.cacheScope.trim() : null;
  const chatCache = new ChatCacheStore({
    adapter: opts.cacheAdapter ?? new MemoryChatCacheAdapter(),
    maxBytes: opts.cacheMaxBytes
  });
  const historyInitialLimit = (() => {
    const raw = opts.historyInitialLimit;
    if (typeof raw !== "number" || !Number.isFinite(raw) || raw < 1) return 20;
    return Math.min(Math.floor(raw), 200);
  })();
  const setHistoryLoading = (loading) => {
    const prev = store.getState().history;
    store.setState({
      history: {
        hasMore: prev?.hasMore ?? false,
        oldest: prev?.oldest ?? null,
        newest: prev?.newest ?? null,
        hasNewer: prev?.hasNewer ?? false,
        loading: false,
        loadingMore: loading
      }
    });
  };
  const applyThreadCachedTurns = (conversationId, skeleton) => {
    const rows = skeleton.turns.map((turn) => ({
      id: turn.id,
      role: turn.role,
      content: "",
      createdAt: turn.createdAt ?? null,
      senderId: turn.senderId ?? null,
      senderName: turn.senderName ?? null
    }));
    controller.rehydrateTurns(rows, {
      conversationId,
      detachStream: true,
      history: {
        hasMore: skeleton.hasMore,
        oldest: skeleton.firstMessageId ? {
          messageId: skeleton.firstMessageId,
          createdAt: skeleton.turns[0]?.createdAt ?? null
        } : null,
        newest: skeleton.lastMessageId ? {
          messageId: skeleton.lastMessageId,
          createdAt: skeleton.turns[skeleton.turns.length - 1]?.createdAt ?? null
        } : null,
        hasNewer: false
      }
    });
    if (skeleton.usage) {
      const panel = currentPanel(store.getState());
      if (panel?.id) applyUsageToPanel(panel.id, skeleton.usage);
    }
  };
  const persistThreadSkeleton = async (conversationId) => {
    const state = store.getState();
    try {
      const skeleton = buildThreadSkeleton(conversationId, state.turns, {
        hasMore: state.history?.hasMore ?? false,
        usage: currentPanel(state)?.usage ?? null
      });
      await chatCache.putThreadSkeleton({ scope: cacheScope }, skeleton);
    } catch (err) {
      opts.logger?.warn?.("chat_cache_write_failed", {
        conversationId,
        message: err instanceof Error ? err.message : String(err)
      });
    }
  };
  const fetchConversationUsage = async (conversationId) => {
    const id = typeof conversationId === "string" ? conversationId.trim() : "";
    if (!id) return null;
    try {
      const got = await opts.client.send("anx.communicate.conversations.get", {
        conversationId: id
      });
      if (got && typeof got === "object" && "ok" in got && got.ok === false) {
        return null;
      }
      const data = unwrapData10(got);
      const rawUsage = data.usage && typeof data.usage === "object" ? data.usage : null;
      return rawUsage ? usageFromData(rawUsage) : null;
    } catch (err) {
      opts.logger?.warn?.("conversation_usage_fetch_failed", {
        conversationId: id,
        message: err instanceof Error ? err.message : String(err)
      });
      return null;
    }
  };
  const applyConversationUsage = (conversationId, usage) => {
    if (!usage) return;
    const panel = currentPanel(store.getState());
    if (!panel?.id) return;
    if ((panel.conversationId ?? null) !== conversationId) return;
    applyUsageToPanel(panel.id, usage);
  };
  const guardLockedChannel = (input) => guardLockedAgentChannel({
    locked: lockedAgent,
    roomId: input.roomId,
    conversationId: input.conversationId,
    known: agentIndex.get(input.conversationId),
    requireKnownConversation: input.requireKnownConversation,
    adoptedConversationId: input.adoptedConversationId
  });
  const logLockedAgentRefusal = (decision) => {
    if (!lockedAgent) return;
    opts.logger?.warn?.("locked_agent_send_rejected", {
      code: decision.code,
      virtualEmployeeId: lockedAgent.virtualEmployeeId,
      conversationId: decision.conversationId ?? null,
      hasRoom: Boolean(decision.roomId)
    });
  };
  const log = (msg, extra) => {
    opts.logger?.debug?.(msg, extra);
  };
  const listConversationMessages = async (convId) => {
    const listed = await opts.client.send("anx.communicate.conversations.messages.list", {
      conversationId: convId,
      limit: 20
    });
    const listedData = unwrapData10(listed);
    const msgs = listedData.messages;
    return Array.isArray(msgs) ? msgs : [];
  };
  let liveAttach = null;
  let liveAttachCleanup = null;
  const settleLiveAttach = (fallback) => {
    const session = liveAttach;
    const cleanup = liveAttachCleanup;
    if (!session) return;
    liveAttach = null;
    liveAttachCleanup = null;
    session.settle(fallback);
    void session.promise.then((r) => cleanup?.(r.outcome));
  };
  const closeSocket = () => {
    settleLiveAttach("superseded");
    if (activeSocket) {
      try {
        activeSocket.close();
      } catch {
      }
      activeSocket = null;
      setTimeout(() => void subAgentObserver.ensure(), 0);
    }
  };
  const hasLiveStream = () => {
    if (!activeSocket) return false;
    const state = activeSocket.readyState;
    return state === WebSocket.OPEN || state === WebSocket.CONNECTING;
  };
  const subAgentSeq = new SubAgentSeqTracker();
  const elevationPrompt = new ElevationPromptTracker();
  const OBSERVER_TURN_ID = "__sub_agent_observer__";
  const raisePermissionElevationOnce = (conversationId, info) => {
    if (!elevationPrompt.shouldRaise(conversationId, info?.elevationId)) return;
    opts.hooks?.onPermissionElevationRequired?.(info);
  };
  const applyRunStates = (runs) => {
    const current = store.getState().turns;
    const next = applySubAgentRunStatesToTurns(current, runs);
    if (next === current) return false;
    syncMessagesFromTurns(next);
    return true;
  };
  const applySubAgentActivity = (data) => {
    if (!data || typeof data !== "object") return false;
    const d = data;
    if (d.kind !== "sub_agent" || typeof d.runId !== "string" || typeof d.status !== "string") {
      return false;
    }
    const conversationId = store.getState().conversationId;
    if (!conversationId || d.conversationId !== conversationId) return false;
    return applyRunStates([
      {
        runId: d.runId,
        status: d.status,
        linkedConversationId: typeof d.linkedConversationId === "string" ? d.linkedConversationId : null,
        pendingApproval: pendingApprovalFromPayload(d)
      }
    ]);
  };
  const applyCompanionFromPayload = (data, opts2) => {
    const current = store.getState().companionState;
    const next = applyCompanionMood(current, data, opts2);
    if (next !== current) store.setState({ companionState: next });
  };
  const applyCompanionActivity = (data) => {
    if (!data || typeof data !== "object") return;
    const d = data;
    if (d.kind !== "emotion_state") return;
    const conversationId = store.getState().conversationId;
    if (conversationId && typeof d.conversationId === "string" && d.conversationId !== conversationId) {
      return;
    }
    applyCompanionFromPayload(d);
  };
  const resumeObserverAfter = (result) => {
    setTimeout(() => void subAgentObserver.ensure(), 0);
    return result;
  };
  const subAgentObserver = new SubAgentObserver({
    prepare: async (conversationId) => {
      try {
        await streamInit({ conversationId });
      } catch (err) {
        opts.logger?.warn?.("sub_agent_observer_stream_init_failed", {
          conversationId,
          message: String(err)
        });
        return false;
      }
      return streamResolver.getOrderedEndpoints().length > 0;
    },
    connect: (handlers) => streamResolver.connectWebSocket(handlers).then((ws) => ws).catch(() => null),
    canObserve: (conversationId) => store.getState().conversationId === conversationId && !hasLiveStream() && !store.getState().streaming,
    onEvent: (conversationId, parsed) => {
      if (store.getState().conversationId !== conversationId) {
        subAgentObserver.stop();
        return;
      }
      if (parsed.type === "activity") {
        applySubAgentActivity(parsed.data);
        applyCompanionActivity(parsed.data);
        return;
      }
      if (subAgentSeq.alreadyApplied(conversationId, parsed)) return;
      subAgentSeq.record(conversationId, parsed);
      if (parsed.type === "permission_elevation_request") {
        raisePermissionElevationOnce(
          conversationId,
          permissionElevationInfoFromEvent(parsed.data)
        );
        return;
      }
      if (parsed.type === "data_access_approval_request") {
        emitDataAccessApprovalOnce(dataAccessApprovalInfoFrom(parsed.data));
        return;
      }
      const current = store.getState().turns;
      const next = applyStreamEventToTurns(current, OBSERVER_TURN_ID, parsed);
      if (next !== current) syncMessagesFromTurns(next);
    },
    onGenerationStart: (conversationId) => {
      if (opts.hooks?.onObservedGenerationStart) {
        opts.hooks.onObservedGenerationStart({ conversationId });
      } else {
        void controller.attachLiveGeneration({ conversationId });
      }
    },
    logger: {
      debug: (msg, extra) => opts.logger?.debug?.(msg, extra),
      warn: (msg, extra) => opts.logger?.warn?.(msg, extra)
    }
  });
  const finishPausedTurn = () => {
    store.setState({ streaming: false });
    patchCurrentPanel({ streaming: false });
    opts.hooks?.onStreamState?.("idle");
    closeSocket();
  };
  const createLiveStreamMessageHandler = (ctx) => {
    const { assistantId, panelId } = ctx;
    let acceptStreamTokens = !ctx.requireGenerationStart;
    let turns = store.getState().turns;
    return (ev) => {
      const parsed = parseStreamMessage(ev.data);
      if (!parsed) return;
      const streamConversationId = store.getState().conversationId;
      if (subAgentSeq.alreadyApplied(streamConversationId, parsed)) return;
      subAgentSeq.record(streamConversationId, parsed);
      if (parsed.type === "activity") {
        applySubAgentActivity(parsed.data);
        applyCompanionActivity(parsed.data);
        return;
      }
      if (isGenerationStartStreamEvent(parsed)) {
        acceptStreamTokens = true;
      } else if (shouldDropReplayedStreamEvent(parsed, acceptStreamTokens)) {
        return;
      }
      turns = applyStreamEventToTurns(store.getState().turns, assistantId, parsed);
      syncMessagesFromTurns(turns);
      if (parsed.type === "assistant_final" || parsed.type === "done" || parsed.type === "complete" || parsed.type === "finished") {
        applyCompanionFromPayload(parsed.data);
      }
      if (panelId && parsed.type === "usage") {
        const turnUsage = turns.find((t) => t.id === assistantId)?.usage || null;
        applyUsageToPanel(panelId, turnUsage);
      }
      if (parsed.type === "chat_command") {
        const command = parsed.data && typeof parsed.data === "object" ? parsed.data : null;
        if (command) opts.hooks?.onChatCommand?.(command);
      }
      if (parsed.type === "tool_call") {
        const data = parsed.data || {};
        opts.hooks?.onToolCall?.(String(data.name || "tool"), data.arguments);
      }
      if (parsed.type === "tool_result") {
        const run = turns.find((t) => t.id === assistantId)?.toolEvents?.find(
          (r) => r.id === String(
            parsed.data?.callId || parsed.data?.id || ""
          )
        );
        if (run?.status === "needs_approval") {
          opts.hooks?.onToolApprovalRequired?.({
            callId: run.id,
            tool: run.tool,
            approvalId: run.approvalId,
            conversationId: store.getState().conversationId || null
          });
        }
        const toolResult = parsed.data && typeof parsed.data === "object" ? parsed.data.result : void 0;
        if (toolResult && typeof toolResult === "object" && toolResult.needsApproval === true && toolResult.approvalKind === "permission_elevation") {
          const elev = toolResult;
          const commandNames = elevationCommandNames(elev);
          raisePermissionElevationOnce(store.getState().conversationId, {
            elevationId: elev.elevationId ?? null,
            pack: elev.pack ?? null,
            command: typeof elev.command === "string" ? elev.command : null,
            commandNames,
            callId: run?.id ?? null,
            resourceRef: elev.resourceRef ?? null,
            reason: elev.reason ?? null,
            requiredOnboardingType: elev.requiredOnboardingType ?? null,
            onboardingSatisfied: elev.onboardingSatisfied
          });
          finishPausedTurn();
        }
        if (toolResult && typeof toolResult === "object" && toolResult.needsApproval === true && (toolResult.approvalKind === "data_access" || toolResult.status === "data_access_approval_required")) {
          emitDataAccessApprovalOnce(
            dataAccessApprovalInfoFrom(toolResult, run?.id ?? null)
          );
          finishPausedTurn();
        }
      }
      if (parsed.type === "permission_elevation_request") {
        raisePermissionElevationOnce(
          streamConversationId,
          permissionElevationInfoFromEvent(parsed.data)
        );
        if (!isSubAgentApprovalEvent(parsed.data)) finishPausedTurn();
      }
      if (parsed.type === "data_access_approval_request") {
        emitDataAccessApprovalOnce(dataAccessApprovalInfoFrom(parsed.data));
        finishPausedTurn();
      }
      if (parsed.type === "mode_changed") {
        const change = parseModeChangedEvent(parsed.data);
        if (change) opts.hooks?.onModeChanged?.(change);
      }
      let pendingPause = false;
      if (parsed.type === "client_tool_request" || parsed.type === "approval_request" || parsed.type === "mode_switch_request" || parsed.type === "org_context_request") {
        const data = parsed.data || {};
        const callId = String(data.callId || "");
        const name = String(data.name || data.command || "");
        if (callId) {
          pendingPause = true;
          void Promise.resolve(
            handlePendingPause({
              kind: normalizePendingPauseKind(
                parsed.type === "client_tool_request" ? data.kind : parsed.type === "org_context_request" ? "org_context" : parsed.type.replace("_request", "")
              ),
              callId,
              name,
              arguments: data.arguments && typeof data.arguments === "object" ? data.arguments : {},
              conversationId: store.getState().conversationId || null,
              requiresApproval: data.requiresApproval === true,
              action: data.action === "bind" ? "bind" : "request",
              orgId: typeof data.orgId === "string" ? data.orgId : null,
              orgName: typeof data.orgName === "string" ? data.orgName : null,
              agentName: typeof data.agentName === "string" ? data.agentName : null,
              reason: typeof data.reason === "string" ? data.reason : null
            })
          ).catch((err) => {
            log("pending_pause_failed", { message: String(err), callId, type: parsed.type });
            opts.hooks?.onError?.(err);
          });
        }
      }
      if (parsed.type === "paused") {
        if (!pendingPause && !store.getState().pausedCallId) {
          finishPausedTurn();
        }
      }
      if (parsed.type === "done" || parsed.type === "complete" || parsed.type === "finished" || parsed.type === "error") {
        if (parsed.type === "error" && panelId) {
          const errData = parsed.data && typeof parsed.data === "object" ? parsed.data : {};
          const issue = classifyChatBillingIssue({
            code: errData.code,
            message: errData.message
          });
          if (issue) {
            mergePanelPatch(panelId, billingPatchFromIssue(issue));
            if (typeof issue.message === "string" && issue.message) {
              opts.hooks?.onError?.(new Error(issue.message));
            }
          }
        }
        const finished = store.getState().turns;
        const placeholder = finished.find((t) => t.id === assistantId);
        if (isEmptyAssistantTurn(placeholder)) {
          syncMessagesFromTurns(finished.filter((t) => t.id !== assistantId));
          log("empty_assistant_turn_dropped", { assistantId });
        }
        store.setState({ streaming: false });
        patchCurrentPanel({ streaming: false });
        opts.hooks?.onStreamState?.(parsed.type === "error" ? "error" : "idle");
        closeSocket();
      }
    };
  };
  let lastDataAccessApprovalKey = null;
  const emitDataAccessApprovalOnce = (info) => {
    const key = info.callId && info.grantId ? `${info.callId}:${info.grantId}` : null;
    if (key && key === lastDataAccessApprovalKey) return;
    lastDataAccessApprovalKey = key;
    opts.hooks?.onDataAccessApproval?.(info);
  };
  const streamInit = async (initOpts) => {
    const gated = guardLockedChannel({
      roomId: initOpts.roomId,
      conversationId: initOpts.conversationId,
      requireKnownConversation: true
    });
    if (!gated.ok) {
      logLockedAgentRefusal(gated);
      throw new Error(gated.message);
    }
    const result = await opts.client.send("anx.communicate.stream-init", {
      conversationId: initOpts.conversationId,
      contactId: initOpts.contactId,
      roomId: initOpts.roomId
    });
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      if (result.kind === "sca_required") {
        opts.hooks?.onScaRequired?.({
          authRequestId: result.authRequestId ?? null,
          command: "anx.communicate.stream-init"
        });
      }
      throw new Error(result.message || "stream-init failed");
    }
    const payload = unwrapData10(result);
    const resourceId = typeof payload?.resourceId === "string" ? payload.resourceId : null;
    const adopted = guardLockedChannel({
      roomId: initOpts.roomId,
      conversationId: initOpts.conversationId,
      requireKnownConversation: true,
      adoptedConversationId: resourceId
    });
    if (!adopted.ok) {
      logLockedAgentRefusal(adopted);
      throw new Error(adopted.message);
    }
    streamResolver.setFromStreamInit(payload || {});
    if (initOpts.roomId) {
      const roomKey = String(initOpts.roomId);
      const current = store.getState().conversationId;
      if (current && (current === roomKey || current === String(payload?.resourceId || ""))) {
        store.setState({ conversationId: null });
        patchCurrentPanel({ conversationId: null });
      }
    } else if (payload?.resourceId) {
      store.setState({ conversationId: String(payload.resourceId) });
      patchCurrentPanel({ conversationId: String(payload.resourceId) });
    }
    if (!initOpts.roomId && initOpts.contactId) {
      const bound = findChatContact(store.getState().contacts, initOpts.contactId);
      if (bound) {
        store.setState({ selectedAgentId: bound.id });
        patchCurrentPanel({
          contactId: bound.id,
          contactType: bound.type || "agent"
        });
      }
    }
  };
  const resumeExistingConversation = async (contactId, contact) => {
    let rows = [];
    try {
      rows = await contactThreads.listConversations({ contactId });
    } catch {
      return null;
    }
    const matches = rows.filter(
      (row) => conversationBelongsToContact(row, contactId, contact)
    );
    if (!matches.length) return null;
    const conversationId = conversationIdFromRow(matches[0]);
    if (!conversationId) return null;
    await contactThreads.reopenConversation(conversationId).catch(() => void 0);
    store.setState({
      conversationId,
      selectedAgentId: contact?.id ?? contactId
    });
    patchCurrentPanel({
      contactId: contact?.id ?? contactId,
      contactType: contact?.type || "agent",
      conversationId,
      roomId: null,
      roomPurpose: "conversation"
    });
    return { conversationId, agentId: contact?.agentId ?? void 0 };
  };
  const openContact = async (contactId, openOpts) => {
    if (lockedAgent && !lockedAgentAllowsContact(lockedAgent, { id: contactId, virtualEmployeeId: contactId })) {
      opts.logger?.warn?.("locked_agent_contact_rejected", {
        virtualEmployeeId: lockedAgent.virtualEmployeeId,
        contactId
      });
      throw new Error(`Chat is locked to agent ${lockedAgent.virtualEmployeeId}`);
    }
    const contact = findChatContact(store.getState().contacts, contactId);
    const virtualEmployeeId = contact?.type === "agent" ? contact.virtualEmployeeId || contact.id : void 0;
    const agentId = contact?.agentId || void 0;
    if (!openOpts?.forceNew) {
      const resumeRef = contact ?? { id: contactId };
      try {
        const open = await contactThreads.openLatest(resumeRef, {
          title: openOpts?.title
        });
        if (open.conversationId) {
          const resolvedId = contact?.id ?? contactId;
          store.setState({
            conversationId: open.conversationId,
            selectedAgentId: resolvedId
          });
          patchCurrentPanel({
            contactId: resolvedId,
            contactType: contact?.type || "agent",
            conversationId: open.conversationId,
            roomId: null,
            roomPurpose: "conversation"
          });
          return {
            conversationId: open.conversationId,
            agentId: contact?.agentId ?? void 0
          };
        }
      } catch {
      }
    }
    const result = await opts.client.send("anx.communicate.conversations.create", {
      ...virtualEmployeeId ? { virtualEmployeeId } : { agentId: agentId || contactId },
      ...openOpts?.title ? { title: openOpts.title } : {}
    });
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      if (result.kind === "sca_required") {
        opts.hooks?.onScaRequired?.({
          authRequestId: result.authRequestId ?? null,
          command: "anx.communicate.conversations.create"
        });
      }
      if (!openOpts?.forceNew) {
        const resumed = await resumeExistingConversation(contactId, contact ?? void 0).catch(
          () => null
        );
        if (resumed) return resumed;
      }
      throw commandFailureError(result, "conversations.create failed");
    }
    const data = unwrapData10(result);
    const conversationId = String(data.conversationId || "");
    const resolvedAgentId = data.agentId ? String(data.agentId) : void 0;
    const requestedTitle = typeof openOpts?.title === "string" ? openOpts.title.trim() : "";
    if (conversationId && requestedTitle) {
      const renamed = await opts.client.send("anx.communicate.conversations.update", {
        conversationId,
        title: requestedTitle
      });
      if (renamed && typeof renamed === "object" && "ok" in renamed && renamed.ok === false) {
        throw commandFailureError(renamed, "conversations.update failed");
      }
    }
    const canonicalId = contact?.id || contactId;
    if (conversationId) {
      agentIndex.remember(
        conversationAgentNoteFromContact(conversationId, {
          id: canonicalId,
          type: contact?.type || "agent",
          virtualEmployeeId: contact?.virtualEmployeeId || (contact?.type === "agent" || !contact ? canonicalId : null),
          agentId: resolvedAgentId || contact?.agentId
        })
      );
    }
    store.setState({
      conversationId: conversationId || store.getState().conversationId,
      selectedAgentId: canonicalId,
      contacts: store.getState().contacts.map(
        (c) => c.id === canonicalId || Array.isArray(c.aliases) && c.aliases.includes(contactId) ? {
          ...c,
          agentId: resolvedAgentId || c.agentId,
          virtualEmployeeId: (data.anxVeId ? String(data.anxVeId) : null) || c.virtualEmployeeId
        } : c
      )
    });
    syncMessagesFromTurns([]);
    patchCurrentPanel({
      contactId: canonicalId,
      contactType: contact?.type || "agent",
      conversationId: conversationId || store.getState().conversationId,
      roomId: null,
      roomPurpose: "conversation",
      turns: []
    });
    return { conversationId, agentId: resolvedAgentId };
  };
  const getConversationSummary = async (conversationId) => {
    const result = await opts.client.send(
      "anx.communicate.conversations.summary.get",
      { conversationId }
    );
    if (result && typeof result === "object" && "ok" in result && result.ok === false) {
      const fail = result;
      throw new Error(fail.message || "conversations.summary.get failed");
    }
    const data = unwrapData10(result);
    const raw = data.structuredSummary;
    return {
      conversationId: String(data.conversationId || conversationId),
      structuredSummary: raw ?? null
    };
  };
  let whenLockedAgentReady = Promise.resolve(null);
  const controller = {
    getState: store.getState,
    subscribe: store.subscribe,
    features,
    lockedAgent,
    get whenLockedAgentReady() {
      return whenLockedAgentReady;
    },
    streamResolver,
    getConversationSummary,
    registerTool(descriptor, handler) {
      toolRegistry.registerDescriptor(descriptor, handler);
    },
    registerClientTool(input) {
      toolRegistry.register(input);
    },
    getClientToolIndex() {
      return clientToolIndexEntries();
    },
    setPageTools(source) {
      pageTools = source ?? null;
    },
    async listAvailableModels(input) {
      if (!features.modelPicker) return { models: [], priceScaleReference: null };
      return listAvailableChatModels(opts.client, input);
    },
    async loadContacts() {
      if (lockedAgent) {
        opts.logger?.debug?.("locked_agent_skip_contacts", {
          virtualEmployeeId: lockedAgent.virtualEmployeeId
        });
        return;
      }
      if (!features.contacts) return;
      const safeSend = async (command, payload = {}) => {
        try {
          return await opts.client.send(command, payload);
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          const code = error?.code;
          return { ok: false, code: code || "COMMAND_FAILED", message };
        }
      };
      const [humanResult, veResult, vePublicResult] = await Promise.all([
        safeSend("anx.communicate.contacts.list", {}),
        safeSend("anx.ai-agents.virtual-employees.list", {}),
        safeSend("anx.ai-agents.virtual-employees.list-public", {})
      ]);
      const assetAgentsResult = safeSend("anx.communicate.contacts.asset-agents.list", {});
      const denied = [];
      const handleFail = (result, command) => {
        if (result && typeof result === "object" && "ok" in result && result.ok === false) {
          const fail = result;
          if (fail.kind === "sca_required") {
            opts.hooks?.onScaRequired?.({
              authRequestId: fail.authRequestId ?? null,
              command
            });
          }
          const message = String(fail.message || "");
          if (fail.code === "APP_COMMAND_FORBIDDEN" || /not allowed for this OAuth2 app grant|APP_COMMAND_FORBIDDEN|APP_ACCESS_FORBIDDEN/i.test(
            message
          )) {
            denied.push({ command, message });
          }
          return true;
        }
        return false;
      };
      handleFail(humanResult, "anx.communicate.contacts.list");
      handleFail(veResult, "anx.ai-agents.virtual-employees.list");
      handleFail(vePublicResult, "anx.ai-agents.virtual-employees.list-public");
      if (denied.length) store.setState({ permissionDenied: [...denied] });
      const humanData = unwrapData10(humanResult);
      const veData = unwrapData10(veResult);
      const vePublicData = unwrapData10(vePublicResult);
      const humanRows = Array.isArray(humanData.contacts) ? humanData.contacts : Array.isArray(humanResult) ? humanResult : [];
      const veRows = Array.isArray(veData) ? veData : Array.isArray(veData.employees) ? veData.employees : Array.isArray(veData.items) ? veData.items : Array.isArray(veResult) ? veResult : [];
      const vePublicRows = Array.isArray(vePublicData) ? vePublicData : Array.isArray(vePublicData.employees) ? vePublicData.employees : Array.isArray(vePublicData.items) ? vePublicData.items : Array.isArray(vePublicResult) ? vePublicResult : [];
      const byId = /* @__PURE__ */ new Map();
      const publicFilesBaseUrl = opts.publicFilesBaseUrl || null;
      for (const c of mapVeAgents(veRows, { canConfigure: true, publicFilesBaseUrl })) {
        byId.set(c.id, c);
      }
      for (const c of mapVeAgents(vePublicRows, { canConfigure: false, publicFilesBaseUrl })) {
        if (!byId.has(c.id)) byId.set(c.id, c);
      }
      for (const c of mapHumanContacts(humanRows)) {
        byId.set(c.id, c);
      }
      store.setState({ contacts: Array.from(byId.values()) });
      void hydrateAgentAvatars(Array.from(byId.values()), opts.client, publicFilesBaseUrl).then((hydrated) => {
        const current = store.getState().contacts;
        const assets = current.filter((c) => c.type === "asset_agent");
        const next = hydrated.filter((c) => c.type !== "asset_agent").concat(assets);
        store.setState({ contacts: next });
      }).catch(() => {
      });
      void assetAgentsResult.then((resolvedAssets) => {
        const before = denied.length;
        handleFail(resolvedAssets, "anx.communicate.contacts.asset-agents.list");
        if (denied.length !== before) store.setState({ permissionDenied: [...denied] });
        const assetAgentsData = unwrapData10(resolvedAssets);
        const assetAgentRows = Array.isArray(assetAgentsData.contacts) ? assetAgentsData.contacts : Array.isArray(assetAgentsData) ? assetAgentsData : Array.isArray(resolvedAssets) ? resolvedAssets : [];
        const merged = /* @__PURE__ */ new Map();
        for (const contact of store.getState().contacts) {
          if (contact.type !== "asset_agent") merged.set(contact.id, contact);
        }
        for (const contact of mapAssetAgentContacts(assetAgentRows)) {
          merged.set(contact.id, contact);
        }
        store.setState({ contacts: Array.from(merged.values()) });
      }).catch(() => {
      });
    },
    openContact,
    listConversations: contactThreads.listConversations.bind(contactThreads),
    listMessages: contactThreads.listMessages.bind(contactThreads),
    archiveConversation: contactThreads.archiveConversation.bind(contactThreads),
    reopenConversation: contactThreads.reopenConversation.bind(contactThreads),
    deleteConversation: contactThreads.deleteConversation.bind(contactThreads),
    async openLatest(contact, openOpts) {
      const res = await contactThreads.openLatest(contact, openOpts);
      const resolved = findChatContact(store.getState().contacts, contact.id) || contact;
      const canonicalId = resolved.id || contact.id;
      store.setState({
        selectedAgentId: canonicalId,
        conversationId: res.conversationId || store.getState().conversationId
      });
      patchCurrentPanel({
        contactId: canonicalId,
        contactType: resolved.type || "agent",
        conversationId: res.conversationId || store.getState().conversationId,
        roomId: null,
        roomPurpose: "conversation"
      });
      return res;
    },
    async resetConversation(contact, currentConversationId) {
      const res = await contactThreads.resetConversation(contact, currentConversationId);
      const resolved = findChatContact(store.getState().contacts, contact.id) || contact;
      const canonicalId = resolved.id || contact.id;
      store.setState({
        selectedAgentId: canonicalId,
        conversationId: res.conversationId
      });
      syncMessagesFromTurns([]);
      patchCurrentPanel({
        contactId: canonicalId,
        contactType: resolved.type || "agent",
        conversationId: res.conversationId,
        roomId: null,
        roomPurpose: "conversation",
        turns: [],
        streaming: false
      });
      return res;
    },
    history: contactThreads.history.bind(contactThreads),
    streamInit,
    hasLiveStream,
    discardLocalUnsentTurns(turnIds) {
      const current = store.getState().turns;
      const remove = new Set(discardableUnsentTurnIds(current, Array.isArray(turnIds) ? turnIds : []));
      if (!remove.size) return [];
      syncMessagesFromTurns(current.filter((turn) => !remove.has(turn.id)));
      opts.logger?.warn?.("outgoing_unsent_turns_discarded", { count: remove.size });
      return [...remove];
    },
    async listRooms() {
      if (lockedAgent) {
        opts.logger?.debug?.("locked_agent_skip_rooms", {
          virtualEmployeeId: lockedAgent.virtualEmployeeId
        });
        store.setState({ rooms: [] });
        return [];
      }
      const result = await opts.client.send("anx.communicate.rooms.list", {});
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.list failed");
      }
      const data = unwrapData10(result);
      const rows = Array.isArray(data.rooms) ? data.rooms : Array.isArray(data.items) ? data.items : Array.isArray(result) ? result : [];
      const rooms = rows.map((row, i) => {
        const participantNames = Array.isArray(row.participantNames) ? row.participantNames.map((n) => String(n || "").trim()).filter(Boolean) : [];
        const participantCount = typeof row.participantCount === "number" ? row.participantCount : void 0;
        const customName = String(row.name || row.title || row.label || "").trim() || null;
        const type = typeof row.type === "string" && row.type ? String(row.type) : "group";
        const fallbackTitle = participantCount != null && participantCount > 2 ? "Room" : participantNames[0] || "Room";
        return {
          id: String(row.roomId || row.id || row._id || `room_${i}`),
          title: customName || fallbackTitle,
          name: customName,
          type,
          participantCount,
          participantNames,
          unreadCount: typeof row.unreadCount === "number" ? row.unreadCount : void 0,
          lastActivityAt: typeof row.lastMessageAt === "string" && row.lastMessageAt ? row.lastMessageAt : typeof row.createdAt === "string" && row.createdAt ? row.createdAt : null,
          assetIds: Array.isArray(row.assetIds) ? row.assetIds.map((id) => String(id || "").trim()).filter(Boolean) : [],
          assetAgents: Array.isArray(row.assetAgents) ? row.assetAgents.map((a) => ({
            assetId: String(a?.assetId || "").trim(),
            assetAgentKey: typeof a?.assetAgentKey === "string" && a.assetAgentKey.trim() ? a.assetAgentKey.trim() : null
          })).filter((a) => a.assetId) : [],
          purpose: "room",
          sceneLink: row.sceneLink && typeof row.sceneLink === "object" ? row.sceneLink : null
        };
      });
      store.setState({ rooms });
      return rooms;
    },
    async createRoom(input) {
      if (lockedAgent) {
        opts.logger?.warn?.("locked_agent_room_rejected", {
          virtualEmployeeId: lockedAgent.virtualEmployeeId
        });
        throw new Error(`Chat is locked to agent ${lockedAgent.virtualEmployeeId}`);
      }
      const encryptionMode = input.encryptionMode ?? "server_group_v1";
      const type = input.type ?? "group";
      const title = typeof input.title === "string" ? input.title.trim() : "";
      const result = await opts.client.send("anx.communicate.rooms.create", {
        name: title,
        type,
        encryptionMode,
        ...Array.isArray(input.participants) && input.participants.length ? { participants: input.participants } : {},
        ...input.messageTtlSeconds !== void 0 ? { messageTtlSeconds: input.messageTtlSeconds } : {}
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.create failed");
      }
      const data = unwrapData10(result);
      const roomId = String(data.roomId || data.id || "");
      if (roomId && Array.isArray(input.aiParticipants)) {
        for (const p of input.aiParticipants) {
          if (!p?.id || p.type !== "agent" && p.type !== "virtual_agent" && p.type !== "asset_agent") {
            continue;
          }
          try {
            await opts.client.send("anx.communicate.rooms.participants.add", {
              roomId,
              participant: {
                type: p.type,
                id: p.id,
                displayName: p.displayName,
                ...p.type === "asset_agent" && p.assetAgentKey ? { assetAgentKey: p.assetAgentKey } : {}
              }
            });
          } catch {
          }
        }
      }
      if (roomId) {
        store.setState({
          rooms: [
            ...store.getState().rooms.filter((room) => room.id !== roomId),
            { id: roomId, title: title || input.title || "Room", name: title || null, type, purpose: "room" }
          ]
        });
      }
      return { roomId };
    },
    async updateRoom(input) {
      const result = await opts.client.send("anx.communicate.rooms.update", {
        roomId: input.roomId,
        name: input.name ?? ""
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.update failed");
      }
      const data = unwrapData10(result);
      const name = data.name == null || data.name === "" ? null : String(data.name);
      store.setState({
        rooms: store.getState().rooms.map(
          (room) => room.id === input.roomId ? {
            ...room,
            name,
            title: name || room.title
          } : room
        )
      });
      return {
        roomId: String(data.roomId || input.roomId),
        name,
        type: typeof data.type === "string" ? data.type : void 0
      };
    },
    async addRoomParticipant(input) {
      const result = await opts.client.send("anx.communicate.rooms.participants.add", {
        roomId: input.roomId,
        participant: input.participant
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.participants.add failed");
      }
      return unwrapData10(result);
    },
    async getRoomBillingSummary(roomId) {
      const result = await opts.client.send("anx.communicate.rooms.billing.summary", {
        roomId
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.billing.summary failed");
      }
      return unwrapData10(result);
    },
    async getRoom(roomId) {
      const result = await opts.client.send("anx.communicate.rooms.get", {
        roomId
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.get failed");
      }
      const data = unwrapData10(result);
      const participantsRaw = Array.isArray(data.participants) ? data.participants : [];
      const orchestrationRaw = data.orchestration && typeof data.orchestration === "object" ? data.orchestration : null;
      const orchestration = orchestrationRaw ? orchestrationRaw : {
        defaultAiResponseMode: typeof data.defaultAiResponseMode === "string" ? data.defaultAiResponseMode : void 0,
        maxAgentTurnsLimit: typeof data.maxAgentTurnsLimit === "number" ? data.maxAgentTurnsLimit : void 0,
        maxAiOnlyChainLength: typeof data.maxAiOnlyChainLength === "number" ? data.maxAiOnlyChainLength : void 0,
        maxAutoBurstCreditsCents: typeof data.maxAutoBurstCreditsCents === "number" ? data.maxAutoBurstCreditsCents : data.maxAutoBurstCreditsCents === null ? null : void 0,
        autoChatStyle: typeof data.autoChatStyle === "string" ? data.autoChatStyle : void 0,
        roomRules: Array.isArray(data.roomRules) ? data.roomRules : void 0,
        mentionInfoBubbleDismissed: typeof data.mentionInfoBubbleDismissed === "boolean" ? data.mentionInfoBubbleDismissed : void 0
      };
      const aiCfgRows = Array.isArray(orchestration?.aiParticipants) ? orchestration.aiParticipants : Array.isArray(orchestrationRaw?.aiParticipants) ? orchestrationRaw.aiParticipants : [];
      const aiCfgByKey = /* @__PURE__ */ new Map();
      for (const row of aiCfgRows) {
        if (!row || typeof row !== "object") continue;
        const type = String(row.participantType || row.type || "");
        const id = String(row.participantId || row.id || "");
        if (!type || !id) continue;
        aiCfgByKey.set(`${type}:${id}`, {
          modelId: row.modelId ?? null,
          responseMode: row.responseMode ?? null,
          compactBeforeReply: Boolean(row.compactBeforeReply)
        });
      }
      const viewerIsOwner = Boolean(data.viewerIsOwner);
      const viewerIsModerator = Boolean(data.viewerIsModerator);
      const detail = {
        id: String(data.roomId || data.id || data._id || roomId),
        title: String(data.title || data.name || data.label || "Room"),
        type: typeof data.type === "string" ? data.type : void 0,
        ownerUserId: typeof data.ownerUserId === "string" ? data.ownerUserId : null,
        viewerUserId: typeof data.viewerUserId === "string" ? data.viewerUserId : null,
        viewerIsOwner,
        viewerIsModerator,
        viewerCanManage: Boolean(data.viewerCanManage) || viewerIsOwner || viewerIsModerator,
        encryptionMode: typeof data.encryptionMode === "string" ? data.encryptionMode : null,
        messageTtlSeconds: data.messageTtlSeconds === null ? null : typeof data.messageTtlSeconds === "number" ? data.messageTtlSeconds : void 0,
        orchestration,
        participants: participantsRaw.map((row) => {
          const type = String(row.type || "user");
          const id = String(row.id || "");
          return {
            type,
            id,
            role: typeof row.role === "string" ? row.role : null,
            displayName: typeof row.displayName === "string" ? row.displayName : null,
            username: typeof row.username === "string" ? row.username : null,
            avatarUrl: typeof row.avatarUrl === "string" ? row.avatarUrl : null,
            aiConfig: aiCfgByKey.get(`${type}:${id}`) || null
          };
        })
      };
      return detail;
    },
    async leaveRoom(input) {
      const payload = {
        roomId: input.roomId,
        action: input.action
      };
      if (input.newOwnerUserId) payload.newOwnerUserId = input.newOwnerUserId;
      const result = await opts.client.send(
        "anx.communicate.rooms.leave",
        payload
      );
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.leave failed");
      }
      const data = unwrapData10(result);
      store.setState({
        rooms: store.getState().rooms.filter((room) => room.id !== input.roomId)
      });
      const presence = { ...store.getState().roomPresence };
      delete presence[input.roomId];
      store.setState({ roomPresence: presence });
      return {
        ok: data.ok !== false,
        left: typeof data.left === "boolean" ? data.left : void 0,
        archived: typeof data.archived === "boolean" ? data.archived : void 0,
        transferredTo: typeof data.transferredTo === "string" ? data.transferredTo : void 0,
        roomId: typeof data.roomId === "string" ? data.roomId : input.roomId
      };
    },
    async sendRoomMessage(roomId, text) {
      const gated = guardLockedChannel({
        roomId,
        requireKnownConversation: true
      });
      if (!gated.ok) {
        logLockedAgentRefusal(gated);
        return { ok: false, code: gated.code, message: gated.message };
      }
      let body = text;
      if (opts.roomCrypto) {
        const roomKey = await opts.roomCrypto.getRoomKey(roomId);
        if (roomKey) body = await opts.roomCrypto.encryptPayload(roomKey, text);
      }
      const result = await opts.client.send("anx.communicate.rooms.message.send", {
        roomId,
        text: body
      });
      return result;
    },
    async removeRoomParticipant(input) {
      const result = await opts.client.send("anx.communicate.rooms.participants.remove", {
        roomId: input.roomId,
        participantId: input.participantId,
        participantType: input.participantType
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.participants.remove failed");
      }
      return unwrapData10(result);
    },
    async updateRoomOrchestration(input) {
      const nested = input.orchestration && typeof input.orchestration === "object" ? input.orchestration : {};
      const {
        roomId,
        orchestration: _ignored,
        ...flat
      } = input;
      const payload = {
        roomId,
        ...nested,
        ...flat
      };
      delete payload.orchestration;
      const result = await opts.client.send(
        "anx.communicate.rooms.orchestration.update",
        payload
      );
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.orchestration.update failed");
      }
      return unwrapData10(result);
    },
    async createRoomInvite(input) {
      const result = await opts.client.send("anx.communicate.rooms.invite.create", {
        roomId: input.roomId,
        expiresInMs: input.expiresInMs,
        maxUses: input.maxUses
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.invite.create failed");
      }
      const data = unwrapData10(result);
      return {
        inviteCode: String(data.inviteToken || data.inviteCode || data.code || ""),
        expiresAt: typeof data.expiresAt === "string" ? data.expiresAt : void 0
      };
    },
    async setRoomRetention(input) {
      const result = await opts.client.send("anx.communicate.rooms.retention.set", {
        roomId: input.roomId,
        messageTtlSeconds: input.messageTtlSeconds
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.retention.set failed");
      }
      const data = unwrapData10(result);
      return {
        roomId: String(data.roomId || input.roomId),
        messageTtlSeconds: data.messageTtlSeconds === null ? null : typeof data.messageTtlSeconds === "number" ? data.messageTtlSeconds : input.messageTtlSeconds
      };
    },
    async redeemRoomInvite(input) {
      const result = await opts.client.send("anx.communicate.rooms.invite.redeem", {
        inviteCode: input.inviteCode
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.invite.redeem failed");
      }
      const data = unwrapData10(result);
      return {
        roomId: String(data.roomId || ""),
        joined: Boolean(data.joined)
      };
    },
    async upgradeRoomEncryption(input) {
      if (opts.roomCrypto) {
        await opts.roomCrypto.upgradeRoom(input.roomId);
        return { roomId: input.roomId, encryptionMode: "client_v1" };
      }
      const result = await opts.client.send("anx.communicate.rooms.encryption.upgrade", {
        roomId: input.roomId,
        targetMode: input.targetMode
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.encryption.upgrade failed");
      }
      const data = unwrapData10(result);
      return {
        roomId: String(data.roomId || input.roomId),
        encryptionMode: String(data.encryptionMode || input.targetMode)
      };
    },
    async downgradeRoomEncryption(input) {
      if (opts.roomCrypto) {
        await opts.roomCrypto.downgradeRoom(input.roomId);
        return { roomId: input.roomId, encryptionMode: "server_group_v1" };
      }
      const payload = {
        roomId: input.roomId,
        targetMode: input.targetMode
      };
      if (input.plainRoomKey) payload.plainRoomKey = input.plainRoomKey;
      const result = await opts.client.send(
        "anx.communicate.rooms.encryption.downgrade",
        payload
      );
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.encryption.downgrade failed");
      }
      const data = unwrapData10(result);
      return {
        roomId: String(data.roomId || input.roomId),
        encryptionMode: String(data.encryptionMode || input.targetMode)
      };
    },
    async upsertAiParticipant(input) {
      const nested = input.participant && typeof input.participant === "object" ? input.participant : null;
      const nestedCfg = nested?.config && typeof nested.config === "object" ? nested.config : {};
      const participantType = input.participantType || (nested?.type === "virtual_agent" ? "virtual_agent" : nested?.type === "agent" ? "agent" : null);
      const participantId = input.participantId || (nested?.id ? String(nested.id) : null);
      if (!participantType || !participantId) {
        throw new Error("participantType and participantId are required");
      }
      const payload = {
        roomId: input.roomId,
        participantType,
        participantId
      };
      if (input.modelId !== void 0) payload.modelId = input.modelId;
      else if ("modelId" in nestedCfg) payload.modelId = nestedCfg.modelId;
      if (input.responseMode !== void 0) payload.responseMode = input.responseMode;
      else if ("responseMode" in nestedCfg) payload.responseMode = nestedCfg.responseMode;
      if (input.compactBeforeReply !== void 0) payload.compactBeforeReply = input.compactBeforeReply;
      else if ("compactBeforeReply" in nestedCfg) {
        payload.compactBeforeReply = nestedCfg.compactBeforeReply;
      }
      const result = await opts.client.send(
        "anx.communicate.rooms.ai-participant.upsert",
        payload
      );
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        throw new Error(fail.message || "rooms.ai-participant.upsert failed");
      }
      return unwrapData10(result);
    },
    updateRoomPresence(presence) {
      const next = { ...store.getState().roomPresence };
      const roomEntries = [...next[presence.roomId] || []];
      const idx = roomEntries.findIndex((entry) => entry.participantId === presence.participantId);
      if (idx >= 0) roomEntries[idx] = presence;
      else roomEntries.push(presence);
      next[presence.roomId] = roomEntries;
      store.setState({ roomPresence: next });
    },
    pollWorkload(workloadId, pollOpts) {
      return pollWorkload(opts.client, workloadId, pollOpts);
    },
    createBrowserCall: voice.createBrowserCall,
    startBrowserCall: async (input) => {
      wake.suspendForSession();
      try {
        return await voice.startBrowserCall(input);
      } finally {
        void wake.resumeAfterSession();
      }
    },
    createOutboundCall: voice.createOutboundCall,
    prepareInboundCall: voice.prepareInboundCall,
    getVoiceChannel: voice.getVoiceChannel,
    getActiveVoiceCall: voice.getActiveVoiceCall,
    createRealtimeCall: voice.createRealtimeCall,
    createLiveSttSession: voice.createLiveSttSession,
    connectLiveSttWebSocket: voice.connectLiveSttWebSocket,
    appendVoiceEvent: voice.appendVoiceEvent,
    injectCallText: voice.injectCallText,
    endVoiceCall: voice.endVoiceCall,
    endCall: voice.endCall,
    getVoiceSurface: voice.getVoiceSurface,
    configureWake(config, engine) {
      wake.configure(config, engine);
    },
    getWakeState: () => wake.getState(),
    subscribeWakeState: (listener) => wake.subscribe(listener),
    setWakeAgentId(agentId) {
      wakeAgentId = agentId;
      if (agentId) void wake.refresh();
      else wake.suspend();
    },
    optInWake: () => wake.optIn(),
    optOutWake: () => wake.optOut(),
    setWakeSurfaceOpen(open) {
      if (open) void wake.refresh();
      else wake.suspend();
    },
    /**
     * Plan Part W3 — mobile `requireUnlocked` gate. When dropped to false the
     * controller disarms immediately; re-raising re-arms only if opted in.
     */
    setWakeUnlocked(next) {
      wakeUnlocked = next;
      if (next) void wake.refresh();
      else wake.suspend();
    },
    refreshWake: () => wake.refresh(),
    subscribeRemotePlaybackStream: voice.subscribeRemotePlaybackStream,
    getRemotePlaybackStream: voice.getRemotePlaybackStream,
    setRemoteMuted: voice.setRemoteMuted,
    createSpeakTurn: voice.createSpeakTurn,
    probeSpeakSetup: voice.probeSpeakSetup,
    reattachVoice: voice.reattachVoice,
    toggleMute: voice.toggleMute,
    pauseCall: voice.pauseCall,
    resumeCall: voice.resumeCall,
    pauseOrResumeCall: voice.pauseOrResumeCall,
    signalBillingCredits: voice.signalBillingCredits,
    rehydrateTurns(rows, rehydrateOpts) {
      const roomId = typeof rehydrateOpts?.roomId === "string" && rehydrateOpts.roomId.trim() ? rehydrateOpts.roomId.trim() : null;
      const setsConversation = !!rehydrateOpts && Object.prototype.hasOwnProperty.call(rehydrateOpts, "conversationId");
      const nextConversationId = setsConversation ? typeof rehydrateOpts?.conversationId === "string" && rehydrateOpts.conversationId.trim() ? rehydrateOpts.conversationId.trim() : null : null;
      if (lockedAgent && (roomId || setsConversation)) {
        const gated = guardLockedChannel({
          roomId,
          conversationId: setsConversation ? nextConversationId : void 0,
          requireKnownConversation: setsConversation
        });
        if (!gated.ok) {
          logLockedAgentRefusal(gated);
          return;
        }
      }
      subAgentSeq.reset(store.getState().conversationId);
      if (rehydrateOpts?.detachStream && !liveAttach) {
        closeSocket();
        if (store.getState().streaming) {
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
          opts.hooks?.onStreamState?.("idle");
        }
      }
      if (rehydrateOpts && Object.prototype.hasOwnProperty.call(rehydrateOpts, "conversationId") && subAgentObserver.targetConversationId && subAgentObserver.targetConversationId !== (rehydrateOpts.conversationId || null)) {
        subAgentObserver.stop();
      }
      if (liveAttach) {
        closeSocket();
        store.setState({ streaming: false });
        patchCurrentPanel({ streaming: false });
        opts.hooks?.onStreamState?.("idle");
      }
      const turns = rows.map((row, i) => {
        const createdAt = typeof row.createdAt === "string" && row.createdAt || typeof row.timestamp === "string" && row.timestamp || null;
        const senderId = typeof row.senderId === "string" && row.senderId.trim() ? row.senderId.trim() : null;
        const senderName = typeof row.senderName === "string" && row.senderName.trim() ? row.senderName.trim() : null;
        return {
          id: String(row.id || `hist_${i}`),
          role: row.role === "user" || row.role === "system" ? row.role : "assistant",
          text: String(row.content ?? row.text ?? ""),
          toolEvents: rehydrateToolRunsFromHistory(
            Array.isArray(row.toolCalls) ? row.toolCalls : null
          ),
          ...Array.isArray(row.attachments) && row.attachments.length ? {
            attachments: mergeAttachmentDisplay(store.getState().turns, row.attachments)
          } : {},
          ...createdAt ? { createdAt } : {},
          ...senderId ? { senderId } : {},
          ...senderName ? { senderName } : {},
          ...typeof row.presenceMood === "string" && row.presenceMood.trim() ? { presenceMood: row.presenceMood.trim() } : {},
          ...typeof row.voiceStyleHint === "string" && row.voiceStyleHint.trim() ? { voiceStyleHint: row.voiceStyleHint.trim() } : {}
        };
      });
      syncMessagesFromTurns(collapseRepeatedToolRows(turns));
      {
        const current = store.getState().companionState;
        const next = applyTurnsToCompanionState(current, turns);
        if (next !== current) store.setState({ companionState: next });
      }
      if (roomId) {
        store.setState({ conversationId: null });
        patchCurrentPanel({ conversationId: null, roomId, roomPurpose: "room" });
      } else if (setsConversation) {
        store.setState({ conversationId: nextConversationId });
        patchCurrentPanel({
          conversationId: nextConversationId,
          roomId: null,
          roomPurpose: "conversation"
        });
      }
      if (rehydrateOpts?.history) {
        store.setState({
          history: {
            hasMore: !!rehydrateOpts.history.hasMore,
            oldest: rehydrateOpts.history.oldest ?? null,
            newest: rehydrateOpts.history.newest ?? null,
            hasNewer: !!rehydrateOpts.history.hasNewer,
            loading: false,
            loadingMore: false
          }
        });
      }
    },
    prependTurns(rows, prependOpts) {
      const incoming = rows.map((row, i) => ({
        id: String(row.id || `older_${i}`),
        role: row.role === "user" || row.role === "system" ? row.role : "assistant",
        text: String(row.content ?? row.text ?? ""),
        ...row.createdAt ? { createdAt: row.createdAt } : {},
        ...row.senderId ? { senderId: row.senderId } : {},
        ...row.senderName ? { senderName: row.senderName } : {}
      }));
      syncMessagesFromTurns(mergePrependedTurns(store.getState().turns, incoming));
      const prev = store.getState().history;
      store.setState({
        history: {
          hasMore: prependOpts?.hasMore ?? prev?.hasMore ?? false,
          oldest: prependOpts?.oldest ?? prev?.oldest ?? null,
          newest: prev?.newest ?? null,
          hasNewer: prev?.hasNewer ?? false,
          loading: false,
          loadingMore: false
        }
      });
    },
    appendDelta(rows, deltaOpts) {
      const existing = store.getState().turns;
      const incoming = rows.map((row, i) => ({
        id: String(row.id || `delta_${i}`),
        role: row.role === "user" || row.role === "system" ? row.role : "assistant",
        text: String(row.content ?? row.text ?? ""),
        ...row.createdAt ? { createdAt: row.createdAt } : {},
        ...row.senderId ? { senderId: row.senderId } : {},
        ...row.senderName ? { senderName: row.senderName } : {}
      }));
      const next = mergeAppendedTurns(existing, incoming);
      if (incoming.length) syncMessagesFromTurns(next);
      const prev = store.getState().history;
      const lastTurn = next[next.length - 1];
      const newest = deltaOpts?.newest ?? (lastTurn ? { messageId: lastTurn.id, createdAt: lastTurn.createdAt ?? null } : prev?.newest ?? null);
      store.setState({
        history: {
          hasMore: prev?.hasMore ?? false,
          oldest: prev?.oldest ?? null,
          newest,
          hasNewer: deltaOpts?.hasNewer ?? false,
          loading: false,
          loadingMore: false
        }
      });
    },
    applyUsage(usage) {
      const panel = currentPanel(store.getState());
      if (!panel?.id) return;
      if (!usage) {
        mergePanelPatch(panel.id, {
          usage: null,
          credits: {
            ...panel.credits || {},
            usedCents: null
          }
        });
        return;
      }
      applyUsageToPanel(panel.id, usage);
      if (panel.conversationId) {
        void chatCache.putThreadUsage(
          { scope: cacheScope },
          panel.conversationId,
          usage
        );
      }
    },
    uploadAttachment(file, uploadOpts) {
      return uploadAttachment(opts.client, file, uploadOpts);
    },
    getCachedConversationList(cacheOpts) {
      return chatCache.getConversationList({ scope: cacheScope }, cacheOpts?.status ?? null);
    },
    putCachedConversationList(list, cacheOpts) {
      return chatCache.putConversationList({ scope: cacheScope }, list, cacheOpts?.status ?? null);
    },
    getCachedThreadSkeleton(conversationId) {
      return chatCache.getThreadSkeleton({ scope: cacheScope }, conversationId);
    },
    async putCachedThreadSkeleton(skeleton) {
      await chatCache.putThreadSkeleton({ scope: cacheScope }, skeleton);
    },
    invalidateConversation(conversationId) {
      return chatCache.invalidateConversation({ scope: cacheScope }, conversationId);
    },
    clearChatCache() {
      return chatCache.clear();
    },
    async chatCacheStats() {
      return chatCache.stats();
    },
    async loadThreadHistory(conversationId, historyOpts) {
      const id = typeof conversationId === "string" ? conversationId.trim() : "";
      if (!id) return { fromCache: false, fetched: 0 };
      const limit = typeof historyOpts?.limit === "number" && historyOpts.limit > 0 ? Math.min(Math.floor(historyOpts.limit), 200) : historyInitialLimit;
      const skeleton = await chatCache.getThreadSkeleton({ scope: cacheScope }, id);
      let fromCache = false;
      if (skeleton?.turns.length) {
        applyThreadCachedTurns(id, skeleton);
        fromCache = true;
      }
      const usagePromise = fetchConversationUsage(id);
      try {
        const page = await listMessagesPage(
          { send: opts.client.send.bind(opts.client) },
          id,
          { limit }
        );
        const rows = rehydrateRowsFromMessages(page.messages);
        controller.rehydrateTurns(rows, {
          conversationId: id,
          detachStream: true,
          history: {
            hasMore: page.hasMore,
            oldest: page.oldest,
            newest: page.newest,
            hasNewer: page.hasNewer
          }
        });
        applyConversationUsage(id, await usagePromise);
        await persistThreadSkeleton(id);
        return { fromCache, fetched: rows.length };
      } catch (err) {
        applyConversationUsage(id, await usagePromise);
        opts.logger?.warn?.("thread_history_failed", {
          conversationId: id,
          message: err instanceof Error ? err.message : String(err)
        });
        return { fromCache, fetched: 0 };
      }
    },
    async loadOlderHistory(olderOpts) {
      const state = store.getState();
      const conversationId = olderOpts?.conversationId ?? state.conversationId;
      const oldest = state.history?.oldest ?? null;
      if (!conversationId || !oldest || !oldest.createdAt || state.history?.loadingMore) return false;
      const limit = typeof olderOpts?.limit === "number" && olderOpts.limit > 0 ? Math.min(Math.floor(olderOpts.limit), 200) : historyInitialLimit;
      const beforeCursor = { messageId: oldest.messageId, createdAt: oldest.createdAt };
      setHistoryLoading(true);
      try {
        const page = await listMessagesPage(
          { send: opts.client.send.bind(opts.client) },
          conversationId,
          { limit, before: beforeCursor }
        );
        const rows = rehydrateRowsFromMessages(page.messages);
        if (!rows.length) {
          controller.prependTurns([], { hasMore: false, oldest: beforeCursor });
          return false;
        }
        controller.prependTurns(rows, { hasMore: page.hasMore, oldest: page.oldest });
        await persistThreadSkeleton(conversationId);
        return true;
      } catch (err) {
        opts.logger?.warn?.("thread_history_older_failed", {
          conversationId,
          message: err instanceof Error ? err.message : String(err)
        });
        setHistoryLoading(false);
        return false;
      }
    },
    async loadNewerHistory(newerOpts) {
      const state = store.getState();
      const conversationId = newerOpts?.conversationId ?? state.conversationId;
      const newest = state.history?.newest ?? null;
      if (!conversationId || !newest || !newest.createdAt) return false;
      const limit = typeof newerOpts?.limit === "number" && newerOpts.limit > 0 ? Math.min(Math.floor(newerOpts.limit), 200) : historyInitialLimit;
      const afterCursor = { messageId: newest.messageId, createdAt: newest.createdAt };
      try {
        const page = await listMessagesPage(
          { send: opts.client.send.bind(opts.client) },
          conversationId,
          { limit, after: afterCursor }
        );
        const rows = rehydrateRowsFromMessages(page.messages);
        controller.appendDelta(rows, {
          hasNewer: page.hasNewer,
          newest: page.newest ?? afterCursor
        });
        await persistThreadSkeleton(conversationId);
        return true;
      } catch (err) {
        opts.logger?.warn?.("thread_history_newer_failed", {
          conversationId,
          message: err instanceof Error ? err.message : String(err)
        });
        return false;
      }
    },
    async approveTool({ approvalId, callId }) {
      const result = await opts.client.send("anx.ai-agents.approvals.approve", {
        approvalId
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        if (result.kind === "sca_required") {
          opts.hooks?.onScaRequired?.({
            authRequestId: result.authRequestId ?? null,
            command: "anx.ai-agents.approvals.approve"
          });
        }
        return false;
      }
      if (callId) {
        const turns = store.getState().turns.map((t) => ({
          ...t,
          toolEvents: patchToolRunStatus(t.toolEvents || [], callId, {
            status: "approved",
            approvalRequired: false
          })
        }));
        syncMessagesFromTurns(turns);
      }
      return true;
    },
    async revertTool({ approvalId, callId }) {
      const result = await opts.client.send("anx.ai-agents.approvals.reject", {
        approvalId
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        if (result.kind === "sca_required") {
          opts.hooks?.onScaRequired?.({
            authRequestId: result.authRequestId ?? null,
            command: "anx.ai-agents.approvals.reject"
          });
        }
        return false;
      }
      if (callId) {
        const turns = store.getState().turns.map((t) => ({
          ...t,
          toolEvents: patchToolRunStatus(t.toolEvents || [], callId, {
            status: "reverted",
            approvalRequired: false
          })
        }));
        syncMessagesFromTurns(turns);
      }
      return true;
    },
    async triggerCheckBack(conversationId) {
      const result = await opts.client.send("anx.communicate.check-back.trigger", {
        conversationId
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        if (fail.kind === "sca_required") {
          opts.hooks?.onScaRequired?.({
            authRequestId: fail.authRequestId ?? null,
            command: "anx.communicate.check-back.trigger"
          });
        }
        throw new Error(fail.message || "check-back.trigger failed");
      }
      const data = unwrapData10(result);
      return {
        triggered: true,
        status: String(data.status || "scheduled")
      };
    },
    async markPrecedentNotApplicable(markOpts) {
      const conversationId = markOpts.conversationId || store.getState().conversationId || void 0;
      const result = await opts.client.send("anx.inference.decisions.false-positive.mark", {
        decisionId: markOpts.decisionId,
        reason: markOpts.reason,
        ...markOpts.usageRefId ? { usageRefId: markOpts.usageRefId } : {},
        ...conversationId ? { conversationId } : {}
      });
      if (result && typeof result === "object" && "ok" in result && result.ok === false) {
        const fail = result;
        if (fail.kind === "sca_required") {
          opts.hooks?.onScaRequired?.({
            authRequestId: fail.authRequestId ?? null,
            command: "anx.inference.decisions.false-positive.mark"
          });
        }
        return { ok: false, message: fail.message || "Could not mark the precedent as not applicable" };
      }
      return { ok: true };
    },
    setHostPageContext(next) {
      hostPageContext = normalizeHostPageContext(next);
    },
    setAppRouteContext(next) {
      appRouteContext = normalizeAppRouteContext(next);
    },
    async sendMessage(text, sendOpts = {}) {
      if (!sendOpts.conversationOpen && !sendOpts.bypassFallback && fallbackTransportSelected(opts.fallbackTransport)) {
        return sendWithFallback(text);
      }
      let createdForLockedAgent = null;
      let conversationId = sendOpts.conversationId || store.getState().conversationId || void 0;
      const contactId = sendOpts.contactId || store.getState().selectedAgentId || void 0;
      const roomId = sendOpts.roomId;
      if (lockedAgent) {
        try {
          let gated = guardLockedChannel({ roomId, conversationId });
          if (gated.ok && !gated.conversationId) {
            gated = await resolveLockedAgentSendTarget({
              locked: lockedAgent,
              conversationId,
              contactId,
              roomId,
              contact: contactId ? findChatContact(store.getState().contacts, contactId) : null,
              lookup: (id2) => agentIndex.get(id2),
              openContact: async (id2) => {
                const opened = await openContact(id2);
                const createdId = typeof opened?.conversationId === "string" ? opened.conversationId.trim() : "";
                if (createdId) createdForLockedAgent = createdId;
                return opened;
              }
            });
          }
          if (!gated.ok) {
            logLockedAgentRefusal(gated);
            emitSendOutcome(opts.hooks, "client_preflight");
            opts.hooks?.onError?.(new Error(gated.message));
            return { ok: false, code: gated.code, message: gated.message };
          }
          conversationId = gated.conversationId || conversationId;
        } catch (openErr) {
          emitSendOutcome(opts.hooks, "client_preflight");
          const message = openErr instanceof Error ? openErr.message : "Could not open agent conversation";
          const sessionCode = warnNexusSession(
            opts.logger,
            openErr,
            "anx.communicate.conversations.create"
          );
          opts.hooks?.onError?.(openErr);
          return { ok: false, code: sessionCode || "client_preflight", message };
        }
      }
      const id = `m_${Date.now()}`;
      const prevTurns = store.getState().turns;
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      const displayAttachments = sendOpts.attachments;
      const commandAttachments = attachmentsForCommand(displayAttachments);
      const userTurn = {
        id,
        role: "user",
        text,
        attachments: displayAttachments,
        deliveryStatus: "sending",
        deliveryError: null,
        createdAt: nowIso
      };
      if (!sendOpts.conversationOpen) {
        syncMessagesFromTurns([...prevTurns, userTurn]);
      }
      store.setState({ streaming: true });
      patchCurrentPanel({ streaming: true, billingIssue: null });
      opts.hooks?.onStreamState?.("streaming");
      const panel = currentPanel(store.getState());
      const panelId = panel?.id;
      const selectedContact = contactId ? findChatContact(store.getState().contacts, contactId) : null;
      patchCurrentPanel({
        contactId: selectedContact?.id || contactId || roomId || panel?.contactId || "",
        contactType: roomId ? "group" : selectedContact?.type || panel?.contactType || "agent",
        roomId: roomId || null,
        roomPurpose: roomId ? "room" : "conversation"
      });
      try {
        if (!roomId && !conversationId && contactId && selectedContact?.type === "agent") {
          try {
            const opened = await openContact(contactId);
            conversationId = opened.conversationId || conversationId;
            if (lockedAgent && opened.conversationId) {
              const createdId = String(opened.conversationId).trim();
              if (createdId) createdForLockedAgent = createdId;
            }
          } catch (openErr) {
            emitSendOutcome(opts.hooks, "client_preflight");
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("error");
            const message = openErr instanceof Error ? openErr.message : "Could not open agent conversation";
            const sessionCode = warnNexusSession(
              opts.logger,
              openErr,
              "anx.communicate.conversations.create"
            );
            markUserDeliveryFailed(id, sessionCode || "client_preflight", message);
            opts.hooks?.onError?.(openErr);
            return { ok: false, code: sessionCode || "client_preflight", message };
          }
        }
        if (!roomId && !conversationId && !contactId) {
          emitSendOutcome(opts.hooks, "client_preflight");
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
          opts.hooks?.onStreamState?.("error");
          const message = "No conversation or room to send to";
          markUserDeliveryFailed(id, "client_preflight", message);
          opts.hooks?.onError?.(new Error(message));
          return { ok: false, code: "client_preflight", message };
        }
        try {
          await streamInit({ conversationId, contactId: conversationId ? void 0 : contactId, roomId });
        } catch (initErr) {
          log("stream_init_failed", { message: String(initErr) });
          emitSendOutcome(opts.hooks, "stream_init");
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
          opts.hooks?.onStreamState?.("error");
          const message = initErr instanceof Error ? initErr.message : "Stream init failed";
          markUserDeliveryFailed(id, "stream_init", message);
          opts.hooks?.onError?.(initErr);
          return { ok: false, code: "stream_init", message };
        }
        subAgentObserver.suspend();
        const assistantId = `a_${Date.now()}`;
        let turns = [
          ...store.getState().turns,
          {
            id: assistantId,
            role: "assistant",
            text: "",
            toolEvents: [],
            rawToolStream: [],
            createdAt: (/* @__PURE__ */ new Date()).toISOString()
          }
        ];
        syncMessagesFromTurns(turns);
        patchCurrentPanel({
          streaming: true,
          conversationId: conversationId || store.getState().conversationId || null
        });
        closeSocket();
        let wsConnected = false;
        if (streamResolver.getOrderedEndpoints().length > 0) {
          wsConnected = await streamResolver.connectWebSocket({
            onMessage: createLiveStreamMessageHandler({
              assistantId,
              panelId,
              requireGenerationStart: true
            })
          }).then((ws) => {
            activeSocket = ws;
            return true;
          }).catch((err) => {
            const failure = err;
            const detail = {
              message: err instanceof Error ? err.message : String(err),
              url: failure.url ?? streamResolver.resolveWebSocketUrl(0),
              closeCode: failure.closeCode ?? null
            };
            log("ws_connect_failed", detail);
            opts.logger?.warn?.("ws_connect_failed", detail);
            return false;
          });
        }
        const sentAtMs = Date.now();
        let replyWatermark = emptyWatermark(false);
        const convBeforeSend = store.getState().conversationId || conversationId;
        if (!wsConnected && convBeforeSend && !roomId) {
          try {
            replyWatermark = watermarkFromMessages(await listConversationMessages(convBeforeSend));
          } catch (snapshotErr) {
            log("reply_snapshot_failed", {
              conversationId: convBeforeSend,
              message: snapshotErr instanceof Error ? snapshotErr.message : String(snapshotErr)
            });
            replyWatermark = emptyWatermark(false);
          }
        }
        const command = roomId ? "anx.communicate.rooms.message.send" : opts.agentSource === "raw_models" ? "anx.inference.chat.completions" : "anx.communicate.message.send";
        const explicitTools = sendOpts.browserFunctionCalls ?? [];
        const autoTools = [...registeredToolSchemas(), ...pageToolSchemas()];
        const browserFunctionCalls = command === "anx.communicate.message.send" ? [
          ...explicitTools,
          ...autoTools.filter((t) => !explicitTools.some((e) => e.name === t.name))
        ] : explicitTools;
        const discoverableIndex = command === "anx.communicate.message.send" ? sendOpts.clientToolIndex ?? clientToolIndexEntries() : sendOpts.clientToolIndex ?? [];
        const indexFingerprint = localClientToolIndexFingerprint(discoverableIndex);
        const conversationKeyForCache = store.getState().conversationId || conversationId || null;
        const priorIndexHash = clientToolIndexHashState;
        const canReuseIndexHash = command === "anx.communicate.message.send" && !sendOpts.clientToolIndex && // explicit per-send index always wins
        discoverableIndex.length > 0 && !!indexFingerprint && !!priorIndexHash && !!priorIndexHash.hash && priorIndexHash.fingerprint === indexFingerprint && priorIndexHash.conversationId === conversationKeyForCache;
        const pageContext = normalizeHostPageContext(sendOpts.pageContext) ?? hostPageContext;
        const pointer = pageTools?.pointer?.() || null;
        const currentPagePath = sendOpts.currentPagePath ?? pointer?.path;
        const pageEntityRef = sendOpts.pageEntityRef ?? (pointer?.entityRef?.type ? pointer.entityRef : void 0);
        const explicitPrompts = sendOpts.injectedSystemPrompts || [];
        const injectedSystemPrompts = pointer?.prompt && !explicitPrompts.includes(pointer.prompt) ? [...explicitPrompts, pointer.prompt] : explicitPrompts.length ? explicitPrompts : void 0;
        const appRouteAsBrowser = appRouteToBrowserContext(appRouteContext);
        const browserContextOut = sendOpts.browserContext ?? appRouteAsBrowser;
        const clientTimezoneOut = resolveClientTimezone(sendOpts.clientTimezone);
        const localConversationId = store.getState().conversationId || conversationId || null;
        if (localConversationId) {
          voiceActivityStore.markLocalUserTurn(localConversationId, hashContent(text));
          voiceActivityStore.noteLocalActivity();
        }
        const result = await opts.client.send(command, {
          text: sendOpts.conversationOpen ? "" : text,
          ...sendOpts.conversationOpen ? { conversationOpen: true } : {},
          message: command === "anx.inference.chat.completions" ? text : void 0,
          conversationId: roomId ? void 0 : store.getState().conversationId || conversationId,
          contactId: roomId || conversationId ? void 0 : contactId,
          ...roomId ? { roomId } : {},
          ...commandAttachments.length ? { attachments: commandAttachments } : {},
          ...sendOpts.modelOverride ? { modelOverride: sendOpts.modelOverride } : {},
          ...sendOpts.reasoningEffort ? { reasoningEffort: sendOpts.reasoningEffort } : {},
          ...sendOpts.uiLocale ? { uiLocale: sendOpts.uiLocale } : {},
          // Explicit `null` opts out; omitted → the host's detected zone.
          ...clientTimezoneOut ? { clientTimezone: clientTimezoneOut } : {},
          ...currentPagePath ? { currentPagePath } : {},
          ...pageContext ? { pageContext } : {},
          ...injectedSystemPrompts?.length ? { injectedSystemPrompts } : {},
          ...pageEntityRef?.type ? { pageEntityRef } : {},
          ...sendOpts.pageInstructions ? { pageInstructions: sendOpts.pageInstructions } : {},
          ...sendOpts.pageData ? { pageData: sendOpts.pageData } : {},
          ...browserContextOut ? { browserContext: browserContextOut } : {},
          ...browserFunctionCalls.length ? { browserFunctionCalls } : {},
          ...sendOpts.pageFunctionCalls?.length ? { pageFunctionCalls: sendOpts.pageFunctionCalls } : {},
          ...canReuseIndexHash && priorIndexHash?.hash ? { clientToolIndexHash: priorIndexHash.hash } : discoverableIndex.length ? { clientToolIndex: discoverableIndex } : {},
          ...sendOpts.clientToolIndexHash && !canReuseIndexHash && !discoverableIndex.length ? { clientToolIndexHash: sendOpts.clientToolIndexHash } : {},
          ...sendOpts.questionAnswer ? { questionAnswer: sendOpts.questionAnswer } : {},
          // Spoken channel: the server authors a concise, spoken-friendly system
          // block when this is set (never a raw client prompt).
          ...sendOpts.voiceMode ? { voiceMode: true } : {},
          // A force-send ("steer") interrupts the live generation instead of
          // queuing behind it. Only the two interrupting modes map to the wire
          // flag; everything else (queue/absent/unknown) is the safe default.
          ...isSteerDelivery(sendOpts.deliveryMode) ? { steer: true } : {}
        });
        if (result && typeof result === "object" && "ok" in result && result.ok === false) {
          if (result.kind === "sca_required") {
            opts.hooks?.onScaRequired?.({
              authRequestId: result.authRequestId ?? null,
              command
            });
          }
          if (result.kind === "data_access_approval_required") {
            opts.hooks?.onDataAccessApproval?.(result.dataAccessApproval);
          }
          if (result.kind === "permission_elevation_required") {
            raisePermissionElevationOnce(
              conversationId || store.getState().conversationId,
              result.permissionElevation ?? {
                elevationId: null,
                pack: null,
                reason: result.message || null
              }
            );
          }
          if (panelId) {
            applyThrottleToPanel(panelId, throttleFromFailure(result));
            const issue = classifyChatBillingIssue({
              kind: result.kind,
              code: result.error?.code,
              message: result.message
            });
            if (issue) {
              mergePanelPatch(panelId, billingPatchFromIssue(issue));
            }
          }
          if (isResumeInFlight(result)) {
            store.setState({ streaming: true });
            patchCurrentPanel({ streaming: true });
            opts.hooks?.onStreamState?.("streaming");
            closeSocket();
            const inflightConversationId = conversationId || store.getState().conversationId || null;
            if (inflightConversationId) {
              void controller.attachLiveGeneration({ conversationId: inflightConversationId }).catch(
                (err) => opts.logger?.warn?.("send_inflight_attach_failed", {
                  conversationId: inflightConversationId,
                  message: String(err)
                })
              );
            }
            patchTurnById(id, { deliveryStatus: "sent", deliveryError: null });
            emitSendOutcome(opts.hooks, "ok");
            return { ok: true };
          }
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
          opts.hooks?.onStreamState?.("error");
          closeSocket();
          emitSendOutcome(opts.hooks, "command_error");
          const sessionCode = warnNexusSession(opts.logger, result, command);
          const message = result.message || sessionCode || result.kind || "Send failed";
          const reported = sessionCode || result.kind || "command_error";
          markUserDeliveryFailed(id, reported, message);
          if (sessionCode) {
            opts.hooks?.onError?.(commandFailureError(result, message));
          }
          return {
            ok: false,
            code: reported,
            message,
            kind: result.kind
          };
        }
        const data = unwrapData10(result);
        if (command === "anx.communicate.message.send" && discoverableIndex.length && data && typeof data === "object" && typeof data.clientToolIndexHash === "string") {
          clientToolIndexHashState = {
            hash: data.clientToolIndexHash,
            fingerprint: indexFingerprint,
            conversationId: store.getState().conversationId || conversationId || null
          };
        }
        if (sendOpts.conversationOpen) {
          const greetingText = typeof data.greetingText === "string" ? data.greetingText.trim() : "";
          const dispatched = data.dispatched === true;
          if (greetingText) {
            const filled = store.getState().turns.map(
              (turn) => turn.id === assistantId ? { ...turn, text: greetingText } : turn
            );
            syncMessagesFromTurns(filled);
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("idle");
            closeSocket();
            emitSendOutcome(opts.hooks, "ok");
            return { ok: true, dispatched: false, greetingText };
          }
          if (!dispatched) {
            syncMessagesFromTurns(store.getState().turns.filter((turn) => turn.id !== assistantId));
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("idle");
            closeSocket();
            emitSendOutcome(opts.hooks, "ok");
            return { ok: true, dispatched: false };
          }
          emitSendOutcome(opts.hooks, "ok");
          return { ok: true, dispatched: true };
        }
        const aiDispatch = readAiDispatch(data);
        if (roomId && !shouldKeepRoomAssistantPlaceholder(aiDispatch)) {
          syncMessagesFromTurns(store.getState().turns.filter((t) => t.id !== assistantId));
          const skip = aiDispatch?.skippedReason || "no_ai_participants";
          store.setState({ streaming: false, lastDispatchSkip: skip });
          patchCurrentPanel({ streaming: false });
          opts.hooks?.onStreamState?.("idle");
          closeSocket();
          emitSendOutcome(opts.hooks, "ok");
          patchTurnById(id, { deliveryStatus: "sent", deliveryError: null });
          return { ok: true, aiDispatch, dispatched: false };
        }
        if (roomId) store.setState({ lastDispatchSkip: null });
        if (panelId) {
          const sendUsage = usageFromData(data);
          applyUsageToPanel(panelId, sendUsage);
          const sendConvId = currentPanel(store.getState())?.conversationId;
          if (sendConvId && sendUsage) {
            void chatCache.putThreadUsage(
              { scope: cacheScope },
              sendConvId,
              sendUsage
            );
          }
          if (data.spendLimits && typeof data.spendLimits === "object") {
            mergePanelPatch(panelId, { spendLimits: data.spendLimits });
          }
          if (data.credits && typeof data.credits === "object") {
            const credits = data.credits;
            mergePanelPatch(panelId, { credits });
            if (typeof credits.availableCents === "number") {
              voice.signalBillingCredits(credits.availableCents);
            }
          }
          mergePanelPatch(panelId, { throttle: null, billingIssue: null });
        }
        if (lockedAgent && data?.conversationId) {
          const returnedId = String(data.conversationId).trim();
          const adopted = acceptLockedAgentSendConversation({
            locked: lockedAgent,
            returnedConversationId: returnedId,
            known: agentIndex.get(returnedId),
            createdConversationId: createdForLockedAgent
          });
          if (!adopted.ok) {
            logLockedAgentRefusal(adopted);
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("error");
            closeSocket();
            emitSendOutcome(opts.hooks, "client_preflight");
            const message = adopted.message;
            markUserDeliveryFailed(id, adopted.code, message);
            opts.hooks?.onError?.(new Error(message));
            return { ok: false, code: adopted.code, message };
          }
        }
        const linkedConversationId = String(
          data?.conversationId || store.getState().conversationId || conversationId || ""
        ).trim();
        if (linkedConversationId && commandAttachments.length) {
          await linkConversationAttachments(opts.client, {
            conversationId: linkedConversationId,
            attachments: commandAttachments,
            onError: ({ fileId, err }) => {
              log("workspace_link_failed", {
                conversationId: linkedConversationId,
                fileId,
                message: err instanceof Error ? err.message : String(err)
              });
            }
          });
        }
        if (data?.conversationId) {
          store.setState({ conversationId: String(data.conversationId) });
          patchCurrentPanel({ conversationId: String(data.conversationId) });
        }
        patchTurnById(id, { deliveryStatus: "sent", deliveryError: null });
        turns = store.getState().turns;
        if (!wsConnected) {
          const inlineText = typeof data.text === "string" && data.text || typeof data.content === "string" && data.content || typeof data.assistantText === "string" && data.assistantText || "";
          const convId = store.getState().conversationId;
          let assistantText = inlineText;
          let toolCalls;
          if (!assistantText && convId && !roomId) {
            const newer = await pollNewerAssistantMessage({
              list: () => listConversationMessages(convId),
              watermark: replyWatermark,
              sentAtMs,
              intervalMs: opts.replyPoll?.intervalMs ?? 500,
              maxAttempts: opts.replyPoll?.maxAttempts ?? 20,
              onListError: (err, attempt) => {
                log("reply_poll_failed", {
                  conversationId: convId,
                  attempt,
                  message: err instanceof Error ? err.message : String(err)
                });
              }
            });
            if (newer) {
              assistantText = typeof newer.content === "string" ? newer.content : "";
              toolCalls = newer.toolCalls;
            }
          }
          if (assistantText || toolCalls) {
            turns = store.getState().turns.map(
              (t) => t.id === assistantId ? {
                ...t,
                text: assistantText,
                toolEvents: toolCalls ? rehydrateToolRunsFromHistory(toolCalls) : t.toolEvents
              } : t
            );
            syncMessagesFromTurns(turns);
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("idle");
          } else if (!roomId) {
            const timeoutMessage = translate("replyTimedOut");
            log("reply_poll_timeout", { conversationId: convId || null });
            opts.logger?.warn?.("reply_poll_timeout", { conversationId: convId || null });
            turns = applyStreamEventToTurns(store.getState().turns, assistantId, {
              type: "error",
              data: { message: timeoutMessage }
            });
            syncMessagesFromTurns(turns);
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onError?.(new Error(timeoutMessage));
            opts.hooks?.onStreamState?.("error");
          } else {
            store.setState({ streaming: false });
            patchCurrentPanel({ streaming: false });
            opts.hooks?.onStreamState?.("idle");
          }
        }
        emitSendOutcome(opts.hooks, "ok");
        return { ok: true };
      } catch (err) {
        emitSendOutcome(opts.hooks, "exception");
        store.setState({ streaming: false });
        patchCurrentPanel({ streaming: false });
        const message = err instanceof Error ? err.message : String(err);
        markUserDeliveryFailed(id, "exception", message);
        opts.hooks?.onError?.(err);
        opts.hooks?.onStreamState?.("error");
        closeSocket();
        throw err;
      }
    },
    async compactConversation(compactOpts) {
      const result = await opts.client.send("anx.communicate.conversations.compact", {
        conversationId: compactOpts.conversationId,
        compactPreserveIds: compactOpts.compactPreserveIds
      });
      if (result && result.ok === false) {
        throw new Error(result.message || "Conversation compact failed");
      }
      const data = result?.response?.responseObject ?? result?.responseObject ?? result;
      return {
        conversationId: String(data?.conversationId || compactOpts.conversationId),
        compacted: Boolean(data?.compacted)
      };
    },
    async cancelConversation(cancelOpts) {
      const result = await opts.client.send("anx.communicate.conversations.cancel", {
        conversationId: cancelOpts.conversationId
      });
      if (result && result.ok === false) {
        throw new Error(result.message || "Conversation cancel failed");
      }
      store.setState({ streaming: false });
      patchCurrentPanel({ streaming: false });
      opts.hooks?.onStreamState?.("idle");
      const data = result?.response?.responseObject ?? result?.responseObject ?? result;
      const generationInProgress = Boolean(
        data?.generationInProgress
      );
      if (!generationInProgress && liveAttach) {
        settleLiveAttach("ended");
        closeSocket();
      }
      return {
        cancelled: Boolean(data?.cancelled),
        generationInProgress
      };
    },
    async attachLiveGeneration(attachOpts) {
      const conversationId = String(attachOpts?.conversationId || "").trim();
      if (!conversationId) return resumeObserverAfter({ attached: false, outcome: "not_live" });
      if (store.getState().conversationId !== conversationId) {
        log("live_attach_skip", { reason: "conversation_mismatch", conversationId });
        return resumeObserverAfter({ attached: false, outcome: "not_live" });
      }
      if (hasLiveStream()) {
        log("live_attach_skip", { reason: "socket_active", conversationId });
        return resumeObserverAfter({ attached: false, outcome: "not_live" });
      }
      subAgentObserver.suspend();
      try {
        await streamInit({ conversationId });
      } catch (err) {
        opts.logger?.warn?.("live_attach_stream_init_failed", { conversationId, message: String(err) });
        return resumeObserverAfter({ attached: false, outcome: "failed" });
      }
      if (store.getState().conversationId !== conversationId || hasLiveStream()) {
        return resumeObserverAfter({ attached: false, outcome: "superseded" });
      }
      if (streamResolver.getOrderedEndpoints().length === 0) {
        opts.logger?.warn?.("live_attach_no_endpoints", { conversationId });
        return resumeObserverAfter({ attached: false, outcome: "failed" });
      }
      let generationLive = false;
      try {
        const liveRes = await opts.client.send("anx.communicate.conversations.get", {
          conversationId
        });
        if (!liveRes || liveRes.ok !== false) {
          generationLive = unwrapData10(liveRes).generationInProgress === true;
        }
      } catch (err) {
        opts.logger?.warn?.("live_attach_liveness_check_failed", {
          conversationId,
          message: String(err)
        });
        generationLive = false;
      }
      if (!generationLive) {
        log("live_attach_skip", { reason: "not_live", conversationId });
        return resumeObserverAfter({ attached: false, outcome: "not_live" });
      }
      if (store.getState().conversationId !== conversationId || hasLiveStream()) {
        return resumeObserverAfter({ attached: false, outcome: "superseded" });
      }
      const panelId = currentPanel(store.getState())?.id;
      const assistantId = `a_live_${Date.now()}`;
      syncMessagesFromTurns([
        ...store.getState().turns,
        {
          id: assistantId,
          role: "assistant",
          text: "",
          toolEvents: [],
          rawToolStream: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      ]);
      store.setState({ streaming: true });
      patchCurrentPanel({ streaming: true });
      opts.hooks?.onStreamState?.("streaming");
      const dropEmptyLiveTurn = () => {
        const current = store.getState().turns;
        if (isEmptyAssistantTurn(current.find((t) => t.id === assistantId))) {
          syncMessagesFromTurns(current.filter((t) => t.id !== assistantId));
        }
      };
      const stopStreamingChrome = () => {
        if (!store.getState().streaming) return;
        store.setState({ streaming: false });
        patchCurrentPanel({ streaming: false });
        opts.hooks?.onStreamState?.("idle");
      };
      const session = new LiveAttachSession({
        checkLive: async () => {
          try {
            const res = await opts.client.send("anx.communicate.conversations.get", {
              conversationId
            });
            if (res && res.ok === false) return true;
            return unwrapData10(res).generationInProgress === true;
          } catch (err) {
            opts.logger?.warn?.("live_attach_liveness_check_failed", { conversationId, message: String(err) });
            return true;
          }
        },
        onEnded: () => {
          log("live_attach_ended_silently", { conversationId });
          closeSocket();
        }
      });
      const inner = createLiveStreamMessageHandler({
        assistantId,
        panelId,
        requireGenerationStart: false
      });
      const ws = await streamResolver.connectWebSocket({
        onMessage: (ev) => {
          session.noteEvent(parseStreamMessage(ev.data)?.type);
          inner(ev);
        },
        onClose: () => {
          if (liveAttach === session) {
            activeSocket = null;
            settleLiveAttach("ended");
          }
        }
      }).catch((err) => {
        opts.logger?.warn?.("live_attach_ws_connect_failed", { conversationId, message: String(err) });
        return null;
      });
      if (!ws) {
        session.settle("failed");
        stopStreamingChrome();
        dropEmptyLiveTurn();
        return resumeObserverAfter({ attached: false, outcome: "failed" });
      }
      if (store.getState().conversationId !== conversationId || hasLiveStream()) {
        try {
          ws.close();
        } catch {
        }
        session.settle("superseded");
        dropEmptyLiveTurn();
        return resumeObserverAfter({ attached: false, outcome: "superseded" });
      }
      activeSocket = ws;
      liveAttach = session;
      liveAttachCleanup = (outcome) => {
        if (outcome === "ended") stopStreamingChrome();
        dropEmptyLiveTurn();
      };
      log("live_attach_open", { conversationId });
      const result = await session.promise;
      log("live_attach_settled", { conversationId, outcome: result.outcome });
      return result;
    },
    detachLiveGeneration() {
      if (!liveAttach) return;
      closeSocket();
      store.setState({ streaming: false });
      patchCurrentPanel({ streaming: false });
    },
    async resumeClientTool(resumeOpts) {
      const conversationId = resumeOpts.conversationId || store.getState().conversationId || void 0;
      if (!conversationId) {
        return { ok: false, message: "conversationId required" };
      }
      const callId = String(resumeOpts.callId || "").trim();
      if (!callId) return { ok: false, message: "callId required" };
      const gated = guardLockedChannel({
        conversationId,
        requireKnownConversation: true
      });
      if (!gated.ok) {
        logLockedAgentRefusal(gated);
        return { ok: false, code: gated.code, message: gated.message };
      }
      if (pausedClientToolReq?.callId === callId) pausedClientToolReq = null;
      const panel = currentPanel(store.getState());
      const panelId = panel?.id;
      const assistantId = `a_resume_${Date.now()}`;
      let turns = [
        ...store.getState().turns,
        {
          id: assistantId,
          role: "assistant",
          text: "",
          toolEvents: [],
          rawToolStream: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      ];
      syncMessagesFromTurns(turns);
      store.setState({
        streaming: true,
        pausedCallId: null,
        pendingPauseKind: null,
        pendingPause: null
      });
      patchCurrentPanel({ streaming: true, pausedCallId: null, pendingPauseKind: null, pendingPause: null });
      opts.hooks?.onStreamState?.("streaming");
      try {
        closeSocket();
        let acceptStreamTokens = false;
        await streamInit({ conversationId });
        const wsConnected = await streamResolver.connectWebSocket({
          onMessage: (ev) => {
            const parsed = parseStreamMessage(ev.data);
            if (!parsed) return;
            if (parsed.type === "dispatch-plan" || parsed.type === "rooms:dispatch-plan") {
              const plan = parsed.data && typeof parsed.data === "object" ? parsed.data : null;
              const applied = applyRoomDispatchPlan(store.getState().turns, assistantId, plan);
              if (applied.dropped || applied.lastDispatchSkip) {
                turns = applied.turns;
                syncMessagesFromTurns(turns);
                store.setState({
                  streaming: applied.dropped ? false : store.getState().streaming,
                  lastDispatchSkip: applied.lastDispatchSkip
                });
                if (applied.dropped) {
                  patchCurrentPanel({ streaming: false });
                  opts.hooks?.onStreamState?.("idle");
                }
              }
              return;
            }
            let pendingPause = false;
            if (parsed.type === "conversation" && parsed.data && typeof parsed.data === "object" && parsed.data.generationStart === true) {
              acceptStreamTokens = true;
            } else if ((parsed.type === "token" || parsed.type === "sub_agent_token" || parsed.type === "turn_snapshot") && !acceptStreamTokens) {
              return;
            }
            turns = applyStreamEventToTurns(store.getState().turns, assistantId, parsed);
            syncMessagesFromTurns(turns);
            if (panelId && parsed.type === "usage") {
              const turnUsage = turns.find((t) => t.id === assistantId)?.usage || null;
              applyUsageToPanel(panelId, turnUsage);
              const usageConvId = currentPanel(store.getState())?.conversationId;
              if (usageConvId) {
                void chatCache.putThreadUsage(
                  { scope: cacheScope },
                  usageConvId,
                  turnUsage
                );
              }
            }
            if (parsed.type === "chat_command") {
              const command = parsed.data && typeof parsed.data === "object" ? parsed.data : null;
              if (command) opts.hooks?.onChatCommand?.(command);
            }
            if (parsed.type === "mode_changed") {
              const change = parseModeChangedEvent(parsed.data);
              if (change) opts.hooks?.onModeChanged?.(change);
            }
            if (parsed.type === "client_tool_request" || parsed.type === "approval_request" || parsed.type === "mode_switch_request" || parsed.type === "org_context_request") {
              const data = parsed.data || {};
              const nextCallId = String(data.callId || "");
              const name = String(data.name || data.command || "");
              if (nextCallId) {
                pendingPause = true;
                void Promise.resolve(
                  handlePendingPause({
                    kind: normalizePendingPauseKind(
                      parsed.type === "client_tool_request" ? data.kind : parsed.type === "org_context_request" ? "org_context" : parsed.type.replace("_request", "")
                    ),
                    callId: nextCallId,
                    name,
                    arguments: data.arguments && typeof data.arguments === "object" ? data.arguments : {},
                    conversationId,
                    requiresApproval: data.requiresApproval === true,
                    action: data.action === "bind" ? "bind" : "request",
                    orgId: typeof data.orgId === "string" ? data.orgId : null,
                    orgName: typeof data.orgName === "string" ? data.orgName : null,
                    agentName: typeof data.agentName === "string" ? data.agentName : null,
                    reason: typeof data.reason === "string" ? data.reason : null
                  })
                ).catch((err) => opts.hooks?.onError?.(err));
              }
            }
            if (parsed.type === "data_access_approval_request") {
              emitDataAccessApprovalOnce(dataAccessApprovalInfoFrom(parsed.data));
            }
            if (parsed.type === "paused" || parsed.type === "done" || parsed.type === "complete" || parsed.type === "finished" || parsed.type === "error") {
              const current = store.getState().turns;
              const placeholder = current.find((t) => t.id === assistantId);
              if (isEmptyAssistantTurn(placeholder)) {
                syncMessagesFromTurns(current.filter((t) => t.id !== assistantId));
              }
            }
            if (parsed.type === "paused") {
              if (!pendingPause && !store.getState().pausedCallId) {
                store.setState({ streaming: false });
                patchCurrentPanel({ streaming: false });
                opts.hooks?.onStreamState?.("paused");
                closeSocket();
              }
            }
            if (parsed.type === "done" || parsed.type === "complete" || parsed.type === "finished" || parsed.type === "error") {
              if (parsed.type === "error") {
                const errData = parsed.data && typeof parsed.data === "object" ? parsed.data : {};
                const errMsg = typeof parsed.data === "string" && parsed.data || typeof errData.message === "string" && errData.message || "Stream error";
                const billing = classifyChatBillingIssue({
                  code: errData.code,
                  message: errMsg
                });
                if (!billing) {
                  opts.hooks?.onError?.(new Error(errMsg));
                } else if (typeof billing.message === "string" && billing.message) {
                  opts.hooks?.onError?.(new Error(billing.message));
                }
              }
              store.setState({ streaming: false });
              patchCurrentPanel({ streaming: false });
              opts.hooks?.onStreamState?.(parsed.type === "error" ? "error" : "idle");
              closeSocket();
            }
          }
        }).then((ws) => {
          activeSocket = ws;
          return true;
        }).catch(() => false);
        const result = await opts.client.send("anx.communicate.client-tool.result", {
          conversationId,
          callId,
          result: resumeOpts.result
        });
        if (result && typeof result === "object" && "ok" in result && result.ok === false) {
          const fail = result;
          const failMsg = fail.message || fail.error?.message || "client-tool resume failed";
          const failCode = fail.code || fail.error?.code || fail.kind || null;
          const noPending = failCode === "NO_PENDING_CLIENT_TOOL" || /no pending client tool/i.test(failMsg);
          if (isResumeInFlight(result)) {
            log("resume_client_tool_inflight", { conversationId, callId });
            const withoutPlaceholder = store.getState().turns.filter((t) => t.id !== assistantId);
            syncMessagesFromTurns(withoutPlaceholder);
            store.setState({ streaming: true, pausedCallId: null });
            patchCurrentPanel({ streaming: true, pausedCallId: null });
            opts.hooks?.onStreamState?.("streaming");
            closeSocket();
            void controller.attachLiveGeneration({ conversationId }).then((attached) => {
              if (attached.attached || store.getState().conversationId !== conversationId || hasLiveStream()) {
                return;
              }
              if (store.getState().streaming) {
                store.setState({ streaming: false });
                patchCurrentPanel({ streaming: false });
                opts.hooks?.onStreamState?.("idle");
              }
            }).catch(
              (err) => opts.logger?.warn?.("resume_inflight_attach_failed", {
                conversationId,
                message: String(err)
              })
            );
            return { ok: true, code: "RESUME_IN_FLIGHT" };
          }
          if (noPending) {
            store.setState({ streaming: false, pausedCallId: null });
            patchCurrentPanel({ streaming: false });
            closeSocket();
            const withoutEmpty = store.getState().turns.filter((t) => t.id !== assistantId);
            syncMessagesFromTurns(withoutEmpty);
            return {
              ok: false,
              code: "NO_PENDING_CLIENT_TOOL",
              message: failMsg
            };
          }
          turns = applyStreamEventToTurns(store.getState().turns, assistantId, {
            type: "error",
            data: { message: failMsg }
          });
          syncMessagesFromTurns(turns);
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
          closeSocket();
          opts.hooks?.onError?.(new Error(failMsg));
          return { ok: false, message: failMsg, code: failCode || void 0 };
        }
        if (!wsConnected) {
          store.setState({ streaming: false });
          patchCurrentPanel({ streaming: false });
        }
        return { ok: true };
      } catch (err) {
        store.setState({ streaming: false });
        patchCurrentPanel({ streaming: false });
        closeSocket();
        const message = err instanceof Error ? err.message : String(err);
        opts.hooks?.onError?.(err);
        return { ok: false, message };
      }
    },
    approveClientTool(approveOpts) {
      const paused = pausedClientToolReq && (!approveOpts?.callId || pausedClientToolReq.callId === approveOpts.callId) ? pausedClientToolReq : null;
      if (!paused) {
        return Promise.resolve({
          ok: false,
          code: "NO_PAUSED_CLIENT_TOOL",
          message: approveOpts?.callId ? `No paused client tool for callId ${approveOpts.callId}` : "No client tool is paused for approval"
        });
      }
      pausedClientToolReq = null;
      if (approveOpts?.approved === false) {
        return controller.resumeClientTool({
          callId: paused.callId,
          result: {
            ok: false,
            granted: false,
            approved: false,
            error: approveOpts.reason || "User denied client tool"
          },
          conversationId: approveOpts?.conversationId || paused.conversationId || void 0
        });
      }
      return resumeClientToolPause(
        {
          callId: paused.callId,
          name: paused.name,
          arguments: paused.arguments,
          conversationId: approveOpts?.conversationId || paused.conversationId || null,
          action: paused.action
        },
        toolRegistry,
        // A one-click approval card that resolves to nothing runnable must fail
        // loudly (`NO_CLIENT_TOOL_HANDLER`) rather than re-surface to the hook.
        { fallbackToHook: false }
      );
    },
    answerClientToolPause(answerOpts) {
      if (answerOpts && "result" in answerOpts) {
        return controller.resumeClientTool({
          callId: answerOpts.callId,
          result: answerOpts.result,
          conversationId: answerOpts.conversationId
        });
      }
      const paused = pausedClientToolReq;
      if (!paused || answerOpts?.callId && paused.callId !== answerOpts.callId) {
        return Promise.resolve({
          ok: false,
          code: "NO_PAUSED_CLIENT_TOOL",
          message: "No client tool is paused for the given callId"
        });
      }
      pausedClientToolReq = null;
      return resumeClientToolPause(
        {
          callId: paused.callId,
          name: paused.name,
          arguments: paused.arguments,
          conversationId: answerOpts?.conversationId || paused.conversationId || null,
          action: paused.action
        },
        toolRegistry,
        // Public resolver: keep the legacy host-hook fallback for callers that
        // hand an unknown tool back to `onClientToolRequest`.
        { fallbackToHook: true }
      );
    },
    resolveApproval(approvalOpts) {
      return controller.resumeClientTool({
        callId: approvalOpts.callId,
        result: {
          approved: approvalOpts.approved === true,
          ...approvalOpts.switchToMode ? { switchToMode: approvalOpts.switchToMode } : {}
        },
        conversationId: approvalOpts.conversationId
      });
    },
    resolveModeSwitch(switchOpts) {
      return controller.resumeClientTool({
        callId: switchOpts.callId,
        result: {
          approved: switchOpts.approved === true,
          ...switchOpts.to ? { to: switchOpts.to } : {}
        },
        conversationId: switchOpts.conversationId
      });
    },
    resolveOrgContext(orgOpts) {
      const decision = orgOpts.decision === "allow_thread" ? "allow_thread" : "deny";
      return controller.resumeClientTool({
        callId: orgOpts.callId,
        result: { decision, approved: decision === "allow_thread" },
        conversationId: orgOpts.conversationId
      });
    },
    answerQuestion(questionOpts) {
      const answer = buildQuestionAnswer({
        questionId: questionOpts.questionId,
        selectedIds: questionOpts.selectedIds,
        customText: questionOpts.customText,
        explanation: questionOpts.explanation,
        persist: questionOpts.persist ?? null
      });
      return controller.sendMessage(
        answer.selectedIds.join(", ") || answer.customText || "",
        {
          conversationId: questionOpts.conversationId,
          questionAnswer: answer
        }
      );
    },
    getPendingPause() {
      return store.getState().pendingPause ?? null;
    },
    seedPendingPause(card) {
      const next = card ?? null;
      pausedClientToolReq = next && next.kind === "client_tool" && next.action === "request" ? {
        callId: next.callId,
        name: next.name,
        arguments: next.arguments,
        conversationId: store.getState().conversationId ?? null,
        action: next.action
      } : null;
      store.setState({
        pendingPause: next,
        pendingPauseKind: next?.kind ?? null,
        pausedCallId: next?.callId ?? null
      });
      if (next && next.kind === "client_tool" && next.action === "request" && next.requiresApproval === false) {
        void resumeClientToolPause(
          {
            callId: next.callId,
            name: next.name,
            arguments: next.arguments,
            conversationId: store.getState().conversationId ?? null,
            action: next.action
          },
          toolRegistry
        ).catch((err) => {
          log("seed_pending_pause_resume_failed", {
            message: String(err),
            callId: next.callId,
            name: next.name
          });
          opts.hooks?.onError?.(err);
        });
      }
    },
    applySubAgentRunStates(runs) {
      return applyRunStates(Array.isArray(runs) ? runs : []);
    },
    applySubAgentActivity(data) {
      return applySubAgentActivity(data);
    },
    /**
     * Plan §P6c — remember the profile's default mood so a companion can restore
     * it after a transient status motion instead of snapping to `neutral`.
     */
    setCompanionDefaultMood(mood) {
      const current = store.getState().companionState;
      const next = setCompanionDefaultMood(current, mood ?? null);
      if (next !== current) store.setState({ companionState: next });
    },
    observeSubAgents(observeOpts) {
      const conversationId = typeof observeOpts?.conversationId === "string" ? observeOpts.conversationId : null;
      subAgentObserver.setTarget(conversationId);
    }
  };
  if (lockedAgent) {
    const contact = lockedAgentContact(lockedAgent);
    const remembered = readLockedThread(browserLockedThreadStorage(), lockedAgent.virtualEmployeeId);
    store.setState({
      contacts: [contact],
      selectedAgentId: contact.id,
      ...remembered?.conversationId ? { conversationId: remembered.conversationId } : {}
    });
    patchCurrentPanel({
      contactId: contact.id,
      contactType: "agent",
      conversationId: remembered?.conversationId || null,
      roomId: null,
      roomPurpose: "conversation"
    });
    if (remembered?.conversationId && remembered.greetingText) {
      keepLockedGreeting(remembered.conversationId, remembered.greetingText);
    }
    whenLockedAgentReady = fallbackTransportSelected(opts.fallbackTransport) ? Promise.resolve(null) : ensureLockedAgentConversation(lockedAgent);
  }
  return controller;
  async function ensureLockedAgentConversation(locked) {
    const key = locked.virtualEmployeeId;
    const pending2 = lockedOpenInflight.get(key);
    if (pending2) {
      const shared = await pending2;
      await adoptLockedConversation(locked, shared);
      return { conversationId: shared.conversationId, created: false };
    }
    const run = openLockedAgentConversation(locked);
    lockedOpenInflight.set(key, run);
    try {
      const result = await run;
      return { conversationId: result.conversationId, created: result.created };
    } finally {
      lockedOpenInflight.delete(key);
    }
  }
  function rehydrateLockedHistory(conversationId, messages) {
    const rows = rehydrateRowsFromMessages(messages);
    const serverHasText = rows.some((row) => String(row.content || row.text || "").trim());
    const localGreeting = store.getState().turns.some((turn) => turn.role === "assistant" && turn.text.trim());
    if (!serverHasText && localGreeting) return;
    controller.rehydrateTurns(rows, { conversationId, detachStream: true });
  }
  function keepLockedGreeting(conversationId, text) {
    const greeting = typeof text === "string" ? text.trim() : "";
    if (!conversationId || !greeting) return;
    const turns = store.getState().turns;
    if (turns.some((turn) => turn.role === "assistant" && turn.text.trim())) return;
    syncMessagesFromTurns([
      ...turns,
      {
        id: `a_open_${conversationId}`,
        role: "assistant",
        text: greeting,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      }
    ]);
  }
  async function adoptLockedConversation(locked, shared) {
    const contact = lockedAgentContact(locked);
    if (!shared.conversationId) return;
    store.setState({
      conversationId: shared.conversationId,
      selectedAgentId: contact.id
    });
    patchCurrentPanel({
      contactId: contact.id,
      contactType: "agent",
      conversationId: shared.conversationId,
      roomId: null,
      roomPurpose: "conversation"
    });
    try {
      const messages = await controller.listMessages(shared.conversationId, { limit: 50 });
      rehydrateLockedHistory(shared.conversationId, messages);
    } catch (err) {
      opts.logger?.warn?.("locked_agent_history_failed", {
        virtualEmployeeId: locked.virtualEmployeeId,
        conversationId: shared.conversationId,
        message: err instanceof Error ? err.message : String(err)
      });
    }
    keepLockedGreeting(shared.conversationId, shared.greetingText);
    const stillEmpty = !store.getState().turns.some((turn) => turn.role === "assistant" && turn.text.trim());
    if (stillEmpty) {
      try {
        await controller.attachLiveGeneration({ conversationId: shared.conversationId });
      } catch (err) {
        opts.logger?.warn?.("locked_agent_live_attach_failed", {
          virtualEmployeeId: locked.virtualEmployeeId,
          conversationId: shared.conversationId,
          message: err instanceof Error ? err.message : String(err)
        });
      }
    }
  }
  async function openLockedAgentConversation(locked) {
    const virtualEmployeeId = locked.virtualEmployeeId;
    const contact = lockedAgentContact(locked);
    opts.logger?.debug?.("locked_agent_open_start", { virtualEmployeeId });
    try {
      const storage = browserLockedThreadStorage();
      const remembered = readLockedThread(storage, virtualEmployeeId);
      const rememberedGreeting = remembered?.greetingText?.trim() || "";
      let opened = null;
      let openedUsage = null;
      if (remembered?.conversationId) {
        try {
          const got = await opts.client.send("anx.communicate.conversations.get", {
            conversationId: remembered.conversationId
          });
          const failed = got && typeof got === "object" && "ok" in got && got.ok === false;
          if (!failed) {
            const data = unwrapData10(got);
            const ve = String(data.virtualEmployeeId || data.anxVeId || "").trim();
            const serverAgentId = typeof data.agentId === "string" ? data.agentId.trim() : "";
            if (!ve || ve === virtualEmployeeId) {
              if (serverAgentId) {
                store.setState({
                  contacts: store.getState().contacts.map(
                    (entry) => entry.id === contact.id ? { ...entry, agentId: serverAgentId } : entry
                  )
                });
              }
              agentIndex.remember({
                conversationId: remembered.conversationId,
                virtualEmployeeId,
                agentId: serverAgentId || null,
                contactId: contact.id
              });
              store.setState({
                conversationId: remembered.conversationId,
                selectedAgentId: contact.id
              });
              patchCurrentPanel({
                contactId: contact.id,
                contactType: "agent",
                conversationId: remembered.conversationId,
                roomId: null,
                roomPurpose: "conversation"
              });
              opened = { conversationId: remembered.conversationId, created: false };
              if (data.usage && typeof data.usage === "object") {
                openedUsage = data.usage;
              }
            }
          }
        } catch (err) {
          opts.logger?.warn?.("locked_agent_reuse_failed", {
            virtualEmployeeId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
      if (!opened) opened = await controller.openLatest(contact);
      const conversationId = opened.conversationId;
      if (conversationId) {
        writeLockedThread(storage, virtualEmployeeId, { conversationId, agentId: null });
      }
      if (conversationId && !opened.created) {
        try {
          const messages = await controller.listMessages(conversationId, { limit: 50 });
          rehydrateLockedHistory(conversationId, messages);
        } catch (err) {
          opts.logger?.warn?.("locked_agent_history_failed", {
            virtualEmployeeId,
            conversationId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
      if (conversationId && !openedUsage && !opened.created) {
        try {
          const got = await opts.client.send("anx.communicate.conversations.get", { conversationId });
          const failed = got && typeof got === "object" && "ok" in got && got.ok === false;
          if (!failed) {
            const data = unwrapData10(got);
            if (data.usage && typeof data.usage === "object") {
              openedUsage = data.usage;
            }
          }
        } catch (err) {
          opts.logger?.warn?.("locked_agent_usage_failed", {
            virtualEmployeeId,
            conversationId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
      if (openedUsage) {
        const panel = currentPanel(store.getState());
        if (panel?.id) applyUsageToPanel(panel.id, openedUsage);
      }
      let greetingText = null;
      if (conversationId) {
        const turnsNow = store.getState().turns;
        const hasAssistant = turnsNow.some((turn) => turn.role === "assistant" && turn.text.trim());
        const hasUser = turnsNow.some((turn) => turn.role === "user" && turn.text.trim());
        if (!hasAssistant && !hasUser && !openingRequested.has(conversationId)) {
          openingRequested.add(conversationId);
          try {
            const sent = await controller.sendMessage("", {
              conversationId,
              conversationOpen: true,
              bypassFallback: true
            });
            if (!sent.ok) openingRequested.delete(conversationId);
            else if (sent.greetingText) greetingText = sent.greetingText;
          } catch (err) {
            openingRequested.delete(conversationId);
            opts.logger?.warn?.("locked_agent_opening_failed", {
              virtualEmployeeId,
              conversationId,
              message: err instanceof Error ? err.message : String(err)
            });
          }
        } else if (!hasAssistant && !hasUser && rememberedGreeting) {
          greetingText = rememberedGreeting;
          keepLockedGreeting(conversationId, rememberedGreeting);
        }
        if (greetingText) {
          writeLockedThread(storage, virtualEmployeeId, {
            conversationId,
            agentId: null,
            greetingText
          });
        }
      }
      if (conversationId) {
        try {
          await controller.streamInit({ conversationId, contactId: contact.id });
        } catch (err) {
          opts.logger?.warn?.("locked_agent_stream_init_failed", {
            virtualEmployeeId,
            conversationId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
        if (streamResolver.getOrderedEndpoints().length > 0 && !store.getState().streaming) {
          controller.observeSubAgents({ conversationId });
          try {
            await controller.attachLiveGeneration({ conversationId });
          } catch (err) {
            opts.logger?.warn?.("locked_agent_live_attach_failed", {
              virtualEmployeeId,
              conversationId,
              message: err instanceof Error ? err.message : String(err)
            });
          }
        }
        try {
          const rows = await controller.listConversations({ status: "active", limit: 50 });
          const openedRow = rows.find((row) => {
            const id = String(row.conversationId || row.id || "").trim();
            return id === conversationId;
          });
          const named = rows.find(
            (row) => typeof row.agentName === "string" && String(row.agentName).trim()
          );
          const serverName = typeof openedRow?.agentName === "string" && openedRow.agentName || (named ? String(named.agentName) : "");
          const label = lockedAgentVisibleName(locked, serverName);
          const serverAvatar = typeof openedRow?.avatarUrl === "string" && openedRow.avatarUrl || typeof openedRow?.profilePicture === "string" && openedRow.profilePicture || "";
          const rowAgentId = typeof openedRow?.agentId === "string" && openedRow.agentId.trim() || "";
          store.setState({
            contacts: store.getState().contacts.map(
              (entry) => entry.id === contact.id ? {
                ...entry,
                name: label,
                avatarUrl: resolveDisplayAvatar(locked.avatarUrl, serverAvatar || entry.avatarUrl),
                ...rowAgentId ? { agentId: rowAgentId } : {}
              } : entry
            )
          });
        } catch (err) {
          opts.logger?.warn?.("locked_agent_name_failed", {
            virtualEmployeeId,
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
      opts.logger?.debug?.("locked_agent_open_ready", {
        virtualEmployeeId,
        conversationId: conversationId || null,
        created: opened.created
      });
      return { conversationId, created: opened.created, greetingText };
    } catch (err) {
      opts.logger?.warn?.("locked_agent_open_failed", {
        virtualEmployeeId,
        message: err instanceof Error ? err.message : String(err)
      });
      opts.hooks?.onError?.(err);
      throw err;
    }
  }
}
function assertAiDisclosureAlwaysOn(state) {
  if (state.aiDisclosureVisible !== true) {
    throw new Error("AI disclosure must remain visible");
  }
  if ("hideAiDisclosure" in state.features) {
    throw new Error("hideAiDisclosure is not a valid feature flag");
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AI_DISCLOSURE_REQUIRED,
  ALL_REASONING_EFFORT_LEVELS,
  AgentAccessCommandError,
  BrowserCallRuntime,
  BrowserCallSession,
  CHAT_CACHE_KEY_PREFIX,
  CHAT_COMMAND_CAPABILITIES,
  CHAT_CONVERSATION_ATTACHMENT_TTL_MS,
  COMPUTE_TIER_META,
  CONTACT_BANNED_CODE,
  CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID,
  CRM_LEAD_EDITABLE_FIELDS,
  ChatCacheStore,
  ClientToolRegistry,
  DATA_POLICY_BADGE_LABELS,
  DEFAULT_CHAT_CACHE_MAX_BYTES,
  DEFAULT_FEATURES,
  DEFAULT_I18N,
  DEFAULT_SPEECH_CHUNKING_CONFIG,
  DictationFailure,
  EMPTY_CALL_STATE,
  ElevationPromptTracker,
  HOSTING_BADGE_LABELS,
  INITIAL_COMPANION_STATE,
  LIVE_ATTACH_IDLE_CHECK_MS,
  LOCKED_AGENT_SEND_CONVERSATION,
  LOCKED_AGENT_SEND_ROOM,
  LOCKED_AGENT_SEND_UNKNOWN,
  LiveAttachSession,
  MAX_CHAT_ATTACHMENTS_PER_MESSAGE,
  MAX_CHAT_ATTACHMENT_BYTES,
  MIN_CAPTURE_MS,
  MemoryChatCacheAdapter,
  NON_CHAT_AGENT_CAPABILITIES,
  NON_CHAT_AGENT_CATEGORIES,
  OUTGOING_QUEUE_METRIC,
  OUTGOING_QUEUE_OUTCOMES,
  PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON,
  PRESENCE_GREETING_DEFAULTS,
  PRESENCE_GREETING_MAX_CONVERSATIONS,
  PRESENCE_GREETING_MAX_PER_DAY_MAX,
  PRESENCE_GREETING_MAX_PER_DAY_MIN,
  PRESENCE_GREETING_MIN_GAP_HOURS_MAX,
  PRESENCE_GREETING_MIN_GAP_HOURS_MIN,
  SCHEDULE_CHECK_BACK_TOOL_NAME,
  SPEAK_NEEDS_SETUP_MESSAGE,
  SURFACE_DISCARD_TOOL,
  SURFACE_LIST_TOOL,
  SURFACE_SAVE_TOOL,
  StreamEndpointResolver,
  SubAgentObserver,
  SubAgentSeqTracker,
  UNTITLED_CONVERSATION_LABEL,
  VOICE_MEMORY_TTL_MS,
  VoiceActivityStore,
  absolutizeAvatarUrl,
  activeSubAgentCountFromTurns,
  annotateCoverage,
  appRouteToBrowserContext,
  applyAccessDecision,
  applyChatVisibility,
  applyCompanionMood,
  applyPanelAvatarOnContactSwitch,
  applySessionSummaryToPanel,
  applyStreamEventToTurns,
  applySubAgentRunStatesToTurns,
  applyTranscriptEvent,
  applyTurnFailure,
  applyTurnsToCompanionState,
  assertAiDisclosureAlwaysOn,
  assistantFromFallbackCompletion,
  buildCallBanner,
  buildChatModelOverride,
  buildContactThreadIndex,
  buildCrmLeadSurfaceBinding,
  buildPermissionSummary,
  buildQuestionAnswer,
  buildStorageExplorerUrl,
  buildSurfacePageTools,
  buildThreadSkeleton,
  buildWorkingOnSummary,
  cacheHitPercent,
  canStartCallFromRoom,
  canSwitchFunding,
  cancelAgentRun,
  changedCrmLeadFields,
  chatCacheListKey,
  chatCacheThreadKey,
  chatCommandsFor,
  chatContactIdentityKeys,
  chatContactsAreSameIdentity,
  chatModelPriceLevel,
  chatPromptToPrefillMessage,
  checkBackProgress,
  checkBackRemainingMs,
  checkBackWakeAtMs,
  classifyChatBillingIssue,
  classifyToolRun,
  clearAllDrafts,
  clearContactTts,
  clearDraft,
  clearSurfaceBinding,
  clientToolAccessOf,
  clientToolAvailabilityOf,
  collapseRepeatedToolRows,
  collectFilesFromClipboard,
  collectFilesFromDataTransfer,
  collectSubAgentRuns,
  computeActivityBar,
  computeTierIcon,
  computeTierSortKey,
  connectLiveSttWebSocket,
  contactTtsNeedsSetup,
  contextFillPercent,
  contextUsageModel,
  conversationAttachmentDescriptor,
  conversationBelongsToContact,
  conversationHighlightsAgent,
  conversationIdFromRow,
  conversationPartnerNameOf,
  coverageByModality,
  createAgentAccessClient,
  createAndPollStt,
  createAndPollTts,
  createContactThreadApi,
  createLiveSttSession,
  createNexusChat,
  createOutgoingQueueMetrics,
  createOutgoingSendQueue,
  createPresenceStore,
  createRoomCrypto,
  createSpeakTurnController,
  createSttJob,
  createVoiceApi,
  createVoiceModeState,
  createWakeController,
  createWebRoomCryptoStore,
  dataAccessApprovalInfoFrom,
  dataTransferHasFiles,
  decideDictationCapture,
  decryptRoomPayload,
  deliveredHint,
  destroyBrowserRealtimeCallRuntime,
  detectClientTimezone,
  dictationFailureMessage,
  discardableUnsentTurnIds,
  displayToolCallName,
  encryptRoomPayload,
  ensureNamedFile,
  explainHasReason,
  explainInputFromRun,
  explainLastAction,
  extFromMime,
  fabBadgeCount,
  fabBadgeLabel,
  fallbackMessagesFromTurns,
  fallbackTransportSelected,
  fileIdFromStorageExplorerUrl,
  filterConversationsForLockedAgent,
  filterSttModelsForPicker,
  findChatContact,
  findSttModel,
  flushOutgoingMessages,
  formatCatalogModelLabel,
  formatCheckBackCountdown,
  formatMillicents,
  formatMinor,
  formatModeTransitionCountdown,
  formatToolResultText,
  formatTurnSenderLine,
  formatTurnTime,
  formatUsageTokensLabel,
  forwardChatPrompt,
  fundingQuickSelectModel,
  getAgentRun,
  getAgentRunPlan,
  getBrowserRealtimeCallRuntime,
  getContactTts,
  getSttJobResult,
  getSurfaceBinding,
  guestContinuePresentation,
  hasChatPromptForwarder,
  hashContent,
  historyForContact,
  humanAgentLabel,
  indexChatContactsById,
  inferSupportsReasoning,
  initialFundingGate,
  isActiveSubAgentStripStatus,
  isBrowserRealtimeCallConnected,
  isChatAgentPickerModel,
  isChatBillingIssueCode,
  isCheckBackAlreadyCompletedError,
  isCheckBackInProgressError,
  isCheckBackNoPendingError,
  isCheckBackOverdue,
  isCheckBackTriggerSettledError,
  isCheckBackWaiting,
  isDataAccessApprovalResult,
  isDiscardableUnsentUserTurn,
  isEmptyAssistantTurn,
  isGenerationStartStreamEvent,
  isGrantFailureCode,
  isIndexedClientTool,
  isNavigationTool,
  isObservedEventType,
  isPostedFromVoice,
  isResumeInFlight,
  isRetryableOutgoingFailure,
  isScheduleCheckBackTool,
  isSubAgentApprovalEvent,
  isToolOnlyPlaceholderText,
  isUnreachableLabel,
  isUploadAbortError,
  isVoiceBubble,
  isWorkloadResultApiPath,
  lastSentenceBoundary,
  latestUnsentUserTurnId,
  linkConversationAttachments,
  linkConversationWorkspaceItem,
  listAgentRunTasks,
  listAgentRuns,
  listAudioModels,
  listAudioModelsWithDefault,
  listAvailableChatModels,
  listSurfaceBindings,
  listTtsVoices,
  loadDraft,
  localClientToolIndexFingerprint,
  lockedAgentVisibleName,
  looksLikeImageFile,
  looksLikeInternalId,
  mapAgentRunRow,
  mapAvailableChatModels,
  mapConversationListItem,
  maskAudience,
  mergeContactAvatarUrl,
  mergeConversationLists,
  mergePageToolSources,
  mergeParticipantPresenceV1,
  mergeSessionRowWithListItem,
  mergeStoredWithLive,
  mergeToolStreamEvents,
  messageAgentRun,
  micFailureCode,
  micFailureMessage,
  modeLabel,
  modelHasSttCapability,
  modelPriceSymbols,
  modelSupportsSttStream,
  modelSupportsToolCalling,
  moodFromTurns,
  nextSpeechChunk,
  normalizeAppRouteContext,
  normalizeClientToolAccess,
  normalizeComputeTier,
  normalizeFallbackCards,
  normalizeHostPageContext,
  normalizePendingPauseKind,
  normalizePendingResumeDecision,
  normalizePlanTodoStatus,
  normalizePresenceGreeting,
  normalizeToolRunStatus,
  outgoingQueueBannerText,
  outgoingThreadKey,
  ownerMarkUrl,
  paidModesOffered,
  parseHighlightAgentId,
  parseLockedAgent,
  parseMediaAudioUrl,
  parseMediaImages,
  parseMediaWorkloadId,
  parseMentions,
  parseModeChangedEvent,
  parseOwnerAttribution,
  parseParticipantPresenceV1,
  parsePendingApprovalCard,
  parsePendingClientToolCard,
  parsePendingModeSwitchCard,
  parsePendingPauseCard,
  parsePlanCard,
  parsePlanPointer,
  parsePlanTodos,
  parsePrecedentUse,
  parsePresentFileItem,
  parsePresentFileItems,
  parseScheduleCheckBackResult,
  parseStreamMessage,
  parseUserChoiceOptions,
  parseUserChoiceQuestion,
  parseWorkloadMediaImages,
  partitionChatAttachmentFiles,
  partitionTimelineRuns,
  patchPresenceGreeting,
  patchToolRunStatus,
  pauseAgentRun,
  pendingReactionBeat,
  permissionElevationInfoFromEvent,
  permissionSummaryIsEmpty,
  phaseFromPanel,
  pickLatestOpenConversation,
  planProgressLabel,
  playAudioUrl,
  pollSttJob,
  pollWorkload,
  postedFromVoiceMarker,
  presenceGreetingOrDefaults,
  presenceGreetingSummary,
  presentFileKind,
  presentToolRunRow,
  probeSpeakSetup,
  questionAnswerIsActionable,
  readMoodFields,
  readPresenceFromProfile,
  recognitionFailureCode,
  reduceReachLatch,
  registerChatPromptForwarder,
  registerSurfaceBinding,
  rehydrateToolRunsFromHistory,
  resetChatPromptForwarderForTests,
  resetSurfaceBindingsForTests,
  resolveClientToolEntry,
  resolveConversationAvatarUrl,
  resolveConversationLabel,
  resolveConversationListMode,
  resolveDisplayAvatar,
  resolveHostingFallback,
  resolveOwnerAvatarUrl,
  resolvePlaybackSinks,
  resolvePromptTarget,
  resolveReasoningEffortLevels,
  restoreCompanionMood,
  resumeAgentRun,
  rowCoversModality,
  saveDraft,
  selectClientToolHandler,
  selectFunding,
  selectPromotedCheckBackRun,
  sessionBadgeFieldsFromSummary,
  sessionErrorAfterFailure,
  sessionListPresence,
  setAudioOutputSinkProvider,
  setCompanionDefaultMood,
  setCompanionPhase,
  setContactTts,
  shouldAutoFlushOutgoing,
  shouldDropReplayedStreamEvent,
  shouldHoldOutgoingForNexus,
  snapshotChatFiles,
  speakText,
  splitSpeechChunks,
  storageConsolePrefix,
  subAgentPhaseForRunStatus,
  subscribeConversationActivity,
  subscribeSurfaceBindings,
  summarizeArgs,
  summarizePlanTodos,
  surfaceBindingContextNote,
  threadEmptyLabel,
  tierIcon,
  tierSortKey,
  toConsoleStorageExplorerUrl,
  transcribeOrNull,
  transcriptionFailureCode,
  transcriptionFailureMessage,
  ttsVoicesForPicker,
  unreachableLabelVisible,
  unwrapCommand,
  unwrapRoomKeyForDevice,
  updateAgentRunTask,
  updateSurfaceBinding,
  uploadAttachment,
  uploadOptsForChatFileDestination,
  usableAvatarUrl,
  usageBarModel,
  useModeTransition,
  userChoiceQuestionIsExpired,
  visibleSubAgentStripRuns,
  voiceActivityStore,
  voiceSpeakerLabel,
  waitForIceGatheringComplete,
  workingOnRunsFromTurns,
  workloadResultPathsNeedFileUrl,
  wrapRoomKeyForDevice,
  writePresenceIntoProfilePatch
});
