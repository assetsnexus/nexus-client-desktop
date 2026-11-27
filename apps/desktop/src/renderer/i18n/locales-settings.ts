/**
 * Settings UI translations (left-nav shell + per-section copy).
 *
 * The settings surface used to be a single stacked scroll of hardcoded English.
 * Restructuring it into a left nav with per-section files made every string
 * visible again, so this module carries the copy for the shell, the new
 * per-agent section, and the previously-hardcoded blocks (app lock, companion
 * avatar/placement/debug, connection + local GPU runner, integrations/LAN
 * agents, workspaces + local command skills).
 *
 * Kept in a separate module (rather than inlined into `locales.ts`) so the
 * settings rework lands without restructuring the shared dictionary file. The
 * keys are part of the English source dictionary; `locales.ts` merges these
 * per-locale blocks into `DICTIONARIES` so the i18n registry invariants hold
 * (every locale covers every English key).
 *
 * COPY NOTES:
 *  - Product names stay as-is (`Nexus`, `BYOK`, `OpenAI`, `mDNS`, `edge_gpu_sidecar`).
 *  - `{name}` placeholders are interpolated by `translate()`; keep them intact.
 */

import type { Locale } from './locales.js';

export const SETTINGS_LOCALE_MESSAGES: Record<Locale, Record<string, string>> = {
  en: {
    // Left-nav section labels + one-line section help.
    'settings.nav.general': 'General',
    'settings.nav.notifications': 'Notifications',
    'settings.nav.companion': 'Companion',
    'settings.nav.voice': 'Voice',
    'settings.nav.voiceUsage': 'Speech usage',
    'settings.voiceUsage.help':
      'Which speech models this app used, whether they ran on this device or in the cloud, and what they cost.',
    'settings.voiceUsage.title': 'Speech usage',
    'settings.voiceUsage.summary.calls': '{count} calls',
    'settings.voiceUsage.summary.cost': 'Cost',
    'settings.voiceUsage.filter.kind': 'Type',
    'settings.voiceUsage.filter.location': 'Where',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'All',
    'settings.voiceUsage.kind.stt': 'Speech-to-text',
    'settings.voiceUsage.kind.tts': 'Text-to-speech',
    'settings.voiceUsage.location.local': 'On-device',
    'settings.voiceUsage.location.cloud': 'Cloud',
    'settings.voiceUsage.col.time': 'Time',
    'settings.voiceUsage.col.kind': 'Type',
    'settings.voiceUsage.col.model': 'Model',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Subscription',
    'settings.voiceUsage.col.duration': 'Duration',
    'settings.voiceUsage.col.generation': 'Generation',
    'settings.voiceUsage.col.playback': 'Playback',
    'settings.voiceUsage.col.cost': 'Cost',
    'settings.voiceUsage.col.status': 'Status',
    'settings.voiceUsage.empty':
      'No speech calls recorded yet. Dictate, wake an agent, or let it speak to see them here.',
    'settings.voiceUsage.clear': 'Clear history',
    'settings.voiceUsage.clearConfirm': 'Clear the speech usage history?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Failed',
    'settings.voiceUsage.status.cancelled': 'Cancelled',
    'settings.voiceUsage.status.live': 'Live',
    'settings.voiceUsage.unknownAgent': 'No agent',
    'settings.voiceUsage.note':
      'Recorded on this device only. Cloud costs are the region-billed amount; on-device calls are free.',
    'settings.nav.agents': 'Agents',
    'settings.nav.wake': 'Wake words',
    'settings.nav.localAi': 'Local AI',
    'settings.nav.privacy': 'Privacy',
    'settings.nav.integrations': 'Integrations',
    'settings.nav.security': 'Security',
    'settings.nav.connection': 'Connection',
    'settings.nav.developer': 'Developer',
    'settings.loading': 'Loading…',
    'settings.general.help': 'Choose the interface language for this app.',
    'settings.autostart.title': 'Startup',
    'settings.autostart.enabled': 'Start Nexus when I sign in',
    'settings.autostart.help':
      'Open Nexus automatically when you sign in, so new messages and approvals reach you without launching it.',
    'settings.autostart.unsupported':
      'Automatic start isn’t available on this system. Add Nexus to your startup apps manually.',
    'settings.autostart.info': 'How to enable it manually',
    'settings.autostart.infoBody':
      'Windows: Settings → Apps → Startup. macOS: System Settings → General → Login Items. Linux: add Nexus to your desktop environment’s autostart applications.',
    'settings.companion.help': 'How the 3D agent companion looks and where it appears on screen.',
    'settings.voice.help':
      'How you talk with agents: turn-based speech or a live voice call, and what a new message does to speech that is playing.',
    'settings.agents.help':
      'Override avatar, voice, wake nickname and companion behaviour for a single agent.',
    'settings.wake.help': 'Wake an agent with a spoken word and choose what a wake does.',
    'settings.localAi.help': 'On-device models, speech, and audio device routing.',
    'settings.privacy.help':
      'Where the models you use actually run — public cloud, a private node, or on this device — and which pipeline stages stay local.',
    'settings.integrations.help':
      'Nexus apps, trusted certificates, and your LAN asset agents.',
    'settings.security.help': 'Lock the interface behind a PIN after a period of inactivity.',
    'settings.connection.help': 'The region, gateway and portal this desktop connects to.',
    'settings.developer.help':
      'Workspaces, local command skills, the audit trail and the chat cache.',

    // Notifications (moved out of the old inline block).
    'settings.notifications.suppressWhenLocked.on': 'on — locked cards show no content',
    'settings.notifications.suppressWhenLocked.off':
      'off — content is shown even while locked',

    // App lock (was fully hardcoded).
    'settings.appLock': 'App lock',
    'settings.appLock.help':
      'Lock the interface behind a PIN after a period of inactivity. The lock hides the screen only — it never blocks sign-in, 2FA, or any secure operation.',
    'settings.appLock.enable': 'Lock the app after inactivity',
    'settings.appLock.needPin': '(set a PIN first)',
    'settings.appLock.timeout': 'Lock after (minutes of inactivity)',
    'settings.appLock.minuteOne': '1 minute',
    'settings.appLock.minutes': '{count} minutes',
    'settings.appLock.replacePin': 'Replace PIN',
    'settings.appLock.setPin': 'Set a PIN ({min}–12 digits)',
    'settings.appLock.replacePinAction': 'Replace PIN',
    'settings.appLock.setPinAction': 'Set PIN',
    'settings.appLock.removePin': 'Remove PIN',
    'settings.appLock.lockNow': 'Lock now',
    'settings.appLock.armed': 'Armed · locks after {minutes} min',
    'settings.appLock.notArmed': 'Not armed',
    'settings.appLock.recovery': 'Forgot the PIN? Sign out or switch user to clear it.',

    // Companion (avatar + placement + debug).
    'settings.companion.avatar': 'Companion avatar',
    'settings.companion.avatar.help':
      'How the 3D agent companion behaves. The avatar follows your cursor while it stays in the companion window, and keeps tracking across the whole screen once the pointer leaves it.',
    'settings.companion.clickNod': 'Nod when clicked',
    'settings.companion.clickNod.help': '— play a nod gesture when you click the companion.',
    'settings.companion.clickNodGesture': 'Click nod gesture',
    'settings.companion.clickNodGesture.help':
      'Clip id from the agent’s gesture pack (e.g. nod, agree).',
    'settings.companion.gazeYaw': 'Head turn range — {deg}°',
    'settings.companion.gazeYaw.help':
      'How far the head/neck turn toward the cursor (10–60°). Raise it if tracking feels stiff as your cursor crosses the screen.',
    'settings.companion.gazePitch': 'Head tilt range — {deg}°',
    'settings.companion.gazePitch.help': 'How far the head nods up/down toward the cursor (8–40°).',
    'settings.companion.placement': 'Companion placement',
    'settings.companion.placement.help':
      'Where a newly opened companion window appears. Overlap is avoided by shifting the window until it fits, and a remembered position is re-clamped when a monitor is disconnected.',
    'settings.companion.placement.mode': 'Default position',
    'settings.companion.placement.mode.bottomRight': 'Bottom right',
    'settings.companion.placement.mode.bottomLeft': 'Bottom left',
    'settings.companion.placement.mode.topRight': 'Top right',
    'settings.companion.placement.mode.topLeft': 'Top left',
    'settings.companion.placement.mode.center': 'Center',
    'settings.companion.placement.mode.rightOfMain': 'Right of the main window',
    'settings.companion.placement.mode.rememberLast': 'Remember last position',
    'settings.companion.placement.gap': 'Edge margin — {px} px',
    'settings.companion.placement.gap.help': 'Distance kept from the screen edge.',
    'settings.companion.placement.rememberPerAgent': 'Remember a separate position per agent',
    'settings.companion.placement.rememberPerAgent.help':
      'Used by “Remember last position” and per-agent overrides.',
    'settings.companion.placement.bringMainToFront': 'Bring the main window forward',
    'settings.companion.placement.bringMainToFront.help':
      'Raise the main window whenever a companion opens automatically.',
    'settings.companion.debug': 'Companion debug',
    'settings.companion.debug.help':
      'Developer surfaces for the 3D agent companion. All off by default; a normal companion window stays clean.',
    'settings.companion.debug.motionFeed': 'Motion feed panel',
    'settings.companion.debug.motionFeed.help':
      'Live action feed (source / status / Δ / op / detail).',
    'settings.companion.debug.gestureTest': 'Gesture tester',
    'settings.companion.debug.gestureTest.help': 'Play any loaded clip, or run all one-shots.',
    'settings.companion.debug.statusMotions': 'Status motions editor',
    'settings.companion.debug.statusMotions.help':
      'Clips cycled while the agent is thinking / writing.',
    'settings.companion.debug.sceneMode': 'Walkable scene',
    'settings.companion.debug.sceneMode.help':
      'Ground grid + room bounds so walk / approach is visible.',
    'settings.companion.debug.forceHint':
      'You can also force all of these on with ?companionDebug=1 in the companion window URL.',

    // Agents (new section).
    'settings.agents': 'Agents',
    'settings.agents.shared': 'shared',
    'settings.agents.empty': 'No agents are available yet. Sign in and add an agent first.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Default (the agent’s own)',
    'settings.agents.placement': 'Companion position',
    'settings.agents.placement.inherit': 'Use default ({mode})',
    'settings.agents.wakeAliases': 'Wake nicknames',
    'settings.agents.wakeAliases.help':
      'Extra phrases that wake this agent, in addition to its name.',
    'settings.agents.ttsModel': 'Reply voice model',
    'settings.agents.ttsVoice': 'Reply voice',
    'settings.agents.tts.inherit': 'Use default',
    'settings.agents.ttsVoice.default': 'Default voice',
    'settings.agents.ttsVoice.none': 'No voices',
    'settings.agents.tts.save': 'Save voice',
    'settings.agents.tts.clear': 'Clear voice',
    'settings.agents.tts.effective': 'Effective: {model} · {voice}',
    'settings.agents.tts.failed': 'Could not save the voice.',
    'settings.agents.openCompanion': 'Open this agent’s companion on new messages',

    // Connection + local GPU runner.
    'settings.connection': 'Connection',
    'settings.connection.region': 'Region node',
    'settings.connection.gateway': 'Gateway (optional — defaults to region)',
    'settings.connection.gateway.placeholder': 'same as region node',
    'settings.connection.portal': 'Portal (optional — for redirects)',
    'settings.connection.portal.placeholder': 'region may advertise its own',
    'settings.connection.customCa': 'Custom CA (PEM, for local/self-signed region nodes)',
    'settings.connection.save': 'Save connection',
    'settings.connection.saving': 'Saving…',
    'settings.connection.saved': 'Saved',
    'settings.connection.runner': 'Local GPU runner (BYOK)',
    'settings.connection.runner.help':
      'Expose this machine’s local model server to your agents. The runner serves a loopback TLS proxy registered with the region as a BYOK edge_gpu_sidecar provider, so your agents can use your own GPU without buying cloud tokens.',
    'settings.connection.runner.enabled': 'Run the local runner while signed in',
    'settings.connection.runner.name': 'Label in the model picker',
    'settings.connection.runner.upstream': 'Upstream local server (OpenAI-compatible)',
    'settings.connection.runner.scope': 'Scope',
    'settings.connection.runner.scope.user': 'user (private)',
    'settings.connection.runner.scope.org': 'org (shared with members)',
    'settings.connection.runner.notRunning': 'not running',
    'settings.connection.runner.registered': 'registered',
    'settings.connection.runner.registeredWith': 'registered · {id}',
    'settings.connection.runner.notRegistered': 'not registered',
    'settings.connection.runner.cert': 'loopback cert {fingerprint}… · expires {expires}',
    'settings.connection.runner.register': 'Register with region',
    'settings.connection.runner.stop': 'Stop',
    'settings.connection.runner.failed': 'registration failed',

    // Integrations: Nexus apps, trusted certs, LAN asset agents.
    'settings.integrations.nexusApps': 'Nexus apps',
    'settings.integrations.certificates': 'Trusted certificates',
    'settings.integrations.lanAgents': 'LAN asset agents',
    'settings.integrations.lanAgents.help':
      'Asset nodes announce themselves on the local network over mDNS (_anx._tcp). When enabled, the desktop prefers the direct LAN/intranet path to your own asset agents instead of routing through the region. Peers from another region are never trusted.',
    'settings.integrations.lanAgents.prefer': 'Prefer the local path to my asset agents',
    'settings.integrations.lanAgents.hostsRooms': 'hosts rooms',
    'settings.integrations.lanAgents.none': 'No matching asset agents found on this network.',
    'settings.integrations.lanAgents.scan': 'Scan now',
    'settings.integrations.lanAgents.scanning': 'Scanning…',
    'settings.integrations.lanAgents.region': 'region {region}',
    'settings.integrations.lanAgents.regionForeign': 'region {region} · {count} foreign ignored',

    // Local AI (panel labels).
    'settings.localAi.models': 'Local models',
    'settings.localAi.speech': 'Local speech models',
    'settings.localAi.audio': 'Audio devices',

    // Developer: local command skills + a pointer to the moved workspace UI.
    // (Workspaces + the per-agent ACL now live in Storage → Agent folders.)
    'settings.workspaces': 'Agent workspaces',
    'settings.workspaces.help':
      'Directories an agent may read or write. Enforced in the main process — paths outside the granted roots (including symlink escapes) are refused. Now managed in Storage → Agent folders, with per-agent access.',
    'settings.workspaces.remove': 'Remove',
    'settings.workspaces.empty': 'No workspaces yet.',
    'settings.workspaces.add': 'Add',
    'settings.commands': 'Local command skills',
    'settings.commands.help':
      'Per-OS commands the agent may run, exposed as client tools. The CPU + GPU load skill ships by default (read-only).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Waking & popping up',
    'settings.companion.wake.help': 'When a companion opens on its own. The controls live where the behaviour does — wake words decide the spoken trigger, and Notifications decides new-message behaviour.',
    'settings.companion.wake.onWake': 'Wake words',
    'settings.companion.wake.onWake.help': 'Which phrase wakes which agent.',
    'settings.companion.wake.openWake': 'Configure wake words',
    'settings.companion.wake.onMessage': 'On a new message',
    'settings.companion.wake.onMessage.help': 'Whether a companion pops up when its agent messages you while the chat is in the background.',
    'settings.companion.wake.openNotifications': 'Configure notifications',
    'settings.companion.camera':
      "Camera framing",
    'settings.companion.camera.help':
      "How the companion is framed on screen: a close face shot, head and shoulders, the whole body, or your own camera numbers.",
    'settings.companion.camera.face':
      "Face close-up",
    'settings.companion.camera.bust':
      "Head and shoulders",
    'settings.companion.camera.fullBody':
      "Full body",
    'settings.companion.camera.custom':
      "Custom",
    'settings.companion.camera.distance':
      "Distance ({m} m)",
    'settings.companion.camera.distance.help':
      "How far the camera sits from the avatar.",
    'settings.companion.camera.height':
      "Height ({m} m)",
    'settings.companion.camera.height.help':
      "How high the camera sits above the ground.",
    'settings.companion.camera.pitch':
      "Tilt down ({deg}°)",
    'settings.companion.camera.pitch.help':
      "How far the camera looks down toward the avatar.",
    'settings.companion.camera.fov':
      "Field of view ({deg}°)",
    'settings.companion.camera.fov.help':
      "Vertical lens angle — wider fits more of the room.",
    'settings.companion.defaultVrm': 'Default avatar model',
    'settings.companion.defaultVrm.help': 'The VRM model every agent without one of its own renders with.',
    'settings.companion.defaultVrm.none': 'None (use the agent’s own)',
    'settings.companion.defaultVrm.empty': 'No local avatar models yet.',
    'settings.companion.defaultVrm.openLibrary': 'Manage avatars',
    'settings.companion.size': 'Companion window size',
    'settings.companion.size.help': 'How big a newly opened companion window is. Applies to the next open.',
    'settings.companion.size.compact': 'Compact',
    'settings.companion.size.standard': 'Standard',
    'settings.companion.size.large': 'Large',
    'settings.companion.size.custom': 'Custom…',
    'settings.companion.size.width': 'Width (px)',
    'settings.companion.size.height': 'Height (px)',
    'settings.companion.size.preview': 'Opens at {w} × {h} px.',
    'settings.companion.tts': 'Reply voice (app default)',
    'settings.companion.tts.help': 'The text-to-speech model and voice used by any agent that has no voice of its own.',
    'settings.companion.tts.enabled': 'Speak replies with the app default voice',
    'settings.companion.tts.enabled.help': '— when an agent has no voice of its own, use the model and voice below.',
    'settings.companion.tts.chunking': 'Speech chunking',
    'settings.companion.tts.chunking.help':
      'Speak long replies in chunks as they stream, instead of waiting for the whole reply and one long audio file.',
    'settings.companion.tts.chunking.enabled': 'Chunk long replies',
    'settings.companion.tts.chunking.enabled.help':
      'Cut the reply into paragraphs/sentences and speak each as soon as it is ready.',
    'settings.companion.tts.chunking.parallel': 'Synthesize the next chunk while the current one plays',
    'settings.companion.tts.chunking.parallel.help':
      'Removes the pause between chunks; uses more concurrent TTS work.',
    'settings.companion.tts.chunking.minChars': 'Minimum chunk length (characters)',
    'settings.companion.tts.chunking.minChars.help':
      'Longer chunks mean fewer, larger TTS jobs; shorter chunks start sooner.',
    'settings.companion.tts.chunking.highlight': 'Highlight spoken chunks in the chat',
    'settings.companion.tts.chunking.highlight.help':
      'Show a progress strip under the message as chunks are queued, played, and finished.',
    'settings.companion.tts.signIn': 'Sign in to load the voices your subscription includes.',
    'settings.tts.model': 'Voice model',
    'settings.tts.model.help': 'Only models your subscription entitles are listed.',
    'settings.tts.model.none': 'None',
    'settings.tts.voice': 'Voice',
    'settings.tts.voice.help': 'The voice, preset, or reference id used for this model.',
    'settings.tts.voice.default': 'Model default',
    'settings.tts.voice.none': 'No voices',
    'settings.tts.voice.custom': '{id} (custom)',
    'settings.tts.voice.unavailable': 'Voice list unavailable.',
    'settings.tts.cap.voiceSample': 'Voice sample',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Multilingual',
    'settings.tts.cap.referenceId': 'Reference id',
    'settings.tts.cap.namedVoices': 'Named voices',
    'settings.tts.test': 'Test voice',
    'settings.tts.testing': 'Testing…',
    'settings.tts.test.help': 'Speaks a short sample with this model and voice.',
    'settings.tts.testFailed': 'Could not play the test.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Voice sample (WAV)',
    'settings.tts.sample.help': 'Clone this voice from a short WAV clip (models that support it).',
    'settings.tts.sample.attached': 'Sample attached · {key}',
    'settings.tts.sample.none': 'No sample attached.',
    'settings.tts.sample.clear': 'Remove sample',
    'settings.tts.sample.transcript': 'Sample transcript',
    'settings.tts.sample.transcript.help': 'Optional: what the clip says, improves cloning.',
    'settings.tts.sample.uploading': 'Uploading sample…',
    'settings.tts.sample.failed': 'Could not upload the sample.',
    'settings.agents.avatar.fallback': 'Unset uses the default avatar model.',

    // Voice modes (Phase 2): turn-based speech vs live call + interruption.
    'settings.voice.mode': 'Voice mode',
    'settings.voice.mode.help':
      'Turn-based speech transcribes what you say, replies with text, and can read the reply aloud. A live voice call keeps a continuous audio connection so you can talk and interrupt naturally.',
    'settings.voice.mode.turns': 'Turn-based speech (speech-to-text + text-to-speech)',
    'settings.voice.mode.realtime': 'Live voice call (WebRTC)',
    'settings.voice.interrupt': 'When I send a message',
    'settings.voice.interrupt.help':
      'What happens to speech that is still playing or queued when you send a new message.',
    'settings.voice.interrupt.skip_current': 'Stop the current reply, keep the rest queued',
    'settings.voice.interrupt.clear_queue': 'Stop everything (clear the queue)',
    'settings.voice.interrupt.off': 'Let speech finish',
    'settings.voice.autoSpeak': 'Speak agent replies aloud',
    'settings.voice.autoSpeak.help':
      'Shares the chat composer’s “Auto voice” toggle: while on, replies are spoken as they arrive and the agent is told to keep them short and spoken-friendly.',

    // Privacy dashboard (Phase 4).
    'settings.privacy.pipeline': 'Your voice and chat pipeline',
    'settings.privacy.pipeline.help':
      'Where each configured stage runs. “On-device” means the work never leaves this computer; “Region” is your ANX node; “Public cloud” is a third-party provider.',
    'settings.privacy.stage.llm': 'Chat model (LLM)',
    'settings.privacy.stage.stt': 'Speech-to-text (STT)',
    'settings.privacy.stage.tts': 'Text-to-speech (TTS)',
    'settings.privacy.stage.wake': 'Wake word',
    'settings.privacy.stage.unset': 'Not configured',
    'settings.privacy.where.onDevice': 'On-device',
    'settings.privacy.where.region': 'Region (private)',
    'settings.privacy.where.publicCloud': 'Public cloud',
    'settings.privacy.where.unknown': 'Unknown',
    'settings.privacy.catalog': 'Models available in chats',
    'settings.privacy.catalog.help':
      'How the models your subscription entitles you to are hosted. Private and edge routes may point at the same hardware; you see “private” for your own node and “edge” for someone else’s.',
    'settings.privacy.catalog.empty': 'No models available yet.',
    'settings.privacy.badge.public_cloud': 'Public cloud',
    'settings.privacy.badge.managed_cloud': 'Managed cloud',
    'settings.privacy.badge.private_cloud': 'Private / self-hosted',
    'settings.privacy.badge.edge_processing': 'Edge / on-device',
    'settings.privacy.badge.no_logging': 'No logging',
    'settings.privacy.badge.no_training': 'No training',
    'settings.privacy.badge.no_moderation': 'No moderation',
    'settings.privacy.badge.uncensored': 'Uncensored',
    'settings.privacy.badge.self_hosted': 'Self-hosted',
    'settings.privacy.badge.cloud': 'Cloud',
  },

  de: {
    'settings.nav.general': 'Allgemein',
    'settings.nav.notifications': 'Benachrichtigungen',
    'settings.nav.companion': 'Companion',
    'settings.nav.agents': 'Agenten',
    'settings.nav.wake': 'Weckwörter',
    'settings.nav.localAi': 'Lokale KI',
    'settings.nav.integrations': 'Integrationen',
    'settings.nav.security': 'Sicherheit',
    'settings.nav.connection': 'Verbindung',
    'settings.nav.developer': 'Entwickler',
    'settings.loading': 'Wird geladen…',
    'settings.general.help': 'Wählen Sie die Oberflächensprache für diese App.',
    'settings.autostart.title': 'Autostart',
    'settings.autostart.enabled': 'Nexus bei der Anmeldung starten',
    'settings.autostart.help':
      'Nexus beim Anmelden automatisch öffnen, damit neue Nachrichten und Freigaben dich ohne Start erreichen.',
    'settings.autostart.unsupported':
      'Automatischer Start ist auf diesem System nicht verfügbar. Füge Nexus manuell zu deinen Start-Apps hinzu.',
    'settings.autostart.info': 'Manuell aktivieren',
    'settings.autostart.infoBody':
      'Windows: Einstellungen → Apps → Autostart. macOS: Systemeinstellungen → Allgemein → Anmeldeobjekte. Linux: Nexus zu den Autostart-Anwendungen deiner Desktop-Umgebung hinzufügen.',
    'settings.companion.help':
      'Wie der 3D-Begleiter aussieht und wo er auf dem Bildschirm erscheint.',
    'settings.agents.help':
      'Avatar, Stimme, Wecknamen und Companion-Verhalten für einen einzelnen Agenten überschreiben.',
    'settings.wake.help':
      'Wecken Sie einen Agenten mit einem gesprochenen Wort und legen Sie fest, was ein Wecken auslöst.',
    'settings.localAi.help': 'Modelle auf dem Gerät, Sprache und Audioausgabe.',
    'settings.integrations.help':
      'Nexus-Apps, vertrauenswürdige Zertifikate und Ihre LAN-Asset-Agenten.',
    'settings.security.help':
      'Sperren Sie die Oberfläche nach einer Zeit der Inaktivität mit einer PIN.',
    'settings.connection.help':
      'Die Region, das Gateway und das Portal, mit denen dieser Desktop verbunden ist.',
    'settings.developer.help':
      'Arbeitsbereiche, lokale Befehlsfähigkeiten, das Audit-Protokoll und der Chat-Cache.',

    'settings.notifications.suppressWhenLocked.on':
      'an — gesperrte Karten zeigen keinen Inhalt',
    'settings.notifications.suppressWhenLocked.off':
      'aus — Inhalt wird auch im gesperrten Zustand angezeigt',

    'settings.appLock': 'App-Sperre',
    'settings.appLock.help':
      'Sperren Sie die Oberfläche nach einer Zeit der Inaktivität mit einer PIN. Die Sperre blendet nur den Bildschirm aus — sie blockiert niemals Anmeldung, 2FA oder einen sicheren Vorgang.',
    'settings.appLock.enable': 'App nach Inaktivität sperren',
    'settings.appLock.needPin': '(zuerst eine PIN festlegen)',
    'settings.appLock.timeout': 'Sperren nach (Minuten Inaktivität)',
    'settings.appLock.minuteOne': '1 Minute',
    'settings.appLock.minutes': '{count} Minuten',
    'settings.appLock.replacePin': 'PIN ändern',
    'settings.appLock.setPin': 'PIN festlegen ({min}–12 Ziffern)',
    'settings.appLock.replacePinAction': 'PIN ändern',
    'settings.appLock.setPinAction': 'PIN festlegen',
    'settings.appLock.removePin': 'PIN entfernen',
    'settings.appLock.lockNow': 'Jetzt sperren',
    'settings.appLock.armed': 'Aktiv · sperrt nach {minutes} Min.',
    'settings.appLock.notArmed': 'Nicht aktiv',
    'settings.appLock.recovery': 'PIN vergessen? Melden Sie sich ab oder wechseln Sie den Benutzer.',

    'settings.companion.avatar': 'Companion-Avatar',
    'settings.companion.avatar.help':
      'Wie sich der 3D-Begleiter verhält. Der Avatar folgt Ihrem Cursor, solange er im Companion-Fenster bleibt, und verfolgt ihn im gesamten Bildschirm, sobald der Zeiger dieses verlässt.',
    'settings.companion.clickNod': 'Beim Klicken nicken',
    'settings.companion.clickNod.help':
      '— spielt beim Klicken auf den Begleiter eine Nick-Geste ab.',
    'settings.companion.clickNodGesture': 'Nick-Geste beim Klicken',
    'settings.companion.clickNodGesture.help':
      'Clip-ID aus dem Gestenpaket des Agenten (z. B. nod, agree).',
    'settings.companion.gazeYaw': 'Kopfdrehung — {deg}°',
    'settings.companion.gazeYaw.help':
      'Wie weit Kopf/Hals sich zum Cursor drehen (10–60°). Erhöhen Sie den Wert, wenn die Verfolgung beim Überqueren des Bildschirms steif wirkt.',
    'settings.companion.gazePitch': 'Kopfneigung — {deg}°',
    'settings.companion.gazePitch.help':
      'Wie weit der Kopf zum Cursor nach oben/unten nickt (8–40°).',
    'settings.companion.placement': 'Companion-Platzierung',
    'settings.companion.placement.help':
      'Wo ein neu geöffnetes Companion-Fenster erscheint. Überlappungen werden vermieden, indem das Fenster verschoben wird, bis es passt; eine gemerkte Position wird neu begrenzt, wenn ein Monitor getrennt wird.',
    'settings.companion.placement.mode': 'Standardposition',
    'settings.companion.placement.mode.bottomRight': 'Unten rechts',
    'settings.companion.placement.mode.bottomLeft': 'Unten links',
    'settings.companion.placement.mode.topRight': 'Oben rechts',
    'settings.companion.placement.mode.topLeft': 'Oben links',
    'settings.companion.placement.mode.center': 'Mitte',
    'settings.companion.placement.mode.rightOfMain': 'Rechts vom Hauptfenster',
    'settings.companion.placement.mode.rememberLast': 'Letzte Position merken',
    'settings.companion.placement.gap': 'Randabstand — {px} px',
    'settings.companion.placement.gap.help': 'Abstand zum Bildschirmrand.',
    'settings.companion.placement.rememberPerAgent': 'Eine eigene Position je Agent merken',
    'settings.companion.placement.rememberPerAgent.help':
      'Wird von „Letzte Position merken“ und den Agenten-Überschreibungen verwendet.',
    'settings.companion.placement.bringMainToFront': 'Hauptfenster in den Vordergrund holen',
    'settings.companion.placement.bringMainToFront.help':
      'Holt das Hauptfenster nach vorn, wenn ein Companion automatisch geöffnet wird.',
    'settings.companion.debug': 'Companion-Debug',
    'settings.companion.debug.help':
      'Entwickler-Oberflächen für den 3D-Begleiter. Standardmäßig alle aus; ein normales Companion-Fenster bleibt sauber.',
    'settings.companion.debug.motionFeed': 'Motion-Feed-Panel',
    'settings.companion.debug.motionFeed.help':
      'Live-Aktionsfeed (Quelle / Status / Δ / Op / Detail).',
    'settings.companion.debug.gestureTest': 'Gesten-Tester',
    'settings.companion.debug.gestureTest.help':
      'Beliebigen geladenen Clip abspielen oder alle One-Shots ausführen.',
    'settings.companion.debug.statusMotions': 'Status-Motion-Editor',
    'settings.companion.debug.statusMotions.help':
      'Clips, die zyklisch laufen, während der Agent denkt / schreibt.',
    'settings.companion.debug.sceneMode': 'Begehbare Szene',
    'settings.companion.debug.sceneMode.help':
      'Bodengitter + Raumgrenzen, damit Gehen / Annähern sichtbar wird.',
    'settings.companion.debug.forceHint':
      'Sie können all dies auch mit ?companionDebug=1 in der URL des Companion-Fensters erzwingen.',

    'settings.agents': 'Agenten',
    'settings.agents.shared': 'geteilt',
    'settings.agents.empty':
      'Noch keine Agenten verfügbar. Melden Sie sich an und fügen Sie zuerst einen Agenten hinzu.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Standard (der des Agenten)',
    'settings.agents.placement': 'Companion-Position',
    'settings.agents.placement.inherit': 'Standard verwenden ({mode})',
    'settings.agents.wakeAliases': 'Wecknamen',
    'settings.agents.wakeAliases.help':
      'Zusätzliche Phrasen, die diesen Agenten wecken, zusätzlich zu seinem Namen.',
    'settings.agents.ttsModel': 'Sprachmodell für Antworten',
    'settings.agents.ttsVoice': 'Antwortstimme',
    'settings.agents.tts.inherit': 'Standard verwenden',
    'settings.agents.ttsVoice.default': 'Standardstimme',
    'settings.agents.ttsVoice.none': 'Keine Stimmen',
    'settings.agents.tts.save': 'Stimme speichern',
    'settings.agents.tts.clear': 'Stimme löschen',
    'settings.agents.tts.effective': 'Wirksam: {model} · {voice}',
    'settings.agents.tts.failed': 'Die Stimme konnte nicht gespeichert werden.',
    'settings.agents.openCompanion': 'Companion dieses Agenten bei neuen Nachrichten öffnen',

    'settings.connection': 'Verbindung',
    'settings.connection.region': 'Region-Node',
    'settings.connection.gateway': 'Gateway (optional — Standard: Region)',
    'settings.connection.gateway.placeholder': 'wie Region-Node',
    'settings.connection.portal': 'Portal (optional — für Weiterleitungen)',
    'settings.connection.portal.placeholder': 'die Region kann ihr eigenes angeben',
    'settings.connection.customCa':
      'Benutzerdefinierte CA (PEM, für lokale/selbstsignierte Region-Nodes)',
    'settings.connection.save': 'Verbindung speichern',
    'settings.connection.saving': 'Wird gespeichert…',
    'settings.connection.saved': 'Gespeichert',
    'settings.connection.runner': 'Lokaler GPU-Runner (BYOK)',
    'settings.connection.runner.help':
      'Stellen Sie den lokalen Modellserver dieses Rechners Ihren Agenten zur Verfügung. Der Runner betreibt einen Loopback-TLS-Proxy, der bei der Region als BYOK-Provider edge_gpu_sidecar registriert wird, sodass Ihre Agenten Ihre eigene GPU ohne Cloud-Tokens nutzen können.',
    'settings.connection.runner.enabled': 'Lokalen Runner ausführen, solange angemeldet',
    'settings.connection.runner.name': 'Bezeichnung in der Modellauswahl',
    'settings.connection.runner.upstream': 'Vorgeschalteter lokaler Server (OpenAI-kompatibel)',
    'settings.connection.runner.scope': 'Umfang',
    'settings.connection.runner.scope.user': 'user (privat)',
    'settings.connection.runner.scope.org': 'org (mit Mitgliedern geteilt)',
    'settings.connection.runner.notRunning': 'läuft nicht',
    'settings.connection.runner.registered': 'registriert',
    'settings.connection.runner.registeredWith': 'registriert · {id}',
    'settings.connection.runner.notRegistered': 'nicht registriert',
    'settings.connection.runner.cert':
      'Loopback-Zertifikat {fingerprint}… · läuft ab am {expires}',
    'settings.connection.runner.register': 'Bei der Region registrieren',
    'settings.connection.runner.stop': 'Stoppen',
    'settings.connection.runner.failed': 'Registrierung fehlgeschlagen',

    'settings.integrations.nexusApps': 'Nexus-Apps',
    'settings.integrations.certificates': 'Vertrauenswürdige Zertifikate',
    'settings.integrations.lanAgents': 'LAN-Asset-Agenten',
    'settings.integrations.lanAgents.help':
      'Asset-Nodes melden sich im lokalen Netzwerk über mDNS (_anx._tcp). Wenn aktiviert, bevorzugt der Desktop den direkten LAN/Intranet-Pfad zu Ihren eigenen Asset-Agenten statt über die Region zu leiten. Peers aus einer anderen Region werden nie vertraut.',
    'settings.integrations.lanAgents.prefer': 'Lokalen Pfad zu meinen Asset-Agenten bevorzugen',
    'settings.integrations.lanAgents.hostsRooms': 'hostet Räume',
    'settings.integrations.lanAgents.none':
      'Keine passenden Asset-Agenten in diesem Netzwerk gefunden.',
    'settings.integrations.lanAgents.scan': 'Jetzt scannen',
    'settings.integrations.lanAgents.scanning': 'Wird gescannt…',
    'settings.integrations.lanAgents.region': 'Region {region}',
    'settings.integrations.lanAgents.regionForeign':
      'Region {region} · {count} fremde ignoriert',

    'settings.localAi.models': 'Lokale Modelle',
    'settings.localAi.speech': 'Lokale Sprachmodelle',
    'settings.localAi.audio': 'Audiogeräte',

    'settings.workspaces': 'Agent-Arbeitsbereiche',
    'settings.workspaces.help':
      'Verzeichnisse, die der Agent lesen oder schreiben darf. Wird im Hauptprozess erzwungen — Pfade außerhalb dieser Wurzeln (einschließlich Symlink-Ausbrüche) werden abgelehnt.',
    'settings.workspaces.remove': 'Entfernen',
    'settings.workspaces.empty': 'Noch keine Arbeitsbereiche.',
    'settings.workspaces.add': 'Hinzufügen',
    'settings.commands': 'Lokale Befehlsfähigkeiten',
    'settings.commands.help':
      'Betriebssystemspezifische Befehle, die der Agent ausführen darf, bereitgestellt als Client-Tools. Die CPU- + GPU-Last-Fähigkeit ist standardmäßig enthalten (schreibgeschützt).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Wecken & automatisches Öffnen',
    'settings.companion.wake.help': 'Wann ein Begleiter von selbst erscheint. Die Steuerelemente liegen dort, wo das Verhalten hingehört — Weckwörter bestimmen den gesprochenen Auslöser, und Benachrichtigungen bestimmen das Verhalten bei neuen Nachrichten.',
    'settings.companion.wake.onWake': 'Weckwörter',
    'settings.companion.wake.onWake.help': 'Welcher Ausdruck welchen Agenten weckt.',
    'settings.companion.wake.openWake': 'Weckwörter konfigurieren',
    'settings.companion.wake.onMessage': 'Bei einer neuen Nachricht',
    'settings.companion.wake.onMessage.help': 'Ob ein Begleiter erscheint, wenn sein Agent Ihnen schreibt, während der Chat im Hintergrund ist.',
    'settings.companion.wake.openNotifications': 'Benachrichtigungen konfigurieren',
    'settings.companion.camera':
      "Kamerarahmen",
    'settings.companion.camera.help':
      "Wie der Companion im Bild sitzt: eine nahe Gesichtsaufnahme, Kopf und Schultern, der ganze Körper oder eigene Kamerawerte.",
    'settings.companion.camera.face':
      "Gesicht nah",
    'settings.companion.camera.bust':
      "Kopf und Schultern",
    'settings.companion.camera.fullBody':
      "Ganzer Körper",
    'settings.companion.camera.custom':
      "Eigene Werte",
    'settings.companion.camera.distance':
      "Abstand ({m} m)",
    'settings.companion.camera.distance.help':
      "Wie weit die Kamera vom Avatar entfernt ist.",
    'settings.companion.camera.height':
      "Höhe ({m} m)",
    'settings.companion.camera.height.help':
      "Wie hoch die Kamera über dem Boden steht.",
    'settings.companion.camera.pitch':
      "Neigung nach unten ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Wie weit die Kamera zum Avatar hinunterblickt.",
    'settings.companion.camera.fov':
      "Sichtfeld ({deg}°)",
    'settings.companion.camera.fov.help':
      "Vertikaler Objektivwinkel — weiter zeigt mehr vom Raum.",
    'settings.companion.defaultVrm': 'Standard-Avatar-Modell',
    'settings.companion.defaultVrm.help': 'Das VRM-Modell, mit dem jeder Agent ohne eigenes Modell dargestellt wird.',
    'settings.companion.defaultVrm.none': 'Keines (eigenes des Agenten verwenden)',
    'settings.companion.defaultVrm.empty': 'Noch keine lokalen Avatar-Modelle.',
    'settings.companion.defaultVrm.openLibrary': 'Avatare verwalten',
    'settings.companion.size': 'Größe des Begleiterfensters',
    'settings.companion.size.help': 'Wie groß ein neu geöffnetes Begleiterfenster ist. Gilt für das nächste Öffnen.',
    'settings.companion.size.compact': 'Kompakt',
    'settings.companion.size.standard': 'Standard',
    'settings.companion.size.large': 'Groß',
    'settings.companion.size.custom': 'Benutzerdefiniert…',
    'settings.companion.size.width': 'Breite (px)',
    'settings.companion.size.height': 'Höhe (px)',
    'settings.companion.size.preview': 'Öffnet mit {w} × {h} px.',
    'settings.companion.tts': 'Antwortstimme (App-Standard)',
    'settings.companion.tts.help': 'Das Text-zu-Sprache-Modell und die Stimme, die jeder Agent ohne eigene Stimme verwendet.',
    'settings.companion.tts.enabled': 'Antworten mit der App-Standardstimme sprechen',
    'settings.companion.tts.enabled.help': '— wenn ein Agent keine eigene Stimme hat, das unten gewählte Modell und die Stimme verwenden.',
    'settings.companion.tts.chunking': 'Sprach-Chunking',
    'settings.companion.tts.chunking.help':
      'Lange Antworten in Abschnitten sprechen, während sie streamen, statt auf die ganze Antwort und eine lange Audiodatei zu warten.',
    'settings.companion.tts.chunking.enabled': 'Lange Antworten aufteilen',
    'settings.companion.tts.chunking.enabled.help':
      'Die Antwort in Absätze/Sätze teilen und jeden sprechen, sobald er fertig ist.',
    'settings.companion.tts.chunking.parallel': 'Nächsten Abschnitt synthetisieren, während der aktuelle läuft',
    'settings.companion.tts.chunking.parallel.help':
      'Entfernt die Pause zwischen den Abschnitten; nutzt mehr parallele TTS-Arbeit.',
    'settings.companion.tts.chunking.minChars': 'Minimale Abschnittslänge (Zeichen)',
    'settings.companion.tts.chunking.minChars.help':
      'Längere Abschnitte bedeuten weniger, größere TTS-Jobs; kürzere starten früher.',
    'settings.companion.tts.chunking.highlight': 'Gesprochene Abschnitte im Chat hervorheben',
    'settings.companion.tts.chunking.highlight.help':
      'Zeigt einen Fortschrittsbalken unter der Nachricht, während Abschnitte eingereiht, gespielt und beendet werden.',
    'settings.companion.tts.signIn': 'Melden Sie sich an, um die in Ihrem Abonnement enthaltenen Stimmen zu laden.',
    'settings.tts.model': 'Stimmmodell',
    'settings.tts.model.help': 'Es werden nur Modelle angezeigt, die Ihr Abonnement umfasst.',
    'settings.tts.model.none': 'Keines',
    'settings.tts.voice': 'Stimme',
    'settings.tts.voice.help': 'Die Stimme, Voreinstellung oder Referenz-ID für dieses Modell.',
    'settings.tts.voice.default': 'Modellstandard',
    'settings.tts.voice.none': 'Keine Stimmen',
    'settings.tts.voice.custom': '{id} (benutzerdefiniert)',
    'settings.tts.voice.unavailable': 'Stimmenliste nicht verfügbar.',
    'settings.tts.cap.voiceSample': 'Stimmprobe',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Mehrsprachig',
    'settings.tts.cap.referenceId': 'Referenz-ID',
    'settings.tts.cap.namedVoices': 'Benannte Stimmen',
    'settings.tts.test': 'Stimme testen',
    'settings.tts.testing': 'Wird getestet…',
    'settings.tts.test.help': 'Spricht eine kurze Probe mit diesem Modell und dieser Stimme.',
    'settings.tts.testFailed': 'Test konnte nicht abgespielt werden.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Stimmprobe (WAV)',
    'settings.tts.sample.help': 'Diese Stimme aus einem kurzen WAV-Ausschnitt klonen (Modelle, die das unterstützen).',
    'settings.tts.sample.attached': 'Probe angehängt · {key}',
    'settings.tts.sample.none': 'Keine Probe angehängt.',
    'settings.tts.sample.clear': 'Probe entfernen',
    'settings.tts.sample.transcript': 'Transkript der Probe',
    'settings.tts.sample.transcript.help': 'Optional: was der Ausschnitt sagt, verbessert das Klonen.',
    'settings.tts.sample.uploading': 'Probe wird hochgeladen…',
    'settings.tts.sample.failed': 'Probe konnte nicht hochgeladen werden.',
    'settings.agents.avatar.fallback': 'Ohne Auswahl wird das Standard-Avatar-Modell verwendet.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Sprache',
    'settings.nav.voiceUsage': 'Sprachnutzung',
    'settings.voiceUsage.help':
      'Welche Sprachmodelle diese App verwendet hat, ob sie auf diesem Gerät oder in der Cloud liefen und was sie gekostet haben.',
    'settings.voiceUsage.title': 'Sprachnutzung',
    'settings.voiceUsage.summary.calls': '{count} Aufrufe',
    'settings.voiceUsage.summary.cost': 'Kosten',
    'settings.voiceUsage.filter.kind': 'Typ',
    'settings.voiceUsage.filter.location': 'Wo',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'Alle',
    'settings.voiceUsage.kind.stt': 'Sprache-zu-Text',
    'settings.voiceUsage.kind.tts': 'Text-zu-Sprache',
    'settings.voiceUsage.location.local': 'Auf dem Gerät',
    'settings.voiceUsage.location.cloud': 'Cloud',
    'settings.voiceUsage.col.time': 'Zeit',
    'settings.voiceUsage.col.kind': 'Typ',
    'settings.voiceUsage.col.model': 'Modell',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Abo',
    'settings.voiceUsage.col.duration': 'Dauer',
    'settings.voiceUsage.col.generation': 'Erzeugung',
    'settings.voiceUsage.col.playback': 'Wiedergabe',
    'settings.voiceUsage.col.cost': 'Kosten',
    'settings.voiceUsage.col.status': 'Status',
    'settings.voiceUsage.empty':
      'Noch keine Sprachaufrufe aufgezeichnet. Diktiere, wecke einen Agenten oder lass ihn sprechen, um sie hier zu sehen.',
    'settings.voiceUsage.clear': 'Verlauf löschen',
    'settings.voiceUsage.clearConfirm': 'Den Sprachnutzungsverlauf löschen?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Fehlgeschlagen',
    'settings.voiceUsage.status.cancelled': 'Abgebrochen',
    'settings.voiceUsage.status.live': 'Live',
    'settings.voiceUsage.unknownAgent': 'Kein Agent',
    'settings.voiceUsage.note':
      'Nur auf diesem Gerät aufgezeichnet. Cloud-Kosten sind der von der Region abgerechnete Betrag; Aufrufe auf dem Gerät sind kostenlos.',
    'settings.nav.privacy': 'Datenschutz',
    'settings.voice.help': 'Wie du mit Agenten sprichst: turnusmäßige Sprache oder ein Live-Anruf, und was eine neue Nachricht mit laufender Sprachausgabe macht.',
    'settings.voice.mode': 'Sprachmodus',
    'settings.voice.mode.help': 'Turnusmäßige Sprache wandelt dein Gesagtes in Text um, antwortet mit Text und kann die Antwort vorlesen. Ein Live-Anruf hält eine durchgehende Audioverbindung, sodass du natürlich sprechen und unterbrechen kannst.',
    'settings.voice.mode.turns': 'Turnusmäßige Sprache (Speech-to-Text + Text-to-Speech)',
    'settings.voice.mode.realtime': 'Live-Sprachanruf (WebRTC)',
    'settings.voice.interrupt': 'Wenn ich eine Nachricht sende',
    'settings.voice.interrupt.help': 'Was mit Sprache passiert, die noch läuft oder in der Warteschlange steht, wenn du eine neue Nachricht sendest.',
    'settings.voice.interrupt.skip_current': 'Aktuelle Antwort stoppen, Rest in der Warteschlange lassen',
    'settings.voice.interrupt.clear_queue': 'Alles stoppen (Warteschlange leeren)',
    'settings.voice.interrupt.off': 'Sprache zu Ende laufen lassen',
    'settings.voice.autoSpeak': 'Agentenantworten laut vorlesen',
    'settings.voice.autoSpeak.help': 'Teilt den „Auto-Stimme“-Schalter des Chat-Eingabefelds: solange an, werden Antworten beim Eintreffen vorgelesen und der Agent wird gebeten, sie kurz und sprechfreundlich zu halten.',
    'settings.privacy.pipeline': 'Deine Sprach- und Chat-Pipeline',
    'settings.privacy.pipeline.help': 'Wo jede konfigurierte Stufe läuft. „Auf dem Gerät“ heißt, die Arbeit verlässt diesen Computer nie; „Region“ ist dein ANX-Knoten; „Öffentliche Cloud“ ist ein Drittanbieter.',
    'settings.privacy.stage.llm': 'Chat-Modell (LLM)',
    'settings.privacy.stage.stt': 'Sprache-zu-Text (STT)',
    'settings.privacy.stage.tts': 'Text-zu-Sprache (TTS)',
    'settings.privacy.stage.wake': 'Aufweckwort',
    'settings.privacy.stage.unset': 'Nicht konfiguriert',
    'settings.privacy.where.onDevice': 'Auf dem Gerät',
    'settings.privacy.where.region': 'Region (privat)',
    'settings.privacy.where.publicCloud': 'Öffentliche Cloud',
    'settings.privacy.where.unknown': 'Unbekannt',
    'settings.privacy.catalog': 'In Chats verfügbare Modelle',
    'settings.privacy.catalog.help': 'Wie die Modelle, auf die dein Abo Anspruch gibt, gehostet werden. Private und Edge-Routen können auf dieselbe Hardware zeigen; du siehst „privat“ für deinen eigenen Knoten und „edge“ für einen fremden.',
    'settings.privacy.catalog.empty': 'Noch keine Modelle verfügbar.',
    'settings.privacy.badge.public_cloud': 'Öffentliche Cloud',
    'settings.privacy.badge.managed_cloud': 'Verwaltete Cloud',
    'settings.privacy.badge.private_cloud': 'Privat / selbst gehostet',
    'settings.privacy.badge.edge_processing': 'Edge / auf dem Gerät',
    'settings.privacy.badge.no_logging': 'Keine Protokollierung',
    'settings.privacy.badge.no_training': 'Kein Training',
    'settings.privacy.badge.no_moderation': 'Keine Moderation',
    'settings.privacy.badge.uncensored': 'Unzensiert',
    'settings.privacy.badge.self_hosted': 'Selbst gehostet',
    'settings.privacy.badge.cloud': 'Cloud',
    'settings.privacy.help': 'Wo die von dir genutzten Modelle tatsächlich laufen – öffentliche Cloud, ein privater Knoten oder auf diesem Gerät – und welche Pipeline-Stufen lokal bleiben.',
  },

  es: {
    'settings.nav.general': 'General',
    'settings.nav.notifications': 'Notificaciones',
    'settings.nav.companion': 'Compañero',
    'settings.nav.agents': 'Agentes',
    'settings.nav.wake': 'Palabras de activación',
    'settings.nav.localAi': 'IA local',
    'settings.nav.integrations': 'Integraciones',
    'settings.nav.security': 'Seguridad',
    'settings.nav.connection': 'Conexión',
    'settings.nav.developer': 'Desarrollador',
    'settings.loading': 'Cargando…',
    'settings.general.help': 'Elige el idioma de la interfaz de esta app.',
    'settings.autostart.title': 'Inicio automático',
    'settings.autostart.enabled': 'Iniciar Nexus al iniciar sesión',
    'settings.autostart.help':
      'Abre Nexus automáticamente al iniciar sesión para recibir mensajes y aprobaciones sin lanzarlo.',
    'settings.autostart.unsupported':
      'El inicio automático no está disponible en este sistema. Añade Nexus manualmente a tus aplicaciones de inicio.',
    'settings.autostart.info': 'Cómo activarlo manualmente',
    'settings.autostart.infoBody':
      'Windows: Configuración → Aplicaciones → Inicio. macOS: Ajustes del Sistema → General → Ítems de inicio. Linux: añade Nexus a las aplicaciones de inicio de tu entorno de escritorio.',
    'settings.companion.help':
      'Cómo se ve el compañero agente en 3D y dónde aparece en la pantalla.',
    'settings.agents.help':
      'Anula el avatar, la voz, el apodo de activación y el comportamiento del compañero para un solo agente.',
    'settings.wake.help':
      'Activa un agente con una palabra hablada y elige qué hace una activación.',
    'settings.localAi.help': 'Modelos en el dispositivo, voz y enrutado de audio.',
    'settings.integrations.help':
      'Apps de Nexus, certificados de confianza y tus agentes de activos en la LAN.',
    'settings.security.help':
      'Bloquea la interfaz con un PIN tras un periodo de inactividad.',
    'settings.connection.help': 'La región, la pasarela y el portal a los que se conecta este escritorio.',
    'settings.developer.help':
      'Espacios de trabajo, habilidades de comando locales, el registro de auditoría y la caché del chat.',

    'settings.notifications.suppressWhenLocked.on':
      'activado — las tarjetas bloqueadas no muestran contenido',
    'settings.notifications.suppressWhenLocked.off':
      'desactivado — el contenido se muestra incluso con el bloqueo',

    'settings.appLock': 'Bloqueo de la app',
    'settings.appLock.help':
      'Bloquea la interfaz con un PIN tras un periodo de inactividad. El bloqueo solo oculta la pantalla: nunca bloquea el inicio de sesión, el 2FA ni ninguna operación segura.',
    'settings.appLock.enable': 'Bloquear la app tras inactividad',
    'settings.appLock.needPin': '(establece primero un PIN)',
    'settings.appLock.timeout': 'Bloquear tras (minutos de inactividad)',
    'settings.appLock.minuteOne': '1 minuto',
    'settings.appLock.minutes': '{count} minutos',
    'settings.appLock.replacePin': 'Cambiar PIN',
    'settings.appLock.setPin': 'Establece un PIN ({min}–12 dígitos)',
    'settings.appLock.replacePinAction': 'Cambiar PIN',
    'settings.appLock.setPinAction': 'Establecer PIN',
    'settings.appLock.removePin': 'Quitar PIN',
    'settings.appLock.lockNow': 'Bloquear ahora',
    'settings.appLock.armed': 'Armado · bloquea tras {minutes} min',
    'settings.appLock.notArmed': 'Sin armar',
    'settings.appLock.recovery':
      '¿Olvidaste el PIN? Cierra la sesión o cambia de usuario para borrarlo.',

    'settings.companion.avatar': 'Avatar del compañero',
    'settings.companion.avatar.help':
      'Cómo se comporta el compañero agente en 3D. El avatar sigue tu cursor mientras permanece en la ventana del compañero y sigue rastreando por toda la pantalla cuando el puntero sale de ella.',
    'settings.companion.clickNod': 'Asentir al hacer clic',
    'settings.companion.clickNod.help':
      '— reproduce un gesto de asentimiento al hacer clic en el compañero.',
    'settings.companion.clickNodGesture': 'Gesto de asentimiento al hacer clic',
    'settings.companion.clickNodGesture.help':
      'Id de clip del paquete de gestos del agente (p. ej. nod, agree).',
    'settings.companion.gazeYaw': 'Rango de giro de cabeza — {deg}°',
    'settings.companion.gazeYaw.help':
      'Cuánto giran la cabeza y el cuello hacia el cursor (10–60°). Súbelo si el seguimiento se siente rígido cuando el cursor cruza la pantalla.',
    'settings.companion.gazePitch': 'Rango de inclinación de cabeza — {deg}°',
    'settings.companion.gazePitch.help':
      'Cuánto asiente la cabeza hacia arriba/abajo hacia el cursor (8–40°).',
    'settings.companion.placement': 'Ubicación del compañero',
    'settings.companion.placement.help':
      'Dónde aparece una ventana de compañero recién abierta. Se evita el solapamiento desplazando la ventana hasta que encaje, y una posición recordada se vuelve a ajustar cuando se desconecta un monitor.',
    'settings.companion.placement.mode': 'Posición predeterminada',
    'settings.companion.placement.mode.bottomRight': 'Abajo a la derecha',
    'settings.companion.placement.mode.bottomLeft': 'Abajo a la izquierda',
    'settings.companion.placement.mode.topRight': 'Arriba a la derecha',
    'settings.companion.placement.mode.topLeft': 'Arriba a la izquierda',
    'settings.companion.placement.mode.center': 'Centro',
    'settings.companion.placement.mode.rightOfMain': 'A la derecha de la ventana principal',
    'settings.companion.placement.mode.rememberLast': 'Recordar la última posición',
    'settings.companion.placement.gap': 'Margen de borde — {px} px',
    'settings.companion.placement.gap.help': 'Distancia que se mantiene desde el borde de la pantalla.',
    'settings.companion.placement.rememberPerAgent': 'Recordar una posición distinta por agente',
    'settings.companion.placement.rememberPerAgent.help':
      'Lo usan «Recordar la última posición» y las anulaciones por agente.',
    'settings.companion.placement.bringMainToFront': 'Traer la ventana principal al frente',
    'settings.companion.placement.bringMainToFront.help':
      'Sube la ventana principal siempre que un compañero se abre automáticamente.',
    'settings.companion.debug': 'Depuración del compañero',
    'settings.companion.debug.help':
      'Superficies de desarrollador para el compañero agente en 3D. Todas desactivadas por defecto; una ventana de compañero normal se mantiene limpia.',
    'settings.companion.debug.motionFeed': 'Panel de flujo de movimiento',
    'settings.companion.debug.motionFeed.help':
      'Flujo de acciones en vivo (origen / estado / Δ / op / detalle).',
    'settings.companion.debug.gestureTest': 'Probador de gestos',
    'settings.companion.debug.gestureTest.help':
      'Reproduce cualquier clip cargado o ejecuta todos los one-shots.',
    'settings.companion.debug.statusMotions': 'Editor de movimientos de estado',
    'settings.companion.debug.statusMotions.help':
      'Clips que se reproducen en bucle mientras el agente piensa / escribe.',
    'settings.companion.debug.sceneMode': 'Escena transitable',
    'settings.companion.debug.sceneMode.help':
      'Rejilla del suelo + límites de la sala para que se vea caminar / acercarse.',
    'settings.companion.debug.forceHint':
      'También puedes forzar todo esto con ?companionDebug=1 en la URL de la ventana del compañero.',

    'settings.agents': 'Agentes',
    'settings.agents.shared': 'compartido',
    'settings.agents.empty':
      'Aún no hay agentes disponibles. Inicia sesión y añade primero un agente.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Predeterminado (el del agente)',
    'settings.agents.placement': 'Posición del compañero',
    'settings.agents.placement.inherit': 'Usar el predeterminado ({mode})',
    'settings.agents.wakeAliases': 'Apodos de activación',
    'settings.agents.wakeAliases.help':
      'Frases adicionales que activan a este agente, además de su nombre.',
    'settings.agents.ttsModel': 'Modelo de voz de respuesta',
    'settings.agents.ttsVoice': 'Voz de respuesta',
    'settings.agents.tts.inherit': 'Usar el predeterminado',
    'settings.agents.ttsVoice.default': 'Voz predeterminada',
    'settings.agents.ttsVoice.none': 'Sin voces',
    'settings.agents.tts.save': 'Guardar voz',
    'settings.agents.tts.clear': 'Borrar voz',
    'settings.agents.tts.effective': 'Efectivo: {model} · {voice}',
    'settings.agents.tts.failed': 'No se pudo guardar la voz.',
    'settings.agents.openCompanion': 'Abrir el compañero de este agente con mensajes nuevos',

    'settings.connection': 'Conexión',
    'settings.connection.region': 'Nodo de región',
    'settings.connection.gateway': 'Pasarela (opcional — por defecto, la región)',
    'settings.connection.gateway.placeholder': 'igual que el nodo de región',
    'settings.connection.portal': 'Portal (opcional — para redirecciones)',
    'settings.connection.portal.placeholder': 'la región puede anunciar el suyo',
    'settings.connection.customCa':
      'CA personalizada (PEM, para nodos de región locales/autofirmados)',
    'settings.connection.save': 'Guardar conexión',
    'settings.connection.saving': 'Guardando…',
    'settings.connection.saved': 'Guardado',
    'settings.connection.runner': 'Ejecutor de GPU local (BYOK)',
    'settings.connection.runner.help':
      'Expón el servidor de modelos local de esta máquina a tus agentes. El ejecutor sirve un proxy TLS de bucle invertido registrado en la región como proveedor BYOK edge_gpu_sidecar, para que tus agentes usen tu propia GPU sin comprar tokens en la nube.',
    'settings.connection.runner.enabled': 'Ejecutar el ejecutor local mientras haya sesión',
    'settings.connection.runner.name': 'Etiqueta en el selector de modelos',
    'settings.connection.runner.upstream': 'Servidor local de origen (compatible con OpenAI)',
    'settings.connection.runner.scope': 'Ámbito',
    'settings.connection.runner.scope.user': 'user (privado)',
    'settings.connection.runner.scope.org': 'org (compartido con los miembros)',
    'settings.connection.runner.notRunning': 'no se está ejecutando',
    'settings.connection.runner.registered': 'registrado',
    'settings.connection.runner.registeredWith': 'registrado · {id}',
    'settings.connection.runner.notRegistered': 'no registrado',
    'settings.connection.runner.cert':
      'certificado de bucle invertido {fingerprint}… · caduca el {expires}',
    'settings.connection.runner.register': 'Registrar en la región',
    'settings.connection.runner.stop': 'Detener',
    'settings.connection.runner.failed': 'el registro falló',

    'settings.integrations.nexusApps': 'Apps de Nexus',
    'settings.integrations.certificates': 'Certificados de confianza',
    'settings.integrations.lanAgents': 'Agentes de activos en la LAN',
    'settings.integrations.lanAgents.help':
      'Los nodos de activos se anuncian en la red local mediante mDNS (_anx._tcp). Cuando está activado, el escritorio prefiere la ruta directa por LAN/intranet a tus propios agentes de activos en lugar de enrutar por la región. Nunca se confía en pares de otra región.',
    'settings.integrations.lanAgents.prefer': 'Preferir la ruta local a mis agentes de activos',
    'settings.integrations.lanAgents.hostsRooms': 'aloja salas',
    'settings.integrations.lanAgents.none':
      'No se han encontrado agentes de activos coincidentes en esta red.',
    'settings.integrations.lanAgents.scan': 'Escanear ahora',
    'settings.integrations.lanAgents.scanning': 'Escaneando…',
    'settings.integrations.lanAgents.region': 'región {region}',
    'settings.integrations.lanAgents.regionForeign':
      'región {region} · {count} externos ignorados',

    'settings.localAi.models': 'Modelos locales',
    'settings.localAi.speech': 'Modelos de voz locales',
    'settings.localAi.audio': 'Dispositivos de audio',

    'settings.workspaces': 'Espacios de trabajo del agente',
    'settings.workspaces.help':
      'Directorios que el agente puede leer o escribir. Se aplica en el proceso principal: se rechazan las rutas fuera de estas raíces (incluidas las fugas por enlaces simbólicos).',
    'settings.workspaces.remove': 'Eliminar',
    'settings.workspaces.empty': 'Aún no hay espacios de trabajo.',
    'settings.workspaces.add': 'Añadir',
    'settings.commands': 'Habilidades de comando locales',
    'settings.commands.help':
      'Comandos por sistema operativo que el agente puede ejecutar, expuestos como herramientas de cliente. La habilidad de carga de CPU + GPU se incluye por defecto (solo lectura).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Activación y apertura automática',
    'settings.companion.wake.help': 'Cuándo se abre solo un acompañante. Los controles están donde corresponde: las palabras de activación deciden el disparador hablado y Notificaciones decide el comportamiento con mensajes nuevos.',
    'settings.companion.wake.onWake': 'Palabras de activación',
    'settings.companion.wake.onWake.help': 'Qué frase activa a qué agente.',
    'settings.companion.wake.openWake': 'Configurar palabras de activación',
    'settings.companion.wake.onMessage': 'Al recibir un mensaje nuevo',
    'settings.companion.wake.onMessage.help': 'Si un acompañante aparece cuando su agente te escribe mientras el chat está en segundo plano.',
    'settings.companion.wake.openNotifications': 'Configurar notificaciones',
    'settings.companion.camera':
      "Encuadre de cámara",
    'settings.companion.camera.help':
      "Cómo se encuadra al compañero: un primer plano de la cara, cabeza y hombros, el cuerpo entero o tus propios valores de cámara.",
    'settings.companion.camera.face':
      "Primer plano de la cara",
    'settings.companion.camera.bust':
      "Cabeza y hombros",
    'settings.companion.camera.fullBody':
      "Cuerpo entero",
    'settings.companion.camera.custom':
      "Personalizado",
    'settings.companion.camera.distance':
      "Distancia ({m} m)",
    'settings.companion.camera.distance.help':
      "A qué distancia está la cámara del avatar.",
    'settings.companion.camera.height':
      "Altura ({m} m)",
    'settings.companion.camera.height.help':
      "A qué altura está la cámara sobre el suelo.",
    'settings.companion.camera.pitch':
      "Inclinación hacia abajo ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Cuánto mira la cámara hacia el avatar.",
    'settings.companion.camera.fov':
      "Campo de visión ({deg}°)",
    'settings.companion.camera.fov.help':
      "Ángulo vertical del objetivo: más amplio abarca más de la sala.",
    'settings.companion.defaultVrm': 'Modelo de avatar predeterminado',
    'settings.companion.defaultVrm.help': 'El modelo VRM con el que se muestra todo agente que no tenga uno propio.',
    'settings.companion.defaultVrm.none': 'Ninguno (usar el del agente)',
    'settings.companion.defaultVrm.empty': 'Aún no hay modelos de avatar locales.',
    'settings.companion.defaultVrm.openLibrary': 'Gestionar avatares',
    'settings.companion.size': 'Tamaño de la ventana del acompañante',
    'settings.companion.size.help': 'Qué tamaño tiene una ventana de acompañante recién abierta. Se aplica en la próxima apertura.',
    'settings.companion.size.compact': 'Compacto',
    'settings.companion.size.standard': 'Estándar',
    'settings.companion.size.large': 'Grande',
    'settings.companion.size.custom': 'Personalizado…',
    'settings.companion.size.width': 'Ancho (px)',
    'settings.companion.size.height': 'Alto (px)',
    'settings.companion.size.preview': 'Se abre a {w} × {h} px.',
    'settings.companion.tts': 'Voz de respuesta (predeterminada de la app)',
    'settings.companion.tts.help': 'El modelo de texto a voz y la voz que usa cualquier agente sin voz propia.',
    'settings.companion.tts.enabled': 'Leer las respuestas con la voz predeterminada',
    'settings.companion.tts.enabled.help': '— cuando un agente no tiene voz propia, usar el modelo y la voz de abajo.',
    'settings.companion.tts.chunking': 'Fragmentación de voz',
    'settings.companion.tts.chunking.help':
      'Leer respuestas largas por fragmentos mientras se transmiten, en lugar de esperar la respuesta completa y un único archivo de audio largo.',
    'settings.companion.tts.chunking.enabled': 'Fragmentar respuestas largas',
    'settings.companion.tts.chunking.enabled.help':
      'Dividir la respuesta en párrafos/frases y leer cada uno en cuanto esté listo.',
    'settings.companion.tts.chunking.parallel': 'Sintetizar el siguiente fragmento mientras suena el actual',
    'settings.companion.tts.chunking.parallel.help':
      'Elimina la pausa entre fragmentos; usa más trabajo TTS concurrente.',
    'settings.companion.tts.chunking.minChars': 'Longitud mínima del fragmento (caracteres)',
    'settings.companion.tts.chunking.minChars.help':
      'Fragmentos más largos implican menos trabajos TTS y más grandes; los cortos empiezan antes.',
    'settings.companion.tts.chunking.highlight': 'Resaltar fragmentos leídos en el chat',
    'settings.companion.tts.chunking.highlight.help':
      'Muestra una barra de progreso bajo el mensaje mientras los fragmentos se encolan, suenan y terminan.',
    'settings.companion.tts.signIn': 'Inicia sesión para cargar las voces incluidas en tu suscripción.',
    'settings.tts.model': 'Modelo de voz',
    'settings.tts.model.help': 'Solo se muestran los modelos incluidos en tu suscripción.',
    'settings.tts.model.none': 'Ninguno',
    'settings.tts.voice': 'Voz',
    'settings.tts.voice.help': 'La voz, el ajuste o el identificador de referencia de este modelo.',
    'settings.tts.voice.default': 'Predeterminada del modelo',
    'settings.tts.voice.none': 'Sin voces',
    'settings.tts.voice.custom': '{id} (personalizada)',
    'settings.tts.voice.unavailable': 'Lista de voces no disponible.',
    'settings.tts.cap.voiceSample': 'Muestra de voz',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Multilingüe',
    'settings.tts.cap.referenceId': 'ID de referencia',
    'settings.tts.cap.namedVoices': 'Voces con nombre',
    'settings.tts.test': 'Probar voz',
    'settings.tts.testing': 'Probando…',
    'settings.tts.test.help': 'Reproduce una muestra breve con este modelo y esta voz.',
    'settings.tts.testFailed': 'No se pudo reproducir la prueba.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Muestra de voz (WAV)',
    'settings.tts.sample.help': 'Clona esta voz a partir de un breve audio WAV (modelos compatibles).',
    'settings.tts.sample.attached': 'Muestra adjunta · {key}',
    'settings.tts.sample.none': 'No hay muestra adjunta.',
    'settings.tts.sample.clear': 'Quitar muestra',
    'settings.tts.sample.transcript': 'Transcripción de la muestra',
    'settings.tts.sample.transcript.help': 'Opcional: lo que dice el audio, mejora el clonado.',
    'settings.tts.sample.uploading': 'Subiendo muestra…',
    'settings.tts.sample.failed': 'No se pudo subir la muestra.',
    'settings.agents.avatar.fallback': 'Sin selección se usa el modelo de avatar predeterminado.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Voz',
    'settings.nav.voiceUsage': 'Uso de voz',
    'settings.voiceUsage.help':
      'Qué modelos de voz usó esta app, si se ejecutaron en este dispositivo o en la nube y cuánto costaron.',
    'settings.voiceUsage.title': 'Uso de voz',
    'settings.voiceUsage.summary.calls': '{count} llamadas',
    'settings.voiceUsage.summary.cost': 'Coste',
    'settings.voiceUsage.filter.kind': 'Tipo',
    'settings.voiceUsage.filter.location': 'Dónde',
    'settings.voiceUsage.filter.agent': 'Agente',
    'settings.voiceUsage.filter.all': 'Todos',
    'settings.voiceUsage.kind.stt': 'Voz a texto',
    'settings.voiceUsage.kind.tts': 'Texto a voz',
    'settings.voiceUsage.location.local': 'En el dispositivo',
    'settings.voiceUsage.location.cloud': 'Nube',
    'settings.voiceUsage.col.time': 'Hora',
    'settings.voiceUsage.col.kind': 'Tipo',
    'settings.voiceUsage.col.model': 'Modelo',
    'settings.voiceUsage.col.agent': 'Agente',
    'settings.voiceUsage.col.subscription': 'Suscripción',
    'settings.voiceUsage.col.duration': 'Duración',
    'settings.voiceUsage.col.generation': 'Generación',
    'settings.voiceUsage.col.playback': 'Reproducción',
    'settings.voiceUsage.col.cost': 'Coste',
    'settings.voiceUsage.col.status': 'Estado',
    'settings.voiceUsage.empty':
      'Aún no hay llamadas de voz registradas. Dicta, despierta a un agente o deja que hable para verlas aquí.',
    'settings.voiceUsage.clear': 'Borrar historial',
    'settings.voiceUsage.clearConfirm': '¿Borrar el historial de uso de voz?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Falló',
    'settings.voiceUsage.status.cancelled': 'Cancelado',
    'settings.voiceUsage.status.live': 'En vivo',
    'settings.voiceUsage.unknownAgent': 'Sin agente',
    'settings.voiceUsage.note':
      'Registrado solo en este dispositivo. Los costes de la nube son el importe facturado por la región; las llamadas en el dispositivo son gratuitas.',
    'settings.nav.privacy': 'Privacidad',
    'settings.voice.help': 'Cómo hablas con los agentes: voz por turnos o una llamada en vivo, y qué hace un mensaje nuevo con el audio en curso.',
    'settings.voice.mode': 'Modo de voz',
    'settings.voice.mode.help': 'La voz por turnos transcribe lo que dices, responde con texto y puede leer la respuesta en voz alta. Una llamada en vivo mantiene una conexión de audio continua para hablar e interrumpir con naturalidad.',
    'settings.voice.mode.turns': 'Voz por turnos (voz a texto + texto a voz)',
    'settings.voice.mode.realtime': 'Llamada de voz en vivo (WebRTC)',
    'settings.voice.interrupt': 'Cuando envío un mensaje',
    'settings.voice.interrupt.help': 'Qué ocurre con la voz que aún suena o está en cola cuando envías un mensaje nuevo.',
    'settings.voice.interrupt.skip_current': 'Detener la respuesta actual y mantener el resto en cola',
    'settings.voice.interrupt.clear_queue': 'Detener todo (vaciar la cola)',
    'settings.voice.interrupt.off': 'Dejar que la voz termine',
    'settings.voice.autoSpeak': 'Leer en voz alta las respuestas del agente',
    'settings.voice.autoSpeak.help': 'Comparte el interruptor «Voz automática» del compositor del chat: mientras está activado, las respuestas se leen al llegar y se pide al agente que las mantenga breves y fáciles de pronunciar.',
    'settings.privacy.pipeline': 'Tu canal de voz y chat',
    'settings.privacy.pipeline.help': 'Dónde se ejecuta cada etapa configurada. «En el dispositivo» significa que el trabajo nunca sale de este equipo; «Región» es tu nodo ANX; «nube pública» es un proveedor externo.',
    'settings.privacy.stage.llm': 'Modelo de chat (LLM)',
    'settings.privacy.stage.stt': 'Voz a texto (STT)',
    'settings.privacy.stage.tts': 'Texto a voz (TTS)',
    'settings.privacy.stage.wake': 'Palabra de activación',
    'settings.privacy.stage.unset': 'Sin configurar',
    'settings.privacy.where.onDevice': 'En el dispositivo',
    'settings.privacy.where.region': 'Región (privada)',
    'settings.privacy.where.publicCloud': 'Nube pública',
    'settings.privacy.where.unknown': 'Desconocido',
    'settings.privacy.catalog': 'Modelos disponibles en los chats',
    'settings.privacy.catalog.help': 'Cómo se alojan los modelos a los que tu suscripción da acceso. Las rutas privadas y de borde pueden apuntar al mismo hardware; verás «privada» para tu propio nodo y «borde» para el de otro.',
    'settings.privacy.catalog.empty': 'Aún no hay modelos disponibles.',
    'settings.privacy.badge.public_cloud': 'Nube pública',
    'settings.privacy.badge.managed_cloud': 'Nube gestionada',
    'settings.privacy.badge.private_cloud': 'Privada / autoalojada',
    'settings.privacy.badge.edge_processing': 'Borde / en el dispositivo',
    'settings.privacy.badge.no_logging': 'Sin registro',
    'settings.privacy.badge.no_training': 'Sin entrenamiento',
    'settings.privacy.badge.no_moderation': 'Sin moderación',
    'settings.privacy.badge.uncensored': 'Sin censura',
    'settings.privacy.badge.self_hosted': 'Autoalojado',
    'settings.privacy.badge.cloud': 'Nube',
    'settings.privacy.help': 'Dónde se ejecutan realmente los modelos que usas: nube pública, un nodo privado o este dispositivo, y qué etapas del proceso permanecen locales.',
  },

  fr: {
    'settings.nav.general': 'Général',
    'settings.nav.notifications': 'Notifications',
    'settings.nav.companion': 'Compagnon',
    'settings.nav.agents': 'Agents',
    'settings.nav.wake': 'Mots d’activation',
    'settings.nav.localAi': 'IA locale',
    'settings.nav.integrations': 'Intégrations',
    'settings.nav.security': 'Sécurité',
    'settings.nav.connection': 'Connexion',
    'settings.nav.developer': 'Développeur',
    'settings.loading': 'Chargement…',
    'settings.general.help': 'Choisissez la langue de l’interface de cette application.',
    'settings.autostart.title': 'Démarrage',
    'settings.autostart.enabled': 'Lancer Nexus à la connexion',
    'settings.autostart.help':
      'Ouvrez Nexus automatiquement à la connexion pour recevoir messages et approbations sans le lancer.',
    'settings.autostart.unsupported':
      'Le démarrage automatique n’est pas disponible sur ce système. Ajoutez Nexus manuellement à vos applications de démarrage.',
    'settings.autostart.info': 'Comment l’activer manuellement',
    'settings.autostart.infoBody':
      'Windows : Paramètres → Applications → Démarrage. macOS : Réglages Système → Général → Ouverture à la connexion. Linux : ajoutez Nexus aux applications de démarrage de votre environnement de bureau.',
    'settings.companion.help':
      'L’apparence du compagnon agent en 3D et son emplacement à l’écran.',
    'settings.agents.help':
      'Remplacez l’avatar, la voix, le surnom d’activation et le comportement du compagnon pour un seul agent.',
    'settings.wake.help':
      'Réveillez un agent avec un mot prononcé et choisissez ce que déclenche un réveil.',
    'settings.localAi.help': 'Modèles sur l’appareil, voix et routage audio.',
    'settings.integrations.help':
      'Applications Nexus, certificats approuvés et vos agents d’actifs sur le LAN.',
    'settings.security.help':
      'Verrouillez l’interface derrière un code PIN après une période d’inactivité.',
    'settings.connection.help':
      'La région, la passerelle et le portail auxquels ce bureau se connecte.',
    'settings.developer.help':
      'Espaces de travail, compétences de commande locales, journal d’audit et cache de discussion.',

    'settings.notifications.suppressWhenLocked.on':
      'activé — les cartes verrouillées n’affichent aucun contenu',
    'settings.notifications.suppressWhenLocked.off':
      'désactivé — le contenu s’affiche même lorsque l’app est verrouillée',

    'settings.appLock': 'Verrouillage de l’application',
    'settings.appLock.help':
      'Verrouillez l’interface derrière un code PIN après une période d’inactivité. Le verrouillage masque uniquement l’écran — il ne bloque jamais la connexion, le 2FA ni aucune opération sécurisée.',
    'settings.appLock.enable': 'Verrouiller l’application après inactivité',
    'settings.appLock.needPin': '(définissez d’abord un code PIN)',
    'settings.appLock.timeout': 'Verrouiller après (minutes d’inactivité)',
    'settings.appLock.minuteOne': '1 minute',
    'settings.appLock.minutes': '{count} minutes',
    'settings.appLock.replacePin': 'Modifier le code PIN',
    'settings.appLock.setPin': 'Définir un code PIN ({min}–12 chiffres)',
    'settings.appLock.replacePinAction': 'Modifier le code PIN',
    'settings.appLock.setPinAction': 'Définir le code PIN',
    'settings.appLock.removePin': 'Supprimer le code PIN',
    'settings.appLock.lockNow': 'Verrouiller maintenant',
    'settings.appLock.armed': 'Armé · verrouille après {minutes} min',
    'settings.appLock.notArmed': 'Non armé',
    'settings.appLock.recovery':
      'Code PIN oublié ? Déconnectez-vous ou changez d’utilisateur pour l’effacer.',

    'settings.companion.avatar': 'Avatar du compagnon',
    'settings.companion.avatar.help':
      'Le comportement du compagnon agent en 3D. L’avatar suit votre curseur tant qu’il reste dans la fenêtre du compagnon, et continue de le suivre sur tout l’écran dès que le pointeur la quitte.',
    'settings.companion.clickNod': 'Hocher la tête au clic',
    'settings.companion.clickNod.help':
      '— joue un geste de hochement lorsque vous cliquez sur le compagnon.',
    'settings.companion.clickNodGesture': 'Geste de hochement au clic',
    'settings.companion.clickNodGesture.help':
      'Identifiant de clip du pack de gestes de l’agent (par ex. nod, agree).',
    'settings.companion.gazeYaw': 'Amplitude de rotation de la tête — {deg}°',
    'settings.companion.gazeYaw.help':
      'À quel point la tête et le cou pivotent vers le curseur (10–60°). Augmentez la valeur si le suivi semble raide lorsque le curseur traverse l’écran.',
    'settings.companion.gazePitch': 'Amplitude d’inclinaison de la tête — {deg}°',
    'settings.companion.gazePitch.help':
      'À quel point la tête hoche vers le haut/bas vers le curseur (8–40°).',
    'settings.companion.placement': 'Placement du compagnon',
    'settings.companion.placement.help':
      'Où apparaît une nouvelle fenêtre de compagnon. Les chevauchements sont évités en décalant la fenêtre jusqu’à ce qu’elle tienne, et une position mémorisée est réajustée lorsqu’un écran est déconnecté.',
    'settings.companion.placement.mode': 'Position par défaut',
    'settings.companion.placement.mode.bottomRight': 'En bas à droite',
    'settings.companion.placement.mode.bottomLeft': 'En bas à gauche',
    'settings.companion.placement.mode.topRight': 'En haut à droite',
    'settings.companion.placement.mode.topLeft': 'En haut à gauche',
    'settings.companion.placement.mode.center': 'Centre',
    'settings.companion.placement.mode.rightOfMain': 'À droite de la fenêtre principale',
    'settings.companion.placement.mode.rememberLast': 'Mémoriser la dernière position',
    'settings.companion.placement.gap': 'Marge de bord — {px} px',
    'settings.companion.placement.gap.help': 'Distance conservée depuis le bord de l’écran.',
    'settings.companion.placement.rememberPerAgent': 'Mémoriser une position distincte par agent',
    'settings.companion.placement.rememberPerAgent.help':
      'Utilisé par « Mémoriser la dernière position » et les remplacements par agent.',
    'settings.companion.placement.bringMainToFront': 'Mettre la fenêtre principale au premier plan',
    'settings.companion.placement.bringMainToFront.help':
      'Ramène la fenêtre principale au premier plan dès qu’un compagnon s’ouvre automatiquement.',
    'settings.companion.debug': 'Débogage du compagnon',
    'settings.companion.debug.help':
      'Surfaces de développeur pour le compagnon agent en 3D. Toutes désactivées par défaut ; une fenêtre de compagnon normale reste épurée.',
    'settings.companion.debug.motionFeed': 'Panneau de flux des mouvements',
    'settings.companion.debug.motionFeed.help':
      'Flux d’actions en direct (source / état / Δ / op / détail).',
    'settings.companion.debug.gestureTest': 'Testeur de gestes',
    'settings.companion.debug.gestureTest.help':
      'Jouez n’importe quel clip chargé, ou exécutez tous les one-shots.',
    'settings.companion.debug.statusMotions': 'Éditeur de mouvements d’état',
    'settings.companion.debug.statusMotions.help':
      'Clips joués en boucle pendant que l’agent réfléchit / écrit.',
    'settings.companion.debug.sceneMode': 'Scène praticable',
    'settings.companion.debug.sceneMode.help':
      'Grille au sol + limites de la pièce pour rendre la marche / l’approche visible.',
    'settings.companion.debug.forceHint':
      'Vous pouvez aussi forcer tout ceci avec ?companionDebug=1 dans l’URL de la fenêtre du compagnon.',

    'settings.agents': 'Agents',
    'settings.agents.shared': 'partagé',
    'settings.agents.empty':
      'Aucun agent disponible pour l’instant. Connectez-vous et ajoutez d’abord un agent.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Par défaut (celui de l’agent)',
    'settings.agents.placement': 'Position du compagnon',
    'settings.agents.placement.inherit': 'Utiliser la valeur par défaut ({mode})',
    'settings.agents.wakeAliases': 'Surnoms d’activation',
    'settings.agents.wakeAliases.help':
      'Phrases supplémentaires qui réveillent cet agent, en plus de son nom.',
    'settings.agents.ttsModel': 'Modèle de voix de réponse',
    'settings.agents.ttsVoice': 'Voix de réponse',
    'settings.agents.tts.inherit': 'Utiliser la valeur par défaut',
    'settings.agents.ttsVoice.default': 'Voix par défaut',
    'settings.agents.ttsVoice.none': 'Aucune voix',
    'settings.agents.tts.save': 'Enregistrer la voix',
    'settings.agents.tts.clear': 'Effacer la voix',
    'settings.agents.tts.effective': 'Effectif : {model} · {voice}',
    'settings.agents.tts.failed': 'Impossible d’enregistrer la voix.',
    'settings.agents.openCompanion': 'Ouvrir le compagnon de cet agent sur les nouveaux messages',

    'settings.connection': 'Connexion',
    'settings.connection.region': 'Nœud de région',
    'settings.connection.gateway': 'Passerelle (facultatif — par défaut, la région)',
    'settings.connection.gateway.placeholder': 'identique au nœud de région',
    'settings.connection.portal': 'Portail (facultatif — pour les redirections)',
    'settings.connection.portal.placeholder': 'la région peut annoncer le sien',
    'settings.connection.customCa':
      'AC personnalisée (PEM, pour les nœuds de région locaux/auto-signés)',
    'settings.connection.save': 'Enregistrer la connexion',
    'settings.connection.saving': 'Enregistrement…',
    'settings.connection.saved': 'Enregistré',
    'settings.connection.runner': 'Exécuteur GPU local (BYOK)',
    'settings.connection.runner.help':
      'Exposez le serveur de modèles local de cette machine à vos agents. L’exécuteur fournit un proxy TLS en boucle locale enregistré auprès de la région en tant que fournisseur BYOK edge_gpu_sidecar, afin que vos agents utilisent votre propre GPU sans acheter de jetons cloud.',
    'settings.connection.runner.enabled': 'Exécuter l’exécuteur local lorsque connecté',
    'settings.connection.runner.name': 'Libellé dans le sélecteur de modèles',
    'settings.connection.runner.upstream': 'Serveur local en amont (compatible OpenAI)',
    'settings.connection.runner.scope': 'Portée',
    'settings.connection.runner.scope.user': 'user (privé)',
    'settings.connection.runner.scope.org': 'org (partagé avec les membres)',
    'settings.connection.runner.notRunning': 'non démarré',
    'settings.connection.runner.registered': 'enregistré',
    'settings.connection.runner.registeredWith': 'enregistré · {id}',
    'settings.connection.runner.notRegistered': 'non enregistré',
    'settings.connection.runner.cert':
      'certificat en boucle locale {fingerprint}… · expire le {expires}',
    'settings.connection.runner.register': 'Enregistrer auprès de la région',
    'settings.connection.runner.stop': 'Arrêter',
    'settings.connection.runner.failed': 'échec de l’enregistrement',

    'settings.integrations.nexusApps': 'Applications Nexus',
    'settings.integrations.certificates': 'Certificats approuvés',
    'settings.integrations.lanAgents': 'Agents d’actifs sur le LAN',
    'settings.integrations.lanAgents.help':
      'Les nœuds d’actifs s’annoncent sur le réseau local via mDNS (_anx._tcp). Lorsque cette option est activée, le bureau privilégie le chemin direct LAN/intranet vers vos propres agents d’actifs au lieu de passer par la région. Les pairs d’une autre région ne sont jamais approuvés.',
    'settings.integrations.lanAgents.prefer':
      'Privilégier le chemin local vers mes agents d’actifs',
    'settings.integrations.lanAgents.hostsRooms': 'héberge des salles',
    'settings.integrations.lanAgents.none':
      'Aucun agent d’actif correspondant trouvé sur ce réseau.',
    'settings.integrations.lanAgents.scan': 'Analyser maintenant',
    'settings.integrations.lanAgents.scanning': 'Analyse…',
    'settings.integrations.lanAgents.region': 'région {region}',
    'settings.integrations.lanAgents.regionForeign':
      'région {region} · {count} étrangers ignorés',

    'settings.localAi.models': 'Modèles locaux',
    'settings.localAi.speech': 'Modèles vocaux locaux',
    'settings.localAi.audio': 'Périphériques audio',

    'settings.workspaces': 'Espaces de travail de l’agent',
    'settings.workspaces.help':
      'Répertoires que l’agent peut lire ou écrire. Appliqué dans le processus principal — les chemins hors de ces racines (y compris les échappements par lien symbolique) sont refusés.',
    'settings.workspaces.remove': 'Supprimer',
    'settings.workspaces.empty': 'Aucun espace de travail pour l’instant.',
    'settings.workspaces.add': 'Ajouter',
    'settings.commands': 'Compétences de commande locales',
    'settings.commands.help':
      'Commandes par système d’exploitation que l’agent peut exécuter, exposées comme outils clients. La compétence de charge CPU + GPU est fournie par défaut (lecture seule).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Réveil et ouverture automatique',
    'settings.companion.wake.help': 'Quand un compagnon s’ouvre de lui-même. Les réglages sont là où le comportement se trouve : les mots de réveil déterminent le déclencheur vocal, et Notifications le comportement des nouveaux messages.',
    'settings.companion.wake.onWake': 'Mots de réveil',
    'settings.companion.wake.onWake.help': 'Quelle phrase réveille quel agent.',
    'settings.companion.wake.openWake': 'Configurer les mots de réveil',
    'settings.companion.wake.onMessage': 'À la réception d’un message',
    'settings.companion.wake.onMessage.help': 'Si un compagnon apparaît quand son agent vous écrit pendant que le chat est en arrière-plan.',
    'settings.companion.wake.openNotifications': 'Configurer les notifications',
    'settings.companion.camera':
      "Cadrage de la caméra",
    'settings.companion.camera.help':
      "Comment le compagnon est cadré : gros plan sur le visage, tête et épaules, corps entier, ou vos propres valeurs de caméra.",
    'settings.companion.camera.face':
      "Gros plan visage",
    'settings.companion.camera.bust':
      "Tête et épaules",
    'settings.companion.camera.fullBody':
      "Corps entier",
    'settings.companion.camera.custom':
      "Personnalisé",
    'settings.companion.camera.distance':
      "Distance ({m} m)",
    'settings.companion.camera.distance.help':
      "À quelle distance la caméra se trouve de l'avatar.",
    'settings.companion.camera.height':
      "Hauteur ({m} m)",
    'settings.companion.camera.height.help':
      "À quelle hauteur la caméra se trouve au-dessus du sol.",
    'settings.companion.camera.pitch':
      "Inclinaison vers le bas ({deg}°)",
    'settings.companion.camera.pitch.help':
      "De combien la caméra regarde vers l'avatar.",
    'settings.companion.camera.fov':
      "Champ de vision ({deg}°)",
    'settings.companion.camera.fov.help':
      "Angle vertical de l'objectif — plus large montre davantage de la pièce.",
    'settings.companion.defaultVrm': 'Modèle d’avatar par défaut',
    'settings.companion.defaultVrm.help': 'Le modèle VRM utilisé pour tout agent qui n’en a pas.',
    'settings.companion.defaultVrm.none': 'Aucun (utiliser celui de l’agent)',
    'settings.companion.defaultVrm.empty': 'Aucun modèle d’avatar local pour l’instant.',
    'settings.companion.defaultVrm.openLibrary': 'Gérer les avatars',
    'settings.companion.size': 'Taille de la fenêtre du compagnon',
    'settings.companion.size.help': 'La taille d’une fenêtre de compagnon nouvellement ouverte. S’applique à la prochaine ouverture.',
    'settings.companion.size.compact': 'Compacte',
    'settings.companion.size.standard': 'Standard',
    'settings.companion.size.large': 'Grande',
    'settings.companion.size.custom': 'Personnalisée…',
    'settings.companion.size.width': 'Largeur (px)',
    'settings.companion.size.height': 'Hauteur (px)',
    'settings.companion.size.preview': 'S’ouvre à {w} × {h} px.',
    'settings.companion.tts': 'Voix de réponse (par défaut de l’app)',
    'settings.companion.tts.help': 'Le modèle de synthèse vocale et la voix utilisés par tout agent sans voix propre.',
    'settings.companion.tts.enabled': 'Lire les réponses avec la voix par défaut',
    'settings.companion.tts.enabled.help': '— quand un agent n’a pas de voix propre, utiliser le modèle et la voix ci-dessous.',
    'settings.companion.tts.chunking': 'Découpage vocal',
    'settings.companion.tts.chunking.help':
      'Lire les longues réponses par morceaux pendant le flux, au lieu d’attendre la réponse complète et un seul long fichier audio.',
    'settings.companion.tts.chunking.enabled': 'Découper les longues réponses',
    'settings.companion.tts.chunking.enabled.help':
      'Découper la réponse en paragraphes/phrases et lire chacun dès qu’il est prêt.',
    'settings.companion.tts.chunking.parallel': 'Synthétiser le morceau suivant pendant la lecture du courant',
    'settings.companion.tts.chunking.parallel.help':
      'Supprime la pause entre les morceaux ; utilise plus de travail TTS simultané.',
    'settings.companion.tts.chunking.minChars': 'Longueur minimale du morceau (caractères)',
    'settings.companion.tts.chunking.minChars.help':
      'Des morceaux plus longs donnent moins de tâches TTS plus grosses ; les courts démarrent plus tôt.',
    'settings.companion.tts.chunking.highlight': 'Surligner les morceaux lus dans le chat',
    'settings.companion.tts.chunking.highlight.help':
      'Affiche une barre de progression sous le message pendant que les morceaux sont mis en file, lus et terminés.',
    'settings.companion.tts.signIn': 'Connectez-vous pour charger les voix incluses dans votre abonnement.',
    'settings.tts.model': 'Modèle de voix',
    'settings.tts.model.help': 'Seuls les modèles inclus dans votre abonnement sont proposés.',
    'settings.tts.model.none': 'Aucun',
    'settings.tts.voice': 'Voix',
    'settings.tts.voice.help': 'La voix, le préréglage ou l’identifiant de référence de ce modèle.',
    'settings.tts.voice.default': 'Par défaut du modèle',
    'settings.tts.voice.none': 'Aucune voix',
    'settings.tts.voice.custom': '{id} (personnalisée)',
    'settings.tts.voice.unavailable': 'Liste des voix indisponible.',
    'settings.tts.cap.voiceSample': 'Échantillon vocal',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Multilingue',
    'settings.tts.cap.referenceId': 'ID de référence',
    'settings.tts.cap.namedVoices': 'Voix nommées',
    'settings.tts.test': 'Tester la voix',
    'settings.tts.testing': 'Test…',
    'settings.tts.test.help': 'Lit un court échantillon avec ce modèle et cette voix.',
    'settings.tts.testFailed': 'Impossible de lire le test.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Échantillon vocal (WAV)',
    'settings.tts.sample.help': 'Cloner cette voix à partir d’un court extrait WAV (modèles compatibles).',
    'settings.tts.sample.attached': 'Échantillon joint · {key}',
    'settings.tts.sample.none': 'Aucun échantillon joint.',
    'settings.tts.sample.clear': 'Retirer l’échantillon',
    'settings.tts.sample.transcript': 'Transcription de l’échantillon',
    'settings.tts.sample.transcript.help': 'Facultatif : ce que dit l’extrait, améliore le clonage.',
    'settings.tts.sample.uploading': 'Envoi de l’échantillon…',
    'settings.tts.sample.failed': 'Impossible d’envoyer l’échantillon.',
    'settings.agents.avatar.fallback': 'Sans choix, le modèle d’avatar par défaut est utilisé.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Voix',
    'settings.nav.voiceUsage': 'Usage vocal',
    'settings.voiceUsage.help':
      'Quels modèles vocaux cette application a utilisés, s’ils ont tourné sur cet appareil ou dans le cloud, et ce qu’ils ont coûté.',
    'settings.voiceUsage.title': 'Usage vocal',
    'settings.voiceUsage.summary.calls': '{count} appels',
    'settings.voiceUsage.summary.cost': 'Coût',
    'settings.voiceUsage.filter.kind': 'Type',
    'settings.voiceUsage.filter.location': 'Où',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'Tous',
    'settings.voiceUsage.kind.stt': 'Parole vers texte',
    'settings.voiceUsage.kind.tts': 'Texte vers parole',
    'settings.voiceUsage.location.local': 'Sur l’appareil',
    'settings.voiceUsage.location.cloud': 'Cloud',
    'settings.voiceUsage.col.time': 'Heure',
    'settings.voiceUsage.col.kind': 'Type',
    'settings.voiceUsage.col.model': 'Modèle',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Abonnement',
    'settings.voiceUsage.col.duration': 'Durée',
    'settings.voiceUsage.col.generation': 'Génération',
    'settings.voiceUsage.col.playback': 'Lecture',
    'settings.voiceUsage.col.cost': 'Coût',
    'settings.voiceUsage.col.status': 'Statut',
    'settings.voiceUsage.empty':
      'Aucun appel vocal enregistré pour l’instant. Dictez, réveillez un agent ou laissez-le parler pour les voir ici.',
    'settings.voiceUsage.clear': 'Effacer l’historique',
    'settings.voiceUsage.clearConfirm': 'Effacer l’historique d’usage vocal ?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Échec',
    'settings.voiceUsage.status.cancelled': 'Annulé',
    'settings.voiceUsage.status.live': 'En direct',
    'settings.voiceUsage.unknownAgent': 'Aucun agent',
    'settings.voiceUsage.note':
      'Enregistré uniquement sur cet appareil. Les coûts cloud correspondent au montant facturé par la région ; les appels sur l’appareil sont gratuits.',
    'settings.nav.privacy': 'Confidentialité',
    'settings.voice.help': 'Comment vous parlez aux agents : voix par tours ou appel en direct, et ce qu\'un nouveau message fait à la lecture en cours.',
    'settings.voice.mode': 'Mode vocal',
    'settings.voice.mode.help': 'La voix par tours transcrit ce que vous dites, répond par texte et peut lire la réponse à voix haute. Un appel en direct garde une connexion audio continue pour parler et interrompre naturellement.',
    'settings.voice.mode.turns': 'Voix par tours (parole vers texte + texte vers parole)',
    'settings.voice.mode.realtime': 'Appel vocal en direct (WebRTC)',
    'settings.voice.interrupt': 'Quand j\'envoie un message',
    'settings.voice.interrupt.help': 'Ce qui arrive à la voix en cours ou en file d\'attente lorsque vous envoyez un nouveau message.',
    'settings.voice.interrupt.skip_current': 'Arrêter la réponse en cours, garder le reste en file',
    'settings.voice.interrupt.clear_queue': 'Tout arrêter (vider la file)',
    'settings.voice.interrupt.off': 'Laisser la voix se terminer',
    'settings.voice.autoSpeak': 'Lire à voix haute les réponses de l\'agent',
    'settings.voice.autoSpeak.help': 'Partage le commutateur « Voix auto » du composeur de chat : tant qu\'il est activé, les réponses sont lues à leur arrivée et l\'agent est invité à les garder courtes et faciles à prononcer.',
    'settings.privacy.pipeline': 'Votre pipeline voix et chat',
    'settings.privacy.pipeline.help': 'Où s\'exécute chaque étape configurée. « Sur l\'appareil » signifie que le traitement ne quitte jamais cet ordinateur ; « Région » est votre nœud ANX ; « cloud public » est un fournisseur tiers.',
    'settings.privacy.stage.llm': 'Modèle de chat (LLM)',
    'settings.privacy.stage.stt': 'Parole vers texte (STT)',
    'settings.privacy.stage.tts': 'Texte vers parole (TTS)',
    'settings.privacy.stage.wake': 'Mot d\'activation',
    'settings.privacy.stage.unset': 'Non configuré',
    'settings.privacy.where.onDevice': 'Sur l\'appareil',
    'settings.privacy.where.region': 'Région (privé)',
    'settings.privacy.where.publicCloud': 'Cloud public',
    'settings.privacy.where.unknown': 'Inconnu',
    'settings.privacy.catalog': 'Modèles disponibles dans les chats',
    'settings.privacy.catalog.help': 'Comment sont hébergés les modèles auxquels votre abonnement donne droit. Les routes privées et edge peuvent pointer vers le même matériel ; vous voyez « privé » pour votre nœud et « edge » pour celui d\'un autre.',
    'settings.privacy.catalog.empty': 'Aucun modèle disponible pour l\'instant.',
    'settings.privacy.badge.public_cloud': 'Cloud public',
    'settings.privacy.badge.managed_cloud': 'Cloud géré',
    'settings.privacy.badge.private_cloud': 'Privé / auto-hébergé',
    'settings.privacy.badge.edge_processing': 'Edge / sur l\'appareil',
    'settings.privacy.badge.no_logging': 'Sans journalisation',
    'settings.privacy.badge.no_training': 'Sans entraînement',
    'settings.privacy.badge.no_moderation': 'Sans modération',
    'settings.privacy.badge.uncensored': 'Non censuré',
    'settings.privacy.badge.self_hosted': 'Auto-hébergé',
    'settings.privacy.badge.cloud': 'Cloud',
    'settings.privacy.help': 'Où s\'exécutent réellement les modèles que vous utilisez : cloud public, nœud privé ou cet appareil, et quelles étapes du pipeline restent locales.',
  },

  ru: {
    'settings.nav.general': 'Общие',
    'settings.nav.notifications': 'Уведомления',
    'settings.nav.companion': 'Компаньон',
    'settings.nav.agents': 'Агенты',
    'settings.nav.wake': 'Слова активации',
    'settings.nav.localAi': 'Локальный ИИ',
    'settings.nav.integrations': 'Интеграции',
    'settings.nav.security': 'Безопасность',
    'settings.nav.connection': 'Подключение',
    'settings.nav.developer': 'Разработчик',
    'settings.loading': 'Загрузка…',
    'settings.general.help': 'Выберите язык интерфейса для этого приложения.',
    'settings.autostart.title': 'Автозапуск',
    'settings.autostart.enabled': 'Запускать Nexus при входе',
    'settings.autostart.help':
      'Открывайте Nexus автоматически при входе, чтобы сообщения и запросы на подтверждение приходили без запуска приложения.',
    'settings.autostart.unsupported':
      'Автозапуск недоступен в этой системе. Добавьте Nexus в приложения автозапуска вручную.',
    'settings.autostart.info': 'Как включить вручную',
    'settings.autostart.infoBody':
      'Windows: Параметры → Приложения → Автозагрузка. macOS: Системные настройки → Основные → Объекты входа. Linux: добавьте Nexus в автозапуск вашего рабочего окружения.',
    'settings.companion.help':
      'Как выглядит 3D-компаньон агента и где он появляется на экране.',
    'settings.agents.help':
      'Переопределите аватар, голос, имя для активации и поведение компаньона для отдельного агента.',
    'settings.wake.help':
      'Активируйте агента произнесённым словом и выберите, что делает активация.',
    'settings.localAi.help': 'Модели на устройстве, речь и маршрутизация звука.',
    'settings.integrations.help':
      'Приложения Nexus, доверенные сертификаты и ваши агенты-устройства в локальной сети.',
    'settings.security.help':
      'Блокируйте интерфейс PIN-кодом после периода бездействия.',
    'settings.connection.help': 'Регион, шлюз и портал, к которым подключается этот клиент.',
    'settings.developer.help':
      'Рабочие каталоги, локальные команды, журнал аудита и кэш чата.',

    'settings.notifications.suppressWhenLocked.on':
      'вкл. — заблокированные карточки не показывают содержимое',
    'settings.notifications.suppressWhenLocked.off':
      'выкл. — содержимое показывается даже при блокировке',

    'settings.appLock': 'Блокировка приложения',
    'settings.appLock.help':
      'Блокируйте интерфейс PIN-кодом после периода бездействия. Блокировка только скрывает экран — она никогда не мешает входу, 2FA или защищённым операциям.',
    'settings.appLock.enable': 'Блокировать приложение после бездействия',
    'settings.appLock.needPin': '(сначала задайте PIN-код)',
    'settings.appLock.timeout': 'Блокировать через (минут бездействия)',
    'settings.appLock.minuteOne': '1 минута',
    'settings.appLock.minutes': '{count} минут',
    'settings.appLock.replacePin': 'Заменить PIN-код',
    'settings.appLock.setPin': 'Задайте PIN-код ({min}–12 цифр)',
    'settings.appLock.replacePinAction': 'Заменить PIN-код',
    'settings.appLock.setPinAction': 'Задать PIN-код',
    'settings.appLock.removePin': 'Удалить PIN-код',
    'settings.appLock.lockNow': 'Заблокировать сейчас',
    'settings.appLock.armed': 'Активна · блокировка через {minutes} мин',
    'settings.appLock.notArmed': 'Не активна',
    'settings.appLock.recovery':
      'Забыли PIN-код? Выйдите из системы или смените пользователя, чтобы сбросить его.',

    'settings.companion.avatar': 'Аватар компаньона',
    'settings.companion.avatar.help':
      'Как ведёт себя 3D-компаньон агента. Аватар следит за курсором, пока находится в окне компаньона, и продолжает отслеживать его по всему экрану, когда указатель покидает окно.',
    'settings.companion.clickNod': 'Кивать при нажатии',
    'settings.companion.clickNod.help':
      '— проигрывать жест кивка при нажатии на компаньона.',
    'settings.companion.clickNodGesture': 'Жест кивка при нажатии',
    'settings.companion.clickNodGesture.help':
      'Идентификатор клипа из набора жестов агента (напр. nod, agree).',
    'settings.companion.gazeYaw': 'Диапазон поворота головы — {deg}°',
    'settings.companion.gazeYaw.help':
      'Насколько голова и шея поворачиваются к курсору (10–60°). Увеличьте, если отслеживание кажется жёстким при движении курсора по экрану.',
    'settings.companion.gazePitch': 'Диапазон наклона головы — {deg}°',
    'settings.companion.gazePitch.help':
      'Насколько голова кивает вверх/вниз к курсору (8–40°).',
    'settings.companion.placement': 'Размещение компаньона',
    'settings.companion.placement.help':
      'Где появляется новое окно компаньона. Перекрытие избегается сдвигом окна, пока оно не поместится, а запомненная позиция заново ограничивается при отключении монитора.',
    'settings.companion.placement.mode': 'Позиция по умолчанию',
    'settings.companion.placement.mode.bottomRight': 'Внизу справа',
    'settings.companion.placement.mode.bottomLeft': 'Внизу слева',
    'settings.companion.placement.mode.topRight': 'Вверху справа',
    'settings.companion.placement.mode.topLeft': 'Вверху слева',
    'settings.companion.placement.mode.center': 'По центру',
    'settings.companion.placement.mode.rightOfMain': 'Справа от главного окна',
    'settings.companion.placement.mode.rememberLast': 'Запоминать последнюю позицию',
    'settings.companion.placement.gap': 'Отступ от края — {px} px',
    'settings.companion.placement.gap.help': 'Расстояние от края экрана.',
    'settings.companion.placement.rememberPerAgent': 'Запоминать отдельную позицию для каждого агента',
    'settings.companion.placement.rememberPerAgent.help':
      'Используется функцией «Запоминать последнюю позицию» и переопределениями для агентов.',
    'settings.companion.placement.bringMainToFront': 'Выводить главное окно вперёд',
    'settings.companion.placement.bringMainToFront.help':
      'Поднимать главное окно всякий раз, когда компаньон открывается автоматически.',
    'settings.companion.debug': 'Отладка компаньона',
    'settings.companion.debug.help':
      'Инструменты разработчика для 3D-компаньона. По умолчанию всё выключено; обычное окно компаньона остаётся чистым.',
    'settings.companion.debug.motionFeed': 'Панель потока движений',
    'settings.companion.debug.motionFeed.help':
      'Живой поток действий (источник / статус / Δ / операция / детали).',
    'settings.companion.debug.gestureTest': 'Тестер жестов',
    'settings.companion.debug.gestureTest.help':
      'Проиграть любой загруженный клип или запустить все одиночные.',
    'settings.companion.debug.statusMotions': 'Редактор движений состояния',
    'settings.companion.debug.statusMotions.help':
      'Клипы, циклично проигрываемые, пока агент думает / пишет.',
    'settings.companion.debug.sceneMode': 'Проходимая сцена',
    'settings.companion.debug.sceneMode.help':
      'Сетка пола + границы комнаты, чтобы были видны ходьба / приближение.',
    'settings.companion.debug.forceHint':
      'Вы также можете включить всё это принудительно с помощью ?companionDebug=1 в URL окна компаньона.',

    'settings.agents': 'Агенты',
    'settings.agents.shared': 'общий',
    'settings.agents.empty':
      'Агенты пока недоступны. Войдите в систему и сначала добавьте агента.',
    'settings.agents.avatar': 'Аватар',
    'settings.agents.avatar.default': 'По умолчанию (свой у агента)',
    'settings.agents.placement': 'Позиция компаньона',
    'settings.agents.placement.inherit': 'Использовать значение по умолчанию ({mode})',
    'settings.agents.wakeAliases': 'Имена для активации',
    'settings.agents.wakeAliases.help':
      'Дополнительные фразы, активирующие этого агента, помимо его имени.',
    'settings.agents.ttsModel': 'Модель голоса ответа',
    'settings.agents.ttsVoice': 'Голос ответа',
    'settings.agents.tts.inherit': 'Использовать значение по умолчанию',
    'settings.agents.ttsVoice.default': 'Голос по умолчанию',
    'settings.agents.ttsVoice.none': 'Нет голосов',
    'settings.agents.tts.save': 'Сохранить голос',
    'settings.agents.tts.clear': 'Очистить голос',
    'settings.agents.tts.effective': 'Действует: {model} · {voice}',
    'settings.agents.tts.failed': 'Не удалось сохранить голос.',
    'settings.agents.openCompanion': 'Открывать компаньон этого агента при новых сообщениях',

    'settings.connection': 'Подключение',
    'settings.connection.region': 'Узел региона',
    'settings.connection.gateway': 'Шлюз (необязательно — по умолчанию регион)',
    'settings.connection.gateway.placeholder': 'как у узла региона',
    'settings.connection.portal': 'Портал (необязательно — для перенаправлений)',
    'settings.connection.portal.placeholder': 'регион может объявить свой',
    'settings.connection.customCa':
      'Свой CA (PEM, для локальных/самоподписанных узлов региона)',
    'settings.connection.save': 'Сохранить подключение',
    'settings.connection.saving': 'Сохранение…',
    'settings.connection.saved': 'Сохранено',
    'settings.connection.runner': 'Локальный GPU-раннер (BYOK)',
    'settings.connection.runner.help':
      'Откройте локальный сервер моделей этого компьютера своим агентам. Раннер обслуживает локальный TLS-прокси, зарегистрированный в регионе как провайдер BYOK edge_gpu_sidecar, чтобы ваши агенты использовали ваш GPU без покупки облачных токенов.',
    'settings.connection.runner.enabled': 'Запускать локальный раннер, пока выполнен вход',
    'settings.connection.runner.name': 'Название в выборе моделей',
    'settings.connection.runner.upstream': 'Вышестоящий локальный сервер (совместимый с OpenAI)',
    'settings.connection.runner.scope': 'Область',
    'settings.connection.runner.scope.user': 'user (частный)',
    'settings.connection.runner.scope.org': 'org (общий для участников)',
    'settings.connection.runner.notRunning': 'не запущен',
    'settings.connection.runner.registered': 'зарегистрирован',
    'settings.connection.runner.registeredWith': 'зарегистрирован · {id}',
    'settings.connection.runner.notRegistered': 'не зарегистрирован',
    'settings.connection.runner.cert':
      'локальный сертификат {fingerprint}… · истекает {expires}',
    'settings.connection.runner.register': 'Зарегистрировать в регионе',
    'settings.connection.runner.stop': 'Остановить',
    'settings.connection.runner.failed': 'регистрация не удалась',

    'settings.integrations.nexusApps': 'Приложения Nexus',
    'settings.integrations.certificates': 'Доверенные сертификаты',
    'settings.integrations.lanAgents': 'Агенты-устройства в локальной сети',
    'settings.integrations.lanAgents.help':
      'Узлы-устройства объявляют себя в локальной сети через mDNS (_anx._tcp). Когда включено, клиент предпочитает прямой путь LAN/интранет к вашим собственным агентам-устройствам вместо маршрута через регион. Узлы из другого региона никогда не считаются доверенными.',
    'settings.integrations.lanAgents.prefer':
      'Предпочитать локальный путь к моим агентам-устройствам',
    'settings.integrations.lanAgents.hostsRooms': 'размещает комнаты',
    'settings.integrations.lanAgents.none':
      'Подходящие агенты-устройства в этой сети не найдены.',
    'settings.integrations.lanAgents.scan': 'Сканировать сейчас',
    'settings.integrations.lanAgents.scanning': 'Сканирование…',
    'settings.integrations.lanAgents.region': 'регион {region}',
    'settings.integrations.lanAgents.regionForeign':
      'регион {region} · {count} чужих пропущено',

    'settings.localAi.models': 'Локальные модели',
    'settings.localAi.speech': 'Локальные речевые модели',
    'settings.localAi.audio': 'Аудиоустройства',

    'settings.workspaces': 'Рабочие каталоги агента',
    'settings.workspaces.help':
      'Каталоги, которые агент может читать или записывать. Проверяется в главном процессе — пути вне этих корней (включая выходы через символические ссылки) отклоняются.',
    'settings.workspaces.remove': 'Удалить',
    'settings.workspaces.empty': 'Рабочих каталогов пока нет.',
    'settings.workspaces.add': 'Добавить',
    'settings.commands': 'Локальные команды',
    'settings.commands.help':
      'Команды по операционным системам, которые агент может выполнять, представленные как клиентские инструменты. Навык нагрузки CPU + GPU поставляется по умолчанию (только чтение).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Пробуждение и автопоявление',
    'settings.companion.wake.help': 'Когда компаньон открывается сам. Настройки находятся там, где и поведение: слова пробуждения задают голосовой триггер, а «Уведомления» — поведение для новых сообщений.',
    'settings.companion.wake.onWake': 'Слова пробуждения',
    'settings.companion.wake.onWake.help': 'Какая фраза пробуждает какого агента.',
    'settings.companion.wake.openWake': 'Настроить слова пробуждения',
    'settings.companion.wake.onMessage': 'При новом сообщении',
    'settings.companion.wake.onMessage.help': 'Появляется ли компаньон, когда его агент пишет вам, а чат находится в фоне.',
    'settings.companion.wake.openNotifications': 'Настроить уведомления',
    'settings.companion.camera':
      "Кадрирование камеры",
    'settings.companion.camera.help':
      "Как показан компаньон: крупный план лица, голова и плечи, всё тело или свои параметры камеры.",
    'settings.companion.camera.face':
      "Крупный план лица",
    'settings.companion.camera.bust':
      "Голова и плечи",
    'settings.companion.camera.fullBody':
      "В полный рост",
    'settings.companion.camera.custom':
      "Свои параметры",
    'settings.companion.camera.distance':
      "Расстояние ({m} м)",
    'settings.companion.camera.distance.help':
      "На каком расстоянии камера от аватара.",
    'settings.companion.camera.height':
      "Высота ({m} м)",
    'settings.companion.camera.height.help':
      "На какой высоте камера над полом.",
    'settings.companion.camera.pitch':
      "Наклон вниз ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Насколько камера смотрит вниз на аватара.",
    'settings.companion.camera.fov':
      "Угол обзора ({deg}°)",
    'settings.companion.camera.fov.help':
      "Вертикальный угол объектива — шире показывает больше комнаты.",
    'settings.companion.defaultVrm': 'Модель аватара по умолчанию',
    'settings.companion.defaultVrm.help': 'VRM-модель, с которой отображается любой агент без собственной.',
    'settings.companion.defaultVrm.none': 'Нет (использовать собственную агента)',
    'settings.companion.defaultVrm.empty': 'Локальных моделей аватара пока нет.',
    'settings.companion.defaultVrm.openLibrary': 'Управление аватарами',
    'settings.companion.size': 'Размер окна компаньона',
    'settings.companion.size.help': 'Размер нового окна компаньона. Применяется при следующем открытии.',
    'settings.companion.size.compact': 'Компактный',
    'settings.companion.size.standard': 'Стандартный',
    'settings.companion.size.large': 'Большой',
    'settings.companion.size.custom': 'Свой…',
    'settings.companion.size.width': 'Ширина (px)',
    'settings.companion.size.height': 'Высота (px)',
    'settings.companion.size.preview': 'Откроется {w} × {h} px.',
    'settings.companion.tts': 'Голос ответа (по умолчанию в приложении)',
    'settings.companion.tts.help': 'Модель синтеза речи и голос для любого агента без собственного голоса.',
    'settings.companion.tts.enabled': 'Озвучивать ответы голосом по умолчанию',
    'settings.companion.tts.enabled.help': '— если у агента нет собственного голоса, использовать модель и голос ниже.',
    'settings.companion.tts.chunking': 'Разбиение речи',
    'settings.companion.tts.chunking.help':
      'Читать длинные ответы частями по мере поступления, а не ждать весь ответ и один длинный аудиофайл.',
    'settings.companion.tts.chunking.enabled': 'Разбивать длинные ответы',
    'settings.companion.tts.chunking.enabled.help':
      'Делить ответ на абзацы/предложения и читать каждую часть, как только она готова.',
    'settings.companion.tts.chunking.parallel': 'Синтезировать следующую часть, пока играет текущая',
    'settings.companion.tts.chunking.parallel.help':
      'Убирает паузу между частями; использует больше параллельной работы TTS.',
    'settings.companion.tts.chunking.minChars': 'Минимальная длина части (символов)',
    'settings.companion.tts.chunking.minChars.help':
      'Длинные части — меньше, но крупнее задачи TTS; короткие начинаются раньше.',
    'settings.companion.tts.chunking.highlight': 'Подсвечивать прочитанные части в чате',
    'settings.companion.tts.chunking.highlight.help':
      'Показывает полосу прогресса под сообщением, пока части ставятся в очередь, играют и завершаются.',
    'settings.companion.tts.signIn': 'Войдите, чтобы загрузить голоса из вашей подписки.',
    'settings.tts.model': 'Модель голоса',
    'settings.tts.model.help': 'Показаны только модели, доступные по вашей подписке.',
    'settings.tts.model.none': 'Нет',
    'settings.tts.voice': 'Голос',
    'settings.tts.voice.help': 'Голос, пресет или reference id для этой модели.',
    'settings.tts.voice.default': 'По умолчанию модели',
    'settings.tts.voice.none': 'Нет голосов',
    'settings.tts.voice.custom': '{id} (свой)',
    'settings.tts.voice.unavailable': 'Список голосов недоступен.',
    'settings.tts.cap.voiceSample': 'Образец голоса',
    'settings.tts.cap.streaming': 'Поток',
    'settings.tts.cap.multilingual': 'Многоязычный',
    'settings.tts.cap.referenceId': 'Reference id',
    'settings.tts.cap.namedVoices': 'Именованные голоса',
    'settings.tts.test': 'Проверить голос',
    'settings.tts.testing': 'Проверка…',
    'settings.tts.test.help': 'Произносит короткий образец этой моделью и голосом.',
    'settings.tts.testFailed': 'Не удалось воспроизвести проверку.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Образец голоса (WAV)',
    'settings.tts.sample.help': 'Клонировать этот голос по короткому WAV-фрагменту (для поддерживающих моделей).',
    'settings.tts.sample.attached': 'Образец прикреплён · {key}',
    'settings.tts.sample.none': 'Образец не прикреплён.',
    'settings.tts.sample.clear': 'Удалить образец',
    'settings.tts.sample.transcript': 'Транскрипт образца',
    'settings.tts.sample.transcript.help': 'Необязательно: что говорит фрагмент, улучшает клонирование.',
    'settings.tts.sample.uploading': 'Загрузка образца…',
    'settings.tts.sample.failed': 'Не удалось загрузить образец.',
    'settings.agents.avatar.fallback': 'Без выбора используется модель аватара по умолчанию.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Голос',
    'settings.nav.voiceUsage': 'Использование речи',
    'settings.voiceUsage.help':
      'Какие речевые модели использовало приложение, где они работали — на этом устройстве или в облаке — и сколько это стоило.',
    'settings.voiceUsage.title': 'Использование речи',
    'settings.voiceUsage.summary.calls': '{count} вызовов',
    'settings.voiceUsage.summary.cost': 'Стоимость',
    'settings.voiceUsage.filter.kind': 'Тип',
    'settings.voiceUsage.filter.location': 'Где',
    'settings.voiceUsage.filter.agent': 'Агент',
    'settings.voiceUsage.filter.all': 'Все',
    'settings.voiceUsage.kind.stt': 'Речь в текст',
    'settings.voiceUsage.kind.tts': 'Текст в речь',
    'settings.voiceUsage.location.local': 'На устройстве',
    'settings.voiceUsage.location.cloud': 'Облако',
    'settings.voiceUsage.col.time': 'Время',
    'settings.voiceUsage.col.kind': 'Тип',
    'settings.voiceUsage.col.model': 'Модель',
    'settings.voiceUsage.col.agent': 'Агент',
    'settings.voiceUsage.col.subscription': 'Подписка',
    'settings.voiceUsage.col.duration': 'Длительность',
    'settings.voiceUsage.col.generation': 'Генерация',
    'settings.voiceUsage.col.playback': 'Воспроизведение',
    'settings.voiceUsage.col.cost': 'Стоимость',
    'settings.voiceUsage.col.status': 'Статус',
    'settings.voiceUsage.empty':
      'Речевые вызовы пока не записаны. Продиктуйте, разбудите агента или дайте ему заговорить, чтобы увидеть их здесь.',
    'settings.voiceUsage.clear': 'Очистить историю',
    'settings.voiceUsage.clearConfirm': 'Очистить историю использования речи?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Ошибка',
    'settings.voiceUsage.status.cancelled': 'Отменено',
    'settings.voiceUsage.status.live': 'В эфире',
    'settings.voiceUsage.unknownAgent': 'Без агента',
    'settings.voiceUsage.note':
      'Записывается только на этом устройстве. Облачная стоимость — сумма, выставленная регионом; вызовы на устройстве бесплатны.',
    'settings.nav.privacy': 'Конфиденциальность',
    'settings.voice.help': 'Как вы общаетесь с агентами: поочерёдная речь или живой звонок, и что новая реплика делает с текущим воспроизведением.',
    'settings.voice.mode': 'Режим голоса',
    'settings.voice.mode.help': 'Поочерёдная речь распознаёт сказанное, отвечает текстом и может озвучить ответ. Живой звонок держит постоянное аудиосоединение, чтобы вы могли говорить и перебивать естественно.',
    'settings.voice.mode.turns': 'Поочерёдная речь (речь в текст + текст в речь)',
    'settings.voice.mode.realtime': 'Живой голосовой звонок (WebRTC)',
    'settings.voice.interrupt': 'Когда я отправляю сообщение',
    'settings.voice.interrupt.help': 'Что происходит с речью, которая ещё звучит или стоит в очереди, когда вы отправляете новое сообщение.',
    'settings.voice.interrupt.skip_current': 'Остановить текущий ответ, остальные оставить в очереди',
    'settings.voice.interrupt.clear_queue': 'Остановить всё (очистить очередь)',
    'settings.voice.interrupt.off': 'Дать речи доиграть',
    'settings.voice.autoSpeak': 'Озвучивать ответы агента',
    'settings.voice.autoSpeak.help': 'Общий переключатель «Автоголос» с полем ввода чата: пока включён, ответы озвучиваются по мере поступления, а агент просит держать их краткими и удобными для произнесения.',
    'settings.privacy.pipeline': 'Ваш голосовой и чатовый конвейер',
    'settings.privacy.pipeline.help': 'Где выполняется каждый настроенный этап. «На устройстве» — работа не покидает этот компьютер; «Регион» — ваш узел ANX; «публичное облако» — сторонний провайдер.',
    'settings.privacy.stage.llm': 'Модель чата (LLM)',
    'settings.privacy.stage.stt': 'Речь в текст (STT)',
    'settings.privacy.stage.tts': 'Текст в речь (TTS)',
    'settings.privacy.stage.wake': 'Слово активации',
    'settings.privacy.stage.unset': 'Не настроено',
    'settings.privacy.where.onDevice': 'На устройстве',
    'settings.privacy.where.region': 'Регион (приватно)',
    'settings.privacy.where.publicCloud': 'Публичное облако',
    'settings.privacy.where.unknown': 'Неизвестно',
    'settings.privacy.catalog': 'Модели, доступные в чатах',
    'settings.privacy.catalog.help': 'Как размещены модели, доступные по вашей подписке. Приватные и граничные маршруты могут указывать на одно железо; вы видите «приватный» для своего узла и «граничный» для чужого.',
    'settings.privacy.catalog.empty': 'Пока нет доступных моделей.',
    'settings.privacy.badge.public_cloud': 'Публичное облако',
    'settings.privacy.badge.managed_cloud': 'Управляемое облако',
    'settings.privacy.badge.private_cloud': 'Приватно / самохостинг',
    'settings.privacy.badge.edge_processing': 'Граница / на устройстве',
    'settings.privacy.badge.no_logging': 'Без логирования',
    'settings.privacy.badge.no_training': 'Без обучения',
    'settings.privacy.badge.no_moderation': 'Без модерации',
    'settings.privacy.badge.uncensored': 'Без цензуры',
    'settings.privacy.badge.self_hosted': 'Самохостинг',
    'settings.privacy.badge.cloud': 'Облако',
    'settings.privacy.help': 'Где на самом деле работают используемые вами модели: публичное облако, приватный узел или это устройство, и какие этапы конвейера остаются локальными.',
  },

  uk: {
    'settings.nav.general': 'Загальні',
    'settings.nav.notifications': 'Сповіщення',
    'settings.nav.companion': 'Компаньйон',
    'settings.nav.agents': 'Агенти',
    'settings.nav.wake': 'Слова активації',
    'settings.nav.localAi': 'Локальний ШІ',
    'settings.nav.integrations': 'Інтеграції',
    'settings.nav.security': 'Безпека',
    'settings.nav.connection': 'Підключення',
    'settings.nav.developer': 'Розробник',
    'settings.loading': 'Завантаження…',
    'settings.general.help': 'Виберіть мову інтерфейсу цього застосунку.',
    'settings.autostart.title': 'Автозапуск',
    'settings.autostart.enabled': 'Запускати Nexus під час входу',
    'settings.autostart.help':
      'Відкривайте Nexus автоматично під час входу, щоб повідомлення й запити на підтвердження надходили без запуску застосунку.',
    'settings.autostart.unsupported':
      'Автозапуск недоступний у цій системі. Додайте Nexus до програм автозапуску вручну.',
    'settings.autostart.info': 'Як увімкнути вручну',
    'settings.autostart.infoBody':
      'Windows: Параметри → Програми → Автозапуск. macOS: Системні налаштування → Загальні → Об’єкти входу. Linux: додайте Nexus до автозапуску вашого робочого середовища.',
    'settings.companion.help':
      'Як виглядає 3D-компаньйон агента та де він з’являється на екрані.',
    'settings.agents.help':
      'Перевизначте аватар, голос, ім’я для активації та поведінку компаньйона для окремого агента.',
    'settings.wake.help':
      'Активуйте агента вимовленим словом і виберіть, що робить активація.',
    'settings.localAi.help': 'Моделі на пристрої, мовлення та маршрутизація звуку.',
    'settings.integrations.help':
      'Застосунки Nexus, довірені сертифікати та ваші агенти-пристрої в локальній мережі.',
    'settings.security.help':
      'Блокуйте інтерфейс PIN-кодом після періоду бездіяльності.',
    'settings.connection.help': 'Регіон, шлюз і портал, до яких підключається цей клієнт.',
    'settings.developer.help':
      'Робочі каталоги, локальні команди, журнал аудиту та кеш чату.',

    'settings.notifications.suppressWhenLocked.on':
      'увімк. — заблоковані картки не показують вміст',
    'settings.notifications.suppressWhenLocked.off':
      'вимк. — вміст показується навіть при блокуванні',

    'settings.appLock': 'Блокування застосунку',
    'settings.appLock.help':
      'Блокуйте інтерфейс PIN-кодом після періоду бездіяльності. Блокування лише приховує екран — воно ніколи не заважає входу, 2FA чи захищеним операціям.',
    'settings.appLock.enable': 'Блокувати застосунок після бездіяльності',
    'settings.appLock.needPin': '(спершу задайте PIN-код)',
    'settings.appLock.timeout': 'Блокувати через (хвилин бездіяльності)',
    'settings.appLock.minuteOne': '1 хвилина',
    'settings.appLock.minutes': '{count} хвилин',
    'settings.appLock.replacePin': 'Замінити PIN-код',
    'settings.appLock.setPin': 'Задайте PIN-код ({min}–12 цифр)',
    'settings.appLock.replacePinAction': 'Замінити PIN-код',
    'settings.appLock.setPinAction': 'Задати PIN-код',
    'settings.appLock.removePin': 'Видалити PIN-код',
    'settings.appLock.lockNow': 'Заблокувати зараз',
    'settings.appLock.armed': 'Активна · блокування через {minutes} хв',
    'settings.appLock.notArmed': 'Не активна',
    'settings.appLock.recovery':
      'Забули PIN-код? Вийдіть із системи або змініть користувача, щоб скинути його.',

    'settings.companion.avatar': 'Аватар компаньйона',
    'settings.companion.avatar.help':
      'Як поводиться 3D-компаньйон агента. Аватар стежить за курсором, поки перебуває у вікні компаньйона, і продовжує відстежувати його по всьому екрану, коли вказівник залишає вікно.',
    'settings.companion.clickNod': 'Кивати при натисканні',
    'settings.companion.clickNod.help':
      '— відтворювати жест кивка при натисканні на компаньйона.',
    'settings.companion.clickNodGesture': 'Жест кивка при натисканні',
    'settings.companion.clickNodGesture.help':
      'Ідентифікатор кліпу з набору жестів агента (напр. nod, agree).',
    'settings.companion.gazeYaw': 'Діапазон повороту голови — {deg}°',
    'settings.companion.gazeYaw.help':
      'Наскільки голова та шия повертаються до курсора (10–60°). Збільште, якщо відстеження здається жорстким під час руху курсора екраном.',
    'settings.companion.gazePitch': 'Діапазон нахилу голови — {deg}°',
    'settings.companion.gazePitch.help':
      'Наскільки голова киває вгору/вниз до курсора (8–40°).',
    'settings.companion.placement': 'Розміщення компаньйона',
    'settings.companion.placement.help':
      'Де з’являється нове вікно компаньйона. Перекриття уникається зсувом вікна, доки воно не вміститься, а запам’ятовану позицію повторно обмежують при від’єднанні монітора.',
    'settings.companion.placement.mode': 'Позиція за замовчуванням',
    'settings.companion.placement.mode.bottomRight': 'Унизу праворуч',
    'settings.companion.placement.mode.bottomLeft': 'Унизу ліворуч',
    'settings.companion.placement.mode.topRight': 'Угорі праворуч',
    'settings.companion.placement.mode.topLeft': 'Угорі ліворуч',
    'settings.companion.placement.mode.center': 'По центру',
    'settings.companion.placement.mode.rightOfMain': 'Праворуч від головного вікна',
    'settings.companion.placement.mode.rememberLast': 'Запам’ятовувати останню позицію',
    'settings.companion.placement.gap': 'Відступ від краю — {px} px',
    'settings.companion.placement.gap.help': 'Відстань від краю екрана.',
    'settings.companion.placement.rememberPerAgent':
      'Запам’ятовувати окрему позицію для кожного агента',
    'settings.companion.placement.rememberPerAgent.help':
      'Використовується функцією «Запам’ятовувати останню позицію» та перевизначеннями для агентів.',
    'settings.companion.placement.bringMainToFront': 'Виводити головне вікно вперед',
    'settings.companion.placement.bringMainToFront.help':
      'Піднімати головне вікно щоразу, коли компаньйон відкривається автоматично.',
    'settings.companion.debug': 'Налагодження компаньйона',
    'settings.companion.debug.help':
      'Інструменти розробника для 3D-компаньйона. За замовчуванням усе вимкнено; звичайне вікно компаньйона залишається чистим.',
    'settings.companion.debug.motionFeed': 'Панель потоку рухів',
    'settings.companion.debug.motionFeed.help':
      'Живий потік дій (джерело / стан / Δ / операція / деталі).',
    'settings.companion.debug.gestureTest': 'Тестувальник жестів',
    'settings.companion.debug.gestureTest.help':
      'Відтворити будь-який завантажений кліп або запустити всі одноразові.',
    'settings.companion.debug.statusMotions': 'Редактор рухів стану',
    'settings.companion.debug.statusMotions.help':
      'Кліпи, що циклічно відтворюються, поки агент думає / пише.',
    'settings.companion.debug.sceneMode': 'Прохідна сцена',
    'settings.companion.debug.sceneMode.help':
      'Сітка підлоги + межі кімнати, щоб було видно ходьбу / наближення.',
    'settings.companion.debug.forceHint':
      'Ви також можете примусово ввімкнути все це за допомогою ?companionDebug=1 в URL вікна компаньйона.',

    'settings.agents': 'Агенти',
    'settings.agents.shared': 'спільний',
    'settings.agents.empty':
      'Агенти поки недоступні. Увійдіть у систему та спершу додайте агента.',
    'settings.agents.avatar': 'Аватар',
    'settings.agents.avatar.default': 'За замовчуванням (власний агента)',
    'settings.agents.placement': 'Позиція компаньйона',
    'settings.agents.placement.inherit': 'Використати значення за замовчуванням ({mode})',
    'settings.agents.wakeAliases': 'Імена для активації',
    'settings.agents.wakeAliases.help':
      'Додаткові фрази, що активують цього агента, окрім його імені.',
    'settings.agents.ttsModel': 'Модель голосу відповіді',
    'settings.agents.ttsVoice': 'Голос відповіді',
    'settings.agents.tts.inherit': 'Використати значення за замовчуванням',
    'settings.agents.ttsVoice.default': 'Голос за замовчуванням',
    'settings.agents.ttsVoice.none': 'Немає голосів',
    'settings.agents.tts.save': 'Зберегти голос',
    'settings.agents.tts.clear': 'Очистити голос',
    'settings.agents.tts.effective': 'Діє: {model} · {voice}',
    'settings.agents.tts.failed': 'Не вдалося зберегти голос.',
    'settings.agents.openCompanion': 'Відкривати компаньйон цього агента при нових повідомленнях',

    'settings.connection': 'Підключення',
    'settings.connection.region': 'Вузол регіону',
    'settings.connection.gateway': 'Шлюз (необов’язково — за замовчуванням регіон)',
    'settings.connection.gateway.placeholder': 'як у вузла регіону',
    'settings.connection.portal': 'Портал (необов’язково — для перенаправлень)',
    'settings.connection.portal.placeholder': 'регіон може оголосити свій',
    'settings.connection.customCa':
      'Власний CA (PEM, для локальних/самопідписаних вузлів регіону)',
    'settings.connection.save': 'Зберегти підключення',
    'settings.connection.saving': 'Збереження…',
    'settings.connection.saved': 'Збережено',
    'settings.connection.runner': 'Локальний GPU-ранер (BYOK)',
    'settings.connection.runner.help':
      'Відкрийте локальний сервер моделей цієї машини своїм агентам. Ранер обслуговує локальний TLS-проксі, зареєстрований у регіоні як провайдер BYOK edge_gpu_sidecar, щоб ваші агенти використовували ваш GPU без купівлі хмарних токенів.',
    'settings.connection.runner.enabled': 'Запускати локальний ранер, поки виконано вхід',
    'settings.connection.runner.name': 'Назва у виборі моделей',
    'settings.connection.runner.upstream': 'Вищестоящий локальний сервер (сумісний з OpenAI)',
    'settings.connection.runner.scope': 'Область',
    'settings.connection.runner.scope.user': 'user (приватний)',
    'settings.connection.runner.scope.org': 'org (спільний для учасників)',
    'settings.connection.runner.notRunning': 'не запущено',
    'settings.connection.runner.registered': 'зареєстровано',
    'settings.connection.runner.registeredWith': 'зареєстровано · {id}',
    'settings.connection.runner.notRegistered': 'не зареєстровано',
    'settings.connection.runner.cert':
      'локальний сертифікат {fingerprint}… · спливає {expires}',
    'settings.connection.runner.register': 'Зареєструвати в регіоні',
    'settings.connection.runner.stop': 'Зупинити',
    'settings.connection.runner.failed': 'реєстрація не вдалася',

    'settings.integrations.nexusApps': 'Застосунки Nexus',
    'settings.integrations.certificates': 'Довірені сертифікати',
    'settings.integrations.lanAgents': 'Агенти-пристрої в локальній мережі',
    'settings.integrations.lanAgents.help':
      'Вузли-пристрої оголошують себе в локальній мережі через mDNS (_anx._tcp). Коли ввімкнено, клієнт надає перевагу прямому шляху LAN/інтранет до ваших власних агентів-пристроїв замість маршруту через регіон. Вузли з іншого регіону ніколи не вважаються довіреними.',
    'settings.integrations.lanAgents.prefer':
      'Надавати перевагу локальному шляху до моїх агентів-пристроїв',
    'settings.integrations.lanAgents.hostsRooms': 'розміщує кімнати',
    'settings.integrations.lanAgents.none':
      'Відповідних агентів-пристроїв у цій мережі не знайдено.',
    'settings.integrations.lanAgents.scan': 'Сканувати зараз',
    'settings.integrations.lanAgents.scanning': 'Сканування…',
    'settings.integrations.lanAgents.region': 'регіон {region}',
    'settings.integrations.lanAgents.regionForeign':
      'регіон {region} · {count} чужих проігноровано',

    'settings.localAi.models': 'Локальні моделі',
    'settings.localAi.speech': 'Локальні мовні моделі',
    'settings.localAi.audio': 'Аудіопристрої',

    'settings.workspaces': 'Робочі каталоги агента',
    'settings.workspaces.help':
      'Каталоги, які агент може читати або записувати. Перевіряється в головному процесі — шляхи поза цими коренями (включно з виходами через символічні посилання) відхиляються.',
    'settings.workspaces.remove': 'Видалити',
    'settings.workspaces.empty': 'Робочих каталогів поки немає.',
    'settings.workspaces.add': 'Додати',
    'settings.commands': 'Локальні команди',
    'settings.commands.help':
      'Команди за операційними системами, які агент може виконувати, представлені як клієнтські інструменти. Навичка навантаження CPU + GPU постачається за замовчуванням (лише читання).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Пробудження та автопояви',
    'settings.companion.wake.help': 'Коли компаньйон відкривається сам. Налаштування там, де й поведінка: слова пробудження задають голосовий тригер, а «Сповіщення» — поведінку для нових повідомлень.',
    'settings.companion.wake.onWake': 'Слова пробудження',
    'settings.companion.wake.onWake.help': 'Яка фраза пробуджує якого агента.',
    'settings.companion.wake.openWake': 'Налаштувати слова пробудження',
    'settings.companion.wake.onMessage': 'При новому повідомленні',
    'settings.companion.wake.onMessage.help': 'Чи з’являється компаньйон, коли його агент пише вам, а чат у фоні.',
    'settings.companion.wake.openNotifications': 'Налаштувати сповіщення',
    'settings.companion.camera':
      "Кадрування камери",
    'settings.companion.camera.help':
      "Як показано компаньйона: великий план обличчя, голова й плечі, усе тіло або власні параметри камери.",
    'settings.companion.camera.face':
      "Великий план обличчя",
    'settings.companion.camera.bust':
      "Голова й плечі",
    'settings.companion.camera.fullBody':
      "На весь зріст",
    'settings.companion.camera.custom':
      "Власні параметри",
    'settings.companion.camera.distance':
      "Відстань ({m} м)",
    'settings.companion.camera.distance.help':
      "На якій відстані камера від аватара.",
    'settings.companion.camera.height':
      "Висота ({m} м)",
    'settings.companion.camera.height.help':
      "На якій висоті камера над підлогою.",
    'settings.companion.camera.pitch':
      "Нахил униз ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Наскільки камера дивиться вниз на аватара.",
    'settings.companion.camera.fov':
      "Кут огляду ({deg}°)",
    'settings.companion.camera.fov.help':
      "Вертикальний кут об’єктива — ширше показує більше кімнати.",
    'settings.companion.defaultVrm': 'Модель аватара за замовчуванням',
    'settings.companion.defaultVrm.help': 'VRM-модель, з якою показується будь-який агент без власної.',
    'settings.companion.defaultVrm.none': 'Немає (використовувати власну агента)',
    'settings.companion.defaultVrm.empty': 'Локальних моделей аватара ще немає.',
    'settings.companion.defaultVrm.openLibrary': 'Керувати аватарами',
    'settings.companion.size': 'Розмір вікна компаньйона',
    'settings.companion.size.help': 'Розмір щойно відкритого вікна компаньйона. Застосовується під час наступного відкриття.',
    'settings.companion.size.compact': 'Компактний',
    'settings.companion.size.standard': 'Стандартний',
    'settings.companion.size.large': 'Великий',
    'settings.companion.size.custom': 'Власний…',
    'settings.companion.size.width': 'Ширина (px)',
    'settings.companion.size.height': 'Висота (px)',
    'settings.companion.size.preview': 'Відкриється {w} × {h} px.',
    'settings.companion.tts': 'Голос відповіді (типовий для застосунку)',
    'settings.companion.tts.help': 'Модель синтезу мовлення та голос для будь-якого агента без власного голосу.',
    'settings.companion.tts.enabled': 'Озвучувати відповіді типовим голосом',
    'settings.companion.tts.enabled.help': '— якщо агент не має власного голосу, використовувати модель і голос нижче.',
    'settings.companion.tts.chunking': 'Поділ мовлення',
    'settings.companion.tts.chunking.help':
      'Читати довгі відповіді частинами в міру надходження, а не чекати всю відповідь і один довгий аудіофайл.',
    'settings.companion.tts.chunking.enabled': 'Ділити довгі відповіді',
    'settings.companion.tts.chunking.enabled.help':
      'Ділити відповідь на абзаци/речення й читати кожну частину, щойно вона готова.',
    'settings.companion.tts.chunking.parallel': 'Синтезувати наступну частину, поки грає поточна',
    'settings.companion.tts.chunking.parallel.help':
      'Прибирає паузу між частинами; використовує більше паралельної роботи TTS.',
    'settings.companion.tts.chunking.minChars': 'Мінімальна довжина частини (символів)',
    'settings.companion.tts.chunking.minChars.help':
      'Довші частини — менше, але більші завдання TTS; коротші починаються раніше.',
    'settings.companion.tts.chunking.highlight': 'Підсвічувати прочитані частини в чаті',
    'settings.companion.tts.chunking.highlight.help':
      'Показує смугу прогресу під повідомленням, поки частини ставляться в чергу, грають і завершуються.',
    'settings.companion.tts.signIn': 'Увійдіть, щоб завантажити голоси з вашої підписки.',
    'settings.tts.model': 'Модель голосу',
    'settings.tts.model.help': 'Показано лише моделі, доступні за вашою підпискою.',
    'settings.tts.model.none': 'Немає',
    'settings.tts.voice': 'Голос',
    'settings.tts.voice.help': 'Голос, пресет або reference id для цієї моделі.',
    'settings.tts.voice.default': 'Типовий для моделі',
    'settings.tts.voice.none': 'Немає голосів',
    'settings.tts.voice.custom': '{id} (власний)',
    'settings.tts.voice.unavailable': 'Список голосів недоступний.',
    'settings.tts.cap.voiceSample': 'Зразок голосу',
    'settings.tts.cap.streaming': 'Потокове',
    'settings.tts.cap.multilingual': 'Багатомовний',
    'settings.tts.cap.referenceId': 'Reference id',
    'settings.tts.cap.namedVoices': 'Іменовані голоси',
    'settings.tts.test': 'Перевірити голос',
    'settings.tts.testing': 'Перевірка…',
    'settings.tts.test.help': 'Промовляє короткий зразок цією моделлю та голосом.',
    'settings.tts.testFailed': 'Не вдалося відтворити перевірку.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Зразок голосу (WAV)',
    'settings.tts.sample.help': 'Клонувати цей голос із короткого WAV-фрагмента (для моделей, що це підтримують).',
    'settings.tts.sample.attached': 'Зразок прикріплено · {key}',
    'settings.tts.sample.none': 'Зразок не прикріплено.',
    'settings.tts.sample.clear': 'Видалити зразок',
    'settings.tts.sample.transcript': 'Транскрипт зразка',
    'settings.tts.sample.transcript.help': 'Необов’язково: що каже фрагмент, покращує клонування.',
    'settings.tts.sample.uploading': 'Завантаження зразка…',
    'settings.tts.sample.failed': 'Не вдалося завантажити зразок.',
    'settings.agents.avatar.fallback': 'Без вибору використовується модель аватара за замовчуванням.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Голос',
    'settings.nav.voiceUsage': 'Використання мовлення',
    'settings.voiceUsage.help':
      'Які мовленнєві моделі використовував застосунок, де вони працювали — на цьому пристрої чи в хмарі — і скільки це коштувало.',
    'settings.voiceUsage.title': 'Використання мовлення',
    'settings.voiceUsage.summary.calls': '{count} викликів',
    'settings.voiceUsage.summary.cost': 'Вартість',
    'settings.voiceUsage.filter.kind': 'Тип',
    'settings.voiceUsage.filter.location': 'Де',
    'settings.voiceUsage.filter.agent': 'Агент',
    'settings.voiceUsage.filter.all': 'Усі',
    'settings.voiceUsage.kind.stt': 'Мовлення в текст',
    'settings.voiceUsage.kind.tts': 'Текст у мовлення',
    'settings.voiceUsage.location.local': 'На пристрої',
    'settings.voiceUsage.location.cloud': 'Хмара',
    'settings.voiceUsage.col.time': 'Час',
    'settings.voiceUsage.col.kind': 'Тип',
    'settings.voiceUsage.col.model': 'Модель',
    'settings.voiceUsage.col.agent': 'Агент',
    'settings.voiceUsage.col.subscription': 'Підписка',
    'settings.voiceUsage.col.duration': 'Тривалість',
    'settings.voiceUsage.col.generation': 'Генерація',
    'settings.voiceUsage.col.playback': 'Відтворення',
    'settings.voiceUsage.col.cost': 'Вартість',
    'settings.voiceUsage.col.status': 'Статус',
    'settings.voiceUsage.empty':
      'Мовленнєвих викликів ще не записано. Продиктуйте, розбудіть агента або дайте йому заговорити, щоб побачити їх тут.',
    'settings.voiceUsage.clear': 'Очистити історію',
    'settings.voiceUsage.clearConfirm': 'Очистити історію використання мовлення?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Помилка',
    'settings.voiceUsage.status.cancelled': 'Скасовано',
    'settings.voiceUsage.status.live': 'У прямому ефірі',
    'settings.voiceUsage.unknownAgent': 'Без агента',
    'settings.voiceUsage.note':
      'Записується лише на цьому пристрої. Хмарна вартість — сума, виставлена регіоном; виклики на пристрої безкоштовні.',
    'settings.nav.privacy': 'Конфіденційність',
    'settings.voice.help': 'Як ви спілкуєтесь з агентами: почергова мова або живий дзвінок, і що нове повідомлення робить із поточним відтворенням.',
    'settings.voice.mode': 'Режим голосу',
    'settings.voice.mode.help': 'Почергова мова розпізнає сказане, відповідає текстом і може озвучити відповідь. Живий дзвінок тримає постійне аудіоз\'єднання, щоб ви могли говорити й перебивати природно.',
    'settings.voice.mode.turns': 'Почергова мова (мовлення в текст + текст у мовлення)',
    'settings.voice.mode.realtime': 'Живий голосовий дзвінок (WebRTC)',
    'settings.voice.interrupt': 'Коли я надсилаю повідомлення',
    'settings.voice.interrupt.help': 'Що відбувається з мовленням, яке ще звучить або в черзі, коли ви надсилаєте нове повідомлення.',
    'settings.voice.interrupt.skip_current': 'Зупинити поточну відповідь, решту залишити в черзі',
    'settings.voice.interrupt.clear_queue': 'Зупинити все (очистити чергу)',
    'settings.voice.interrupt.off': 'Дати мовленню дозвучати',
    'settings.voice.autoSpeak': 'Озвучувати відповіді агента',
    'settings.voice.autoSpeak.help': 'Спільний перемикач «Автоголос» з полем введення чату: поки увімкнено, відповіді озвучуються в міру надходження, а агента просять робити їх короткими й зручними для вимови.',
    'settings.privacy.pipeline': 'Ваш голосовий і чатовий конвеєр',
    'settings.privacy.pipeline.help': 'Де виконується кожен налаштований етап. «На пристрої» — робота не залишає цей комп\'ютер; «Регіон» — ваш вузол ANX; «публічна хмара» — сторонній провайдер.',
    'settings.privacy.stage.llm': 'Модель чату (LLM)',
    'settings.privacy.stage.stt': 'Мовлення в текст (STT)',
    'settings.privacy.stage.tts': 'Текст у мовлення (TTS)',
    'settings.privacy.stage.wake': 'Слово активації',
    'settings.privacy.stage.unset': 'Не налаштовано',
    'settings.privacy.where.onDevice': 'На пристрої',
    'settings.privacy.where.region': 'Регіон (приватно)',
    'settings.privacy.where.publicCloud': 'Публічна хмара',
    'settings.privacy.where.unknown': 'Невідомо',
    'settings.privacy.catalog': 'Моделі, доступні в чатах',
    'settings.privacy.catalog.help': 'Як розміщені моделі, доступні за вашою підпискою. Приватні та граничні маршрути можуть вказувати на те саме обладнання; ви бачите «приватний» для свого вузла і «граничний» для чужого.',
    'settings.privacy.catalog.empty': 'Поки немає доступних моделей.',
    'settings.privacy.badge.public_cloud': 'Публічна хмара',
    'settings.privacy.badge.managed_cloud': 'Керована хмара',
    'settings.privacy.badge.private_cloud': 'Приватно / самостійний хостинг',
    'settings.privacy.badge.edge_processing': 'Границя / на пристрої',
    'settings.privacy.badge.no_logging': 'Без логування',
    'settings.privacy.badge.no_training': 'Без навчання',
    'settings.privacy.badge.no_moderation': 'Без модерації',
    'settings.privacy.badge.uncensored': 'Без цензури',
    'settings.privacy.badge.self_hosted': 'Самостійний хостинг',
    'settings.privacy.badge.cloud': 'Хмара',
    'settings.privacy.help': 'Де насправді працюють моделі, які ви використовуєте: публічна хмара, приватний вузол чи цей пристрій, і які етапи конвеєра залишаються локальними.',
  },

  et: {
    'settings.nav.general': 'Üldine',
    'settings.nav.notifications': 'Teavitused',
    'settings.nav.companion': 'Kaaslane',
    'settings.nav.agents': 'Agendid',
    'settings.nav.wake': 'Äratussõnad',
    'settings.nav.localAi': 'Kohalik tehisintellekt',
    'settings.nav.integrations': 'Integratsioonid',
    'settings.nav.security': 'Turvalisus',
    'settings.nav.connection': 'Ühendus',
    'settings.nav.developer': 'Arendaja',
    'settings.loading': 'Laadimine…',
    'settings.general.help': 'Valige selle rakenduse liidese keel.',
    'settings.autostart.title': 'Automaatkäivitus',
    'settings.autostart.enabled': 'Käivita Nexus sisselogimisel',
    'settings.autostart.help':
      'Ava Nexus sisselogimisel automaatselt, et uued sõnumid ja kinnitused jõuaksid sinuni ilma rakendust avamata.',
    'settings.autostart.unsupported':
      'Automaatkäivitus pole selles süsteemis saadaval. Lisa Nexus käsitsi oma käivitusrakenduste hulka.',
    'settings.autostart.info': 'Kuidas käsitsi lubada',
    'settings.autostart.infoBody':
      'Windows: Sätted → Rakendused → Käivitus. macOS: Süsteemisätted → Üldine → Sisselogimisüksused. Linux: lisa Nexus oma töölauakeskkonna automaatkäivituse rakenduste hulka.',
    'settings.companion.help':
      'Kuidas 3D-agendikaaslane välja näeb ja kuhu ekraanil ilmub.',
    'settings.agents.help':
      'Asendage ühe agendi avatar, hääl, äratushüüdnimi ja kaaslase käitumine.',
    'settings.wake.help':
      'Äratage agent öeldud sõnaga ja valige, mida äratamine teeb.',
    'settings.localAi.help': 'Seadmes olevad mudelid, kõne ja heliväljundi suunamine.',
    'settings.integrations.help':
      'Nexuse rakendused, usaldusväärsed sertifikaadid ja teie LAN-i varavagendid.',
    'settings.security.help':
      'Lukustage liides PIN-koodiga pärast tegevusetuse perioodi.',
    'settings.connection.help': 'Regioon, lüüs ja portaal, millega see töölaud ühendub.',
    'settings.developer.help':
      'Tööruumid, kohalikud käsunõuded, auditi jälg ja vestluse vahemälu.',

    'settings.notifications.suppressWhenLocked.on':
      'sees — lukustatud kaardid ei näita sisu',
    'settings.notifications.suppressWhenLocked.off':
      'väljas — sisu näidatakse ka lukustatult',

    'settings.appLock': 'Rakenduse lukk',
    'settings.appLock.help':
      'Lukustage liides PIN-koodiga pärast tegevusetuse perioodi. Lukk peidab ainult ekraani — see ei blokeeri kunagi sisselogimist, 2FA-d ega ühtki turvalist toimingut.',
    'settings.appLock.enable': 'Lukusta rakendus pärast tegevusetust',
    'settings.appLock.needPin': '(määrake esmalt PIN-kood)',
    'settings.appLock.timeout': 'Lukusta pärast (tegevusetuse minuteid)',
    'settings.appLock.minuteOne': '1 minut',
    'settings.appLock.minutes': '{count} minutit',
    'settings.appLock.replacePin': 'Asenda PIN-kood',
    'settings.appLock.setPin': 'Määrake PIN-kood ({min}–12 numbrit)',
    'settings.appLock.replacePinAction': 'Asenda PIN-kood',
    'settings.appLock.setPinAction': 'Määra PIN-kood',
    'settings.appLock.removePin': 'Eemalda PIN-kood',
    'settings.appLock.lockNow': 'Lukusta kohe',
    'settings.appLock.armed': 'Aktiivne · lukustub {minutes} min pärast',
    'settings.appLock.notArmed': 'Ei ole aktiivne',
    'settings.appLock.recovery':
      'Unustasite PIN-koodi? Logige välja või vahetage kasutajat, et see lähtestada.',

    'settings.companion.avatar': 'Kaaslase avatar',
    'settings.companion.avatar.help':
      'Kuidas 3D-agendikaaslane käitub. Avatar järgib teie kursorit, kuni viibib kaaslase aknas, ja jätkab jälgimist üle kogu ekraani, kui kursor aknast lahkub.',
    'settings.companion.clickNod': 'Nooguta klõpsamisel',
    'settings.companion.clickNod.help':
      '— esita noogutuse žest, kui kaaslast klõpsate.',
    'settings.companion.clickNodGesture': 'Klõpsu noogutuse žest',
    'settings.companion.clickNodGesture.help':
      'Klipi id agendi žestipaketist (nt nod, agree).',
    'settings.companion.gazeYaw': 'Pea pöörde ulatus — {deg}°',
    'settings.companion.gazeYaw.help':
      'Kui kaugele pea/kael kursori poole pöörduvad (10–60°). Suurendage, kui jälgimine tundub jäik, kui kursor ekraanil liigub.',
    'settings.companion.gazePitch': 'Pea kalde ulatus — {deg}°',
    'settings.companion.gazePitch.help':
      'Kui palju pea kursori poole üles/alla noogutab (8–40°).',
    'settings.companion.placement': 'Kaaslase paigutus',
    'settings.companion.placement.help':
      'Kuhu äsja avatud kaaslase aken ilmub. Ülekattumist välditakse akna nihutamisega, kuni see mahub, ja meelespeetud asukoht piiratakse uuesti, kui monitor lahutatakse.',
    'settings.companion.placement.mode': 'Vaikimisi asukoht',
    'settings.companion.placement.mode.bottomRight': 'All paremal',
    'settings.companion.placement.mode.bottomLeft': 'All vasakul',
    'settings.companion.placement.mode.topRight': 'Ülal paremal',
    'settings.companion.placement.mode.topLeft': 'Ülal vasakul',
    'settings.companion.placement.mode.center': 'Keskel',
    'settings.companion.placement.mode.rightOfMain': 'Põhiaknast paremal',
    'settings.companion.placement.mode.rememberLast': 'Jäta viimane asukoht meelde',
    'settings.companion.placement.gap': 'Serva veeris — {px} px',
    'settings.companion.placement.gap.help': 'Ekraani servast hoitav kaugus.',
    'settings.companion.placement.rememberPerAgent': 'Jäta iga agendi jaoks eraldi asukoht meelde',
    'settings.companion.placement.rememberPerAgent.help':
      'Kasutavad funktsioon „Jäta viimane asukoht meelde“ ja agendipõhised asendused.',
    'settings.companion.placement.bringMainToFront': 'Too põhiaken ette',
    'settings.companion.placement.bringMainToFront.help':
      'Tõstab põhiakna ette alati, kui kaaslane avaneb automaatselt.',
    'settings.companion.debug': 'Kaaslase silumine',
    'settings.companion.debug.help':
      '3D-agendikaaslase arendusvaated. Vaikimisi kõik väljas; tavaline kaaslase aken jääb puhtaks.',
    'settings.companion.debug.motionFeed': 'Liikumisvoo paneel',
    'settings.companion.debug.motionFeed.help':
      'Reaalajas tegevusvoog (allikas / olek / Δ / op / detail).',
    'settings.companion.debug.gestureTest': 'Žestide testija',
    'settings.companion.debug.gestureTest.help':
      'Esita ükskõik millist laetud klippi või käivita kõik ühekordsed.',
    'settings.companion.debug.statusMotions': 'Oleku-liikumiste redaktor',
    'settings.companion.debug.statusMotions.help':
      'Klipid, mida tsüklitakse, kui agent mõtleb / kirjutab.',
    'settings.companion.debug.sceneMode': 'Kõnnitav stseen',
    'settings.companion.debug.sceneMode.help':
      'Põranda ruudustik + ruumi piirid, et kõndimine / lähenemine oleks nähtav.',
    'settings.companion.debug.forceHint':
      'Saate kõik selle ka sunniviisiliselt sisse lülitada, lisades kaaslase akna URL-ile ?companionDebug=1.',

    'settings.agents': 'Agendid',
    'settings.agents.shared': 'jagatud',
    'settings.agents.empty':
      'Ühtegi agenti pole veel saadaval. Logige sisse ja lisage esmalt agent.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Vaikimisi (agendi oma)',
    'settings.agents.placement': 'Kaaslase asukoht',
    'settings.agents.placement.inherit': 'Kasuta vaikimisi ({mode})',
    'settings.agents.wakeAliases': 'Äratushüüdnimed',
    'settings.agents.wakeAliases.help':
      'Lisafraasid, mis äratavad selle agendi lisaks tema nimele.',
    'settings.agents.ttsModel': 'Vastuse häälemudel',
    'settings.agents.ttsVoice': 'Vastuse hääl',
    'settings.agents.tts.inherit': 'Kasuta vaikimisi',
    'settings.agents.ttsVoice.default': 'Vaikehääl',
    'settings.agents.ttsVoice.none': 'Hääli pole',
    'settings.agents.tts.save': 'Salvesta hääl',
    'settings.agents.tts.clear': 'Tühjenda hääl',
    'settings.agents.tts.effective': 'Kehtiv: {model} · {voice}',
    'settings.agents.tts.failed': 'Häält ei saanud salvestada.',
    'settings.agents.openCompanion': 'Ava selle agendi kaaslane uute sõnumite korral',

    'settings.connection': 'Ühendus',
    'settings.connection.region': 'Regiooni sõlm',
    'settings.connection.gateway': 'Lüüs (valikuline — vaikimisi regioon)',
    'settings.connection.gateway.placeholder': 'sama mis regiooni sõlm',
    'settings.connection.portal': 'Portaal (valikuline — ümbersuunamisteks)',
    'settings.connection.portal.placeholder': 'regioon võib teatada oma',
    'settings.connection.customCa':
      'Kohandatud CA (PEM, kohalike/iseallkirjastatud regiooni sõlmede jaoks)',
    'settings.connection.save': 'Salvesta ühendus',
    'settings.connection.saving': 'Salvestamine…',
    'settings.connection.saved': 'Salvestatud',
    'settings.connection.runner': 'Kohalik GPU-jooksutaja (BYOK)',
    'settings.connection.runner.help':
      'Avage selle masina kohalik mudeliserver oma agentidele. Jooksutaja pakub lokaalset TLS-puhverserverit, mis on regioonis registreeritud BYOK-proviraiderina edge_gpu_sidecar, et teie agendid saaksid kasutada teie oma GPU-d ilma pilvetokeneid ostmata.',
    'settings.connection.runner.enabled': 'Käivita kohalik jooksutaja sisselogituna',
    'settings.connection.runner.name': 'Nimetus mudelivalikus',
    'settings.connection.runner.upstream': 'Ülesvoolu kohalik server (OpenAI-ühilduv)',
    'settings.connection.runner.scope': 'Ulatus',
    'settings.connection.runner.scope.user': 'user (privaatne)',
    'settings.connection.runner.scope.org': 'org (liikmetega jagatud)',
    'settings.connection.runner.notRunning': 'ei tööta',
    'settings.connection.runner.registered': 'registreeritud',
    'settings.connection.runner.registeredWith': 'registreeritud · {id}',
    'settings.connection.runner.notRegistered': 'ei ole registreeritud',
    'settings.connection.runner.cert':
      'lokaalne sertifikaat {fingerprint}… · aegub {expires}',
    'settings.connection.runner.register': 'Registreeri regioonis',
    'settings.connection.runner.stop': 'Peata',
    'settings.connection.runner.failed': 'registreerimine ebaõnnestus',

    'settings.integrations.nexusApps': 'Nexuse rakendused',
    'settings.integrations.certificates': 'Usaldusväärsed sertifikaadid',
    'settings.integrations.lanAgents': 'LAN-i varavagendid',
    'settings.integrations.lanAgents.help':
      'Varavsõlmed teavitavad end kohalikus võrgus mDNS-i (_anx._tcp) kaudu. Kui see on lubatud, eelistab töölaud otsest LAN/i ettevõrgu teed teie enda varavagentidele, mitte regiooni kaudu suunamist. Teise regiooni sõlmi ei usaldata kunagi.',
    'settings.integrations.lanAgents.prefer':
      'Eelista kohalikku teed minu varavagentidele',
    'settings.integrations.lanAgents.hostsRooms': 'majutab ruume',
    'settings.integrations.lanAgents.none':
      'Selles võrgus ei leitud sobivaid varavagente.',
    'settings.integrations.lanAgents.scan': 'Skaneeri kohe',
    'settings.integrations.lanAgents.scanning': 'Skaneerimine…',
    'settings.integrations.lanAgents.region': 'regioon {region}',
    'settings.integrations.lanAgents.regionForeign':
      'regioon {region} · {count} võõrast eiratud',

    'settings.localAi.models': 'Kohalikud mudelid',
    'settings.localAi.speech': 'Kohalikud kõnemudelid',
    'settings.localAi.audio': 'Heliseadmed',

    'settings.workspaces': 'Agendi tööruumid',
    'settings.workspaces.help':
      'Kataloogid, mida agent võib lugeda või kirjutada. Jõustatakse põhiprotsessis — neist juurtest väljapoole jäävad teed (sh sümbollingi kaudu väljumised) lükatakse tagasi.',
    'settings.workspaces.remove': 'Eemalda',
    'settings.workspaces.empty': 'Tööruume veel pole.',
    'settings.workspaces.add': 'Lisa',
    'settings.commands': 'Kohalikud käsunõuded',
    'settings.commands.help':
      'Operatsioonisüsteemipõhised käsud, mida agent võib käivitada, pakutud klienditööriistadena. CPU + GPU koormuse nõue on vaikimisi kaasas (kirjutuskaitstud).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Äratamine ja automaatne avanemine',
    'settings.companion.wake.help': 'Millal kaaslane ise avaneb. Juhtelemendid on seal, kus käituminegi: äratussõnad määravad kõnetriggeri ja Teated määrab uute sõnumite käitumise.',
    'settings.companion.wake.onWake': 'Äratussõnad',
    'settings.companion.wake.onWake.help': 'Milline fraas äratab millise agendi.',
    'settings.companion.wake.openWake': 'Seadista äratussõnu',
    'settings.companion.wake.onMessage': 'Uue sõnumi korral',
    'settings.companion.wake.onMessage.help': 'Kas kaaslane avaneb, kui tema agent kirjutab teile, kui vestlus on taustal.',
    'settings.companion.wake.openNotifications': 'Seadista teavitusi',
    'settings.companion.camera':
      "Kaamera raamimine",
    'settings.companion.camera.help':
      "Kuidas kaaslast ekraanil raamitakse: lähivõte näost, pea ja õlad, terve keha või sinu enda kaameraväärtused.",
    'settings.companion.camera.face':
      "Lähivõte näost",
    'settings.companion.camera.bust':
      "Pea ja õlad",
    'settings.companion.camera.fullBody':
      "Terve keha",
    'settings.companion.camera.custom':
      "Kohandatud",
    'settings.companion.camera.distance':
      "Kaugus ({m} m)",
    'settings.companion.camera.distance.help':
      "Kui kaugel on kaamera avatarist.",
    'settings.companion.camera.height':
      "Kõrgus ({m} m)",
    'settings.companion.camera.height.help':
      "Kui kõrgel on kaamera maapinnast.",
    'settings.companion.camera.pitch':
      "Allapoole kalle ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Kui palju vaatab kaamera avatari poole alla.",
    'settings.companion.camera.fov':
      "Vaateväli ({deg}°)",
    'settings.companion.camera.fov.help':
      "Objektiivi vertikaalnurk — laiem mahutab rohkem ruumi.",
    'settings.companion.defaultVrm': 'Vaikimisi avatari mudel',
    'settings.companion.defaultVrm.help': 'VRM-mudel, millega kuvatakse iga agent, kellel oma mudelit pole.',
    'settings.companion.defaultVrm.none': 'Puudub (kasuta agendi oma)',
    'settings.companion.defaultVrm.empty': 'Kohalikke avatari mudeleid veel pole.',
    'settings.companion.defaultVrm.openLibrary': 'Halda avatare',
    'settings.companion.size': 'Kaaslase akna suurus',
    'settings.companion.size.help': 'Kui suur on vastavatud kaaslase aken. Rakendub järgmisel avamisel.',
    'settings.companion.size.compact': 'Kompaktne',
    'settings.companion.size.standard': 'Tavaline',
    'settings.companion.size.large': 'Suur',
    'settings.companion.size.custom': 'Kohandatud…',
    'settings.companion.size.width': 'Laius (px)',
    'settings.companion.size.height': 'Kõrgus (px)',
    'settings.companion.size.preview': 'Avatakse {w} × {h} px.',
    'settings.companion.tts': 'Vastusehääl (rakenduse vaikeväärtus)',
    'settings.companion.tts.help': 'Kõnesünteesi mudel ja hääl, mida kasutab iga agent, kellel oma häält pole.',
    'settings.companion.tts.enabled': 'Loe vastused ette vaikehäälega',
    'settings.companion.tts.enabled.help': '— kui agendil pole oma häält, kasuta allolevat mudelit ja häält.',
    'settings.companion.tts.chunking': 'Kõne tükeldamine',
    'settings.companion.tts.chunking.help':
      'Loe pikki vastuseid tükkidena voo ajal, mitte ära oota tervet vastust ja üht pikka helifaili.',
    'settings.companion.tts.chunking.enabled': 'Tükelda pikad vastused',
    'settings.companion.tts.chunking.enabled.help':
      'Jaga vastus lõikudeks/lauseteks ja loe igaüks kohe, kui see valmis on.',
    'settings.companion.tts.chunking.parallel': 'Sünteesi järgmine tükk, kui praegune mängib',
    'settings.companion.tts.chunking.parallel.help':
      'Eemaldab tükkide vahelise pausi; kasutab rohkem paralleelset TTS-tööd.',
    'settings.companion.tts.chunking.minChars': 'Tüki minimaalne pikkus (tähemärki)',
    'settings.companion.tts.chunking.minChars.help':
      'Pikemad tükid tähendavad vähem ja suuremaid TTS-töid; lühemad algavad varem.',
    'settings.companion.tts.chunking.highlight': 'Tõsta loetud tükid vestluses esile',
    'settings.companion.tts.chunking.highlight.help':
      'Näitab sõnumi all edenemisriba, kui tükid järjekorda pannakse, mängivad ja lõpevad.',
    'settings.companion.tts.signIn': 'Logige sisse, et laadida teie tellimusse kuuluvad hääled.',
    'settings.tts.model': 'Häälemudel',
    'settings.tts.model.help': 'Kuvatakse ainult teie tellimusse kuuluvad mudelid.',
    'settings.tts.model.none': 'Puudub',
    'settings.tts.voice': 'Hääl',
    'settings.tts.voice.help': 'Selle mudeli hääl, eelseade või viite-ID.',
    'settings.tts.voice.default': 'Mudeli vaikeväärtus',
    'settings.tts.voice.none': 'Hääli pole',
    'settings.tts.voice.custom': '{id} (kohandatud)',
    'settings.tts.voice.unavailable': 'Häälte loend pole saadaval.',
    'settings.tts.cap.voiceSample': 'Häälenäidis',
    'settings.tts.cap.streaming': 'Voogedastus',
    'settings.tts.cap.multilingual': 'Mitmekeelne',
    'settings.tts.cap.referenceId': 'Viite-ID',
    'settings.tts.cap.namedVoices': 'Nimetatud hääled',
    'settings.tts.test': 'Testi häält',
    'settings.tts.testing': 'Testimine…',
    'settings.tts.test.help': 'Loeb lühikese näidise selle mudeli ja häälega.',
    'settings.tts.testFailed': 'Testi ei saanud esitada.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Häälenäidis (WAV)',
    'settings.tts.sample.help': 'Klooni see hääl lühikesest WAV-lõigust (mudelid, mis seda toetavad).',
    'settings.tts.sample.attached': 'Näidis lisatud · {key}',
    'settings.tts.sample.none': 'Näidist pole lisatud.',
    'settings.tts.sample.clear': 'Eemalda näidis',
    'settings.tts.sample.transcript': 'Näidise transkriptsioon',
    'settings.tts.sample.transcript.help': 'Valikuline: mida lõik ütleb, parandab kloonimist.',
    'settings.tts.sample.uploading': 'Näidise üleslaadimine…',
    'settings.tts.sample.failed': 'Näidist ei saanud üles laadida.',
    'settings.agents.avatar.fallback': 'Valimata kasutatakse vaikimisi avatari mudelit.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Hääl',
    'settings.nav.voiceUsage': 'Kõnekasutus',
    'settings.voiceUsage.help':
      'Milliseid kõnemudeleid see rakendus kasutas, kas need töötasid selles seadmes või pilves, ja kui palju need maksid.',
    'settings.voiceUsage.title': 'Kõnekasutus',
    'settings.voiceUsage.summary.calls': '{count} kutset',
    'settings.voiceUsage.summary.cost': 'Kulu',
    'settings.voiceUsage.filter.kind': 'Tüüp',
    'settings.voiceUsage.filter.location': 'Kus',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'Kõik',
    'settings.voiceUsage.kind.stt': 'Kõne tekstiks',
    'settings.voiceUsage.kind.tts': 'Tekst kõneks',
    'settings.voiceUsage.location.local': 'Seadmes',
    'settings.voiceUsage.location.cloud': 'Pilv',
    'settings.voiceUsage.col.time': 'Aeg',
    'settings.voiceUsage.col.kind': 'Tüüp',
    'settings.voiceUsage.col.model': 'Mudel',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Tellimus',
    'settings.voiceUsage.col.duration': 'Kestus',
    'settings.voiceUsage.col.generation': 'Genereerimine',
    'settings.voiceUsage.col.playback': 'Taasesitus',
    'settings.voiceUsage.col.cost': 'Kulu',
    'settings.voiceUsage.col.status': 'Olek',
    'settings.voiceUsage.empty':
      'Kõnekutsed puuduvad. Dikteeri, ärata agent või lase tal rääkida, et neid siin näha.',
    'settings.voiceUsage.clear': 'Tühjenda ajalugu',
    'settings.voiceUsage.clearConfirm': 'Kas tühjendada kõnekasutuse ajalugu?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Ebaõnnestus',
    'settings.voiceUsage.status.cancelled': 'Tühistatud',
    'settings.voiceUsage.status.live': 'Otse',
    'settings.voiceUsage.unknownAgent': 'Agent puudub',
    'settings.voiceUsage.note':
      'Salvestatakse ainult selles seadmes. Pilvekulu on regiooni esitatud summa; seadmes tehtud kutsed on tasuta.',
    'settings.nav.privacy': 'Privaatsus',
    'settings.voice.help': 'Kuidas te agentidega räägite: kordamööda kõne või otsekõne, ja mida uus sõnum teeb käimasoleva kõnega.',
    'settings.voice.mode': 'Hääle režiim',
    'settings.voice.mode.help': 'Kordamööda kõne transkribeerib sinu jutu, vastab tekstiga ja võib vastuse ette lugeda. Otsekõne hoiab pidevat heliühendust, et saaksid loomulikult rääkida ja vahele segada.',
    'settings.voice.mode.turns': 'Kordamööda kõne (kõne tekstiks + tekst kõneks)',
    'settings.voice.mode.realtime': 'Otsekõne (WebRTC)',
    'settings.voice.interrupt': 'Kui saadan sõnumi',
    'settings.voice.interrupt.help': 'Mis juhtub kõnega, mis veel mängib või on järjekorras, kui saadad uue sõnumi.',
    'settings.voice.interrupt.skip_current': 'Peata praegune vastus, jäta ülejäänud järjekorda',
    'settings.voice.interrupt.clear_queue': 'Peata kõik (tühjenda järjekord)',
    'settings.voice.interrupt.off': 'Lase kõnel lõpuni mängida',
    'settings.voice.autoSpeak': 'Loe agendi vastused ette',
    'settings.voice.autoSpeak.help': 'Jagab vestlusvälja „Automaatne hääl“ lülitit: kui see on sees, loetakse vastused saabudes ette ja agenti palutakse hoida need lühikesed ja hääldussõbralikud.',
    'settings.privacy.pipeline': 'Sinu hääle- ja vestlusvoog',
    'settings.privacy.pipeline.help': 'Kus iga seadistatud etapp töötab. „Seadmes“ tähendab, et töö ei lahku sellest arvutist; „Regioon“ on sinu ANX-sõlm; „avalik pilv“ on kolmanda osapoole teenus.',
    'settings.privacy.stage.llm': 'Vestlusmudel (LLM)',
    'settings.privacy.stage.stt': 'Kõne tekstiks (STT)',
    'settings.privacy.stage.tts': 'Tekst kõneks (TTS)',
    'settings.privacy.stage.wake': 'Äratussõna',
    'settings.privacy.stage.unset': 'Seadistamata',
    'settings.privacy.where.onDevice': 'Seadmes',
    'settings.privacy.where.region': 'Regioon (privaatne)',
    'settings.privacy.where.publicCloud': 'Avalik pilv',
    'settings.privacy.where.unknown': 'Teadmata',
    'settings.privacy.catalog': 'Vestlustes saadaval olevad mudelid',
    'settings.privacy.catalog.help': 'Kuidas sinu tellimusega kaasnevad mudelid majutatakse. Privaatsed ja servamarsruudid võivad osutada samale riistvarale; sina näed „privaatne“ oma sõlme ja „serv“ teise oma jaoks.',
    'settings.privacy.catalog.empty': 'Mudeleid pole veel saadaval.',
    'settings.privacy.badge.public_cloud': 'Avalik pilv',
    'settings.privacy.badge.managed_cloud': 'Hallatud pilv',
    'settings.privacy.badge.private_cloud': 'Privaatne / ise majutatud',
    'settings.privacy.badge.edge_processing': 'Serv / seadmes',
    'settings.privacy.badge.no_logging': 'Logimiseta',
    'settings.privacy.badge.no_training': 'Treenimiseta',
    'settings.privacy.badge.no_moderation': 'Modereerimiseta',
    'settings.privacy.badge.uncensored': 'Tsenseerimata',
    'settings.privacy.badge.self_hosted': 'Ise majutatud',
    'settings.privacy.badge.cloud': 'Pilv',
    'settings.privacy.help': 'Kus sinu kasutatavad mudelid tegelikult töötavad – avalik pilv, privaatne sõlm või see seade – ja millised voo etapid jäävad kohalikuks.',
  },

  it: {
    'settings.nav.general': 'Generale',
    'settings.nav.notifications': 'Notifiche',
    'settings.nav.companion': 'Compagno',
    'settings.nav.agents': 'Agenti',
    'settings.nav.wake': 'Parole di attivazione',
    'settings.nav.localAi': 'IA locale',
    'settings.nav.integrations': 'Integrazioni',
    'settings.nav.security': 'Sicurezza',
    'settings.nav.connection': 'Connessione',
    'settings.nav.developer': 'Sviluppatore',
    'settings.loading': 'Caricamento…',
    'settings.general.help': 'Scegli la lingua dell’interfaccia per questa app.',
    'settings.autostart.title': 'Avvio automatico',
    'settings.autostart.enabled': 'Avvia Nexus all’accesso',
    'settings.autostart.help':
      'Apri Nexus automaticamente all’accesso, così messaggi e approvazioni arrivano senza avviarlo.',
    'settings.autostart.unsupported':
      'L’avvio automatico non è disponibile su questo sistema. Aggiungi Nexus manualmente alle app di avvio.',
    'settings.autostart.info': 'Come abilitarlo manualmente',
    'settings.autostart.infoBody':
      'Windows: Impostazioni → App → Avvio. macOS: Impostazioni di Sistema → Generali → Elementi login. Linux: aggiungi Nexus alle applicazioni di avvio del tuo ambiente desktop.',
    'settings.companion.help':
      'L’aspetto del compagno agente 3D e dove appare sullo schermo.',
    'settings.agents.help':
      'Sostituisci avatar, voce, soprannome di attivazione e comportamento del compagno per un singolo agente.',
    'settings.wake.help':
      'Attiva un agente con una parola pronunciata e scegli cosa fa un’attivazione.',
    'settings.localAi.help': 'Modelli sul dispositivo, voce e instradamento audio.',
    'settings.integrations.help':
      'App Nexus, certificati attendibili e i tuoi agenti asset in LAN.',
    'settings.security.help':
      'Blocca l’interfaccia con un PIN dopo un periodo di inattività.',
    'settings.connection.help': 'La regione, il gateway e il portale a cui si connette questo desktop.',
    'settings.developer.help':
      'Aree di lavoro, competenze di comando locali, registro di controllo e cache della chat.',

    'settings.notifications.suppressWhenLocked.on':
      'attivo — le schede bloccate non mostrano contenuto',
    'settings.notifications.suppressWhenLocked.off':
      'disattivo — il contenuto è mostrato anche quando è bloccato',

    'settings.appLock': 'Blocco app',
    'settings.appLock.help':
      'Blocca l’interfaccia con un PIN dopo un periodo di inattività. Il blocco nasconde solo lo schermo — non blocca mai l’accesso, il 2FA o qualsiasi operazione sicura.',
    'settings.appLock.enable': 'Blocca l’app dopo inattività',
    'settings.appLock.needPin': '(imposta prima un PIN)',
    'settings.appLock.timeout': 'Blocca dopo (minuti di inattività)',
    'settings.appLock.minuteOne': '1 minuto',
    'settings.appLock.minutes': '{count} minuti',
    'settings.appLock.replacePin': 'Sostituisci PIN',
    'settings.appLock.setPin': 'Imposta un PIN ({min}–12 cifre)',
    'settings.appLock.replacePinAction': 'Sostituisci PIN',
    'settings.appLock.setPinAction': 'Imposta PIN',
    'settings.appLock.removePin': 'Rimuovi PIN',
    'settings.appLock.lockNow': 'Blocca ora',
    'settings.appLock.armed': 'Armato · blocca dopo {minutes} min',
    'settings.appLock.notArmed': 'Non armato',
    'settings.appLock.recovery':
      'Hai dimenticato il PIN? Esci o cambia utente per azzerarlo.',

    'settings.companion.avatar': 'Avatar del compagno',
    'settings.companion.avatar.help':
      'Come si comporta il compagno agente 3D. L’avatar segue il cursore finché resta nella finestra del compagno e continua a seguirlo su tutto lo schermo quando il puntatore la lascia.',
    'settings.companion.clickNod': 'Annuisci al clic',
    'settings.companion.clickNod.help':
      '— riproduce un gesto di cenno quando fai clic sul compagno.',
    'settings.companion.clickNodGesture': 'Gesto di cenno al clic',
    'settings.companion.clickNodGesture.help':
      'Id del clip dal pacchetto di gesti dell’agente (es. nod, agree).',
    'settings.companion.gazeYaw': 'Ampiezza rotazione testa — {deg}°',
    'settings.companion.gazeYaw.help':
      'Quanto testa e collo ruotano verso il cursore (10–60°). Aumenta se il tracciamento sembra rigido mentre il cursore attraversa lo schermo.',
    'settings.companion.gazePitch': 'Ampiezza inclinazione testa — {deg}°',
    'settings.companion.gazePitch.help':
      'Quanto la testa annuisce verso l’alto/basso verso il cursore (8–40°).',
    'settings.companion.placement': 'Posizione del compagno',
    'settings.companion.placement.help':
      'Dove appare una finestra del compagno appena aperta. La sovrapposizione è evitata spostando la finestra finché non entra, e una posizione memorizzata viene riportata nei limiti quando un monitor viene disconnesso.',
    'settings.companion.placement.mode': 'Posizione predefinita',
    'settings.companion.placement.mode.bottomRight': 'In basso a destra',
    'settings.companion.placement.mode.bottomLeft': 'In basso a sinistra',
    'settings.companion.placement.mode.topRight': 'In alto a destra',
    'settings.companion.placement.mode.topLeft': 'In alto a sinistra',
    'settings.companion.placement.mode.center': 'Al centro',
    'settings.companion.placement.mode.rightOfMain': 'A destra della finestra principale',
    'settings.companion.placement.mode.rememberLast': 'Ricorda l’ultima posizione',
    'settings.companion.placement.gap': 'Margine dal bordo — {px} px',
    'settings.companion.placement.gap.help': 'Distanza mantenuta dal bordo dello schermo.',
    'settings.companion.placement.rememberPerAgent': 'Ricorda una posizione distinta per agente',
    'settings.companion.placement.rememberPerAgent.help':
      'Usato da “Ricorda l’ultima posizione” e dalle sostituzioni per agente.',
    'settings.companion.placement.bringMainToFront': 'Porta la finestra principale in primo piano',
    'settings.companion.placement.bringMainToFront.help':
      'Solleva la finestra principale ogni volta che un compagno si apre automaticamente.',
    'settings.companion.debug': 'Debug del compagno',
    'settings.companion.debug.help':
      'Strumenti per sviluppatori del compagno agente 3D. Tutti disattivati per impostazione predefinita; una normale finestra del compagno resta pulita.',
    'settings.companion.debug.motionFeed': 'Pannello flusso dei movimenti',
    'settings.companion.debug.motionFeed.help':
      'Flusso di azioni dal vivo (origine / stato / Δ / op / dettaglio).',
    'settings.companion.debug.gestureTest': 'Tester dei gesti',
    'settings.companion.debug.gestureTest.help':
      'Riproduci qualsiasi clip caricata o esegui tutti gli one-shot.',
    'settings.companion.debug.statusMotions': 'Editor dei movimenti di stato',
    'settings.companion.debug.statusMotions.help':
      'Clip riprodotte in ciclo mentre l’agente pensa / scrive.',
    'settings.companion.debug.sceneMode': 'Scena percorribile',
    'settings.companion.debug.sceneMode.help':
      'Griglia del pavimento + limiti della stanza così camminare / avvicinarsi è visibile.',
    'settings.companion.debug.forceHint':
      'Puoi anche forzare tutto questo con ?companionDebug=1 nell’URL della finestra del compagno.',

    'settings.agents': 'Agenti',
    'settings.agents.shared': 'condiviso',
    'settings.agents.empty':
      'Nessun agente ancora disponibile. Accedi e aggiungi prima un agente.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Predefinito (quello dell’agente)',
    'settings.agents.placement': 'Posizione del compagno',
    'settings.agents.placement.inherit': 'Usa predefinito ({mode})',
    'settings.agents.wakeAliases': 'Soprannomi di attivazione',
    'settings.agents.wakeAliases.help':
      'Frasi aggiuntive che attivano questo agente, oltre al suo nome.',
    'settings.agents.ttsModel': 'Modello voce di risposta',
    'settings.agents.ttsVoice': 'Voce di risposta',
    'settings.agents.tts.inherit': 'Usa predefinito',
    'settings.agents.ttsVoice.default': 'Voce predefinita',
    'settings.agents.ttsVoice.none': 'Nessuna voce',
    'settings.agents.tts.save': 'Salva voce',
    'settings.agents.tts.clear': 'Cancella voce',
    'settings.agents.tts.effective': 'Effettiva: {model} · {voice}',
    'settings.agents.tts.failed': 'Impossibile salvare la voce.',
    'settings.agents.openCompanion': 'Apri il compagno di questo agente sui nuovi messaggi',

    'settings.connection': 'Connessione',
    'settings.connection.region': 'Nodo di regione',
    'settings.connection.gateway': 'Gateway (facoltativo — predefinito: regione)',
    'settings.connection.gateway.placeholder': 'uguale al nodo di regione',
    'settings.connection.portal': 'Portale (facoltativo — per i reindirizzamenti)',
    'settings.connection.portal.placeholder': 'la regione può annunciare il proprio',
    'settings.connection.customCa':
      'CA personalizzata (PEM, per nodi di regione locali/autofirmati)',
    'settings.connection.save': 'Salva connessione',
    'settings.connection.saving': 'Salvataggio…',
    'settings.connection.saved': 'Salvato',
    'settings.connection.runner': 'Runner GPU locale (BYOK)',
    'settings.connection.runner.help':
      'Esponi il server di modelli locale di questa macchina ai tuoi agenti. Il runner fornisce un proxy TLS in loopback registrato presso la regione come provider BYOK edge_gpu_sidecar, così i tuoi agenti usano la tua GPU senza acquistare token cloud.',
    'settings.connection.runner.enabled': 'Esegui il runner locale mentre sei connesso',
    'settings.connection.runner.name': 'Etichetta nel selettore dei modelli',
    'settings.connection.runner.upstream': 'Server locale a monte (compatibile OpenAI)',
    'settings.connection.runner.scope': 'Ambito',
    'settings.connection.runner.scope.user': 'user (privato)',
    'settings.connection.runner.scope.org': 'org (condiviso con i membri)',
    'settings.connection.runner.notRunning': 'non in esecuzione',
    'settings.connection.runner.registered': 'registrato',
    'settings.connection.runner.registeredWith': 'registrato · {id}',
    'settings.connection.runner.notRegistered': 'non registrato',
    'settings.connection.runner.cert':
      'certificato in loopback {fingerprint}… · scade il {expires}',
    'settings.connection.runner.register': 'Registra presso la regione',
    'settings.connection.runner.stop': 'Interrompi',
    'settings.connection.runner.failed': 'registrazione non riuscita',

    'settings.integrations.nexusApps': 'App Nexus',
    'settings.integrations.certificates': 'Certificati attendibili',
    'settings.integrations.lanAgents': 'Agenti asset in LAN',
    'settings.integrations.lanAgents.help':
      'I nodi asset si annunciano sulla rete locale tramite mDNS (_anx._tcp). Quando è attivo, il desktop preferisce il percorso diretto LAN/intranet verso i tuoi agenti asset invece di passare dalla regione. I peer di un’altra regione non sono mai considerati attendibili.',
    'settings.integrations.lanAgents.prefer': 'Preferisci il percorso locale verso i miei agenti asset',
    'settings.integrations.lanAgents.hostsRooms': 'ospita stanze',
    'settings.integrations.lanAgents.none':
      'Nessun agente asset corrispondente trovato su questa rete.',
    'settings.integrations.lanAgents.scan': 'Scansiona ora',
    'settings.integrations.lanAgents.scanning': 'Scansione…',
    'settings.integrations.lanAgents.region': 'regione {region}',
    'settings.integrations.lanAgents.regionForeign':
      'regione {region} · {count} esterni ignorati',

    'settings.localAi.models': 'Modelli locali',
    'settings.localAi.speech': 'Modelli vocali locali',
    'settings.localAi.audio': 'Dispositivi audio',

    'settings.workspaces': 'Aree di lavoro dell’agente',
    'settings.workspaces.help':
      'Directory che l’agente può leggere o scrivere. Applicato nel processo principale — i percorsi fuori da queste radici (incluse le uscite tramite link simbolici) vengono rifiutati.',
    'settings.workspaces.remove': 'Rimuovi',
    'settings.workspaces.empty': 'Nessuna area di lavoro ancora.',
    'settings.workspaces.add': 'Aggiungi',
    'settings.commands': 'Competenze di comando locali',
    'settings.commands.help':
      'Comandi per sistema operativo che l’agente può eseguire, esposti come strumenti client. La competenza di carico CPU + GPU è inclusa per impostazione predefinita (sola lettura).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Attivazione e apertura automatica',
    'settings.companion.wake.help': 'Quando un compagno si apre da solo. I controlli sono dove sta il comportamento: le parole di attivazione decidono il trigger vocale e Notifiche decide i nuovi messaggi.',
    'settings.companion.wake.onWake': 'Parole di attivazione',
    'settings.companion.wake.onWake.help': 'Quale frase attiva quale agente.',
    'settings.companion.wake.openWake': 'Configura le parole di attivazione',
    'settings.companion.wake.onMessage': 'All’arrivo di un nuovo messaggio',
    'settings.companion.wake.onMessage.help': 'Se un compagno compare quando il suo agente ti scrive mentre la chat è in background.',
    'settings.companion.wake.openNotifications': 'Configura le notifiche',
    'settings.companion.camera':
      "Inquadratura della camera",
    'settings.companion.camera.help':
      "Come viene inquadrato il compagno: un primo piano sul volto, testa e spalle, tutto il corpo o i tuoi valori di camera.",
    'settings.companion.camera.face':
      "Primo piano volto",
    'settings.companion.camera.bust':
      "Testa e spalle",
    'settings.companion.camera.fullBody':
      "Figura intera",
    'settings.companion.camera.custom':
      "Personalizzato",
    'settings.companion.camera.distance':
      "Distanza ({m} m)",
    'settings.companion.camera.distance.help':
      "Quanto dista la camera dall'avatar.",
    'settings.companion.camera.height':
      "Altezza ({m} m)",
    'settings.companion.camera.height.help':
      "Quanto è alta la camera rispetto al suolo.",
    'settings.companion.camera.pitch':
      "Inclinazione verso il basso ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Quanto la camera guarda verso l'avatar.",
    'settings.companion.camera.fov':
      "Campo visivo ({deg}°)",
    'settings.companion.camera.fov.help':
      "Angolo verticale dell'obiettivo — più ampio mostra più stanza.",
    'settings.companion.defaultVrm': 'Modello avatar predefinito',
    'settings.companion.defaultVrm.help': 'Il modello VRM usato per ogni agente che non ne ha uno proprio.',
    'settings.companion.defaultVrm.none': 'Nessuno (usa quello dell’agente)',
    'settings.companion.defaultVrm.empty': 'Nessun modello avatar locale.',
    'settings.companion.defaultVrm.openLibrary': 'Gestisci avatar',
    'settings.companion.size': 'Dimensione finestra del compagno',
    'settings.companion.size.help': 'Quanto è grande una finestra del compagno appena aperta. Si applica alla prossima apertura.',
    'settings.companion.size.compact': 'Compatta',
    'settings.companion.size.standard': 'Standard',
    'settings.companion.size.large': 'Grande',
    'settings.companion.size.custom': 'Personalizzata…',
    'settings.companion.size.width': 'Larghezza (px)',
    'settings.companion.size.height': 'Altezza (px)',
    'settings.companion.size.preview': 'Si apre a {w} × {h} px.',
    'settings.companion.tts': 'Voce di risposta (predefinita dell’app)',
    'settings.companion.tts.help': 'Il modello di sintesi vocale e la voce usati da ogni agente senza voce propria.',
    'settings.companion.tts.enabled': 'Leggi le risposte con la voce predefinita',
    'settings.companion.tts.enabled.help': '— quando un agente non ha una voce propria, usa il modello e la voce qui sotto.',
    'settings.companion.tts.chunking': 'Suddivisione vocale',
    'settings.companion.tts.chunking.help':
      'Leggi le risposte lunghe a pezzi mentre arrivano, invece di attendere la risposta completa e un unico lungo file audio.',
    'settings.companion.tts.chunking.enabled': 'Suddividi le risposte lunghe',
    'settings.companion.tts.chunking.enabled.help':
      'Dividi la risposta in paragrafi/frasi e leggi ciascuno appena è pronto.',
    'settings.companion.tts.chunking.parallel': 'Sintetizza il pezzo successivo mentre suona quello corrente',
    'settings.companion.tts.chunking.parallel.help':
      'Rimuove la pausa tra i pezzi; usa più lavoro TTS simultaneo.',
    'settings.companion.tts.chunking.minChars': 'Lunghezza minima del pezzo (caratteri)',
    'settings.companion.tts.chunking.minChars.help':
      'Pezzi più lunghi significano meno lavori TTS più grandi; quelli corti iniziano prima.',
    'settings.companion.tts.chunking.highlight': 'Evidenzia i pezzi letti nella chat',
    'settings.companion.tts.chunking.highlight.help':
      'Mostra una barra di avanzamento sotto il messaggio mentre i pezzi vengono accodati, riprodotti e completati.',
    'settings.companion.tts.signIn': 'Accedi per caricare le voci incluse nel tuo abbonamento.',
    'settings.tts.model': 'Modello voce',
    'settings.tts.model.help': 'Sono elencati solo i modelli inclusi nel tuo abbonamento.',
    'settings.tts.model.none': 'Nessuno',
    'settings.tts.voice': 'Voce',
    'settings.tts.voice.help': 'La voce, il preset o l’id di riferimento per questo modello.',
    'settings.tts.voice.default': 'Predefinita del modello',
    'settings.tts.voice.none': 'Nessuna voce',
    'settings.tts.voice.custom': '{id} (personalizzata)',
    'settings.tts.voice.unavailable': 'Elenco voci non disponibile.',
    'settings.tts.cap.voiceSample': 'Campione vocale',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Multilingue',
    'settings.tts.cap.referenceId': 'ID di riferimento',
    'settings.tts.cap.namedVoices': 'Voci con nome',
    'settings.tts.test': 'Prova la voce',
    'settings.tts.testing': 'Prova…',
    'settings.tts.test.help': 'Pronuncia un breve campione con questo modello e questa voce.',
    'settings.tts.testFailed': 'Impossibile riprodurre la prova.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Campione vocale (WAV)',
    'settings.tts.sample.help': 'Clona questa voce da una breve clip WAV (modelli compatibili).',
    'settings.tts.sample.attached': 'Campione allegato · {key}',
    'settings.tts.sample.none': 'Nessun campione allegato.',
    'settings.tts.sample.clear': 'Rimuovi campione',
    'settings.tts.sample.transcript': 'Trascrizione del campione',
    'settings.tts.sample.transcript.help': 'Opzionale: ciò che dice la clip, migliora il clonaggio.',
    'settings.tts.sample.uploading': 'Caricamento del campione…',
    'settings.tts.sample.failed': 'Impossibile caricare il campione.',
    'settings.agents.avatar.fallback': 'Senza selezione si usa il modello avatar predefinito.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Voce',
    'settings.nav.voiceUsage': 'Uso vocale',
    'settings.voiceUsage.help':
      'Quali modelli vocali ha usato questa app, se sono stati eseguiti su questo dispositivo o nel cloud e quanto sono costati.',
    'settings.voiceUsage.title': 'Uso vocale',
    'settings.voiceUsage.summary.calls': '{count} chiamate',
    'settings.voiceUsage.summary.cost': 'Costo',
    'settings.voiceUsage.filter.kind': 'Tipo',
    'settings.voiceUsage.filter.location': 'Dove',
    'settings.voiceUsage.filter.agent': 'Agente',
    'settings.voiceUsage.filter.all': 'Tutti',
    'settings.voiceUsage.kind.stt': 'Voce in testo',
    'settings.voiceUsage.kind.tts': 'Testo in voce',
    'settings.voiceUsage.location.local': 'Sul dispositivo',
    'settings.voiceUsage.location.cloud': 'Cloud',
    'settings.voiceUsage.col.time': 'Ora',
    'settings.voiceUsage.col.kind': 'Tipo',
    'settings.voiceUsage.col.model': 'Modello',
    'settings.voiceUsage.col.agent': 'Agente',
    'settings.voiceUsage.col.subscription': 'Abbonamento',
    'settings.voiceUsage.col.duration': 'Durata',
    'settings.voiceUsage.col.generation': 'Generazione',
    'settings.voiceUsage.col.playback': 'Riproduzione',
    'settings.voiceUsage.col.cost': 'Costo',
    'settings.voiceUsage.col.status': 'Stato',
    'settings.voiceUsage.empty':
      'Nessuna chiamata vocale registrata. Detta, sveglia un agente o lascialo parlare per vederle qui.',
    'settings.voiceUsage.clear': 'Cancella cronologia',
    'settings.voiceUsage.clearConfirm': 'Cancellare la cronologia dell’uso vocale?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Non riuscito',
    'settings.voiceUsage.status.cancelled': 'Annullato',
    'settings.voiceUsage.status.live': 'In diretta',
    'settings.voiceUsage.unknownAgent': 'Nessun agente',
    'settings.voiceUsage.note':
      'Registrato solo su questo dispositivo. I costi cloud sono l’importo addebitato dalla regione; le chiamate sul dispositivo sono gratuite.',
    'settings.nav.privacy': 'Privacy',
    'settings.voice.help': 'Come parli con gli agenti: voce a turni o chiamata dal vivo, e cosa fa un nuovo messaggio all\'audio in corso.',
    'settings.voice.mode': 'Modalità vocale',
    'settings.voice.mode.help': 'La voce a turni trascrive ciò che dici, risponde con testo e può leggere la risposta ad alta voce. Una chiamata dal vivo mantiene una connessione audio continua per parlare e interrompere naturalmente.',
    'settings.voice.mode.turns': 'Voce a turni (da voce a testo + da testo a voce)',
    'settings.voice.mode.realtime': 'Chiamata vocale dal vivo (WebRTC)',
    'settings.voice.interrupt': 'Quando invio un messaggio',
    'settings.voice.interrupt.help': 'Cosa succede all\'audio ancora in riproduzione o in coda quando invii un nuovo messaggio.',
    'settings.voice.interrupt.skip_current': 'Ferma la risposta attuale, lascia il resto in coda',
    'settings.voice.interrupt.clear_queue': 'Ferma tutto (svuota la coda)',
    'settings.voice.interrupt.off': 'Lascia finire l\'audio',
    'settings.voice.autoSpeak': 'Leggi ad alta voce le risposte dell\'agente',
    'settings.voice.autoSpeak.help': 'Condivide l\'interruttore «Voce automatica» del compositore della chat: finché è attivo, le risposte vengono lette all\'arrivo e si chiede all\'agente di mantenerle brevi e pronunciabili.',
    'settings.privacy.pipeline': 'La tua pipeline voce e chat',
    'settings.privacy.pipeline.help': 'Dove viene eseguita ogni fase configurata. «Sul dispositivo» significa che il lavoro non lascia mai questo computer; «Regione» è il tuo nodo ANX; «cloud pubblico» è un fornitore terzo.',
    'settings.privacy.stage.llm': 'Modello di chat (LLM)',
    'settings.privacy.stage.stt': 'Da voce a testo (STT)',
    'settings.privacy.stage.tts': 'Da testo a voce (TTS)',
    'settings.privacy.stage.wake': 'Parola di attivazione',
    'settings.privacy.stage.unset': 'Non configurato',
    'settings.privacy.where.onDevice': 'Sul dispositivo',
    'settings.privacy.where.region': 'Regione (privata)',
    'settings.privacy.where.publicCloud': 'Cloud pubblico',
    'settings.privacy.where.unknown': 'Sconosciuto',
    'settings.privacy.catalog': 'Modelli disponibili nelle chat',
    'settings.privacy.catalog.help': 'Come sono ospitati i modelli a cui il tuo abbonamento dà diritto. Le rotte private ed edge possono puntare allo stesso hardware; tu vedi «privata» per il tuo nodo ed «edge» per quello di un altro.',
    'settings.privacy.catalog.empty': 'Nessun modello ancora disponibile.',
    'settings.privacy.badge.public_cloud': 'Cloud pubblico',
    'settings.privacy.badge.managed_cloud': 'Cloud gestito',
    'settings.privacy.badge.private_cloud': 'Privata / self-hosted',
    'settings.privacy.badge.edge_processing': 'Edge / sul dispositivo',
    'settings.privacy.badge.no_logging': 'Nessuna registrazione',
    'settings.privacy.badge.no_training': 'Nessun addestramento',
    'settings.privacy.badge.no_moderation': 'Nessuna moderazione',
    'settings.privacy.badge.uncensored': 'Senza censura',
    'settings.privacy.badge.self_hosted': 'Self-hosted',
    'settings.privacy.badge.cloud': 'Cloud',
    'settings.privacy.help': 'Dove vengono realmente eseguiti i modelli che usi: cloud pubblico, un nodo privato o questo dispositivo, e quali fasi della pipeline restano locali.',
  },

  pt: {
    'settings.nav.general': 'Geral',
    'settings.nav.notifications': 'Notificações',
    'settings.nav.companion': 'Companheiro',
    'settings.nav.agents': 'Agentes',
    'settings.nav.wake': 'Palavras de ativação',
    'settings.nav.localAi': 'IA local',
    'settings.nav.integrations': 'Integrações',
    'settings.nav.security': 'Segurança',
    'settings.nav.connection': 'Ligação',
    'settings.nav.developer': 'Programador',
    'settings.loading': 'A carregar…',
    'settings.general.help': 'Escolha o idioma da interface desta aplicação.',
    'settings.autostart.title': 'Início automático',
    'settings.autostart.enabled': 'Iniciar o Nexus ao entrar',
    'settings.autostart.help':
      'Abra o Nexus automaticamente ao entrar, para receber mensagens e aprovações sem o iniciar.',
    'settings.autostart.unsupported':
      'O início automático não está disponível neste sistema. Adicione o Nexus manualmente às suas aplicações de início.',
    'settings.autostart.info': 'Como ativar manualmente',
    'settings.autostart.infoBody':
      'Windows: Definições → Aplicações → Arranque. macOS: Definições do Sistema → Geral → Itens de início de sessão. Linux: adicione o Nexus às aplicações de arranque do seu ambiente de trabalho.',
    'settings.companion.help':
      'O aspeto do companheiro agente 3D e onde aparece no ecrã.',
    'settings.agents.help':
      'Substitua o avatar, a voz, a alcunha de ativação e o comportamento do companheiro para um único agente.',
    'settings.wake.help':
      'Ative um agente com uma palavra falada e escolha o que uma ativação faz.',
    'settings.localAi.help': 'Modelos no dispositivo, voz e encaminhamento de áudio.',
    'settings.integrations.help':
      'Aplicações Nexus, certificados fidedignos e os seus agentes de ativos na LAN.',
    'settings.security.help':
      'Bloqueie a interface com um PIN após um período de inatividade.',
    'settings.connection.help': 'A região, o gateway e o portal a que este desktop se liga.',
    'settings.developer.help':
      'Áreas de trabalho, competências de comando locais, registo de auditoria e cache do chat.',

    'settings.notifications.suppressWhenLocked.on':
      'ligado — cartões bloqueados não mostram conteúdo',
    'settings.notifications.suppressWhenLocked.off':
      'desligado — o conteúdo é mostrado mesmo com o bloqueio',

    'settings.appLock': 'Bloqueio da aplicação',
    'settings.appLock.help':
      'Bloqueie a interface com um PIN após um período de inatividade. O bloqueio apenas oculta o ecrã — nunca bloqueia o início de sessão, o 2FA ou qualquer operação segura.',
    'settings.appLock.enable': 'Bloquear a aplicação após inatividade',
    'settings.appLock.needPin': '(defina primeiro um PIN)',
    'settings.appLock.timeout': 'Bloquear após (minutos de inatividade)',
    'settings.appLock.minuteOne': '1 minuto',
    'settings.appLock.minutes': '{count} minutos',
    'settings.appLock.replacePin': 'Substituir PIN',
    'settings.appLock.setPin': 'Defina um PIN ({min}–12 dígitos)',
    'settings.appLock.replacePinAction': 'Substituir PIN',
    'settings.appLock.setPinAction': 'Definir PIN',
    'settings.appLock.removePin': 'Remover PIN',
    'settings.appLock.lockNow': 'Bloquear agora',
    'settings.appLock.armed': 'Armado · bloqueia após {minutes} min',
    'settings.appLock.notArmed': 'Não armado',
    'settings.appLock.recovery':
      'Esqueceu-se do PIN? Termine a sessão ou mude de utilizador para o limpar.',

    'settings.companion.avatar': 'Avatar do companheiro',
    'settings.companion.avatar.help':
      'Como o companheiro agente 3D se comporta. O avatar segue o cursor enquanto permanece na janela do companheiro e continua a segui-lo em todo o ecrã quando o ponteiro a deixa.',
    'settings.companion.clickNod': 'Assentir ao clicar',
    'settings.companion.clickNod.help':
      '— reproduz um gesto de assentimento quando clica no companheiro.',
    'settings.companion.clickNodGesture': 'Gesto de assentimento ao clicar',
    'settings.companion.clickNodGesture.help':
      'Id do clip do pacote de gestos do agente (por ex. nod, agree).',
    'settings.companion.gazeYaw': 'Amplitude de rotação da cabeça — {deg}°',
    'settings.companion.gazeYaw.help':
      'Quanto a cabeça e o pescoço rodam em direção ao cursor (10–60°). Aumente se o seguimento parecer rígido quando o cursor atravessa o ecrã.',
    'settings.companion.gazePitch': 'Amplitude de inclinação da cabeça — {deg}°',
    'settings.companion.gazePitch.help':
      'Quanto a cabeça assente para cima/baixo em direção ao cursor (8–40°).',
    'settings.companion.placement': 'Colocação do companheiro',
    'settings.companion.placement.help':
      'Onde aparece uma janela do companheiro recém-aberta. A sobreposição é evitada deslocando a janela até caber, e uma posição memorizada é reajustada quando um monitor é desligado.',
    'settings.companion.placement.mode': 'Posição predefinida',
    'settings.companion.placement.mode.bottomRight': 'Canto inferior direito',
    'settings.companion.placement.mode.bottomLeft': 'Canto inferior esquerdo',
    'settings.companion.placement.mode.topRight': 'Canto superior direito',
    'settings.companion.placement.mode.topLeft': 'Canto superior esquerdo',
    'settings.companion.placement.mode.center': 'Centro',
    'settings.companion.placement.mode.rightOfMain': 'À direita da janela principal',
    'settings.companion.placement.mode.rememberLast': 'Memorizar a última posição',
    'settings.companion.placement.gap': 'Margem da margem — {px} px',
    'settings.companion.placement.gap.help': 'Distância mantida em relação à margem do ecrã.',
    'settings.companion.placement.rememberPerAgent': 'Memorizar uma posição distinta por agente',
    'settings.companion.placement.rememberPerAgent.help':
      'Usado por “Memorizar a última posição” e pelas substituições por agente.',
    'settings.companion.placement.bringMainToFront': 'Trazer a janela principal para a frente',
    'settings.companion.placement.bringMainToFront.help':
      'Coloca a janela principal à frente sempre que um companheiro abre automaticamente.',
    'settings.companion.debug': 'Depuração do companheiro',
    'settings.companion.debug.help':
      'Ferramentas de programador para o companheiro agente 3D. Todas desligadas por predefinição; uma janela normal do companheiro mantém-se limpa.',
    'settings.companion.debug.motionFeed': 'Painel de fluxo de movimentos',
    'settings.companion.debug.motionFeed.help':
      'Fluxo de ações ao vivo (origem / estado / Δ / op / detalhe).',
    'settings.companion.debug.gestureTest': 'Testador de gestos',
    'settings.companion.debug.gestureTest.help':
      'Reproduza qualquer clip carregado ou execute todos os one-shots.',
    'settings.companion.debug.statusMotions': 'Editor de movimentos de estado',
    'settings.companion.debug.statusMotions.help':
      'Clips reproduzidos em ciclo enquanto o agente pensa / escreve.',
    'settings.companion.debug.sceneMode': 'Cena percorrível',
    'settings.companion.debug.sceneMode.help':
      'Grelha do chão + limites da sala para que andar / aproximar-se seja visível.',
    'settings.companion.debug.forceHint':
      'Também pode forçar tudo isto com ?companionDebug=1 no URL da janela do companheiro.',

    'settings.agents': 'Agentes',
    'settings.agents.shared': 'partilhado',
    'settings.agents.empty':
      'Ainda não há agentes disponíveis. Inicie sessão e adicione primeiro um agente.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Predefinido (o do agente)',
    'settings.agents.placement': 'Posição do companheiro',
    'settings.agents.placement.inherit': 'Usar predefinição ({mode})',
    'settings.agents.wakeAliases': 'Alcunhas de ativação',
    'settings.agents.wakeAliases.help':
      'Frases adicionais que ativam este agente, além do seu nome.',
    'settings.agents.ttsModel': 'Modelo de voz de resposta',
    'settings.agents.ttsVoice': 'Voz de resposta',
    'settings.agents.tts.inherit': 'Usar predefinição',
    'settings.agents.ttsVoice.default': 'Voz predefinida',
    'settings.agents.ttsVoice.none': 'Sem vozes',
    'settings.agents.tts.save': 'Guardar voz',
    'settings.agents.tts.clear': 'Limpar voz',
    'settings.agents.tts.effective': 'Efetiva: {model} · {voice}',
    'settings.agents.tts.failed': 'Não foi possível guardar a voz.',
    'settings.agents.openCompanion': 'Abrir o companheiro deste agente em novas mensagens',

    'settings.connection': 'Ligação',
    'settings.connection.region': 'Nó de região',
    'settings.connection.gateway': 'Gateway (opcional — predefinição: região)',
    'settings.connection.gateway.placeholder': 'igual ao nó de região',
    'settings.connection.portal': 'Portal (opcional — para redirecionamentos)',
    'settings.connection.portal.placeholder': 'a região pode anunciar o seu',
    'settings.connection.customCa':
      'CA personalizada (PEM, para nós de região locais/autoassinados)',
    'settings.connection.save': 'Guardar ligação',
    'settings.connection.saving': 'A guardar…',
    'settings.connection.saved': 'Guardado',
    'settings.connection.runner': 'Executor de GPU local (BYOK)',
    'settings.connection.runner.help':
      'Exponha o servidor de modelos local desta máquina aos seus agentes. O executor disponibiliza um proxy TLS em loopback registado junto da região como fornecedor BYOK edge_gpu_sidecar, para que os seus agentes usem a sua própria GPU sem comprar tokens na nuvem.',
    'settings.connection.runner.enabled': 'Executar o executor local com sessão iniciada',
    'settings.connection.runner.name': 'Etiqueta no seletor de modelos',
    'settings.connection.runner.upstream': 'Servidor local a montante (compatível com OpenAI)',
    'settings.connection.runner.scope': 'Âmbito',
    'settings.connection.runner.scope.user': 'user (privado)',
    'settings.connection.runner.scope.org': 'org (partilhado com os membros)',
    'settings.connection.runner.notRunning': 'não está em execução',
    'settings.connection.runner.registered': 'registado',
    'settings.connection.runner.registeredWith': 'registado · {id}',
    'settings.connection.runner.notRegistered': 'não registado',
    'settings.connection.runner.cert':
      'certificado em loopback {fingerprint}… · expira a {expires}',
    'settings.connection.runner.register': 'Registar junto da região',
    'settings.connection.runner.stop': 'Parar',
    'settings.connection.runner.failed': 'o registo falhou',

    'settings.integrations.nexusApps': 'Aplicações Nexus',
    'settings.integrations.certificates': 'Certificados fidedignos',
    'settings.integrations.lanAgents': 'Agentes de ativos na LAN',
    'settings.integrations.lanAgents.help':
      'Os nós de ativos anunciam-se na rede local via mDNS (_anx._tcp). Quando ativado, o desktop prefere o caminho direto LAN/intranet para os seus próprios agentes de ativos em vez de encaminhar pela região. Os pares de outra região nunca são considerados fidedignos.',
    'settings.integrations.lanAgents.prefer': 'Preferir o caminho local para os meus agentes de ativos',
    'settings.integrations.lanAgents.hostsRooms': 'aloja salas',
    'settings.integrations.lanAgents.none':
      'Não foram encontrados agentes de ativos correspondentes nesta rede.',
    'settings.integrations.lanAgents.scan': 'Analisar agora',
    'settings.integrations.lanAgents.scanning': 'A analisar…',
    'settings.integrations.lanAgents.region': 'região {region}',
    'settings.integrations.lanAgents.regionForeign':
      'região {region} · {count} externos ignorados',

    'settings.localAi.models': 'Modelos locais',
    'settings.localAi.speech': 'Modelos de voz locais',
    'settings.localAi.audio': 'Dispositivos de áudio',

    'settings.workspaces': 'Áreas de trabalho do agente',
    'settings.workspaces.help':
      'Diretorias que o agente pode ler ou escrever. Aplicado no processo principal — os caminhos fora destas raízes (incluindo escapes por links simbólicos) são recusados.',
    'settings.workspaces.remove': 'Remover',
    'settings.workspaces.empty': 'Ainda não há áreas de trabalho.',
    'settings.workspaces.add': 'Adicionar',
    'settings.commands': 'Competências de comando locais',
    'settings.commands.help':
      'Comandos por sistema operativo que o agente pode executar, expostos como ferramentas de cliente. A competência de carga de CPU + GPU é incluída por predefinição (só leitura).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Ativação e abertura automática',
    'settings.companion.wake.help': 'Quando um acompanhante se abre sozinho. Os controlos ficam onde está o comportamento: as palavras de ativação definem o gatilho falado e as Notificações definem as mensagens novas.',
    'settings.companion.wake.onWake': 'Palavras de ativação',
    'settings.companion.wake.onWake.help': 'Que frase ativa que agente.',
    'settings.companion.wake.openWake': 'Configurar palavras de ativação',
    'settings.companion.wake.onMessage': 'Ao receber uma mensagem nova',
    'settings.companion.wake.onMessage.help': 'Se um acompanhante aparece quando o seu agente lhe escreve com o chat em segundo plano.',
    'settings.companion.wake.openNotifications': 'Configurar notificações',
    'settings.companion.camera':
      "Enquadramento da câmara",
    'settings.companion.camera.help':
      "Como o companheiro é enquadrado: um plano fechado do rosto, cabeça e ombros, o corpo inteiro ou os teus valores de câmara.",
    'settings.companion.camera.face':
      "Plano fechado do rosto",
    'settings.companion.camera.bust':
      "Cabeça e ombros",
    'settings.companion.camera.fullBody':
      "Corpo inteiro",
    'settings.companion.camera.custom':
      "Personalizado",
    'settings.companion.camera.distance':
      "Distância ({m} m)",
    'settings.companion.camera.distance.help':
      "A que distância está a câmara do avatar.",
    'settings.companion.camera.height':
      "Altura ({m} m)",
    'settings.companion.camera.height.help':
      "A que altura está a câmara acima do chão.",
    'settings.companion.camera.pitch':
      "Inclinação para baixo ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Quanto a câmara olha para baixo, para o avatar.",
    'settings.companion.camera.fov':
      "Campo de visão ({deg}°)",
    'settings.companion.camera.fov.help':
      "Ângulo vertical da lente — mais amplo mostra mais da sala.",
    'settings.companion.defaultVrm': 'Modelo de avatar predefinido',
    'settings.companion.defaultVrm.help': 'O modelo VRM usado por qualquer agente que não tenha um próprio.',
    'settings.companion.defaultVrm.none': 'Nenhum (usar o do agente)',
    'settings.companion.defaultVrm.empty': 'Ainda não há modelos de avatar locais.',
    'settings.companion.defaultVrm.openLibrary': 'Gerir avatares',
    'settings.companion.size': 'Tamanho da janela do acompanhante',
    'settings.companion.size.help': 'O tamanho de uma janela de acompanhante recém-aberta. Aplica-se na próxima abertura.',
    'settings.companion.size.compact': 'Compacta',
    'settings.companion.size.standard': 'Padrão',
    'settings.companion.size.large': 'Grande',
    'settings.companion.size.custom': 'Personalizado…',
    'settings.companion.size.width': 'Largura (px)',
    'settings.companion.size.height': 'Altura (px)',
    'settings.companion.size.preview': 'Abre a {w} × {h} px.',
    'settings.companion.tts': 'Voz de resposta (predefinida da app)',
    'settings.companion.tts.help': 'O modelo de texto para fala e a voz usados por qualquer agente sem voz própria.',
    'settings.companion.tts.enabled': 'Ler as respostas com a voz predefinida',
    'settings.companion.tts.enabled.help': '— quando um agente não tem voz própria, usar o modelo e a voz abaixo.',
    'settings.companion.tts.chunking': 'Fragmentação de voz',
    'settings.companion.tts.chunking.help':
      'Ler respostas longas em fragmentos à medida que chegam, em vez de esperar pela resposta completa e por um único ficheiro de áudio longo.',
    'settings.companion.tts.chunking.enabled': 'Fragmentar respostas longas',
    'settings.companion.tts.chunking.enabled.help':
      'Dividir a resposta em parágrafos/frases e ler cada um assim que estiver pronto.',
    'settings.companion.tts.chunking.parallel': 'Sintetizar o próximo fragmento enquanto o atual reproduz',
    'settings.companion.tts.chunking.parallel.help':
      'Remove a pausa entre fragmentos; usa mais trabalho TTS simultâneo.',
    'settings.companion.tts.chunking.minChars': 'Comprimento mínimo do fragmento (caracteres)',
    'settings.companion.tts.chunking.minChars.help':
      'Fragmentos mais longos significam menos tarefas TTS e maiores; os curtos começam mais cedo.',
    'settings.companion.tts.chunking.highlight': 'Realçar fragmentos lidos no chat',
    'settings.companion.tts.chunking.highlight.help':
      'Mostra uma barra de progresso sob a mensagem enquanto os fragmentos são enfileirados, reproduzidos e concluídos.',
    'settings.companion.tts.signIn': 'Inicie sessão para carregar as vozes incluídas na sua subscrição.',
    'settings.tts.model': 'Modelo de voz',
    'settings.tts.model.help': 'Só são listados os modelos incluídos na sua subscrição.',
    'settings.tts.model.none': 'Nenhum',
    'settings.tts.voice': 'Voz',
    'settings.tts.voice.help': 'A voz, predefinição ou id de referência deste modelo.',
    'settings.tts.voice.default': 'Predefinida do modelo',
    'settings.tts.voice.none': 'Sem vozes',
    'settings.tts.voice.custom': '{id} (personalizada)',
    'settings.tts.voice.unavailable': 'Lista de vozes indisponível.',
    'settings.tts.cap.voiceSample': 'Amostra de voz',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Multilingue',
    'settings.tts.cap.referenceId': 'ID de referência',
    'settings.tts.cap.namedVoices': 'Vozes com nome',
    'settings.tts.test': 'Testar voz',
    'settings.tts.testing': 'A testar…',
    'settings.tts.test.help': 'Reproduz uma amostra curta com este modelo e esta voz.',
    'settings.tts.testFailed': 'Não foi possível reproduzir o teste.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Amostra de voz (WAV)',
    'settings.tts.sample.help': 'Clonar esta voz a partir de um curto clipe WAV (modelos compatíveis).',
    'settings.tts.sample.attached': 'Amostra anexada · {key}',
    'settings.tts.sample.none': 'Nenhuma amostra anexada.',
    'settings.tts.sample.clear': 'Remover amostra',
    'settings.tts.sample.transcript': 'Transcrição da amostra',
    'settings.tts.sample.transcript.help': 'Opcional: o que o clipe diz, melhora a clonagem.',
    'settings.tts.sample.uploading': 'Carregando amostra…',
    'settings.tts.sample.failed': 'Não foi possível carregar a amostra.',
    'settings.agents.avatar.fallback': 'Sem seleção usa o modelo de avatar predefinido.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Voz',
    'settings.nav.voiceUsage': 'Uso de voz',
    'settings.voiceUsage.help':
      'Que modelos de voz esta aplicação usou, se correram neste dispositivo ou na nuvem e quanto custaram.',
    'settings.voiceUsage.title': 'Uso de voz',
    'settings.voiceUsage.summary.calls': '{count} chamadas',
    'settings.voiceUsage.summary.cost': 'Custo',
    'settings.voiceUsage.filter.kind': 'Tipo',
    'settings.voiceUsage.filter.location': 'Onde',
    'settings.voiceUsage.filter.agent': 'Agente',
    'settings.voiceUsage.filter.all': 'Todos',
    'settings.voiceUsage.kind.stt': 'Voz para texto',
    'settings.voiceUsage.kind.tts': 'Texto para voz',
    'settings.voiceUsage.location.local': 'No dispositivo',
    'settings.voiceUsage.location.cloud': 'Nuvem',
    'settings.voiceUsage.col.time': 'Hora',
    'settings.voiceUsage.col.kind': 'Tipo',
    'settings.voiceUsage.col.model': 'Modelo',
    'settings.voiceUsage.col.agent': 'Agente',
    'settings.voiceUsage.col.subscription': 'Subscrição',
    'settings.voiceUsage.col.duration': 'Duração',
    'settings.voiceUsage.col.generation': 'Geração',
    'settings.voiceUsage.col.playback': 'Reprodução',
    'settings.voiceUsage.col.cost': 'Custo',
    'settings.voiceUsage.col.status': 'Estado',
    'settings.voiceUsage.empty':
      'Ainda não há chamadas de voz registadas. Dicte, acorde um agente ou deixe-o falar para as ver aqui.',
    'settings.voiceUsage.clear': 'Limpar histórico',
    'settings.voiceUsage.clearConfirm': 'Limpar o histórico de uso de voz?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Falhou',
    'settings.voiceUsage.status.cancelled': 'Cancelado',
    'settings.voiceUsage.status.live': 'Ao vivo',
    'settings.voiceUsage.unknownAgent': 'Sem agente',
    'settings.voiceUsage.note':
      'Registado apenas neste dispositivo. Os custos na nuvem são o valor cobrado pela região; as chamadas no dispositivo são gratuitas.',
    'settings.nav.privacy': 'Privacidade',
    'settings.voice.help': 'Como você fala com os agentes: voz por turnos ou chamada ao vivo, e o que uma nova mensagem faz ao áudio em reprodução.',
    'settings.voice.mode': 'Modo de voz',
    'settings.voice.mode.help': 'A voz por turnos transcreve o que você diz, responde com texto e pode ler a resposta em voz alta. Uma chamada ao vivo mantém uma conexão de áudio contínua para falar e interromper naturalmente.',
    'settings.voice.mode.turns': 'Voz por turnos (fala para texto + texto para fala)',
    'settings.voice.mode.realtime': 'Chamada de voz ao vivo (WebRTC)',
    'settings.voice.interrupt': 'Quando envio uma mensagem',
    'settings.voice.interrupt.help': 'O que acontece com o áudio que ainda toca ou está na fila quando você envia uma nova mensagem.',
    'settings.voice.interrupt.skip_current': 'Parar a resposta atual e manter o resto na fila',
    'settings.voice.interrupt.clear_queue': 'Parar tudo (limpar a fila)',
    'settings.voice.interrupt.off': 'Deixar a fala terminar',
    'settings.voice.autoSpeak': 'Ler em voz alta as respostas do agente',
    'settings.voice.autoSpeak.help': 'Compartilha o botão «Voz automática» do campo de mensagem: enquanto ativo, as respostas são lidas ao chegar e o agente é instruído a mantê-las curtas e fáceis de pronunciar.',
    'settings.privacy.pipeline': 'Seu fluxo de voz e chat',
    'settings.privacy.pipeline.help': 'Onde cada etapa configurada é executada. «No dispositivo» significa que o trabalho nunca sai deste computador; «Região» é o seu nó ANX; «nuvem pública» é um provedor externo.',
    'settings.privacy.stage.llm': 'Modelo de chat (LLM)',
    'settings.privacy.stage.stt': 'Fala para texto (STT)',
    'settings.privacy.stage.tts': 'Texto para fala (TTS)',
    'settings.privacy.stage.wake': 'Palavra de ativação',
    'settings.privacy.stage.unset': 'Não configurado',
    'settings.privacy.where.onDevice': 'No dispositivo',
    'settings.privacy.where.region': 'Região (privada)',
    'settings.privacy.where.publicCloud': 'Nuvem pública',
    'settings.privacy.where.unknown': 'Desconhecido',
    'settings.privacy.catalog': 'Modelos disponíveis nos chats',
    'settings.privacy.catalog.help': 'Como os modelos a que a sua assinatura dá direito são hospedados. Rotas privadas e de borda podem apontar para o mesmo hardware; você vê «privada» para o seu nó e «borda» para o de outro.',
    'settings.privacy.catalog.empty': 'Ainda não há modelos disponíveis.',
    'settings.privacy.badge.public_cloud': 'Nuvem pública',
    'settings.privacy.badge.managed_cloud': 'Nuvem gerenciada',
    'settings.privacy.badge.private_cloud': 'Privada / auto-hospedada',
    'settings.privacy.badge.edge_processing': 'Borda / no dispositivo',
    'settings.privacy.badge.no_logging': 'Sem registro',
    'settings.privacy.badge.no_training': 'Sem treinamento',
    'settings.privacy.badge.no_moderation': 'Sem moderação',
    'settings.privacy.badge.uncensored': 'Sem censura',
    'settings.privacy.badge.self_hosted': 'Auto-hospedado',
    'settings.privacy.badge.cloud': 'Nuvem',
    'settings.privacy.help': 'Onde os modelos que você usa realmente são executados: nuvem pública, um nó privado ou este dispositivo, e quais etapas do fluxo permanecem locais.',
  },

  nl: {
    'settings.nav.general': 'Algemeen',
    'settings.nav.notifications': 'Meldingen',
    'settings.nav.companion': 'Metgezel',
    'settings.nav.agents': 'Agenten',
    'settings.nav.wake': 'Wekwoorden',
    'settings.nav.localAi': 'Lokale AI',
    'settings.nav.integrations': 'Integraties',
    'settings.nav.security': 'Beveiliging',
    'settings.nav.connection': 'Verbinding',
    'settings.nav.developer': 'Ontwikkelaar',
    'settings.loading': 'Laden…',
    'settings.general.help': 'Kies de interfacetaal voor deze app.',
    'settings.autostart.title': 'Opstarten',
    'settings.autostart.enabled': 'Nexus starten bij aanmelden',
    'settings.autostart.help':
      'Open Nexus automatisch bij het aanmelden, zodat berichten en goedkeuringen je bereiken zonder de app te starten.',
    'settings.autostart.unsupported':
      'Automatisch starten is niet beschikbaar op dit systeem. Voeg Nexus handmatig toe aan je opstartapps.',
    'settings.autostart.info': 'Handmatig inschakelen',
    'settings.autostart.infoBody':
      'Windows: Instellingen → Apps → Opstarten. macOS: Systeeminstellingen → Algemeen → Inlogitems. Linux: voeg Nexus toe aan de autostart-apps van je bureaubladomgeving.',
    'settings.companion.help':
      'Hoe de 3D-agentmetgezel eruitziet en waar die op het scherm verschijnt.',
    'settings.agents.help':
      'Overschrijf avatar, stem, weknaam en metgezelgedrag voor één enkele agent.',
    'settings.wake.help':
      'Wek een agent met een uitgesproken woord en kies wat een wekactie doet.',

    'settings.localAi.help': 'Modellen op het apparaat, spraak en audiorouting.',
    'settings.integrations.help':
      'Nexus-apps, vertrouwde certificaten en je LAN-assetagenten.',
    'settings.security.help':
      'Vergrendel de interface met een pincode na een periode van inactiviteit.',
    'settings.connection.help': 'De regio, gateway en portal waarmee deze desktop verbindt.',
    'settings.developer.help':
      'Werkruimtes, lokale opdrachtvaardigheden, het auditspoor en de chatcache.',

    'settings.notifications.suppressWhenLocked.on':
      'aan — vergrendelde kaarten tonen geen inhoud',
    'settings.notifications.suppressWhenLocked.off':
      'uit — inhoud wordt ook getoond wanneer vergrendeld',

    'settings.appLock': 'App-vergrendeling',
    'settings.appLock.help':
      'Vergrendel de interface met een pincode na een periode van inactiviteit. De vergrendeling verbergt alleen het scherm — ze blokkeert nooit aanmelding, 2FA of een beveiligde bewerking.',
    'settings.appLock.enable': 'App vergrendelen na inactiviteit',
    'settings.appLock.needPin': '(stel eerst een pincode in)',
    'settings.appLock.timeout': 'Vergrendelen na (minuten inactiviteit)',
    'settings.appLock.minuteOne': '1 minuut',
    'settings.appLock.minutes': '{count} minuten',
    'settings.appLock.replacePin': 'Pincode wijzigen',
    'settings.appLock.setPin': 'Stel een pincode in ({min}–12 cijfers)',
    'settings.appLock.replacePinAction': 'Pincode wijzigen',
    'settings.appLock.setPinAction': 'Pincode instellen',
    'settings.appLock.removePin': 'Pincode verwijderen',
    'settings.appLock.lockNow': 'Nu vergrendelen',
    'settings.appLock.armed': 'Actief · vergrendelt na {minutes} min',
    'settings.appLock.notArmed': 'Niet actief',
    'settings.appLock.recovery':
      'Pincode vergeten? Meld je af of wissel van gebruiker om deze te wissen.',

    'settings.companion.avatar': 'Metgezel-avatar',
    'settings.companion.avatar.help':
      'Hoe de 3D-agentmetgezel zich gedraagt. De avatar volgt je cursor zolang die in het metgezelvenster blijft en blijft hem over het hele scherm volgen zodra de aanwijzer het venster verlaat.',
    'settings.companion.clickNod': 'Knikken bij klikken',
    'settings.companion.clickNod.help':
      '— speelt een knikgebaar af wanneer je op de metgezel klikt.',
    'settings.companion.clickNodGesture': 'Knikgebaar bij klikken',
    'settings.companion.clickNodGesture.help':
      'Clip-id uit het gebarenpakket van de agent (bijv. nod, agree).',
    'settings.companion.gazeYaw': 'Draaibereik hoofd — {deg}°',
    'settings.companion.gazeYaw.help':
      'Hoe ver hoofd en nek naar de cursor draaien (10–60°). Verhoog dit als het volgen stijf aanvoelt wanneer je cursor over het scherm beweegt.',
    'settings.companion.gazePitch': 'Kantelbereik hoofd — {deg}°',
    'settings.companion.gazePitch.help':
      'Hoe ver het hoofd naar boven/onder naar de cursor knikt (8–40°).',
    'settings.companion.placement': 'Plaatsing van de metgezel',
    'settings.companion.placement.help':
      'Waar een nieuw geopend metgezelvenster verschijnt. Overlap wordt vermeden door het venster te verschuiven tot het past, en een onthouden positie wordt opnieuw begrensd wanneer een monitor wordt losgekoppeld.',
    'settings.companion.placement.mode': 'Standaardpositie',
    'settings.companion.placement.mode.bottomRight': 'Rechtsonder',
    'settings.companion.placement.mode.bottomLeft': 'Linksonder',
    'settings.companion.placement.mode.topRight': 'Rechtsboven',
    'settings.companion.placement.mode.topLeft': 'Linksboven',
    'settings.companion.placement.mode.center': 'Midden',
    'settings.companion.placement.mode.rightOfMain': 'Rechts van het hoofdvenster',
    'settings.companion.placement.mode.rememberLast': 'Laatste positie onthouden',
    'settings.companion.placement.gap': 'Randmarge — {px} px',
    'settings.companion.placement.gap.help': 'Afstand die tot de schermrand wordt aangehouden.',
    'settings.companion.placement.rememberPerAgent': 'Onthoud een aparte positie per agent',
    'settings.companion.placement.rememberPerAgent.help':
      'Gebruikt door “Laatste positie onthouden” en per-agent overschrijvingen.',
    'settings.companion.placement.bringMainToFront': 'Hoofdvenster naar voren halen',
    'settings.companion.placement.bringMainToFront.help':
      'Haalt het hoofdvenster naar voren zodra een metgezel automatisch opent.',
    'settings.companion.debug': 'Metgezel-debug',
    'settings.companion.debug.help':
      'Ontwikkelaarsoppervlakken voor de 3D-agentmetgezel. Standaard allemaal uit; een normaal metgezelvenster blijft schoon.',
    'settings.companion.debug.motionFeed': 'Paneel bewegingsfeed',
    'settings.companion.debug.motionFeed.help':
      'Live actiefeed (bron / status / Δ / op / detail).',
    'settings.companion.debug.gestureTest': 'Gebaren-tester',
    'settings.companion.debug.gestureTest.help':
      'Speel een geladen clip af of voer alle one-shots uit.',
    'settings.companion.debug.statusMotions': 'Editor voor statusbewegingen',
    'settings.companion.debug.statusMotions.help':
      'Clips die cyclisch worden afgespeeld terwijl de agent nadenkt / schrijft.',
    'settings.companion.debug.sceneMode': 'Beloopbare scène',
    'settings.companion.debug.sceneMode.help':
      'Vloerraster + kamerbegrenzing zodat lopen / naderen zichtbaar is.',
    'settings.companion.debug.forceHint':
      'Je kunt dit alles ook forceren met ?companionDebug=1 in de URL van het metgezelvenster.',

    'settings.agents': 'Agenten',
    'settings.agents.shared': 'gedeeld',
    'settings.agents.empty':
      'Er zijn nog geen agenten beschikbaar. Meld je aan en voeg eerst een agent toe.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Standaard (die van de agent)',
    'settings.agents.placement': 'Positie van de metgezel',
    'settings.agents.placement.inherit': 'Standaard gebruiken ({mode})',
    'settings.agents.wakeAliases': 'Weknamen',
    'settings.agents.wakeAliases.help':
      'Extra zinnen die deze agent wekken, naast zijn naam.',
    'settings.agents.ttsModel': 'Stemmodel voor antwoorden',
    'settings.agents.ttsVoice': 'Antwoordstem',
    'settings.agents.tts.inherit': 'Standaard gebruiken',
    'settings.agents.ttsVoice.default': 'Standaardstem',
    'settings.agents.ttsVoice.none': 'Geen stemmen',
    'settings.agents.tts.save': 'Stem opslaan',
    'settings.agents.tts.clear': 'Stem wissen',
    'settings.agents.tts.effective': 'Effectief: {model} · {voice}',
    'settings.agents.tts.failed': 'Kon de stem niet opslaan.',
    'settings.agents.openCompanion': 'Metgezel van deze agent openen bij nieuwe berichten',

    'settings.connection': 'Verbinding',
    'settings.connection.region': 'Regioknooppunt',
    'settings.connection.gateway': 'Gateway (optioneel — standaard: regio)',
    'settings.connection.gateway.placeholder': 'gelijk aan regioknooppunt',
    'settings.connection.portal': 'Portal (optioneel — voor omleidingen)',
    'settings.connection.portal.placeholder': 'de regio kan de eigen portal aankondigen',
    'settings.connection.customCa':
      'Aangepaste CA (PEM, voor lokale/zelfondertekende regioknooppunten)',
    'settings.connection.save': 'Verbinding opslaan',
    'settings.connection.saving': 'Opslaan…',
    'settings.connection.saved': 'Opgeslagen',
    'settings.connection.runner': 'Lokale GPU-runner (BYOK)',
    'settings.connection.runner.help':
      'Stel de lokale modelserver van deze machine beschikbaar aan je agenten. De runner levert een loopback TLS-proxy die bij de regio is geregistreerd als BYOK-provider edge_gpu_sidecar, zodat je agenten je eigen GPU gebruiken zonder cloudtokens te kopen.',
    'settings.connection.runner.enabled': 'Lokale runner uitvoeren zolang je bent aangemeld',
    'settings.connection.runner.name': 'Label in de modelkiezer',
    'settings.connection.runner.upstream': 'Upstream lokale server (OpenAI-compatibel)',
    'settings.connection.runner.scope': 'Bereik',
    'settings.connection.runner.scope.user': 'user (privé)',
    'settings.connection.runner.scope.org': 'org (gedeeld met leden)',
    'settings.connection.runner.notRunning': 'wordt niet uitgevoerd',
    'settings.connection.runner.registered': 'geregistreerd',
    'settings.connection.runner.registeredWith': 'geregistreerd · {id}',
    'settings.connection.runner.notRegistered': 'niet geregistreerd',
    'settings.connection.runner.cert':
      'loopback-certificaat {fingerprint}… · verloopt op {expires}',
    'settings.connection.runner.register': 'Registreren bij de regio',
    'settings.connection.runner.stop': 'Stoppen',
    'settings.connection.runner.failed': 'registratie mislukt',

    'settings.integrations.nexusApps': 'Nexus-apps',
    'settings.integrations.certificates': 'Vertrouwde certificaten',
    'settings.integrations.lanAgents': 'LAN-assetagenten',
    'settings.integrations.lanAgents.help':
      'Assetknooppunten kondigen zich aan op het lokale netwerk via mDNS (_anx._tcp). Indien ingeschakeld verkiest de desktop het directe LAN/intranet-pad naar je eigen assetagenten boven routering via de regio. Peers uit een andere regio worden nooit vertrouwd.',
    'settings.integrations.lanAgents.prefer': 'Lokaal pad naar mijn assetagenten verkiezen',
    'settings.integrations.lanAgents.hostsRooms': 'host ruimtes',
    'settings.integrations.lanAgents.none':
      'Geen overeenkomende assetagenten gevonden op dit netwerk.',
    'settings.integrations.lanAgents.scan': 'Nu scannen',
    'settings.integrations.lanAgents.scanning': 'Scannen…',
    'settings.integrations.lanAgents.region': 'regio {region}',
    'settings.integrations.lanAgents.regionForeign':
      'regio {region} · {count} vreemde genegeerd',

    'settings.localAi.models': 'Lokale modellen',
    'settings.localAi.speech': 'Lokale spraakmodellen',
    'settings.localAi.audio': 'Audioapparaten',

    'settings.workspaces': 'Agentwerkruimtes',
    'settings.workspaces.help':
      'Mappen die de agent mag lezen of schrijven. Afgedwongen in het hoofdproces — paden buiten deze roots (inclusief ontsnappingen via symbolische koppelingen) worden geweigerd.',
    'settings.workspaces.remove': 'Verwijderen',
    'settings.workspaces.empty': 'Nog geen werkruimtes.',
    'settings.workspaces.add': 'Toevoegen',
    'settings.commands': 'Lokale opdrachtvaardigheden',
    'settings.commands.help':
      'Opdrachten per besturingssysteem die de agent mag uitvoeren, beschikbaar als clienttools. De CPU- + GPU-belastingvaardigheid wordt standaard meegeleverd (alleen-lezen).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Wekken en automatisch openen',
    'settings.companion.wake.help': 'Wanneer een metgezel vanzelf opent. De bediening staat waar het gedrag hoort: wekwoorden bepalen de gesproken trigger en Meldingen bepaalt nieuwe berichten.',
    'settings.companion.wake.onWake': 'Wekwoorden',
    'settings.companion.wake.onWake.help': 'Welke zin welke agent wekt.',
    'settings.companion.wake.openWake': 'Wekwoorden instellen',
    'settings.companion.wake.onMessage': 'Bij een nieuw bericht',
    'settings.companion.wake.onMessage.help': 'Of een metgezel verschijnt wanneer zijn agent u bericht terwijl de chat op de achtergrond is.',
    'settings.companion.wake.openNotifications': 'Meldingen instellen',
    'settings.companion.camera':
      "Camerakadering",
    'settings.companion.camera.help':
      "Hoe de companion in beeld staat: een close-up van het gezicht, hoofd en schouders, het hele lichaam of je eigen camerawaarden.",
    'settings.companion.camera.face':
      "Close-up gezicht",
    'settings.companion.camera.bust':
      "Hoofd en schouders",
    'settings.companion.camera.fullBody':
      "Hele lichaam",
    'settings.companion.camera.custom':
      "Aangepast",
    'settings.companion.camera.distance':
      "Afstand ({m} m)",
    'settings.companion.camera.distance.help':
      "Hoe ver de camera van de avatar staat.",
    'settings.companion.camera.height':
      "Hoogte ({m} m)",
    'settings.companion.camera.height.help':
      "Hoe hoog de camera boven de grond staat.",
    'settings.companion.camera.pitch':
      "Kanteling omlaag ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Hoe ver de camera naar de avatar omlaag kijkt.",
    'settings.companion.camera.fov':
      "Gezichtsveld ({deg}°)",
    'settings.companion.camera.fov.help':
      "Verticale lenshoek — breder toont meer van de kamer.",
    'settings.companion.defaultVrm': 'Standaard avatarmodel',
    'settings.companion.defaultVrm.help': 'Het VRM-model waarmee elke agent zonder eigen model wordt weergegeven.',
    'settings.companion.defaultVrm.none': 'Geen (gebruik dat van de agent)',
    'settings.companion.defaultVrm.empty': 'Nog geen lokale avatarmodellen.',
    'settings.companion.defaultVrm.openLibrary': 'Avatars beheren',
    'settings.companion.size': 'Grootte van het metgezelvenster',
    'settings.companion.size.help': 'Hoe groot een nieuw geopend metgezelvenster is. Geldt bij de volgende opening.',
    'settings.companion.size.compact': 'Compact',
    'settings.companion.size.standard': 'Standaard',
    'settings.companion.size.large': 'Groot',
    'settings.companion.size.custom': 'Aangepast…',
    'settings.companion.size.width': 'Breedte (px)',
    'settings.companion.size.height': 'Hoogte (px)',
    'settings.companion.size.preview': 'Opent op {w} × {h} px.',
    'settings.companion.tts': 'Antwoordstem (app-standaard)',
    'settings.companion.tts.help': 'Het tekst-naar-spraakmodel en de stem voor elke agent zonder eigen stem.',
    'settings.companion.tts.enabled': 'Antwoorden voorlezen met de standaardstem',
    'settings.companion.tts.enabled.help': '— gebruik het onderstaande model en de stem als een agent geen eigen stem heeft.',
    'settings.companion.tts.chunking': 'Spraakopsplitsing',
    'settings.companion.tts.chunking.help':
      'Lees lange antwoorden in stukken terwijl ze streamen, in plaats van te wachten op het hele antwoord en één lang audiobestand.',
    'settings.companion.tts.chunking.enabled': 'Lange antwoorden opsplitsen',
    'settings.companion.tts.chunking.enabled.help':
      'Splits het antwoord in alinea’s/zinnen en lees elk zodra het klaar is.',
    'settings.companion.tts.chunking.parallel': 'Synthetiseer het volgende stuk terwijl het huidige speelt',
    'settings.companion.tts.chunking.parallel.help':
      'Verwijdert de pauze tussen stukken; gebruikt meer gelijktijdig TTS-werk.',
    'settings.companion.tts.chunking.minChars': 'Minimale stuklengte (tekens)',
    'settings.companion.tts.chunking.minChars.help':
      'Langere stukken betekenen minder, grotere TTS-taken; kortere beginnen eerder.',
    'settings.companion.tts.chunking.highlight': 'Gelezen stukken in de chat markeren',
    'settings.companion.tts.chunking.highlight.help':
      'Toont een voortgangsbalk onder het bericht terwijl stukken in de wachtrij staan, spelen en klaar zijn.',
    'settings.companion.tts.signIn': 'Meld u aan om de stemmen van uw abonnement te laden.',
    'settings.tts.model': 'Stemmodel',
    'settings.tts.model.help': 'Alleen modellen uit uw abonnement worden getoond.',
    'settings.tts.model.none': 'Geen',
    'settings.tts.voice': 'Stem',
    'settings.tts.voice.help': 'De stem, preset of referentie-id voor dit model.',
    'settings.tts.voice.default': 'Modelstandaard',
    'settings.tts.voice.none': 'Geen stemmen',
    'settings.tts.voice.custom': '{id} (aangepast)',
    'settings.tts.voice.unavailable': 'Stemmenlijst niet beschikbaar.',
    'settings.tts.cap.voiceSample': 'Stemmonster',
    'settings.tts.cap.streaming': 'Streaming',
    'settings.tts.cap.multilingual': 'Meertalig',
    'settings.tts.cap.referenceId': 'Referentie-id',
    'settings.tts.cap.namedVoices': 'Benoemde stemmen',
    'settings.tts.test': 'Stem testen',
    'settings.tts.testing': 'Testen…',
    'settings.tts.test.help': 'Spreekt een kort monster uit met dit model en deze stem.',
    'settings.tts.testFailed': 'Kon de test niet afspelen.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Stemmonster (WAV)',
    'settings.tts.sample.help': 'Kloon deze stem uit een korte WAV-clip (modellen die dit ondersteunen).',
    'settings.tts.sample.attached': 'Monster bijgevoegd · {key}',
    'settings.tts.sample.none': 'Geen monster bijgevoegd.',
    'settings.tts.sample.clear': 'Monster verwijderen',
    'settings.tts.sample.transcript': 'Transcript van het monster',
    'settings.tts.sample.transcript.help': 'Optioneel: wat de clip zegt, verbetert het klonen.',
    'settings.tts.sample.uploading': 'Monster uploaden…',
    'settings.tts.sample.failed': 'Kon het monster niet uploaden.',
    'settings.agents.avatar.fallback': 'Zonder keuze wordt het standaard avatarmodel gebruikt.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Stem',
    'settings.nav.voiceUsage': 'Spraakgebruik',
    'settings.voiceUsage.help':
      'Welke spraakmodellen deze app gebruikte, of ze op dit apparaat of in de cloud draaiden en wat ze kostten.',
    'settings.voiceUsage.title': 'Spraakgebruik',
    'settings.voiceUsage.summary.calls': '{count} oproepen',
    'settings.voiceUsage.summary.cost': 'Kosten',
    'settings.voiceUsage.filter.kind': 'Type',
    'settings.voiceUsage.filter.location': 'Waar',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'Alle',
    'settings.voiceUsage.kind.stt': 'Spraak naar tekst',
    'settings.voiceUsage.kind.tts': 'Tekst naar spraak',
    'settings.voiceUsage.location.local': 'Op het apparaat',
    'settings.voiceUsage.location.cloud': 'Cloud',
    'settings.voiceUsage.col.time': 'Tijd',
    'settings.voiceUsage.col.kind': 'Type',
    'settings.voiceUsage.col.model': 'Model',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Abonnement',
    'settings.voiceUsage.col.duration': 'Duur',
    'settings.voiceUsage.col.generation': 'Generatie',
    'settings.voiceUsage.col.playback': 'Weergave',
    'settings.voiceUsage.col.cost': 'Kosten',
    'settings.voiceUsage.col.status': 'Status',
    'settings.voiceUsage.empty':
      'Nog geen spraakoproepen vastgelegd. Dicteer, wek een agent of laat hem spreken om ze hier te zien.',
    'settings.voiceUsage.clear': 'Geschiedenis wissen',
    'settings.voiceUsage.clearConfirm': 'De spraakgebruikgeschiedenis wissen?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Mislukt',
    'settings.voiceUsage.status.cancelled': 'Geannuleerd',
    'settings.voiceUsage.status.live': 'Live',
    'settings.voiceUsage.unknownAgent': 'Geen agent',
    'settings.voiceUsage.note':
      'Alleen op dit apparaat vastgelegd. Cloudkosten zijn het door de regio gefactureerde bedrag; oproepen op het apparaat zijn gratis.',
    'settings.nav.privacy': 'Privacy',
    'settings.voice.help': 'Hoe je met agenten praat: beurtelingse spraak of een live gesprek, en wat een nieuw bericht doet met lopende spraak.',
    'settings.voice.mode': 'Spraakmodus',
    'settings.voice.mode.help': 'Beurtelingse spraak zet wat je zegt om in tekst, antwoordt met tekst en kan het antwoord voorlezen. Een live gesprek houdt een doorlopende audioverbinding zodat je natuurlijk kunt praten en onderbreken.',
    'settings.voice.mode.turns': 'Beurtelingse spraak (spraak naar tekst + tekst naar spraak)',
    'settings.voice.mode.realtime': 'Live spraakgesprek (WebRTC)',
    'settings.voice.interrupt': 'Wanneer ik een bericht stuur',
    'settings.voice.interrupt.help': 'Wat er gebeurt met spraak die nog speelt of in de wachtrij staat wanneer je een nieuw bericht stuurt.',
    'settings.voice.interrupt.skip_current': 'Stop het huidige antwoord, laat de rest in de wachtrij',
    'settings.voice.interrupt.clear_queue': 'Alles stoppen (wachtrij legen)',
    'settings.voice.interrupt.off': 'Spraak laten afmaken',
    'settings.voice.autoSpeak': 'Agentantwoorden hardop voorlezen',
    'settings.voice.autoSpeak.help': 'Deelt de schakelaar «Automatische stem» van het chatvenster: zolang deze aan staat, worden antwoorden bij aankomst voorgelezen en wordt de agent gevraagd ze kort en spreekbaar te houden.',
    'settings.privacy.pipeline': 'Jouw spraak- en chatpijplijn',
    'settings.privacy.pipeline.help': 'Waar elke ingestelde stap draait. «Op het apparaat» betekent dat het werk deze computer nooit verlaat; «Regio» is je ANX-node; «openbare cloud» is een externe aanbieder.',
    'settings.privacy.stage.llm': 'Chatmodel (LLM)',
    'settings.privacy.stage.stt': 'Spraak naar tekst (STT)',
    'settings.privacy.stage.tts': 'Tekst naar spraak (TTS)',
    'settings.privacy.stage.wake': 'Wekwoord',
    'settings.privacy.stage.unset': 'Niet ingesteld',
    'settings.privacy.where.onDevice': 'Op het apparaat',
    'settings.privacy.where.region': 'Regio (privé)',
    'settings.privacy.where.publicCloud': 'Openbare cloud',
    'settings.privacy.where.unknown': 'Onbekend',
    'settings.privacy.catalog': 'Beschikbare modellen in chats',
    'settings.privacy.catalog.help': 'Hoe de modellen waarop je abonnement recht geeft worden gehost. Privé- en edge-routes kunnen naar dezelfde hardware wijzen; je ziet «privé» voor je eigen node en «edge» voor dat van een ander.',
    'settings.privacy.catalog.empty': 'Nog geen modellen beschikbaar.',
    'settings.privacy.badge.public_cloud': 'Openbare cloud',
    'settings.privacy.badge.managed_cloud': 'Beheerde cloud',
    'settings.privacy.badge.private_cloud': 'Privé / zelf gehost',
    'settings.privacy.badge.edge_processing': 'Edge / op het apparaat',
    'settings.privacy.badge.no_logging': 'Geen logging',
    'settings.privacy.badge.no_training': 'Geen training',
    'settings.privacy.badge.no_moderation': 'Geen moderatie',
    'settings.privacy.badge.uncensored': 'Ongecensureerd',
    'settings.privacy.badge.self_hosted': 'Zelf gehost',
    'settings.privacy.badge.cloud': 'Cloud',
    'settings.privacy.help': 'Waar de modellen die je gebruikt echt draaien: openbare cloud, een privé-node of dit apparaat, en welke pijplijnstappen lokaal blijven.',
  },

  pl: {
    'settings.nav.general': 'Ogólne',
    'settings.nav.notifications': 'Powiadomienia',
    'settings.nav.companion': 'Towarzysz',
    'settings.nav.agents': 'Agenci',
    'settings.nav.wake': 'Słowa aktywujące',
    'settings.nav.localAi': 'Lokalna AI',
    'settings.nav.integrations': 'Integracje',
    'settings.nav.security': 'Bezpieczeństwo',
    'settings.nav.connection': 'Połączenie',
    'settings.nav.developer': 'Programista',
    'settings.loading': 'Ładowanie…',
    'settings.general.help': 'Wybierz język interfejsu tej aplikacji.',
    'settings.autostart.title': 'Autostart',
    'settings.autostart.enabled': 'Uruchamiaj Nexus przy logowaniu',
    'settings.autostart.help':
      'Otwieraj Nexus automatycznie przy logowaniu, aby wiadomości i zatwierdzenia docierały bez uruchamiania aplikacji.',
    'settings.autostart.unsupported':
      'Automatyczne uruchamianie nie jest dostępne w tym systemie. Dodaj Nexus ręcznie do aplikacji startowych.',
    'settings.autostart.info': 'Jak włączyć ręcznie',
    'settings.autostart.infoBody':
      'Windows: Ustawienia → Aplikacje → Uruchamianie. macOS: Ustawienia systemowe → Ogólne → Elementy logowania. Linux: dodaj Nexus do aplikacji autostartu swojego środowiska graficznego.',
    'settings.companion.help':
      'Jak wygląda towarzysz agenta 3D i gdzie pojawia się na ekranie.',
    'settings.agents.help':
      'Zastąp awatar, głos, pseudonim aktywujący i zachowanie towarzysza dla pojedynczego agenta.',
    'settings.wake.help':
      'Aktywuj agenta wypowiedzianym słowem i wybierz, co robi aktywacja.',
    'settings.localAi.help': 'Modele na urządzeniu, mowa i kierowanie dźwiękiem.',
    'settings.integrations.help':
      'Aplikacje Nexus, zaufane certyfikaty i Twoi agenci zasobów w sieci LAN.',
    'settings.security.help':
      'Zablokuj interfejs kodem PIN po okresie bezczynności.',
    'settings.connection.help': 'Region, brama i portal, z którymi łączy się ten klient.',
    'settings.developer.help':
      'Obszary robocze, lokalne umiejętności poleceń, dziennik audytu i pamięć podręczna czatu.',

    'settings.notifications.suppressWhenLocked.on':
      'wł. — zablokowane karty nie pokazują treści',
    'settings.notifications.suppressWhenLocked.off':
      'wył. — treść jest pokazywana nawet przy blokadzie',

    'settings.appLock': 'Blokada aplikacji',
    'settings.appLock.help':
      'Zablokuj interfejs kodem PIN po okresie bezczynności. Blokada tylko zasłania ekran — nigdy nie blokuje logowania, 2FA ani żadnej bezpiecznej operacji.',
    'settings.appLock.enable': 'Zablokuj aplikację po bezczynności',
    'settings.appLock.needPin': '(najpierw ustaw kod PIN)',
    'settings.appLock.timeout': 'Zablokuj po (minutach bezczynności)',
    'settings.appLock.minuteOne': '1 minuta',
    'settings.appLock.minutes': '{count} minut',
    'settings.appLock.replacePin': 'Zmień kod PIN',
    'settings.appLock.setPin': 'Ustaw kod PIN ({min}–12 cyfr)',
    'settings.appLock.replacePinAction': 'Zmień kod PIN',
    'settings.appLock.setPinAction': 'Ustaw kod PIN',
    'settings.appLock.removePin': 'Usuń kod PIN',
    'settings.appLock.lockNow': 'Zablokuj teraz',
    'settings.appLock.armed': 'Aktywna · blokuje po {minutes} min',
    'settings.appLock.notArmed': 'Nieaktywna',
    'settings.appLock.recovery':
      'Nie pamiętasz kodu PIN? Wyloguj się lub zmień użytkownika, aby go usunąć.',

    'settings.companion.avatar': 'Awatar towarzysza',
    'settings.companion.avatar.help':
      'Jak zachowuje się towarzysz agenta 3D. Awatar podąża za kursorem, dopóki pozostaje w oknie towarzysza, i śledzi go na całym ekranie, gdy wskaźnik je opuści.',
    'settings.companion.clickNod': 'Kiwnij po kliknięciu',
    'settings.companion.clickNod.help':
      '— odtwarza gest kiwnięcia po kliknięciu towarzysza.',
    'settings.companion.clickNodGesture': 'Gest kiwnięcia po kliknięciu',
    'settings.companion.clickNodGesture.help':
      'Identyfikator klipu z pakietu gestów agenta (np. nod, agree).',
    'settings.companion.gazeYaw': 'Zakres obrotu głowy — {deg}°',
    'settings.companion.gazeYaw.help':
      'Jak daleko głowa i szyja obracają się w stronę kursora (10–60°). Zwiększ, jeśli śledzenie wydaje się sztywne, gdy kursor przemierza ekran.',
    'settings.companion.gazePitch': 'Zakres pochylenia głowy — {deg}°',
    'settings.companion.gazePitch.help':
      'Jak daleko głowa kiwa w górę/w dół w stronę kursora (8–40°).',
    'settings.companion.placement': 'Umiejscowienie towarzysza',
    'settings.companion.placement.help':
      'Gdzie pojawia się nowo otwarte okno towarzysza. Nakładanie się jest unikane przez przesuwanie okna, aż się zmieści, a zapamiętana pozycja jest ponownie ograniczana, gdy monitor zostanie odłączony.',
    'settings.companion.placement.mode': 'Pozycja domyślna',
    'settings.companion.placement.mode.bottomRight': 'Prawy dolny róg',
    'settings.companion.placement.mode.bottomLeft': 'Lewy dolny róg',
    'settings.companion.placement.mode.topRight': 'Prawy górny róg',
    'settings.companion.placement.mode.topLeft': 'Lewy górny róg',
    'settings.companion.placement.mode.center': 'Środek',
    'settings.companion.placement.mode.rightOfMain': 'Po prawej stronie okna głównego',
    'settings.companion.placement.mode.rememberLast': 'Zapamiętaj ostatnią pozycję',
    'settings.companion.placement.gap': 'Margines krawędzi — {px} px',
    'settings.companion.placement.gap.help': 'Odległość zachowana od krawędzi ekranu.',
    'settings.companion.placement.rememberPerAgent': 'Zapamiętuj osobną pozycję dla każdego agenta',
    'settings.companion.placement.rememberPerAgent.help':
      'Używane przez „Zapamiętaj ostatnią pozycję” i zastąpienia dla agenta.',
    'settings.companion.placement.bringMainToFront': 'Wysuń okno główne na wierzch',
    'settings.companion.placement.bringMainToFront.help':
      'Wysuwa okno główne na wierzch za każdym razem, gdy towarzysz otwiera się automatycznie.',
    'settings.companion.debug': 'Debugowanie towarzysza',
    'settings.companion.debug.help':
      'Narzędzia programistyczne dla towarzysza agenta 3D. Domyślnie wszystko wyłączone; zwykłe okno towarzysza pozostaje czyste.',
    'settings.companion.debug.motionFeed': 'Panel strumienia ruchów',
    'settings.companion.debug.motionFeed.help':
      'Strumień akcji na żywo (źródło / status / Δ / op / szczegóły).',
    'settings.companion.debug.gestureTest': 'Tester gestów',
    'settings.companion.debug.gestureTest.help':
      'Odtwórz dowolny wczytany klip lub uruchom wszystkie jednorazowe.',
    'settings.companion.debug.statusMotions': 'Edytor ruchów stanu',
    'settings.companion.debug.statusMotions.help':
      'Klipy odtwarzane cyklicznie, gdy agent myśli / pisze.',
    'settings.companion.debug.sceneMode': 'Scena do chodzenia',
    'settings.companion.debug.sceneMode.help':
      'Siatka podłogi + granice pomieszczenia, aby chodzenie / podchodzenie było widoczne.',
    'settings.companion.debug.forceHint':
      'Możesz też wymusić to wszystko, dodając ?companionDebug=1 do adresu URL okna towarzysza.',

    'settings.agents': 'Agenci',
    'settings.agents.shared': 'współdzielony',
    'settings.agents.empty':
      'Brak dostępnych agentów. Zaloguj się i najpierw dodaj agenta.',
    'settings.agents.avatar': 'Awatar',
    'settings.agents.avatar.default': 'Domyślny (własny agenta)',
    'settings.agents.placement': 'Pozycja towarzysza',
    'settings.agents.placement.inherit': 'Użyj domyślnej ({mode})',
    'settings.agents.wakeAliases': 'Pseudonimy aktywujące',
    'settings.agents.wakeAliases.help':
      'Dodatkowe frazy aktywujące tego agenta, oprócz jego nazwy.',
    'settings.agents.ttsModel': 'Model głosu odpowiedzi',
    'settings.agents.ttsVoice': 'Głos odpowiedzi',
    'settings.agents.tts.inherit': 'Użyj domyślnego',
    'settings.agents.ttsVoice.default': 'Domyślny głos',
    'settings.agents.ttsVoice.none': 'Brak głosów',
    'settings.agents.tts.save': 'Zapisz głos',
    'settings.agents.tts.clear': 'Wyczyść głos',
    'settings.agents.tts.effective': 'Obowiązuje: {model} · {voice}',
    'settings.agents.tts.failed': 'Nie udało się zapisać głosu.',
    'settings.agents.openCompanion': 'Otwieraj towarzysza tego agenta przy nowych wiadomościach',

    'settings.connection': 'Połączenie',
    'settings.connection.region': 'Węzeł regionu',
    'settings.connection.gateway': 'Brama (opcjonalnie — domyślnie region)',
    'settings.connection.gateway.placeholder': 'tak jak węzeł regionu',
    'settings.connection.portal': 'Portal (opcjonalnie — do przekierowań)',
    'settings.connection.portal.placeholder': 'region może ogłosić własny',
    'settings.connection.customCa':
      'Własny CA (PEM, dla lokalnych/samopodpisanych węzłów regionu)',
    'settings.connection.save': 'Zapisz połączenie',
    'settings.connection.saving': 'Zapisywanie…',
    'settings.connection.saved': 'Zapisano',
    'settings.connection.runner': 'Lokalny runner GPU (BYOK)',
    'settings.connection.runner.help':
      'Udostępnij lokalny serwer modeli tego komputera swoim agentom. Runner obsługuje lokalne proxy TLS zarejestrowane w regionie jako dostawca BYOK edge_gpu_sidecar, dzięki czemu agenci mogą korzystać z Twojego GPU bez kupowania tokenów w chmurze.',
    'settings.connection.runner.enabled': 'Uruchamiaj lokalny runner po zalogowaniu',
    'settings.connection.runner.name': 'Etykieta w wyborze modeli',
    'settings.connection.runner.upstream': 'Nadrzędny serwer lokalny (zgodny z OpenAI)',
    'settings.connection.runner.scope': 'Zakres',
    'settings.connection.runner.scope.user': 'user (prywatny)',
    'settings.connection.runner.scope.org': 'org (współdzielony z członkami)',
    'settings.connection.runner.notRunning': 'nie działa',
    'settings.connection.runner.registered': 'zarejestrowany',
    'settings.connection.runner.registeredWith': 'zarejestrowany · {id}',
    'settings.connection.runner.notRegistered': 'niezarejestrowany',
    'settings.connection.runner.cert':
      'certyfikat lokalny {fingerprint}… · wygasa {expires}',
    'settings.connection.runner.register': 'Zarejestruj w regionie',
    'settings.connection.runner.stop': 'Zatrzymaj',
    'settings.connection.runner.failed': 'rejestracja nie powiodła się',

    'settings.integrations.nexusApps': 'Aplikacje Nexus',
    'settings.integrations.certificates': 'Zaufane certyfikaty',
    'settings.integrations.lanAgents': 'Agenci zasobów w sieci LAN',
    'settings.integrations.lanAgents.help':
      'Węzły zasobów ogłaszają się w sieci lokalnej przez mDNS (_anx._tcp). Po włączeniu klient preferuje bezpośrednią ścieżkę LAN/intranet do własnych agentów zasobów zamiast trasowania przez region. Węzły z innego regionu nigdy nie są uznawane za zaufane.',
    'settings.integrations.lanAgents.prefer':
      'Preferuj lokalną ścieżkę do moich agentów zasobów',
    'settings.integrations.lanAgents.hostsRooms': 'hostuje pokoje',
    'settings.integrations.lanAgents.none':
      'Nie znaleziono pasujących agentów zasobów w tej sieci.',
    'settings.integrations.lanAgents.scan': 'Skanuj teraz',
    'settings.integrations.lanAgents.scanning': 'Skanowanie…',
    'settings.integrations.lanAgents.region': 'region {region}',
    'settings.integrations.lanAgents.regionForeign':
      'region {region} · {count} obcych zignorowano',

    'settings.localAi.models': 'Modele lokalne',
    'settings.localAi.speech': 'Lokalne modele mowy',
    'settings.localAi.audio': 'Urządzenia audio',

    'settings.workspaces': 'Obszary robocze agenta',
    'settings.workspaces.help':
      'Katalogi, które agent może odczytywać lub zapisywać. Egzekwowane w procesie głównym — ścieżki poza tymi korzeniami (w tym wyjścia przez dowiązania symboliczne) są odrzucane.',
    'settings.workspaces.remove': 'Usuń',
    'settings.workspaces.empty': 'Brak obszarów roboczych.',
    'settings.workspaces.add': 'Dodaj',
    'settings.commands': 'Lokalne umiejętności poleceń',
    'settings.commands.help':
      'Polecenia zależne od systemu, które agent może uruchamiać, udostępniane jako narzędzia klienta. Umiejętność obciążenia CPU + GPU jest domyślnie dołączona (tylko do odczytu).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Wybudzanie i automatyczne otwieranie',
    'settings.companion.wake.help': 'Kiedy towarzysz otwiera się sam. Ustawienia są tam, gdzie zachowanie: słowa wybudzające decydują o wyzwalaczu głosowym, a Powiadomienia o nowych wiadomościach.',
    'settings.companion.wake.onWake': 'Słowa wybudzające',
    'settings.companion.wake.onWake.help': 'Która fraza wybudza którego agenta.',
    'settings.companion.wake.openWake': 'Skonfiguruj słowa wybudzające',
    'settings.companion.wake.onMessage': 'Przy nowej wiadomości',
    'settings.companion.wake.onMessage.help': 'Czy towarzysz pojawia się, gdy jego agent pisze do Ciebie, a czat działa w tle.',
    'settings.companion.wake.openNotifications': 'Skonfiguruj powiadomienia',
    'settings.companion.camera':
      "Kadrowanie kamery",
    'settings.companion.camera.help':
      "Jak kadrowany jest towarzysz: zbliżenie twarzy, głowa i ramiona, całe ciało lub własne parametry kamery.",
    'settings.companion.camera.face':
      "Zbliżenie twarzy",
    'settings.companion.camera.bust':
      "Głowa i ramiona",
    'settings.companion.camera.fullBody':
      "Cała postać",
    'settings.companion.camera.custom':
      "Własne",
    'settings.companion.camera.distance':
      "Odległość ({m} m)",
    'settings.companion.camera.distance.help':
      "Jak daleko kamera znajduje się od awatara.",
    'settings.companion.camera.height':
      "Wysokość ({m} m)",
    'settings.companion.camera.height.help':
      "Jak wysoko kamera znajduje się nad podłogą.",
    'settings.companion.camera.pitch':
      "Pochylenie w dół ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Jak bardzo kamera patrzy w dół na awatara.",
    'settings.companion.camera.fov':
      "Pole widzenia ({deg}°)",
    'settings.companion.camera.fov.help':
      "Pionowy kąt obiektywu — szerzej pokazuje więcej pokoju.",
    'settings.companion.defaultVrm': 'Domyślny model awatara',
    'settings.companion.defaultVrm.help': 'Model VRM używany dla każdego agenta, który nie ma własnego.',
    'settings.companion.defaultVrm.none': 'Brak (użyj własnego agenta)',
    'settings.companion.defaultVrm.empty': 'Brak lokalnych modeli awatara.',
    'settings.companion.defaultVrm.openLibrary': 'Zarządzaj awatarami',
    'settings.companion.size': 'Rozmiar okna towarzysza',
    'settings.companion.size.help': 'Jak duże jest nowo otwarte okno towarzysza. Działa przy następnym otwarciu.',
    'settings.companion.size.compact': 'Kompaktowe',
    'settings.companion.size.standard': 'Standardowe',
    'settings.companion.size.large': 'Duże',
    'settings.companion.size.custom': 'Niestandardowe…',
    'settings.companion.size.width': 'Szerokość (px)',
    'settings.companion.size.height': 'Wysokość (px)',
    'settings.companion.size.preview': 'Otworzy się {w} × {h} px.',
    'settings.companion.tts': 'Głos odpowiedzi (domyślny aplikacji)',
    'settings.companion.tts.help': 'Model zamiany tekstu na mowę i głos używany przez każdego agenta bez własnego głosu.',
    'settings.companion.tts.enabled': 'Czytaj odpowiedzi domyślnym głosem',
    'settings.companion.tts.enabled.help': '— gdy agent nie ma własnego głosu, użyj modelu i głosu poniżej.',
    'settings.companion.tts.chunking': 'Dzielenie mowy',
    'settings.companion.tts.chunking.help':
      'Czytaj długie odpowiedzi we fragmentach w miarę napływu, zamiast czekać na całą odpowiedź i jeden długi plik audio.',
    'settings.companion.tts.chunking.enabled': 'Dziel długie odpowiedzi',
    'settings.companion.tts.chunking.enabled.help':
      'Podziel odpowiedź na akapity/zdania i czytaj każdy, gdy tylko będzie gotowy.',
    'settings.companion.tts.chunking.parallel': 'Syntetyzuj następny fragment, gdy bieżący gra',
    'settings.companion.tts.chunking.parallel.help':
      'Usuwa pauzę między fragmentami; zużywa więcej równoległej pracy TTS.',
    'settings.companion.tts.chunking.minChars': 'Minimalna długość fragmentu (znaki)',
    'settings.companion.tts.chunking.minChars.help':
      'Dłuższe fragmenty to mniej, większych zadań TTS; krótsze zaczynają się wcześniej.',
    'settings.companion.tts.chunking.highlight': 'Podświetl przeczytane fragmenty w czacie',
    'settings.companion.tts.chunking.highlight.help':
      'Pokazuje pasek postępu pod wiadomością, gdy fragmenty są kolejkowane, odtwarzane i kończone.',
    'settings.companion.tts.signIn': 'Zaloguj się, aby wczytać głosy z Twojej subskrypcji.',
    'settings.tts.model': 'Model głosu',
    'settings.tts.model.help': 'Wyświetlane są tylko modele objęte subskrypcją.',
    'settings.tts.model.none': 'Brak',
    'settings.tts.voice': 'Głos',
    'settings.tts.voice.help': 'Głos, preset lub identyfikator referencyjny dla tego modelu.',
    'settings.tts.voice.default': 'Domyślny modelu',
    'settings.tts.voice.none': 'Brak głosów',
    'settings.tts.voice.custom': '{id} (niestandardowy)',
    'settings.tts.voice.unavailable': 'Lista głosów niedostępna.',
    'settings.tts.cap.voiceSample': 'Próbka głosu',
    'settings.tts.cap.streaming': 'Strumieniowanie',
    'settings.tts.cap.multilingual': 'Wielojęzyczny',
    'settings.tts.cap.referenceId': 'Id referencyjny',
    'settings.tts.cap.namedVoices': 'Nazwane głosy',
    'settings.tts.test': 'Testuj głos',
    'settings.tts.testing': 'Testowanie…',
    'settings.tts.test.help': 'Czyta krótką próbkę tym modelem i głosem.',
    'settings.tts.testFailed': 'Nie udało się odtworzyć testu.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Próbka głosu (WAV)',
    'settings.tts.sample.help': 'Sklonuj ten głos z krótkiego klipu WAV (modele, które to obsługują).',
    'settings.tts.sample.attached': 'Próbka dołączona · {key}',
    'settings.tts.sample.none': 'Nie dołączono próbki.',
    'settings.tts.sample.clear': 'Usuń próbkę',
    'settings.tts.sample.transcript': 'Transkrypcja próbki',
    'settings.tts.sample.transcript.help': 'Opcjonalne: co mówi klip, poprawia klonowanie.',
    'settings.tts.sample.uploading': 'Przesyłanie próbki…',
    'settings.tts.sample.failed': 'Nie udało się przesłać próbki.',
    'settings.agents.avatar.fallback': 'Bez wyboru używany jest domyślny model awatara.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Głos',
    'settings.nav.voiceUsage': 'Użycie mowy',
    'settings.voiceUsage.help':
      'Jakich modeli mowy użyła ta aplikacja, czy działały na tym urządzeniu czy w chmurze i ile kosztowały.',
    'settings.voiceUsage.title': 'Użycie mowy',
    'settings.voiceUsage.summary.calls': '{count} wywołań',
    'settings.voiceUsage.summary.cost': 'Koszt',
    'settings.voiceUsage.filter.kind': 'Typ',
    'settings.voiceUsage.filter.location': 'Gdzie',
    'settings.voiceUsage.filter.agent': 'Agent',
    'settings.voiceUsage.filter.all': 'Wszystkie',
    'settings.voiceUsage.kind.stt': 'Mowa na tekst',
    'settings.voiceUsage.kind.tts': 'Tekst na mowę',
    'settings.voiceUsage.location.local': 'Na urządzeniu',
    'settings.voiceUsage.location.cloud': 'Chmura',
    'settings.voiceUsage.col.time': 'Czas',
    'settings.voiceUsage.col.kind': 'Typ',
    'settings.voiceUsage.col.model': 'Model',
    'settings.voiceUsage.col.agent': 'Agent',
    'settings.voiceUsage.col.subscription': 'Subskrypcja',
    'settings.voiceUsage.col.duration': 'Czas trwania',
    'settings.voiceUsage.col.generation': 'Generowanie',
    'settings.voiceUsage.col.playback': 'Odtwarzanie',
    'settings.voiceUsage.col.cost': 'Koszt',
    'settings.voiceUsage.col.status': 'Status',
    'settings.voiceUsage.empty':
      'Nie zapisano jeszcze wywołań mowy. Podyktuj, obudź agenta lub pozwól mu mówić, aby je tu zobaczyć.',
    'settings.voiceUsage.clear': 'Wyczyść historię',
    'settings.voiceUsage.clearConfirm': 'Wyczyścić historię użycia mowy?',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': 'Niepowodzenie',
    'settings.voiceUsage.status.cancelled': 'Anulowano',
    'settings.voiceUsage.status.live': 'Na żywo',
    'settings.voiceUsage.unknownAgent': 'Brak agenta',
    'settings.voiceUsage.note':
      'Zapisywane tylko na tym urządzeniu. Koszty w chmurze to kwota naliczona przez region; wywołania na urządzeniu są bezpłatne.',
    'settings.nav.privacy': 'Prywatność',
    'settings.voice.help': 'Jak rozmawiasz z agentami: mowa naprzemienna lub połączenie na żywo, i co nowa wiadomość robi z odtwarzaniem.',
    'settings.voice.mode': 'Tryb głosu',
    'settings.voice.mode.help': 'Mowa naprzemienna zapisuje to, co mówisz, odpowiada tekstem i może odczytać odpowiedź na głos. Połączenie na żywo utrzymuje ciągłe połączenie audio, więc możesz mówić i przerywać naturalnie.',
    'settings.voice.mode.turns': 'Mowa naprzemienna (mowa na tekst + tekst na mowę)',
    'settings.voice.mode.realtime': 'Połączenie głosowe na żywo (WebRTC)',
    'settings.voice.interrupt': 'Gdy wysyłam wiadomość',
    'settings.voice.interrupt.help': 'Co dzieje się z mową, która jeszcze gra lub czeka w kolejce, gdy wysyłasz nową wiadomość.',
    'settings.voice.interrupt.skip_current': 'Zatrzymaj bieżącą odpowiedź, resztę zostaw w kolejce',
    'settings.voice.interrupt.clear_queue': 'Zatrzymaj wszystko (wyczyść kolejkę)',
    'settings.voice.interrupt.off': 'Pozwól mowie dokończyć',
    'settings.voice.autoSpeak': 'Czytaj odpowiedzi agenta na głos',
    'settings.voice.autoSpeak.help': 'Współdzieli przełącznik „Automatyczny głos” pola czatu: gdy jest włączony, odpowiedzi są czytane po nadejściu, a agent jest proszony o krótkie i łatwe do wypowiedzenia.',
    'settings.privacy.pipeline': 'Twój potok głosu i czatu',
    'settings.privacy.pipeline.help': 'Gdzie działa każdy skonfigurowany etap. „Na urządzeniu” oznacza, że praca nigdy nie opuszcza tego komputera; „Region” to twój węzeł ANX; „chmura publiczna” to zewnętrzny dostawca.',
    'settings.privacy.stage.llm': 'Model czatu (LLM)',
    'settings.privacy.stage.stt': 'Mowa na tekst (STT)',
    'settings.privacy.stage.tts': 'Tekst na mowę (TTS)',
    'settings.privacy.stage.wake': 'Słowo wybudzające',
    'settings.privacy.stage.unset': 'Nieskonfigurowane',
    'settings.privacy.where.onDevice': 'Na urządzeniu',
    'settings.privacy.where.region': 'Region (prywatny)',
    'settings.privacy.where.publicCloud': 'Chmura publiczna',
    'settings.privacy.where.unknown': 'Nieznane',
    'settings.privacy.catalog': 'Modele dostępne w czatach',
    'settings.privacy.catalog.help': 'Jak hostowane są modele, do których uprawnia twoja subskrypcja. Trasy prywatne i brzegowe mogą wskazywać ten sam sprzęt; widzisz „prywatny” dla swojego węzła i „brzegowy” dla cudzego.',
    'settings.privacy.catalog.empty': 'Brak dostępnych modeli.',
    'settings.privacy.badge.public_cloud': 'Chmura publiczna',
    'settings.privacy.badge.managed_cloud': 'Chmura zarządzana',
    'settings.privacy.badge.private_cloud': 'Prywatna / self-hosted',
    'settings.privacy.badge.edge_processing': 'Brzeg / na urządzeniu',
    'settings.privacy.badge.no_logging': 'Bez rejestrowania',
    'settings.privacy.badge.no_training': 'Bez trenowania',
    'settings.privacy.badge.no_moderation': 'Bez moderacji',
    'settings.privacy.badge.uncensored': 'Bez cenzury',
    'settings.privacy.badge.self_hosted': 'Self-hosted',
    'settings.privacy.badge.cloud': 'Chmura',
    'settings.privacy.help': 'Gdzie naprawdę działają używane przez ciebie modele: chmura publiczna, prywatny węzeł lub to urządzenie, i które etapy potoku pozostają lokalne.',
  },

  tr: {
    'settings.nav.general': 'Genel',
    'settings.nav.notifications': 'Bildirimler',
    'settings.nav.companion': 'Yol arkadaşı',
    'settings.nav.agents': 'Ajanlar',
    'settings.nav.wake': 'Uyandırma sözcükleri',
    'settings.nav.localAi': 'Yerel YZ',
    'settings.nav.integrations': 'Entegrasyonlar',
    'settings.nav.security': 'Güvenlik',
    'settings.nav.connection': 'Bağlantı',
    'settings.nav.developer': 'Geliştirici',
    'settings.loading': 'Yükleniyor…',
    'settings.general.help': 'Bu uygulamanın arayüz dilini seçin.',
    'settings.autostart.title': 'Başlangıç',
    'settings.autostart.enabled': 'Oturum açtığımda Nexus’u başlat',
    'settings.autostart.help':
      'Oturum açtığınızda Nexus’u otomatik açın; mesajlar ve onaylar uygulamayı başlatmadan size ulaşsın.',
    'settings.autostart.unsupported':
      'Bu sistemde otomatik başlatma kullanılamıyor. Nexus’u başlangıç uygulamalarınıza elle ekleyin.',
    'settings.autostart.info': 'Elle nasıl etkinleştirilir',
    'settings.autostart.infoBody':
      'Windows: Ayarlar → Uygulamalar → Başlangıç. macOS: Sistem Ayarları → Genel → Oturum Açma Öğeleri. Linux: Nexus’u masaüstü ortamınızın otomatik başlatma uygulamalarına ekleyin.',
    'settings.companion.help':
      '3D ajan yol arkadaşının görünümü ve ekranda nerede görüneceği.',
    'settings.agents.help':
      'Tek bir ajan için avatarı, sesi, uyandırma takma adını ve yol arkadaşı davranışını geçersiz kılın.',
    'settings.wake.help':
      'Bir ajanı söylenen sözcükle uyandırın ve uyandırmanın ne yapacağını seçin.',
    'settings.localAi.help': 'Cihazdaki modeller, konuşma ve ses yönlendirmesi.',
    'settings.integrations.help':
      'Nexus uygulamaları, güvenilen sertifikalar ve LAN varlık ajanlarınız.',
    'settings.security.help':
      'Hareketsizlik süresinden sonra arayüzü bir PIN ile kilitleyin.',
    'settings.connection.help': 'Bu masaüstünün bağlandığı bölge, ağ geçidi ve portal.',
    'settings.developer.help':
      'Çalışma alanları, yerel komut yetenekleri, denetim kaydı ve sohbet önbelleği.',

    'settings.notifications.suppressWhenLocked.on':
      'açık — kilitli kartlar içerik göstermez',
    'settings.notifications.suppressWhenLocked.off':
      'kapalı — içerik kilitliyken de gösterilir',

    'settings.appLock': 'Uygulama kilidi',
    'settings.appLock.help':
      'Hareketsizlik süresinden sonra arayüzü bir PIN ile kilitleyin. Kilit yalnızca ekranı gizler — oturum açmayı, 2FA’yı veya herhangi bir güvenli işlemi asla engellemez.',
    'settings.appLock.enable': 'Hareketsizlikten sonra uygulamayı kilitle',
    'settings.appLock.needPin': '(önce bir PIN belirleyin)',
    'settings.appLock.timeout': 'Şundan sonra kilitle (dakika hareketsizlik)',
    'settings.appLock.minuteOne': '1 dakika',
    'settings.appLock.minutes': '{count} dakika',
    'settings.appLock.replacePin': 'PIN’i değiştir',
    'settings.appLock.setPin': 'Bir PIN belirleyin ({min}–12 hane)',
    'settings.appLock.replacePinAction': 'PIN’i değiştir',
    'settings.appLock.setPinAction': 'PIN belirle',
    'settings.appLock.removePin': 'PIN’i kaldır',
    'settings.appLock.lockNow': 'Şimdi kilitle',
    'settings.appLock.armed': 'Etkin · {minutes} dk sonra kilitler',
    'settings.appLock.notArmed': 'Etkin değil',
    'settings.appLock.recovery':
      'PIN’i mi unuttunuz? Temizlemek için oturumu kapatın veya kullanıcı değiştirin.',

    'settings.companion.avatar': 'Yol arkadaşı avatarı',
    'settings.companion.avatar.help':
      '3D ajan yol arkadaşının davranışı. Avatar, yol arkadaşı penceresinde kaldığı sürece imlecinizi izler ve imleç pencereden çıktığında tüm ekranda izlemeye devam eder.',
    'settings.companion.clickNod': 'Tıklanınca başını salla',
    'settings.companion.clickNod.help':
      '— yol arkadaşına tıkladığınızda bir baş sallama hareketi oynatır.',
    'settings.companion.clickNodGesture': 'Tıklama baş sallama hareketi',
    'settings.companion.clickNodGesture.help':
      'Ajanın hareket paketinden klibin kimliği (örn. nod, agree).',
    'settings.companion.gazeYaw': 'Baş dönüş aralığı — {deg}°',
    'settings.companion.gazeYaw.help':
      'Başın ve boynun imlece doğru ne kadar döndüğü (10–60°). İmleç ekranda gezinirken izleme sert geliyorsa artırın.',
    'settings.companion.gazePitch': 'Baş eğme aralığı — {deg}°',
    'settings.companion.gazePitch.help':
      'Başın imlece doğru yukarı/aşağı ne kadar sallandığı (8–40°).',
    'settings.companion.placement': 'Yol arkadaşı konumu',
    'settings.companion.placement.help':
      'Yeni açılan bir yol arkadaşı penceresinin nerede görüneceği. Çakışma, pencere sığana kadar kaydırılarak önlenir ve bir monitör bağlantısı kesildiğinde hatırlanan konum yeniden sınırlandırılır.',
    'settings.companion.placement.mode': 'Varsayılan konum',
    'settings.companion.placement.mode.bottomRight': 'Sağ alt',
    'settings.companion.placement.mode.bottomLeft': 'Sol alt',
    'settings.companion.placement.mode.topRight': 'Sağ üst',
    'settings.companion.placement.mode.topLeft': 'Sol üst',
    'settings.companion.placement.mode.center': 'Orta',
    'settings.companion.placement.mode.rightOfMain': 'Ana pencerenin sağı',
    'settings.companion.placement.mode.rememberLast': 'Son konumu hatırla',
    'settings.companion.placement.gap': 'Kenar boşluğu — {px} px',
    'settings.companion.placement.gap.help': 'Ekran kenarından tutulan mesafe.',
    'settings.companion.placement.rememberPerAgent':
      'Her ajan için ayrı bir konum hatırla',
    'settings.companion.placement.rememberPerAgent.help':
      '“Son konumu hatırla” ve ajan başına geçersiz kılmalar tarafından kullanılır.',
    'settings.companion.placement.bringMainToFront': 'Ana pencereyi öne getir',
    'settings.companion.placement.bringMainToFront.help':
      'Bir yol arkadaşı otomatik açıldığında ana pencereyi öne getirir.',
    'settings.companion.debug': 'Yol arkadaşı hata ayıklama',
    'settings.companion.debug.help':
      '3D ajan yol arkadaşı için geliştirici yüzeyleri. Varsayılan olarak hepsi kapalı; normal bir yol arkadaşı penceresi temiz kalır.',
    'settings.companion.debug.motionFeed': 'Hareket akışı paneli',
    'settings.companion.debug.motionFeed.help':
      'Canlı eylem akışı (kaynak / durum / Δ / op / ayrıntı).',
    'settings.companion.debug.gestureTest': 'Hareket test aracı',
    'settings.companion.debug.gestureTest.help':
      'Yüklü herhangi bir klibi oynatın veya tüm tek seferlikleri çalıştırın.',
    'settings.companion.debug.statusMotions': 'Durum hareketleri düzenleyicisi',
    'settings.companion.debug.statusMotions.help':
      'Ajan düşünürken / yazarken döngüyle oynatılan klipler.',
    'settings.companion.debug.sceneMode': 'Gezilebilir sahne',
    'settings.companion.debug.sceneMode.help':
      'Zemin ızgarası + oda sınırları, böylece yürüme / yaklaşma görünür olur.',
    'settings.companion.debug.forceHint':
      'Bunların tümünü yol arkadaşı pencere URL’sine ?companionDebug=1 ekleyerek de zorlayabilirsiniz.',

    'settings.agents': 'Ajanlar',
    'settings.agents.shared': 'paylaşılan',
    'settings.agents.empty':
      'Henüz kullanılabilir ajan yok. Oturum açın ve önce bir ajan ekleyin.',
    'settings.agents.avatar': 'Avatar',
    'settings.agents.avatar.default': 'Varsayılan (ajanın kendi)',
    'settings.agents.placement': 'Yol arkadaşı konumu',
    'settings.agents.placement.inherit': 'Varsayılanı kullan ({mode})',
    'settings.agents.wakeAliases': 'Uyandırma takma adları',
    'settings.agents.wakeAliases.help':
      'Bu ajanı adına ek olarak uyandıran ek ifadeler.',
    'settings.agents.ttsModel': 'Yanıt ses modeli',
    'settings.agents.ttsVoice': 'Yanıt sesi',
    'settings.agents.tts.inherit': 'Varsayılanı kullan',
    'settings.agents.ttsVoice.default': 'Varsayılan ses',
    'settings.agents.ttsVoice.none': 'Ses yok',
    'settings.agents.tts.save': 'Sesi kaydet',
    'settings.agents.tts.clear': 'Sesi temizle',
    'settings.agents.tts.effective': 'Geçerli: {model} · {voice}',
    'settings.agents.tts.failed': 'Ses kaydedilemedi.',
    'settings.agents.openCompanion': 'Yeni mesajlarda bu ajanın yol arkadaşını aç',

    'settings.connection': 'Bağlantı',
    'settings.connection.region': 'Bölge düğümü',
    'settings.connection.gateway': 'Ağ geçidi (isteğe bağlı — varsayılan: bölge)',
    'settings.connection.gateway.placeholder': 'bölge düğümüyle aynı',
    'settings.connection.portal': 'Portal (isteğe bağlı — yönlendirmeler için)',
    'settings.connection.portal.placeholder': 'bölge kendi portalını duyurabilir',
    'settings.connection.customCa':
      'Özel CA (PEM, yerel/kendinden imzalı bölge düğümleri için)',
    'settings.connection.save': 'Bağlantıyı kaydet',
    'settings.connection.saving': 'Kaydediliyor…',
    'settings.connection.saved': 'Kaydedildi',
    'settings.connection.runner': 'Yerel GPU çalıştırıcısı (BYOK)',
    'settings.connection.runner.help':
      'Bu makinenin yerel model sunucusunu ajanlarınıza açın. Çalıştırıcı, bölgede BYOK sağlayıcısı edge_gpu_sidecar olarak kayıtlı bir yerel TLS vekili sunar; böylece ajanlarınız bulut tokenları satın almadan kendi GPU’nuzu kullanır.',
    'settings.connection.runner.enabled': 'Oturum açıkken yerel çalıştırıcıyı çalıştır',
    'settings.connection.runner.name': 'Model seçicideki etiket',
    'settings.connection.runner.upstream': 'Üst kaynak yerel sunucu (OpenAI uyumlu)',
    'settings.connection.runner.scope': 'Kapsam',
    'settings.connection.runner.scope.user': 'user (özel)',
    'settings.connection.runner.scope.org': 'org (üyelerle paylaşılır)',
    'settings.connection.runner.notRunning': 'çalışmıyor',
    'settings.connection.runner.registered': 'kayıtlı',
    'settings.connection.runner.registeredWith': 'kayıtlı · {id}',
    'settings.connection.runner.notRegistered': 'kayıtlı değil',
    'settings.connection.runner.cert':
      'yerel sertifika {fingerprint}… · bitiş {expires}',
    'settings.connection.runner.register': 'Bölgeye kaydet',
    'settings.connection.runner.stop': 'Durdur',
    'settings.connection.runner.failed': 'kayıt başarısız oldu',

    'settings.integrations.nexusApps': 'Nexus uygulamaları',
    'settings.integrations.certificates': 'Güvenilen sertifikalar',
    'settings.integrations.lanAgents': 'LAN varlık ajanları',
    'settings.integrations.lanAgents.help':
      'Varlık düğümleri yerel ağda mDNS (_anx._tcp) üzerinden kendilerini duyurur. Etkinleştirildiğinde masaüstü, bölge üzerinden yönlendirmek yerine kendi varlık ajanlarınıza doğrudan LAN/intranet yolunu tercih eder. Başka bir bölgeden gelen eşlere asla güvenilmez.',
    'settings.integrations.lanAgents.prefer':
      'Varlık ajanlarıma yerel yolu tercih et',
    'settings.integrations.lanAgents.hostsRooms': 'odaları barındırır',
    'settings.integrations.lanAgents.none':
      'Bu ağda eşleşen varlık ajanı bulunamadı.',
    'settings.integrations.lanAgents.scan': 'Şimdi tara',
    'settings.integrations.lanAgents.scanning': 'Taranıyor…',
    'settings.integrations.lanAgents.region': 'bölge {region}',
    'settings.integrations.lanAgents.regionForeign':
      'bölge {region} · {count} yabancı yok sayıldı',

    'settings.localAi.models': 'Yerel modeller',
    'settings.localAi.speech': 'Yerel konuşma modelleri',
    'settings.localAi.audio': 'Ses aygıtları',

    'settings.workspaces': 'Ajan çalışma alanları',
    'settings.workspaces.help':
      'Ajanın okuyabileceği veya yazabileceği dizinler. Ana süreçte uygulanır — bu köklerin dışındaki yollar (sembolik bağlantı kaçışları dahil) reddedilir.',
    'settings.workspaces.remove': 'Kaldır',
    'settings.workspaces.empty': 'Henüz çalışma alanı yok.',
    'settings.workspaces.add': 'Ekle',
    'settings.commands': 'Yerel komut yetenekleri',
    'settings.commands.help':
      'Ajanın çalıştırabileceği işletim sistemine özgü komutlar, istemci araçları olarak sunulur. CPU + GPU yükü yeteneği varsayılan olarak gelir (salt okunur).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'Uyandırma ve otomatik açılma',
    'settings.companion.wake.help': 'Bir yardımcı ne zaman kendi kendine açılır. Denetimler davranışın bulunduğu yerde: uyandırma sözcükleri sesli tetikleyiciyi, Bildirimler ise yeni mesaj davranışını belirler.',
    'settings.companion.wake.onWake': 'Uyandırma sözcükleri',
    'settings.companion.wake.onWake.help': 'Hangi ifadenin hangi ajanı uyandırdığı.',
    'settings.companion.wake.openWake': 'Uyandırma sözcüklerini yapılandır',
    'settings.companion.wake.onMessage': 'Yeni bir mesaj geldiğinde',
    'settings.companion.wake.onMessage.help': 'Sohbet arka plandayken ajanınız size yazdığında bir yardımcının açılıp açılmayacağı.',
    'settings.companion.wake.openNotifications': 'Bildirimleri yapılandır',
    'settings.companion.camera':
      "Kamera çerçevesi",
    'settings.companion.camera.help':
      "Yol arkadaşının ekranda nasıl çerçevelendiği: yakın yüz çekimi, baş ve omuzlar, tüm vücut veya kendi kamera değerlerin.",
    'settings.companion.camera.face':
      "Yakın yüz çekimi",
    'settings.companion.camera.bust':
      "Baş ve omuzlar",
    'settings.companion.camera.fullBody':
      "Tüm vücut",
    'settings.companion.camera.custom':
      "Özel",
    'settings.companion.camera.distance':
      "Mesafe ({m} m)",
    'settings.companion.camera.distance.help':
      "Kameranın avatardan ne kadar uzakta olduğu.",
    'settings.companion.camera.height':
      "Yükseklik ({m} m)",
    'settings.companion.camera.height.help':
      "Kameranın yerden ne kadar yüksekte olduğu.",
    'settings.companion.camera.pitch':
      "Aşağı eğim ({deg}°)",
    'settings.companion.camera.pitch.help':
      "Kameranın avatara ne kadar aşağı baktığı.",
    'settings.companion.camera.fov':
      "Görüş alanı ({deg}°)",
    'settings.companion.camera.fov.help':
      "Dikey mercek açısı — daha geniş, odanın daha fazlasını gösterir.",
    'settings.companion.defaultVrm': 'Varsayılan avatar modeli',
    'settings.companion.defaultVrm.help': 'Kendi modeli olmayan her ajanın görüntülendiği VRM modeli.',
    'settings.companion.defaultVrm.none': 'Yok (ajanın kendisini kullan)',
    'settings.companion.defaultVrm.empty': 'Henüz yerel avatar modeli yok.',
    'settings.companion.defaultVrm.openLibrary': 'Avatarları yönet',
    'settings.companion.size': 'Yardımcı pencere boyutu',
    'settings.companion.size.help': 'Yeni açılan yardımcı penceresinin boyutu. Bir sonraki açılışta geçerli olur.',
    'settings.companion.size.compact': 'Kompakt',
    'settings.companion.size.standard': 'Standart',
    'settings.companion.size.large': 'Büyük',
    'settings.companion.size.custom': 'Özel…',
    'settings.companion.size.width': 'Genişlik (px)',
    'settings.companion.size.height': 'Yükseklik (px)',
    'settings.companion.size.preview': '{w} × {h} px olarak açılır.',
    'settings.companion.tts': 'Yanıt sesi (uygulama varsayılanı)',
    'settings.companion.tts.help': 'Kendi sesi olmayan her ajanın kullandığı metin okuma modeli ve sesi.',
    'settings.companion.tts.enabled': 'Yanıtları varsayılan sesle oku',
    'settings.companion.tts.enabled.help': '— bir ajanın kendi sesi yoksa aşağıdaki modeli ve sesi kullan.',
    'settings.companion.tts.chunking': 'Konuşma parçalama',
    'settings.companion.tts.chunking.help':
      'Uzun yanıtları akarken parçalar hâlinde oku; tüm yanıtı ve tek uzun ses dosyasını beklemek yerine.',
    'settings.companion.tts.chunking.enabled': 'Uzun yanıtları parçala',
    'settings.companion.tts.chunking.enabled.help':
      'Yanıtı paragraflara/cümlelere böl ve her birini hazır olur olmaz oku.',
    'settings.companion.tts.chunking.parallel': 'Geçerli parça çalarken sonraki parçayı sentezle',
    'settings.companion.tts.chunking.parallel.help':
      'Parçalar arasındaki duraklamayı kaldırır; daha fazla eşzamanlı TTS işi kullanır.',
    'settings.companion.tts.chunking.minChars': 'En küçük parça uzunluğu (karakter)',
    'settings.companion.tts.chunking.minChars.help':
      'Daha uzun parçalar daha az ve daha büyük TTS işi demektir; kısa olanlar daha erken başlar.',
    'settings.companion.tts.chunking.highlight': 'Okunan parçaları sohbette vurgula',
    'settings.companion.tts.chunking.highlight.help':
      'Parçalar kuyruğa alınırken, çalarken ve biterken mesajın altında bir ilerleme çubuğu gösterir.',
    'settings.companion.tts.signIn': 'Aboneliğinizdeki sesleri yüklemek için oturum açın.',
    'settings.tts.model': 'Ses modeli',
    'settings.tts.model.help': 'Yalnızca aboneliğinizin kapsadığı modeller listelenir.',
    'settings.tts.model.none': 'Yok',
    'settings.tts.voice': 'Ses',
    'settings.tts.voice.help': 'Bu model için ses, ön ayar veya referans kimliği.',
    'settings.tts.voice.default': 'Model varsayılanı',
    'settings.tts.voice.none': 'Ses yok',
    'settings.tts.voice.custom': '{id} (özel)',
    'settings.tts.voice.unavailable': 'Ses listesi kullanılamıyor.',
    'settings.tts.cap.voiceSample': 'Ses örneği',
    'settings.tts.cap.streaming': 'Akış',
    'settings.tts.cap.multilingual': 'Çok dilli',
    'settings.tts.cap.referenceId': 'Referans kimliği',
    'settings.tts.cap.namedVoices': 'Adlandırılmış sesler',
    'settings.tts.test': 'Sesi test et',
    'settings.tts.testing': 'Test ediliyor…',
    'settings.tts.test.help': 'Bu model ve sesle kısa bir örnek okur.',
    'settings.tts.testFailed': 'Test oynatılamadı.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'Ses örneği (WAV)',
    'settings.tts.sample.help': 'Bu sesi kısa bir WAV klibinden klonla (destekleyen modeller).',
    'settings.tts.sample.attached': 'Örnek eklendi · {key}',
    'settings.tts.sample.none': 'Örnek eklenmedi.',
    'settings.tts.sample.clear': 'Örneği kaldır',
    'settings.tts.sample.transcript': 'Örnek metni',
    'settings.tts.sample.transcript.help': 'İsteğe bağlı: klibin söyledikleri klonlamayı iyileştirir.',
    'settings.tts.sample.uploading': 'Örnek yükleniyor…',
    'settings.tts.sample.failed': 'Örnek yüklenemedi.',
    'settings.agents.avatar.fallback': 'Seçilmezse varsayılan avatar modeli kullanılır.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'Ses',
    'settings.nav.voiceUsage': 'Konuşma kullanımı',
    'settings.voiceUsage.help':
      'Bu uygulamanın hangi konuşma modellerini kullandığını, bunların bu cihazda mı yoksa bulutta mı çalıştığını ve ne kadar tuttuğunu gösterir.',
    'settings.voiceUsage.title': 'Konuşma kullanımı',
    'settings.voiceUsage.summary.calls': '{count} çağrı',
    'settings.voiceUsage.summary.cost': 'Maliyet',
    'settings.voiceUsage.filter.kind': 'Tür',
    'settings.voiceUsage.filter.location': 'Nerede',
    'settings.voiceUsage.filter.agent': 'Ajan',
    'settings.voiceUsage.filter.all': 'Tümü',
    'settings.voiceUsage.kind.stt': 'Konuşmadan metne',
    'settings.voiceUsage.kind.tts': 'Metinden konuşmaya',
    'settings.voiceUsage.location.local': 'Cihazda',
    'settings.voiceUsage.location.cloud': 'Bulut',
    'settings.voiceUsage.col.time': 'Zaman',
    'settings.voiceUsage.col.kind': 'Tür',
    'settings.voiceUsage.col.model': 'Model',
    'settings.voiceUsage.col.agent': 'Ajan',
    'settings.voiceUsage.col.subscription': 'Abonelik',
    'settings.voiceUsage.col.duration': 'Süre',
    'settings.voiceUsage.col.generation': 'Üretim',
    'settings.voiceUsage.col.playback': 'Oynatma',
    'settings.voiceUsage.col.cost': 'Maliyet',
    'settings.voiceUsage.col.status': 'Durum',
    'settings.voiceUsage.empty':
      'Henüz konuşma çağrısı kaydedilmedi. Dikte et, bir ajanı uyandır veya konuşmasına izin ver; burada görürsün.',
    'settings.voiceUsage.clear': 'Geçmişi temizle',
    'settings.voiceUsage.clearConfirm': 'Konuşma kullanım geçmişi temizlensin mi?',
    'settings.voiceUsage.status.ok': 'Tamam',
    'settings.voiceUsage.status.error': 'Başarısız',
    'settings.voiceUsage.status.cancelled': 'İptal edildi',
    'settings.voiceUsage.status.live': 'Canlı',
    'settings.voiceUsage.unknownAgent': 'Ajan yok',
    'settings.voiceUsage.note':
      'Yalnızca bu cihazda kaydedilir. Bulut maliyetleri bölgenin faturalandırdığı tutardır; cihazdaki çağrılar ücretsizdir.',
    'settings.nav.privacy': 'Gizlilik',
    'settings.voice.help': 'Ajanlarla nasıl konuştuğunuz: sıralı konuşma veya canlı arama ve yeni bir mesajın çalan sese etkisi.',
    'settings.voice.mode': 'Ses modu',
    'settings.voice.mode.help': 'Sıralı konuşma söylediklerinizi yazıya çevirir, metinle yanıtlar ve yanıtı sesli okuyabilir. Canlı arama sürekli bir ses bağlantısı kurar, böylece doğal konuşup sözünü kesebilirsiniz.',
    'settings.voice.mode.turns': 'Sıralı konuşma (konuşmadan metne + metinden konuşmaya)',
    'settings.voice.mode.realtime': 'Canlı sesli arama (WebRTC)',
    'settings.voice.interrupt': 'Mesaj gönderdiğimde',
    'settings.voice.interrupt.help': 'Yeni bir mesaj gönderdiğinizde hâlâ çalan veya kuyrukta bekleyen sese ne olur.',
    'settings.voice.interrupt.skip_current': 'Geçerli yanıtı durdur, kalanı kuyrukta bırak',
    'settings.voice.interrupt.clear_queue': 'Her şeyi durdur (kuyruğu temizle)',
    'settings.voice.interrupt.off': 'Sesin bitmesini bekle',
    'settings.voice.autoSpeak': 'Ajan yanıtlarını sesli oku',
    'settings.voice.autoSpeak.help': 'Sohbet giriş çubuğundaki «Otomatik ses» düğmesini paylaşır: açıkken yanıtlar geldikçe okunur ve ajandan bunları kısa ve konuşmaya uygun tutması istenir.',
    'settings.privacy.pipeline': 'Ses ve sohbet hattınız',
    'settings.privacy.pipeline.help': 'Yapılandırılan her aşamanın nerede çalıştığı. «Cihazda» işin bu bilgisayardan hiç çıkmadığı anlamına gelir; «Bölge» ANX düğümünüzdür; «genel bulut» üçüncü taraf sağlayıcıdır.',
    'settings.privacy.stage.llm': 'Sohbet modeli (LLM)',
    'settings.privacy.stage.stt': 'Konuşmadan metne (STT)',
    'settings.privacy.stage.tts': 'Metinden konuşmaya (TTS)',
    'settings.privacy.stage.wake': 'Uyandırma sözcüğü',
    'settings.privacy.stage.unset': 'Yapılandırılmadı',
    'settings.privacy.where.onDevice': 'Cihazda',
    'settings.privacy.where.region': 'Bölge (özel)',
    'settings.privacy.where.publicCloud': 'Genel bulut',
    'settings.privacy.where.unknown': 'Bilinmiyor',
    'settings.privacy.catalog': 'Sohbetlerde kullanılabilir modeller',
    'settings.privacy.catalog.help': 'Aboneliğinizin kullanım hakkı verdiği modellerin nasıl barındırıldığı. Özel ve uç rotalar aynı donanıma işaret edebilir; kendi düğümünüz için «özel», başkasınınki için «uç» görürsünüz.',
    'settings.privacy.catalog.empty': 'Henüz kullanılabilir model yok.',
    'settings.privacy.badge.public_cloud': 'Genel bulut',
    'settings.privacy.badge.managed_cloud': 'Yönetilen bulut',
    'settings.privacy.badge.private_cloud': 'Özel / kendi barındırılan',
    'settings.privacy.badge.edge_processing': 'Uç / cihazda',
    'settings.privacy.badge.no_logging': 'Kayıt yok',
    'settings.privacy.badge.no_training': 'Eğitim yok',
    'settings.privacy.badge.no_moderation': 'Moderasyon yok',
    'settings.privacy.badge.uncensored': 'Sansürsüz',
    'settings.privacy.badge.self_hosted': 'Kendi barındırılan',
    'settings.privacy.badge.cloud': 'Bulut',
    'settings.privacy.help': 'Kullandığınız modellerin gerçekte nerede çalıştığı: genel bulut, özel bir düğüm veya bu cihaz ve hangi hat aşamalarının yerel kaldığı.',
  },

  ar: {
    'settings.nav.general': 'عام',
    'settings.nav.notifications': 'الإشعارات',
    'settings.nav.companion': 'الرفيق',
    'settings.nav.agents': 'الوكلاء',
    'settings.nav.wake': 'كلمات التنبيه',
    'settings.nav.localAi': 'الذكاء الاصطناعي المحلي',
    'settings.nav.integrations': 'عمليات التكامل',
    'settings.nav.security': 'الأمان',
    'settings.nav.connection': 'الاتصال',
    'settings.nav.developer': 'المطوّر',
    'settings.loading': 'جارٍ التحميل…',
    'settings.general.help': 'اختر لغة واجهة هذا التطبيق.',
    'settings.autostart.title': 'بدء التشغيل',
    'settings.autostart.enabled': 'تشغيل Nexus عند تسجيل الدخول',
    'settings.autostart.help':
      'افتح Nexus تلقائيًا عند تسجيل الدخول حتى تصلك الرسائل والموافقات دون تشغيل التطبيق.',
    'settings.autostart.unsupported':
      'بدء التشغيل التلقائي غير متاح على هذا النظام. أضف Nexus يدويًا إلى تطبيقات بدء التشغيل.',
    'settings.autostart.info': 'كيفية التمكين يدويًا',
    'settings.autostart.infoBody':
      'Windows: الإعدادات ← التطبيقات ← بدء التشغيل. macOS: إعدادات النظام ← عام ← عناصر تسجيل الدخول. Linux: أضف Nexus إلى تطبيقات بدء التشغيل في بيئة سطح المكتب.',
    'settings.companion.help': 'كيف يبدو رفيق الوكيل ثلاثي الأبعاد وأين يظهر على الشاشة.',
    'settings.agents.help':
      'تجاوز الصورة الرمزية والصوت واسم التنبيه وسلوك الرفيق لوكيل واحد.',
    'settings.wake.help': 'نبّه وكيلًا بكلمة منطوقة واختر ما يفعله التنبيه.',
    'settings.localAi.help': 'النماذج على الجهاز والكلام وتوجيه الصوت.',
    'settings.integrations.help':
      'تطبيقات Nexus والشهادات الموثوقة ووكلاء الأصول على شبكتك المحلية.',
    'settings.security.help': 'اقفل الواجهة برمز PIN بعد فترة من الخمول.',
    'settings.connection.help': 'المنطقة والبوابة والبوابة الإلكترونية التي يتصل بها هذا التطبيق.',
    'settings.developer.help':
      'مساحات العمل ومهارات الأوامر المحلية وسجل التدقيق وذاكرة المحادثة المؤقتة.',

    'settings.notifications.suppressWhenLocked.on':
      'مفعّل — البطاقات المقفلة لا تُظهر أي محتوى',
    'settings.notifications.suppressWhenLocked.off':
      'معطّل — يُعرض المحتوى حتى أثناء القفل',

    'settings.appLock': 'قفل التطبيق',
    'settings.appLock.help':
      'اقفل الواجهة برمز PIN بعد فترة من الخمول. القفل يخفي الشاشة فقط — ولا يمنع أبدًا تسجيل الدخول أو المصادقة الثنائية أو أي عملية آمنة.',
    'settings.appLock.enable': 'اقفل التطبيق بعد الخمول',
    'settings.appLock.needPin': '(عيّن رمز PIN أولًا)',
    'settings.appLock.timeout': 'القفل بعد (دقائق من الخمول)',
    'settings.appLock.minuteOne': 'دقيقة واحدة',
    'settings.appLock.minutes': '{count} دقيقة',
    'settings.appLock.replacePin': 'تغيير رمز PIN',
    'settings.appLock.setPin': 'عيّن رمز PIN ({min}–12 رقمًا)',
    'settings.appLock.replacePinAction': 'تغيير رمز PIN',
    'settings.appLock.setPinAction': 'تعيين رمز PIN',
    'settings.appLock.removePin': 'إزالة رمز PIN',
    'settings.appLock.lockNow': 'اقفل الآن',
    'settings.appLock.armed': 'مُسلّح · يقفل بعد {minutes} دقيقة',
    'settings.appLock.notArmed': 'غير مُسلّح',
    'settings.appLock.recovery':
      'نسيت رمز PIN؟ سجّل الخروج أو بدّل المستخدم لمسحه.',

    'settings.companion.avatar': 'الصورة الرمزية للرفيق',
    'settings.companion.avatar.help':
      'كيف يتصرّف رفيق الوكيل ثلاثي الأبعاد. تتبع الصورة الرمزية مؤشرك ما دامت داخل نافذة الرفيق، وتواصل تتبعه عبر الشاشة كاملةً بمجرد أن يخرج المؤشر منها.',
    'settings.companion.clickNod': 'إيماءة عند النقر',
    'settings.companion.clickNod.help': '— تشغيل إيماءة إيماء عند النقر على الرفيق.',
    'settings.companion.clickNodGesture': 'إيماءة الإيماء عند النقر',
    'settings.companion.clickNodGesture.help':
      'معرّف المقطع من حزمة إيماءات الوكيل (مثل nod، agree).',
    'settings.companion.gazeYaw': 'مدى دوران الرأس — {deg}°',
    'settings.companion.gazeYaw.help':
      'مقدار دوران الرأس والرقبة نحو المؤشر (10–60°). ارفعه إذا بدا التتبّع متيبّسًا عند تحرّك المؤشر عبر الشاشة.',
    'settings.companion.gazePitch': 'مدى إمالة الرأس — {deg}°',
    'settings.companion.gazePitch.help':
      'مقدار إيماءة الرأس لأعلى/لأسفل نحو المؤشر (8–40°).',
    'settings.companion.placement': 'موضع الرفيق',
    'settings.companion.placement.help':
      'أين تظهر نافذة الرفيق المفتوحة حديثًا. يُتجنّب التداخل بإزاحة النافذة حتى تتّسع، ويُعاد تقييد الموضع المحفوظ عند فصل شاشة.',
    'settings.companion.placement.mode': 'الموضع الافتراضي',
    'settings.companion.placement.mode.bottomRight': 'أسفل اليمين',
    'settings.companion.placement.mode.bottomLeft': 'أسفل اليسار',
    'settings.companion.placement.mode.topRight': 'أعلى اليمين',
    'settings.companion.placement.mode.topLeft': 'أعلى اليسار',
    'settings.companion.placement.mode.center': 'الوسط',
    'settings.companion.placement.mode.rightOfMain': 'يمين النافذة الرئيسية',
    'settings.companion.placement.mode.rememberLast': 'تذكّر آخر موضع',
    'settings.companion.placement.gap': 'هامش الحافة — {px} بكسل',
    'settings.companion.placement.gap.help': 'المسافة المُحتفَظ بها من حافة الشاشة.',
    'settings.companion.placement.rememberPerAgent': 'تذكّر موضعًا منفصلًا لكل وكيل',
    'settings.companion.placement.rememberPerAgent.help':
      'يُستخدم بواسطة «تذكّر آخر موضع» وتجاوزات كل وكيل.',
    'settings.companion.placement.bringMainToFront': 'إحضار النافذة الرئيسية إلى المقدمة',
    'settings.companion.placement.bringMainToFront.help':
      'يرفع النافذة الرئيسية إلى المقدمة كلما فُتح رفيق تلقائيًا.',
    'settings.companion.debug': 'تصحيح الرفيق',
    'settings.companion.debug.help':
      'أدوات المطوّر لرفيق الوكيل ثلاثي الأبعاد. كلها معطّلة افتراضيًا؛ تبقى نافذة الرفيق العادية نظيفة.',
    'settings.companion.debug.motionFeed': 'لوحة تدفّق الحركة',
    'settings.companion.debug.motionFeed.help':
      'تدفّق الإجراءات الحيّ (المصدر / الحالة / Δ / العملية / التفاصيل).',
    'settings.companion.debug.gestureTest': 'مُختبر الإيماءات',
    'settings.companion.debug.gestureTest.help':
      'شغّل أي مقطع محمّل، أو نفّذ جميع اللمرات الفردية.',
    'settings.companion.debug.statusMotions': 'محرّر حركات الحالة',
    'settings.companion.debug.statusMotions.help':
      'مقاطع تُعاد دوريًا أثناء تفكير الوكيل / كتابته.',
    'settings.companion.debug.sceneMode': 'مشهد قابل للتجوّل',
    'settings.companion.debug.sceneMode.help':
      'شبكة الأرضية + حدود الغرفة بحيث يظهر المشي / الاقتراب.',
    'settings.companion.debug.forceHint':
      'يمكنك أيضًا فرض كل هذا بإضافة ?companionDebug=1 إلى رابط نافذة الرفيق.',

    'settings.agents': 'الوكلاء',
    'settings.agents.shared': 'مشترك',
    'settings.agents.empty': 'لا يوجد وكلاء متاحون بعد. سجّل الدخول وأضف وكيلًا أولًا.',
    'settings.agents.avatar': 'الصورة الرمزية',
    'settings.agents.avatar.default': 'افتراضي (الخاص بالوكيل)',
    'settings.agents.placement': 'موضع الرفيق',
    'settings.agents.placement.inherit': 'استخدام الافتراضي ({mode})',
    'settings.agents.wakeAliases': 'أسماء التنبيه',
    'settings.agents.wakeAliases.help':
      'عبارات إضافية تنبّه هذا الوكيل، إلى جانب اسمه.',
    'settings.agents.ttsModel': 'نموذج صوت الرد',
    'settings.agents.ttsVoice': 'صوت الرد',
    'settings.agents.tts.inherit': 'استخدام الافتراضي',
    'settings.agents.ttsVoice.default': 'الصوت الافتراضي',
    'settings.agents.ttsVoice.none': 'لا توجد أصوات',
    'settings.agents.tts.save': 'حفظ الصوت',
    'settings.agents.tts.clear': 'مسح الصوت',
    'settings.agents.tts.effective': 'الفعلي: {model} · {voice}',
    'settings.agents.tts.failed': 'تعذّر حفظ الصوت.',
    'settings.agents.openCompanion': 'افتح رفيق هذا الوكيل عند وصول رسائل جديدة',

    'settings.connection': 'الاتصال',
    'settings.connection.region': 'عقدة المنطقة',
    'settings.connection.gateway': 'البوابة (اختياري — الافتراضي المنطقة)',
    'settings.connection.gateway.placeholder': 'مثل عقدة المنطقة',
    'settings.connection.portal': 'البوابة الإلكترونية (اختياري — لإعادة التوجيه)',
    'settings.connection.portal.placeholder': 'قد تُعلن المنطقة بوابتها الخاصة',
    'settings.connection.customCa':
      'مرجع شهادات مخصّص (PEM، لعقد المنطقة المحلية/ذاتية التوقيع)',
    'settings.connection.save': 'حفظ الاتصال',
    'settings.connection.saving': 'جارٍ الحفظ…',
    'settings.connection.saved': 'تم الحفظ',
    'settings.connection.runner': 'مشغّل GPU المحلي (BYOK)',
    'settings.connection.runner.help':
      'اعرض خادم النماذج المحلي لهذا الجهاز على وكلائك. يقدّم المشغّل وكيل TLS محليًا مسجّلًا لدى المنطقة كمزوّد BYOK من نوع edge_gpu_sidecar، حتى يستخدم وكلاؤك وحدة GPU الخاصة بك دون شراء رموز سحابية.',
    'settings.connection.runner.enabled': 'تشغيل المشغّل المحلي أثناء تسجيل الدخول',
    'settings.connection.runner.name': 'التسمية في منتقي النماذج',
    'settings.connection.runner.upstream': 'الخادم المحلي الأعلى (متوافق مع OpenAI)',
    'settings.connection.runner.scope': 'النطاق',
    'settings.connection.runner.scope.user': 'user (خاص)',
    'settings.connection.runner.scope.org': 'org (مشترك مع الأعضاء)',
    'settings.connection.runner.notRunning': 'غير قيد التشغيل',
    'settings.connection.runner.registered': 'مسجّل',
    'settings.connection.runner.registeredWith': 'مسجّل · {id}',
    'settings.connection.runner.notRegistered': 'غير مسجّل',
    'settings.connection.runner.cert':
      'شهادة محلية {fingerprint}… · تنتهي في {expires}',
    'settings.connection.runner.register': 'التسجيل لدى المنطقة',
    'settings.connection.runner.stop': 'إيقاف',
    'settings.connection.runner.failed': 'فشل التسجيل',

    'settings.integrations.nexusApps': 'تطبيقات Nexus',
    'settings.integrations.certificates': 'الشهادات الموثوقة',
    'settings.integrations.lanAgents': 'وكلاء الأصول على الشبكة المحلية',
    'settings.integrations.lanAgents.help':
      'تُعلن عقد الأصول عن نفسها على الشبكة المحلية عبر mDNS (_anx._tcp). عند التمكين، يفضّل التطبيق المسار المباشر عبر الشبكة المحلية/الداخلية إلى وكلاء أصولك بدلًا من التوجيه عبر المنطقة. لا يُوثق أبدًا بأقران من منطقة أخرى.',
    'settings.integrations.lanAgents.prefer':
      'تفضيل المسار المحلي إلى وكلاء أصولي',
    'settings.integrations.lanAgents.hostsRooms': 'يستضيف غرفًا',
    'settings.integrations.lanAgents.none':
      'لم يُعثر على وكلاء أصول مطابقين في هذه الشبكة.',
    'settings.integrations.lanAgents.scan': 'افحص الآن',
    'settings.integrations.lanAgents.scanning': 'جارٍ الفحص…',
    'settings.integrations.lanAgents.region': 'المنطقة {region}',
    'settings.integrations.lanAgents.regionForeign':
      'المنطقة {region} · تم تجاهل {count} من الخارج',

    'settings.localAi.models': 'النماذج المحلية',
    'settings.localAi.speech': 'نماذج الكلام المحلية',
    'settings.localAi.audio': 'أجهزة الصوت',

    'settings.workspaces': 'مساحات عمل الوكيل',
    'settings.workspaces.help':
      'المجلدات التي يجوز للوكيل قراءتها أو الكتابة فيها. تُفرض في العملية الرئيسية — تُرفض المسارات خارج هذه الجذور (بما في ذلك الهروب عبر الروابط الرمزية).',
    'settings.workspaces.remove': 'إزالة',
    'settings.workspaces.empty': 'لا توجد مساحات عمل بعد.',
    'settings.workspaces.add': 'إضافة',
    'settings.commands': 'مهارات الأوامر المحلية',
    'settings.commands.help':
      'أوامر خاصة بكل نظام تشغيل يجوز للوكيل تشغيلها، معروضة كأدوات للعميل. تُضمَّن مهارة حمل CPU + GPU افتراضيًا (للقراءة فقط).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'التنبيه والفتح التلقائي',
    'settings.companion.wake.help': 'متى يُفتح الرفيق من تلقاء نفسه. توجد عناصر التحكم حيث يوجد السلوك: تحدد كلمات التنبيه المُشغِّل الصوتي، وتحدد الإشعارات سلوك الرسائل الجديدة.',
    'settings.companion.wake.onWake': 'كلمات التنبيه',
    'settings.companion.wake.onWake.help': 'أي عبارة تُنبّه أي وكيل.',
    'settings.companion.wake.openWake': 'تهيئة كلمات التنبيه',
    'settings.companion.wake.onMessage': 'عند وصول رسالة جديدة',
    'settings.companion.wake.onMessage.help': 'هل يظهر الرفيق عندما يراسلك وكيله بينما الدردشة في الخلفية.',
    'settings.companion.wake.openNotifications': 'تهيئة الإشعارات',
    'settings.companion.camera':
      "تأطير الكاميرا",
    'settings.companion.camera.help':
      "كيف يظهر الرفيق على الشاشة: لقطة قريبة للوجه، الرأس والكتفان، الجسم كاملًا، أو أرقام الكاميرا الخاصة بك.",
    'settings.companion.camera.face':
      "لقطة قريبة للوجه",
    'settings.companion.camera.bust':
      "الرأس والكتفان",
    'settings.companion.camera.fullBody':
      "الجسم كاملًا",
    'settings.companion.camera.custom':
      "مخصص",
    'settings.companion.camera.distance':
      "المسافة ({m} م)",
    'settings.companion.camera.distance.help':
      "مدى بُعد الكاميرا عن الصورة الرمزية.",
    'settings.companion.camera.height':
      "الارتفاع ({m} م)",
    'settings.companion.camera.height.help':
      "مدى ارتفاع الكاميرا عن الأرض.",
    'settings.companion.camera.pitch':
      "إمالة للأسفل ({deg}°)",
    'settings.companion.camera.pitch.help':
      "مدى نظر الكاميرا للأسفل نحو الصورة الرمزية.",
    'settings.companion.camera.fov':
      "مجال الرؤية ({deg}°)",
    'settings.companion.camera.fov.help':
      "زاوية العدسة الرأسية — الأوسع يُظهر مساحة أكبر من الغرفة.",
    'settings.companion.defaultVrm': 'نموذج الصورة الرمزية الافتراضي',
    'settings.companion.defaultVrm.help': 'نموذج VRM الذي يُعرض به كل وكيل ليس لديه نموذج خاص.',
    'settings.companion.defaultVrm.none': 'بلا (استخدام نموذج الوكيل)',
    'settings.companion.defaultVrm.empty': 'لا توجد نماذج صور رمزية محلية بعد.',
    'settings.companion.defaultVrm.openLibrary': 'إدارة الصور الرمزية',
    'settings.companion.size': 'حجم نافذة الرفيق',
    'settings.companion.size.help': 'حجم نافذة الرفيق المفتوحة حديثًا. يُطبَّق عند الفتح التالي.',
    'settings.companion.size.compact': 'مُدمَج',
    'settings.companion.size.standard': 'قياسي',
    'settings.companion.size.large': 'كبير',
    'settings.companion.size.custom': 'مخصّص…',
    'settings.companion.size.width': 'العرض (px)',
    'settings.companion.size.height': 'الارتفاع (px)',
    'settings.companion.size.preview': 'يُفتح بمقاس {w} × {h} px.',
    'settings.companion.tts': 'صوت الرد (الافتراضي للتطبيق)',
    'settings.companion.tts.help': 'نموذج تحويل النص إلى كلام والصوت الذي يستخدمه أي وكيل ليس لديه صوت خاص.',
    'settings.companion.tts.enabled': 'قراءة الردود بالصوت الافتراضي',
    'settings.companion.tts.enabled.help': '— عندما لا يكون للوكيل صوت خاص، استخدم النموذج والصوت أدناه.',
    'settings.companion.tts.chunking': 'تقسيم الصوت',
    'settings.companion.tts.chunking.help':
      'اقرأ الردود الطويلة على شكل مقاطع أثناء تدفقها، بدل انتظار الرد كاملًا وملف صوتي واحد طويل.',
    'settings.companion.tts.chunking.enabled': 'قسّم الردود الطويلة',
    'settings.companion.tts.chunking.enabled.help':
      'قسّم الرد إلى فقرات/جمل واقرأ كلًا منها فور جهوزه.',
    'settings.companion.tts.chunking.parallel': 'ولّد المقطع التالي أثناء تشغيل الحالي',
    'settings.companion.tts.chunking.parallel.help':
      'يزيل الفجوة بين المقاطع؛ يستخدم عمل TTS متزامنًا أكثر.',
    'settings.companion.tts.chunking.minChars': 'الحد الأدنى لطول المقطع (أحرف)',
    'settings.companion.tts.chunking.minChars.help':
      'المقاطع الأطول تعني مهام TTS أقل وأكبر؛ الأقصر تبدأ أسرع.',
    'settings.companion.tts.chunking.highlight': 'أبرز المقاطع المقروءة في الدردشة',
    'settings.companion.tts.chunking.highlight.help':
      'يعرض شريط تقدم أسفل الرسالة أثناء وضع المقاطع في القائمة وتشغيلها وانتهائها.',
    'settings.companion.tts.signIn': 'سجّل الدخول لتحميل الأصوات المتضمّنة في اشتراكك.',
    'settings.tts.model': 'نموذج الصوت',
    'settings.tts.model.help': 'تُعرض فقط النماذج التي يشملها اشتراكك.',
    'settings.tts.model.none': 'بلا',
    'settings.tts.voice': 'الصوت',
    'settings.tts.voice.help': 'الصوت أو الإعداد المسبق أو معرّف المرجع لهذا النموذج.',
    'settings.tts.voice.default': 'الافتراضي للنموذج',
    'settings.tts.voice.none': 'لا أصوات',
    'settings.tts.voice.custom': '{id} (مخصّص)',
    'settings.tts.voice.unavailable': 'قائمة الأصوات غير متاحة.',
    'settings.tts.cap.voiceSample': 'عيّنة صوت',
    'settings.tts.cap.streaming': 'بثّ',
    'settings.tts.cap.multilingual': 'متعدد اللغات',
    'settings.tts.cap.referenceId': 'معرّف المرجع',
    'settings.tts.cap.namedVoices': 'أصوات مُسمّاة',
    'settings.tts.test': 'اختبار الصوت',
    'settings.tts.testing': 'جارٍ الاختبار…',
    'settings.tts.test.help': 'يقرأ عيّنة قصيرة بهذا النموذج وهذا الصوت.',
    'settings.tts.testFailed': 'تعذّر تشغيل الاختبار.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'عيّنة صوت (WAV)',
    'settings.tts.sample.help': 'استنسخ هذا الصوت من مقطع WAV قصير (النماذج التي تدعم ذلك).',
    'settings.tts.sample.attached': 'تم إرفاق عيّنة · {key}',
    'settings.tts.sample.none': 'لم تُرفق أي عيّنة.',
    'settings.tts.sample.clear': 'إزالة العيّنة',
    'settings.tts.sample.transcript': 'نص العيّنة',
    'settings.tts.sample.transcript.help': 'اختياري: ما يقوله المقطع، يحسّن الاستنساخ.',
    'settings.tts.sample.uploading': 'جارٍ رفع العيّنة…',
    'settings.tts.sample.failed': 'تعذّر رفع العيّنة.',
    'settings.agents.avatar.fallback': 'بدون تحديد يُستخدم نموذج الصورة الرمزية الافتراضي.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'الصوت',
    'settings.nav.voiceUsage': 'استخدام الصوت',
    'settings.voiceUsage.help':
      'نماذج الصوت التي استخدمها هذا التطبيق، وما إذا كانت تعمل على هذا الجهاز أم في السحابة، وتكلفتها.',
    'settings.voiceUsage.title': 'استخدام الصوت',
    'settings.voiceUsage.summary.calls': '{count} مكالمات',
    'settings.voiceUsage.summary.cost': 'التكلفة',
    'settings.voiceUsage.filter.kind': 'النوع',
    'settings.voiceUsage.filter.location': 'المكان',
    'settings.voiceUsage.filter.agent': 'الوكيل',
    'settings.voiceUsage.filter.all': 'الكل',
    'settings.voiceUsage.kind.stt': 'الصوت إلى نص',
    'settings.voiceUsage.kind.tts': 'النص إلى صوت',
    'settings.voiceUsage.location.local': 'على الجهاز',
    'settings.voiceUsage.location.cloud': 'السحابة',
    'settings.voiceUsage.col.time': 'الوقت',
    'settings.voiceUsage.col.kind': 'النوع',
    'settings.voiceUsage.col.model': 'النموذج',
    'settings.voiceUsage.col.agent': 'الوكيل',
    'settings.voiceUsage.col.subscription': 'الاشتراك',
    'settings.voiceUsage.col.duration': 'المدة',
    'settings.voiceUsage.col.generation': 'التوليد',
    'settings.voiceUsage.col.playback': 'التشغيل',
    'settings.voiceUsage.col.cost': 'التكلفة',
    'settings.voiceUsage.col.status': 'الحالة',
    'settings.voiceUsage.empty':
      'لم تُسجَّل أي مكالمات صوتية بعد. أملِ، أو أيقظ وكيلًا، أو دعه يتحدث لتظهر هنا.',
    'settings.voiceUsage.clear': 'مسح السجل',
    'settings.voiceUsage.clearConfirm': 'هل تريد مسح سجل استخدام الصوت؟',
    'settings.voiceUsage.status.ok': 'تم',
    'settings.voiceUsage.status.error': 'فشل',
    'settings.voiceUsage.status.cancelled': 'أُلغي',
    'settings.voiceUsage.status.live': 'مباشر',
    'settings.voiceUsage.unknownAgent': 'بلا وكيل',
    'settings.voiceUsage.note':
      'يُسجَّل على هذا الجهاز فقط. تكاليف السحابة هي المبلغ الذي تقاضاه الإقليم؛ المكالمات على الجهاز مجانية.',
    'settings.nav.privacy': 'الخصوصية',
    'settings.voice.help': 'كيف تتحدث مع الوكلاء: صوت بالتناوب أو مكالمة مباشرة، وما يفعله رد جديد بالصوت الجاري.',
    'settings.voice.mode': 'وضع الصوت',
    'settings.voice.mode.help': 'الصوت بالتناوب ينسخ ما تقوله ويرد بنص ويمكنه قراءة الرد بصوت عالٍ. المكالمة المباشرة تحافظ على اتصال صوتي متواصل لتتحدث وتقاطع بشكل طبيعي.',
    'settings.voice.mode.turns': 'الصوت بالتناوب (تحويل الكلام إلى نص + النص إلى كلام)',
    'settings.voice.mode.realtime': 'مكالمة صوتية مباشرة (WebRTC)',
    'settings.voice.interrupt': 'عندما أرسل رسالة',
    'settings.voice.interrupt.help': 'ما يحدث للصوت الذي لا يزال يُشغَّل أو في قائمة الانتظار عند إرسال رسالة جديدة.',
    'settings.voice.interrupt.skip_current': 'أوقف الرد الحالي واترك الباقي في قائمة الانتظار',
    'settings.voice.interrupt.clear_queue': 'أوقف كل شيء (امسح قائمة الانتظار)',
    'settings.voice.interrupt.off': 'دع الصوت يكتمل',
    'settings.voice.autoSpeak': 'اقرأ ردود الوكيل بصوت عالٍ',
    'settings.voice.autoSpeak.help': 'يشارك مفتاح «الصوت التلقائي» في حقل الدردشة: أثناء تشغيله تُقرأ الردود عند وصولها ويُطلب من الوكيل إبقاؤها قصيرة وسهلة النطق.',
    'settings.privacy.pipeline': 'مسار الصوت والدردشة لديك',
    'settings.privacy.pipeline.help': 'أين تعمل كل مرحلة مُهيَّأة. «على الجهاز» يعني أن العمل لا يغادر هذا الحاسوب أبدًا؛ «المنطقة» هي عقدة ANX لديك؛ «السحابة العامة» مزوّد خارجي.',
    'settings.privacy.stage.llm': 'نموذج الدردشة (LLM)',
    'settings.privacy.stage.stt': 'الكلام إلى نص (STT)',
    'settings.privacy.stage.tts': 'النص إلى كلام (TTS)',
    'settings.privacy.stage.wake': 'كلمة التنبيه',
    'settings.privacy.stage.unset': 'غير مُهيَّأ',
    'settings.privacy.where.onDevice': 'على الجهاز',
    'settings.privacy.where.region': 'المنطقة (خاصة)',
    'settings.privacy.where.publicCloud': 'السحابة العامة',
    'settings.privacy.where.unknown': 'غير معروف',
    'settings.privacy.catalog': 'النماذج المتاحة في الدردشات',
    'settings.privacy.catalog.help': 'كيف تُستضاف النماذج التي يتيحها اشتراكك. قد تشير المسارات الخاصة والحافية إلى العتاد نفسه؛ ترى «خاصة» لعقدتك و«حافية» لعقدة غيرك.',
    'settings.privacy.catalog.empty': 'لا توجد نماذج متاحة بعد.',
    'settings.privacy.badge.public_cloud': 'السحابة العامة',
    'settings.privacy.badge.managed_cloud': 'السحابة المُدارة',
    'settings.privacy.badge.private_cloud': 'خاصة / مستضافة ذاتيًا',
    'settings.privacy.badge.edge_processing': 'الحافة / على الجهاز',
    'settings.privacy.badge.no_logging': 'بدون تسجيل',
    'settings.privacy.badge.no_training': 'بدون تدريب',
    'settings.privacy.badge.no_moderation': 'بدون مراجعة',
    'settings.privacy.badge.uncensored': 'غير خاضع للرقابة',
    'settings.privacy.badge.self_hosted': 'مستضاف ذاتيًا',
    'settings.privacy.badge.cloud': 'السحابة',
    'settings.privacy.help': 'أين تعمل النماذج التي تستخدمها فعليًا: سحابة عامة أو عقدة خاصة أو هذا الجهاز، وأي مراحل المسار تبقى محلية.',
  },

  hi: {
    'settings.nav.general': 'सामान्य',
    'settings.nav.notifications': 'सूचनाएँ',
    'settings.nav.companion': 'साथी',
    'settings.nav.agents': 'एजेंट',
    'settings.nav.wake': 'वेक शब्द',
    'settings.nav.localAi': 'स्थानीय AI',
    'settings.nav.integrations': 'एकीकरण',
    'settings.nav.security': 'सुरक्षा',
    'settings.nav.connection': 'कनेक्शन',
    'settings.nav.developer': 'डेवलपर',
    'settings.loading': 'लोड हो रहा है…',
    'settings.general.help': 'इस ऐप के इंटरफ़ेस की भाषा चुनें।',
    'settings.autostart.title': 'स्टार्टअप',
    'settings.autostart.enabled': 'साइन इन करने पर Nexus शुरू करें',
    'settings.autostart.help':
      'साइन इन करने पर Nexus अपने आप खोलें, ताकि संदेश और अनुमोदन ऐप शुरू किए बिना आप तक पहुँचें।',
    'settings.autostart.unsupported':
      'इस सिस्टम पर स्वचालित स्टार्ट उपलब्ध नहीं है। Nexus को मैन्युअल रूप से अपने स्टार्टअप ऐप्स में जोड़ें।',
    'settings.autostart.info': 'मैन्युअल रूप से कैसे सक्षम करें',
    'settings.autostart.infoBody':
      'Windows: सेटिंग्स → ऐप्स → स्टार्टअप. macOS: सिस्टम सेटिंग्स → सामान्य → लॉगिन आइटम. Linux: Nexus को अपने डेस्कटॉप वातावरण के ऑटोस्टार्ट ऐप्स में जोड़ें।',
    'settings.companion.help':
      '3D एजेंट साथी कैसा दिखता है और स्क्रीन पर कहाँ दिखाई देता है।',
    'settings.agents.help':
      'एक एजेंट के लिए अवतार, आवाज़, वेक उपनाम और साथी व्यवहार बदलें।',
    'settings.wake.help':
      'बोले गए शब्द से एजेंट को जगाएँ और चुनें कि जगाने पर क्या हो।',
    'settings.localAi.help': 'डिवाइस पर मौजूद मॉडल, वाणी और ऑडियो रूटिंग।',
    'settings.integrations.help':
      'Nexus ऐप्स, विश्वसनीय प्रमाणपत्र और LAN एसेट एजेंट।',
    'settings.security.help': 'निष्क्रियता के बाद इंटरफ़ेस को PIN से लॉक करें।',
    'settings.connection.help': 'यह डेस्कटॉप जिस क्षेत्र, गेटवे और पोर्टल से जुड़ता है।',
    'settings.developer.help':
      'वर्कस्पेस, स्थानीय कमांड कौशल, ऑडिट ट्रेल और चैट कैश।',

    'settings.notifications.suppressWhenLocked.on':
      'चालू — लॉक किए गए कार्ड कोई सामग्री नहीं दिखाते',
    'settings.notifications.suppressWhenLocked.off':
      'बंद — लॉक होने पर भी सामग्री दिखाई जाती है',

    'settings.appLock': 'ऐप लॉक',
    'settings.appLock.help':
      'निष्क्रियता के बाद इंटरफ़ेस को PIN से लॉक करें। लॉक केवल स्क्रीन छिपाता है — यह कभी भी साइन-इन, 2FA या किसी सुरक्षित कार्रवाई को नहीं रोकता।',
    'settings.appLock.enable': 'निष्क्रियता के बाद ऐप लॉक करें',
    'settings.appLock.needPin': '(पहले PIN सेट करें)',
    'settings.appLock.timeout': 'इतने बाद लॉक करें (निष्क्रियता के मिनट)',
    'settings.appLock.minuteOne': '1 मिनट',
    'settings.appLock.minutes': '{count} मिनट',
    'settings.appLock.replacePin': 'PIN बदलें',
    'settings.appLock.setPin': 'PIN सेट करें ({min}–12 अंक)',
    'settings.appLock.replacePinAction': 'PIN बदलें',
    'settings.appLock.setPinAction': 'PIN सेट करें',
    'settings.appLock.removePin': 'PIN हटाएँ',
    'settings.appLock.lockNow': 'अभी लॉक करें',
    'settings.appLock.armed': 'सक्रिय · {minutes} मिनट बाद लॉक होगा',
    'settings.appLock.notArmed': 'सक्रिय नहीं',
    'settings.appLock.recovery':
      'PIN भूल गए? साइन आउट करें या उपयोगकर्ता बदलें ताकि इसे हटाया जा सके।',

    'settings.companion.avatar': 'साथी अवतार',
    'settings.companion.avatar.help':
      '3D एजेंट साथी कैसे व्यवहार करता है। अवतार आपके कर्सर का पीछा तब तक करता है जब तक वह साथी विंडो में रहता है, और कर्सर बाहर निकलने पर पूरी स्क्रीन पर ट्रैक करता रहता है।',
    'settings.companion.clickNod': 'क्लिक पर सिर हिलाएँ',
    'settings.companion.clickNod.help':
      '— साथी पर क्लिक करने पर सिर हिलाने का जेस्चर चलाएँ।',
    'settings.companion.clickNodGesture': 'क्लिक पर सिर हिलाने का जेस्चर',
    'settings.companion.clickNodGesture.help':
      'एजेंट के जेस्चर पैक से क्लिप आईडी (जैसे nod, agree)।',
    'settings.companion.gazeYaw': 'सिर घुमाने की सीमा — {deg}°',
    'settings.companion.gazeYaw.help':
      'सिर/गर्दन कर्सर की ओर कितना मुड़ते हैं (10–60°)। यदि कर्सर स्क्रीन पर घूमते समय ट्रैकिंग कठोर लगे तो इसे बढ़ाएँ।',
    'settings.companion.gazePitch': 'सिर झुकाने की सीमा — {deg}°',
    'settings.companion.gazePitch.help':
      'सिर कर्सर की ओर ऊपर/नीचे कितना झुकता है (8–40°)।',
    'settings.companion.placement': 'साथी का स्थान',
    'settings.companion.placement.help':
      'नई खुली साथी विंडो कहाँ दिखाई देती है। विंडो को तब तक खिसकाकर ओवरलैप से बचा जाता है जब तक वह फ़िट न हो जाए, और मॉनिटर हटने पर याद किया गया स्थान फिर से सीमित कर दिया जाता है।',
    'settings.companion.placement.mode': 'डिफ़ॉल्ट स्थान',
    'settings.companion.placement.mode.bottomRight': 'नीचे दाएँ',
    'settings.companion.placement.mode.bottomLeft': 'नीचे बाएँ',
    'settings.companion.placement.mode.topRight': 'ऊपर दाएँ',
    'settings.companion.placement.mode.topLeft': 'ऊपर बाएँ',
    'settings.companion.placement.mode.center': 'केंद्र',
    'settings.companion.placement.mode.rightOfMain': 'मुख्य विंडो के दाएँ',
    'settings.companion.placement.mode.rememberLast': 'अंतिम स्थान याद रखें',
    'settings.companion.placement.gap': 'किनारे का मार्जिन — {px} px',
    'settings.companion.placement.gap.help': 'स्क्रीन के किनारे से रखी जाने वाली दूरी।',
    'settings.companion.placement.rememberPerAgent': 'प्रत्येक एजेंट के लिए अलग स्थान याद रखें',
    'settings.companion.placement.rememberPerAgent.help':
      '“अंतिम स्थान याद रखें” और प्रति-एजेंट ओवरराइड द्वारा उपयोग किया जाता है।',
    'settings.companion.placement.bringMainToFront': 'मुख्य विंडो को सामने लाएँ',
    'settings.companion.placement.bringMainToFront.help':
      'जब भी कोई साथी स्वतः खुले, मुख्य विंडो को सामने लाता है।',
    'settings.companion.debug': 'साथी डिबग',
    'settings.companion.debug.help':
      '3D एजेंट साथी के लिए डेवलपर सतहें। डिफ़ॉल्ट रूप से सभी बंद; सामान्य साथी विंडो साफ़ रहती है।',
    'settings.companion.debug.motionFeed': 'मोशन फ़ीड पैनल',
    'settings.companion.debug.motionFeed.help':
      'लाइव एक्शन फ़ीड (स्रोत / स्थिति / Δ / ऑप / विवरण)।',
    'settings.companion.debug.gestureTest': 'जेस्चर टेस्टर',
    'settings.companion.debug.gestureTest.help':
      'कोई भी लोड किया गया क्लिप चलाएँ, या सभी वन-शॉट चलाएँ।',
    'settings.companion.debug.statusMotions': 'स्थिति मोशन एडिटर',
    'settings.companion.debug.statusMotions.help':
      'एजेंट के सोचने / लिखने के दौरान चक्रीय रूप से चलने वाले क्लिप।',
    'settings.companion.debug.sceneMode': 'चलने योग्य दृश्य',
    'settings.companion.debug.sceneMode.help':
      'ज़मीन का ग्रिड + कमरे की सीमाएँ ताकि चलना / पास आना दिखाई दे।',
    'settings.companion.debug.forceHint':
      'आप साथी विंडो के URL में ?companionDebug=1 जोड़कर भी इन सब को बाध्य कर सकते हैं।',

    'settings.agents': 'एजेंट',
    'settings.agents.shared': 'साझा',
    'settings.agents.empty':
      'अभी कोई एजेंट उपलब्ध नहीं है। साइन इन करें और पहले एक एजेंट जोड़ें।',
    'settings.agents.avatar': 'अवतार',
    'settings.agents.avatar.default': 'डिफ़ॉल्ट (एजेंट का अपना)',
    'settings.agents.placement': 'साथी का स्थान',
    'settings.agents.placement.inherit': 'डिफ़ॉल्ट उपयोग करें ({mode})',
    'settings.agents.wakeAliases': 'वेक उपनाम',
    'settings.agents.wakeAliases.help':
      'इस एजेंट को उसके नाम के अतिरिक्त जगाने वाले अतिरिक्त वाक्यांश।',
    'settings.agents.ttsModel': 'उत्तर आवाज़ मॉडल',
    'settings.agents.ttsVoice': 'उत्तर आवाज़',
    'settings.agents.tts.inherit': 'डिफ़ॉल्ट उपयोग करें',
    'settings.agents.ttsVoice.default': 'डिफ़ॉल्ट आवाज़',
    'settings.agents.ttsVoice.none': 'कोई आवाज़ नहीं',
    'settings.agents.tts.save': 'आवाज़ सहेजें',
    'settings.agents.tts.clear': 'आवाज़ साफ़ करें',
    'settings.agents.tts.effective': 'प्रभावी: {model} · {voice}',
    'settings.agents.tts.failed': 'आवाज़ सहेजी नहीं जा सकी।',
    'settings.agents.openCompanion': 'नए संदेशों पर इस एजेंट का साथी खोलें',

    'settings.connection': 'कनेक्शन',
    'settings.connection.region': 'क्षेत्र नोड',
    'settings.connection.gateway': 'गेटवे (वैकल्पिक — डिफ़ॉल्ट क्षेत्र)',
    'settings.connection.gateway.placeholder': 'क्षेत्र नोड जैसा',
    'settings.connection.portal': 'पोर्टल (वैकल्पिक — रीडायरेक्ट के लिए)',
    'settings.connection.portal.placeholder': 'क्षेत्र अपना घोषित कर सकता है',
    'settings.connection.customCa':
      'कस्टम CA (PEM, स्थानीय/स्व-हस्ताक्षरित क्षेत्र नोड के लिए)',
    'settings.connection.save': 'कनेक्शन सहेजें',
    'settings.connection.saving': 'सहेजा जा रहा है…',
    'settings.connection.saved': 'सहेजा गया',
    'settings.connection.runner': 'स्थानीय GPU रनर (BYOK)',
    'settings.connection.runner.help':
      'इस मशीन के स्थानीय मॉडल सर्वर को अपने एजेंट के लिए उपलब्ध कराएँ। रनर एक लूपबैक TLS प्रॉक्सी परोसता है जो क्षेत्र में BYOK प्रदाता edge_gpu_sidecar के रूप में पंजीकृत होता है, ताकि आपके एजेंट क्लाउड टोकन खरीदे बिना आपके GPU का उपयोग कर सकें।',
    'settings.connection.runner.enabled': 'साइन इन रहते हुए स्थानीय रनर चलाएँ',
    'settings.connection.runner.name': 'मॉडल पिकर में लेबल',
    'settings.connection.runner.upstream': 'अपस्ट्रीम स्थानीय सर्वर (OpenAI-संगत)',
    'settings.connection.runner.scope': 'दायरा',
    'settings.connection.runner.scope.user': 'user (निजी)',
    'settings.connection.runner.scope.org': 'org (सदस्यों के साथ साझा)',
    'settings.connection.runner.notRunning': 'चल नहीं रहा',
    'settings.connection.runner.registered': 'पंजीकृत',
    'settings.connection.runner.registeredWith': 'पंजीकृत · {id}',
    'settings.connection.runner.notRegistered': 'पंजीकृत नहीं',
    'settings.connection.runner.cert':
      'लूपबैक प्रमाणपत्र {fingerprint}… · समाप्ति {expires}',
    'settings.connection.runner.register': 'क्षेत्र में पंजीकृत करें',
    'settings.connection.runner.stop': 'रोकें',
    'settings.connection.runner.failed': 'पंजीकरण विफल',

    'settings.integrations.nexusApps': 'Nexus ऐप्स',
    'settings.integrations.certificates': 'विश्वसनीय प्रमाणपत्र',
    'settings.integrations.lanAgents': 'LAN एसेट एजेंट',
    'settings.integrations.lanAgents.help':
      'एसेट नोड mDNS (_anx._tcp) के ज़रिए स्थानीय नेटवर्क पर स्वयं की घोषणा करते हैं। सक्षम होने पर, डेस्कटॉप क्षेत्र से रूट करने के बजाय अपने एसेट एजेंट तक सीधे LAN/इंट्रानेट पथ को प्राथमिकता देता है। किसी अन्य क्षेत्र के पीयर पर कभी भरोसा नहीं किया जाता।',
    'settings.integrations.lanAgents.prefer': 'मेरे एसेट एजेंट तक स्थानीय पथ को प्राथमिकता दें',
    'settings.integrations.lanAgents.hostsRooms': 'कमरे होस्ट करता है',
    'settings.integrations.lanAgents.none':
      'इस नेटवर्क पर कोई मेल खाता एसेट एजेंट नहीं मिला।',
    'settings.integrations.lanAgents.scan': 'अभी स्कैन करें',
    'settings.integrations.lanAgents.scanning': 'स्कैन हो रहा है…',
    'settings.integrations.lanAgents.region': 'क्षेत्र {region}',
    'settings.integrations.lanAgents.regionForeign':
      'क्षेत्र {region} · {count} बाहरी अनदेखे',

    'settings.localAi.models': 'स्थानीय मॉडल',
    'settings.localAi.speech': 'स्थानीय वाणी मॉडल',
    'settings.localAi.audio': 'ऑडियो डिवाइस',

    'settings.workspaces': 'एजेंट वर्कस्पेस',
    'settings.workspaces.help':
      'वे निर्देशिकाएँ जिन्हें एजेंट पढ़ या लिख सकता है। मुख्य प्रक्रिया में लागू — इन रूट के बाहर के पथ (सिमलिंक एस्केप सहित) अस्वीकार कर दिए जाते हैं।',
    'settings.workspaces.remove': 'हटाएँ',
    'settings.workspaces.empty': 'अभी कोई वर्कस्पेस नहीं।',
    'settings.workspaces.add': 'जोड़ें',
    'settings.commands': 'स्थानीय कमांड कौशल',
    'settings.commands.help':
      'प्रति-OS कमांड जिन्हें एजेंट चला सकता है, क्लाइंट टूल के रूप में उपलब्ध। CPU + GPU लोड कौशल डिफ़ॉल्ट रूप से शामिल है (केवल-पढ़ने योग्य)।',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': 'जगाना और स्वतः खुलना',
    'settings.companion.wake.help': 'साथी कब अपने आप खुलता है। नियंत्रण वहीं हैं जहाँ व्यवहार है: वेक शब्द बोले जाने वाले ट्रिगर तय करते हैं, और सूचनाएँ नए संदेश का व्यवहार तय करती हैं।',
    'settings.companion.wake.onWake': 'वेक शब्द',
    'settings.companion.wake.onWake.help': 'कौन सा वाक्य किस एजेंट को जगाता है।',
    'settings.companion.wake.openWake': 'वेक शब्द कॉन्फ़िगर करें',
    'settings.companion.wake.onMessage': 'नया संदेश आने पर',
    'settings.companion.wake.onMessage.help': 'जब चैट पृष्ठभूमि में हो और उसका एजेंट आपको संदेश भेजे, तो साथी दिखे या नहीं।',
    'settings.companion.wake.openNotifications': 'सूचनाएँ कॉन्फ़िगर करें',
    'settings.companion.camera':
      "कैमरा फ़्रेमिंग",
    'settings.companion.camera.help':
      "साथी स्क्रीन पर कैसे फ़्रेम होता है: चेहरे का क्लोज़-अप, सिर और कंधे, पूरा शरीर या आपकी अपनी कैमरा सेटिंग।",
    'settings.companion.camera.face':
      "चेहरे का क्लोज़-अप",
    'settings.companion.camera.bust':
      "सिर और कंधे",
    'settings.companion.camera.fullBody':
      "पूरा शरीर",
    'settings.companion.camera.custom':
      "कस्टम",
    'settings.companion.camera.distance':
      "दूरी ({m} मी)",
    'settings.companion.camera.distance.help':
      "कैमरा अवतार से कितनी दूर है।",
    'settings.companion.camera.height':
      "ऊँचाई ({m} मी)",
    'settings.companion.camera.height.help':
      "कैमरा ज़मीन से कितना ऊपर है।",
    'settings.companion.camera.pitch':
      "नीचे झुकाव ({deg}°)",
    'settings.companion.camera.pitch.help':
      "कैमरा अवतार की ओर कितना नीचे देखता है।",
    'settings.companion.camera.fov':
      "दृश्य क्षेत्र ({deg}°)",
    'settings.companion.camera.fov.help':
      "लंबवत लेंस कोण — चौड़ा होने पर कमरे का अधिक हिस्सा दिखता है।",
    'settings.companion.defaultVrm': 'डिफ़ॉल्ट अवतार मॉडल',
    'settings.companion.defaultVrm.help': 'वह VRM मॉडल जिसके साथ हर ऐसा एजेंट दिखता है जिसका अपना मॉडल नहीं है।',
    'settings.companion.defaultVrm.none': 'कोई नहीं (एजेंट का अपना उपयोग करें)',
    'settings.companion.defaultVrm.empty': 'अभी कोई स्थानीय अवतार मॉडल नहीं।',
    'settings.companion.defaultVrm.openLibrary': 'अवतार प्रबंधित करें',
    'settings.companion.size': 'साथी विंडो का आकार',
    'settings.companion.size.help': 'नई खुली साथी विंडो कितनी बड़ी होगी। अगली बार खोलने पर लागू होता है।',
    'settings.companion.size.compact': 'कॉम्पैक्ट',
    'settings.companion.size.standard': 'मानक',
    'settings.companion.size.large': 'बड़ा',
    'settings.companion.size.custom': 'कस्टम…',
    'settings.companion.size.width': 'चौड़ाई (px)',
    'settings.companion.size.height': 'ऊँचाई (px)',
    'settings.companion.size.preview': '{w} × {h} px पर खुलेगा।',
    'settings.companion.tts': 'उत्तर स्वर (ऐप डिफ़ॉल्ट)',
    'settings.companion.tts.help': 'वह टेक्स्ट-टू-स्पीच मॉडल और स्वर जो हर ऐसे एजेंट के लिए उपयोग होता है जिसका अपना स्वर नहीं है।',
    'settings.companion.tts.enabled': 'उत्तर डिफ़ॉल्ट स्वर में पढ़ें',
    'settings.companion.tts.enabled.help': '— जब एजेंट का अपना स्वर न हो, तो नीचे दिया मॉडल और स्वर उपयोग करें।',
    'settings.companion.tts.chunking': 'वाक् खंडन',
    'settings.companion.tts.chunking.help':
      'लंबे उत्तरों को स्ट्रीम होते ही खंडों में पढ़ें, पूरे उत्तर और एक लंबी ऑडियो फ़ाइल की प्रतीक्षा करने के बजाय।',
    'settings.companion.tts.chunking.enabled': 'लंबे उत्तरों को खंडों में बाँटें',
    'settings.companion.tts.chunking.enabled.help':
      'उत्तर को पैराग्राफ़/वाक्यों में बाँटें और हर खंड तैयार होते ही पढ़ें।',
    'settings.companion.tts.chunking.parallel': 'मौजूदा खंड चलते समय अगला खंड संश्लेषित करें',
    'settings.companion.tts.chunking.parallel.help':
      'खंडों के बीच रुकावट हटाता है; अधिक समवर्ती TTS कार्य उपयोग करता है।',
    'settings.companion.tts.chunking.minChars': 'न्यूनतम खंड लंबाई (वर्ण)',
    'settings.companion.tts.chunking.minChars.help':
      'लंबे खंड यानी कम, बड़े TTS कार्य; छोटे खंड जल्दी शुरू होते हैं।',
    'settings.companion.tts.chunking.highlight': 'चैट में पढ़े गए खंडों को हाइलाइट करें',
    'settings.companion.tts.chunking.highlight.help':
      'संदेश के नीचे प्रगति पट्टी दिखाता है जब खंड कतार में हों, चल रहे हों या पूरे हों।',
    'settings.companion.tts.signIn': 'अपनी सदस्यता में शामिल स्वर लोड करने के लिए साइन इन करें।',
    'settings.tts.model': 'स्वर मॉडल',
    'settings.tts.model.help': 'केवल वही मॉडल दिखाए जाते हैं जो आपकी सदस्यता में शामिल हैं।',
    'settings.tts.model.none': 'कोई नहीं',
    'settings.tts.voice': 'स्वर',
    'settings.tts.voice.help': 'इस मॉडल के लिए स्वर, प्रीसेट या संदर्भ आईडी।',
    'settings.tts.voice.default': 'मॉडल डिफ़ॉल्ट',
    'settings.tts.voice.none': 'कोई स्वर नहीं',
    'settings.tts.voice.custom': '{id} (कस्टम)',
    'settings.tts.voice.unavailable': 'स्वर सूची उपलब्ध नहीं।',
    'settings.tts.cap.voiceSample': 'स्वर नमूना',
    'settings.tts.cap.streaming': 'स्ट्रीमिंग',
    'settings.tts.cap.multilingual': 'बहुभाषी',
    'settings.tts.cap.referenceId': 'संदर्भ आईडी',
    'settings.tts.cap.namedVoices': 'नामित स्वर',
    'settings.tts.test': 'स्वर जाँचें',
    'settings.tts.testing': 'जाँच हो रही है…',
    'settings.tts.test.help': 'इस मॉडल और स्वर से एक छोटा नमूना बोलता है।',
    'settings.tts.testFailed': 'जाँच चलाई नहीं जा सकी।',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': 'स्वर नमूना (WAV)',
    'settings.tts.sample.help': 'छोटे WAV क्लिप से यह स्वर क्लोन करें (समर्थित मॉडल)।',
    'settings.tts.sample.attached': 'नमूना संलग्न · {key}',
    'settings.tts.sample.none': 'कोई नमूना संलग्न नहीं।',
    'settings.tts.sample.clear': 'नमूना हटाएँ',
    'settings.tts.sample.transcript': 'नमूने का प्रतिलेख',
    'settings.tts.sample.transcript.help': 'वैकल्पिक: क्लिप क्या कहती है, क्लोनिंग बेहतर होती है।',
    'settings.tts.sample.uploading': 'नमूना अपलोड हो रहा है…',
    'settings.tts.sample.failed': 'नमूना अपलोड नहीं हो सका।',
    'settings.agents.avatar.fallback': 'चयन न होने पर डिफ़ॉल्ट अवतार मॉडल उपयोग होता है।',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': 'आवाज़',
    'settings.nav.voiceUsage': 'वाक् उपयोग',
    'settings.voiceUsage.help':
      'इस ऐप ने कौन-से वाक् मॉडल इस्तेमाल किए, वे इस डिवाइस पर चले या क्लाउड में, और उनकी लागत क्या रही।',
    'settings.voiceUsage.title': 'वाक् उपयोग',
    'settings.voiceUsage.summary.calls': '{count} कॉल',
    'settings.voiceUsage.summary.cost': 'लागत',
    'settings.voiceUsage.filter.kind': 'प्रकार',
    'settings.voiceUsage.filter.location': 'कहाँ',
    'settings.voiceUsage.filter.agent': 'एजेंट',
    'settings.voiceUsage.filter.all': 'सभी',
    'settings.voiceUsage.kind.stt': 'वाणी से पाठ',
    'settings.voiceUsage.kind.tts': 'पाठ से वाणी',
    'settings.voiceUsage.location.local': 'डिवाइस पर',
    'settings.voiceUsage.location.cloud': 'क्लाउड',
    'settings.voiceUsage.col.time': 'समय',
    'settings.voiceUsage.col.kind': 'प्रकार',
    'settings.voiceUsage.col.model': 'मॉडल',
    'settings.voiceUsage.col.agent': 'एजेंट',
    'settings.voiceUsage.col.subscription': 'सदस्यता',
    'settings.voiceUsage.col.duration': 'अवधि',
    'settings.voiceUsage.col.generation': 'निर्माण',
    'settings.voiceUsage.col.playback': 'प्लेबैक',
    'settings.voiceUsage.col.cost': 'लागत',
    'settings.voiceUsage.col.status': 'स्थिति',
    'settings.voiceUsage.empty':
      'अभी कोई वाक् कॉल दर्ज नहीं है। बोलकर लिखें, किसी एजेंट को जगाएँ या उसे बोलने दें, फिर यहाँ देखें।',
    'settings.voiceUsage.clear': 'इतिहास साफ़ करें',
    'settings.voiceUsage.clearConfirm': 'वाक् उपयोग इतिहास साफ़ करें?',
    'settings.voiceUsage.status.ok': 'ठीक',
    'settings.voiceUsage.status.error': 'विफल',
    'settings.voiceUsage.status.cancelled': 'रद्द',
    'settings.voiceUsage.status.live': 'लाइव',
    'settings.voiceUsage.unknownAgent': 'कोई एजेंट नहीं',
    'settings.voiceUsage.note':
      'केवल इस डिवाइस पर दर्ज। क्लाउड लागत क्षेत्र द्वारा बिल की गई राशि है; डिवाइस पर कॉल मुफ़्त हैं।',
    'settings.nav.privacy': 'गोपनीयता',
    'settings.voice.help': 'आप एजेंट से कैसे बात करते हैं: बारी-बारी आवाज़ या लाइव कॉल, और नया संदेश चल रही आवाज़ का क्या करता है।',
    'settings.voice.mode': 'आवाज़ मोड',
    'settings.voice.mode.help': 'बारी-बारी आवाज़ आपकी बात का लेख लिखती है, पाठ से जवाब देती है और जवाब को पढ़ सकती है। लाइव कॉल निरंतर ऑडियो कनेक्शन रखती है ताकि आप सहज बात कर सकें और बीच में रोक सकें।',
    'settings.voice.mode.turns': 'बारी-बारी आवाज़ (बोली से पाठ + पाठ से बोली)',
    'settings.voice.mode.realtime': 'लाइव वॉइस कॉल (WebRTC)',
    'settings.voice.interrupt': 'जब मैं संदेश भेजता/भेजती हूँ',
    'settings.voice.interrupt.help': 'नया संदेश भेजने पर उस आवाज़ का क्या होता है जो अभी चल रही है या कतार में है।',
    'settings.voice.interrupt.skip_current': 'मौजूदा जवाब रोकें, बाकी कतार में रहने दें',
    'settings.voice.interrupt.clear_queue': 'सब कुछ रोकें (कतार साफ़ करें)',
    'settings.voice.interrupt.off': 'आवाज़ पूरी होने दें',
    'settings.voice.autoSpeak': 'एजेंट के जवाब ज़ोर से पढ़ें',
    'settings.voice.autoSpeak.help': 'चैट इनपुट के «ऑटो वॉइस» टॉगल को साझा करता है: चालू रहने पर जवाब आते ही पढ़े जाते हैं और एजेंट से उन्हें छोटा और बोलने योग्य रखने के लिए कहा जाता है।',
    'settings.privacy.pipeline': 'आपकी आवाज़ और चैट पाइपलाइन',
    'settings.privacy.pipeline.help': 'हर कॉन्फ़िगर किया गया चरण कहाँ चलता है। «डिवाइस पर» का अर्थ है काम इस कंप्यूटर से कभी नहीं जाता; «क्षेत्र» आपका ANX नोड है; «सार्वजनिक क्लाउड» कोई तीसरा पक्ष है।',
    'settings.privacy.stage.llm': 'चैट मॉडल (LLM)',
    'settings.privacy.stage.stt': 'बोली से पाठ (STT)',
    'settings.privacy.stage.tts': 'पाठ से बोली (TTS)',
    'settings.privacy.stage.wake': 'वेक शब्द',
    'settings.privacy.stage.unset': 'कॉन्फ़िगर नहीं',
    'settings.privacy.where.onDevice': 'डिवाइस पर',
    'settings.privacy.where.region': 'क्षेत्र (निजी)',
    'settings.privacy.where.publicCloud': 'सार्वजनिक क्लाउड',
    'settings.privacy.where.unknown': 'अज्ञात',
    'settings.privacy.catalog': 'चैट में उपलब्ध मॉडल',
    'settings.privacy.catalog.help': 'आपकी सदस्यता जिन मॉडलों का हक़ देती है, वे कैसे होस्ट होते हैं। निजी और एज रूट एक ही हार्डवेयर की ओर इशारा कर सकते हैं; आप अपने नोड के लिए «निजी» और दूसरे के लिए «एज» देखते हैं।',
    'settings.privacy.catalog.empty': 'अभी कोई मॉडल उपलब्ध नहीं है।',
    'settings.privacy.badge.public_cloud': 'सार्वजनिक क्लाउड',
    'settings.privacy.badge.managed_cloud': 'प्रबंधित क्लाउड',
    'settings.privacy.badge.private_cloud': 'निजी / स्व-होस्टेड',
    'settings.privacy.badge.edge_processing': 'एज / डिवाइस पर',
    'settings.privacy.badge.no_logging': 'कोई लॉगिंग नहीं',
    'settings.privacy.badge.no_training': 'कोई प्रशिक्षण नहीं',
    'settings.privacy.badge.no_moderation': 'कोई मॉडरेशन नहीं',
    'settings.privacy.badge.uncensored': 'बिना सेंसर',
    'settings.privacy.badge.self_hosted': 'स्व-होस्टेड',
    'settings.privacy.badge.cloud': 'क्लाउड',
    'settings.privacy.help': 'आपके द्वारा उपयोग किए जाने वाले मॉडल वास्तव में कहाँ चलते हैं: सार्वजनिक क्लाउड, एक निजी नोड या यह डिवाइस, और कौन-से पाइपलाइन चरण स्थानीय रहते हैं।',
  },

  zh: {
    'settings.nav.general': '常规',
    'settings.nav.notifications': '通知',
    'settings.nav.companion': '伙伴',
    'settings.nav.agents': '智能体',
    'settings.nav.wake': '唤醒词',
    'settings.nav.localAi': '本地 AI',
    'settings.nav.integrations': '集成',
    'settings.nav.security': '安全',
    'settings.nav.connection': '连接',
    'settings.nav.developer': '开发者',
    'settings.loading': '正在加载…',
    'settings.general.help': '选择此应用的界面语言。',
    'settings.autostart.title': '启动',
    'settings.autostart.enabled': '登录时启动 Nexus',
    'settings.autostart.help': '登录时自动打开 Nexus，无需手动启动即可收到消息和审批。',
    'settings.autostart.unsupported': '此系统不支持自动启动。请手动将 Nexus 添加到启动应用。',
    'settings.autostart.info': '如何手动启用',
    'settings.autostart.infoBody':
      'Windows：设置 → 应用 → 启动。macOS：系统设置 → 通用 → 登录项。Linux：将 Nexus 添加到桌面环境的自启动应用。',
    'settings.companion.help': '3D 智能体伙伴的外观以及它在屏幕上的出现位置。',
    'settings.agents.help': '为单个智能体覆盖头像、语音、唤醒昵称和伙伴行为。',
    'settings.wake.help': '用说出的词语唤醒智能体，并选择唤醒时执行的操作。',
    'settings.localAi.help': '设备上的模型、语音和音频路由。',
    'settings.integrations.help': 'Nexus 应用、受信任证书以及你的局域网资产智能体。',
    'settings.security.help': '在一段时间无操作后用 PIN 锁定界面。',
    'settings.connection.help': '此桌面客户端连接的区域、网关和门户。',
    'settings.developer.help': '工作区、本地命令技能、审计记录和聊天缓存。',

    'settings.notifications.suppressWhenLocked.on': '开启 — 锁定时卡片不显示内容',
    'settings.notifications.suppressWhenLocked.off': '关闭 — 即使锁定也显示内容',

    'settings.appLock': '应用锁',
    'settings.appLock.help':
      '在一段时间无操作后用 PIN 锁定界面。锁定仅隐藏屏幕——它绝不会阻止登录、2FA 或任何安全操作。',
    'settings.appLock.enable': '无操作后锁定应用',
    'settings.appLock.needPin': '（请先设置 PIN）',
    'settings.appLock.timeout': '在以下时间后锁定（无操作分钟数）',
    'settings.appLock.minuteOne': '1 分钟',
    'settings.appLock.minutes': '{count} 分钟',
    'settings.appLock.replacePin': '更改 PIN',
    'settings.appLock.setPin': '设置 PIN（{min}–12 位数字）',
    'settings.appLock.replacePinAction': '更改 PIN',
    'settings.appLock.setPinAction': '设置 PIN',
    'settings.appLock.removePin': '移除 PIN',
    'settings.appLock.lockNow': '立即锁定',
    'settings.appLock.armed': '已启用 · {minutes} 分钟后锁定',
    'settings.appLock.notArmed': '未启用',
    'settings.appLock.recovery': '忘记 PIN？退出登录或切换用户即可清除。',

    'settings.companion.avatar': '伙伴头像',
    'settings.companion.avatar.help':
      '3D 智能体伙伴的行为方式。头像在伙伴窗口内会跟随光标，当光标离开窗口后仍会继续在整个屏幕上跟踪。',
    'settings.companion.clickNod': '点击时点头',
    'settings.companion.clickNod.help': '— 点击伙伴时播放点头动作。',
    'settings.companion.clickNodGesture': '点击点头动作',
    'settings.companion.clickNodGesture.help': '智能体动作包中的片段 id（例如 nod、agree）。',
    'settings.companion.gazeYaw': '头部转动范围 — {deg}°',
    'settings.companion.gazeYaw.help':
      '头部/颈部朝向光标转动的幅度（10–60°）。如果光标划过屏幕时跟踪显得僵硬，可调高此值。',
    'settings.companion.gazePitch': '头部俯仰范围 — {deg}°',
    'settings.companion.gazePitch.help': '头部朝光标上下点动的幅度（8–40°）。',
    'settings.companion.placement': '伙伴放置位置',
    'settings.companion.placement.help':
      '新打开的伙伴窗口出现的位置。通过移动窗口直到能够容纳来避免重叠；当显示器断开时，会重新限制已记住的位置。',
    'settings.companion.placement.mode': '默认位置',
    'settings.companion.placement.mode.bottomRight': '右下',
    'settings.companion.placement.mode.bottomLeft': '左下',
    'settings.companion.placement.mode.topRight': '右上',
    'settings.companion.placement.mode.topLeft': '左上',
    'settings.companion.placement.mode.center': '居中',
    'settings.companion.placement.mode.rightOfMain': '主窗口右侧',
    'settings.companion.placement.mode.rememberLast': '记住上次位置',
    'settings.companion.placement.gap': '边缘边距 — {px} px',
    'settings.companion.placement.gap.help': '与屏幕边缘保持的距离。',
    'settings.companion.placement.rememberPerAgent': '为每个智能体记住独立位置',
    'settings.companion.placement.rememberPerAgent.help':
      '供“记住上次位置”和按智能体覆盖使用。',
    'settings.companion.placement.bringMainToFront': '将主窗口置于最前',
    'settings.companion.placement.bringMainToFront.help':
      '每当伙伴自动打开时，将主窗口置于最前。',
    'settings.companion.debug': '伙伴调试',
    'settings.companion.debug.help':
      '3D 智能体伙伴的开发者界面。默认全部关闭；普通伙伴窗口保持整洁。',
    'settings.companion.debug.motionFeed': '动作流面板',
    'settings.companion.debug.motionFeed.help':
      '实时动作流（来源 / 状态 / Δ / 操作 / 详情）。',
    'settings.companion.debug.gestureTest': '动作测试器',
    'settings.companion.debug.gestureTest.help': '播放任意已加载的片段，或运行所有一次性动作。',
    'settings.companion.debug.statusMotions': '状态动作编辑器',
    'settings.companion.debug.statusMotions.help': '智能体思考/写作时循环播放的片段。',
    'settings.companion.debug.sceneMode': '可行走场景',
    'settings.companion.debug.sceneMode.help': '地面网格 + 房间边界，使行走/靠近可见。',
    'settings.companion.debug.forceHint':
      '你也可以在伙伴窗口 URL 中添加 ?companionDebug=1 来强制开启所有这些功能。',

    'settings.agents': '智能体',
    'settings.agents.shared': '共享',
    'settings.agents.empty': '尚无可用的智能体。请先登录并添加一个智能体。',
    'settings.agents.avatar': '头像',
    'settings.agents.avatar.default': '默认（智能体自带的）',
    'settings.agents.placement': '伙伴位置',
    'settings.agents.placement.inherit': '使用默认（{mode}）',
    'settings.agents.wakeAliases': '唤醒昵称',
    'settings.agents.wakeAliases.help': '除名称外，还能唤醒此智能体的额外短语。',
    'settings.agents.ttsModel': '回复语音模型',
    'settings.agents.ttsVoice': '回复语音',
    'settings.agents.tts.inherit': '使用默认',
    'settings.agents.ttsVoice.default': '默认语音',
    'settings.agents.ttsVoice.none': '无语音',
    'settings.agents.tts.save': '保存语音',
    'settings.agents.tts.clear': '清除语音',
    'settings.agents.tts.effective': '生效：{model} · {voice}',
    'settings.agents.tts.failed': '无法保存语音。',
    'settings.agents.openCompanion': '收到新消息时打开此智能体的伙伴窗口',

    'settings.connection': '连接',
    'settings.connection.region': '区域节点',
    'settings.connection.gateway': '网关（可选——默认使用区域）',
    'settings.connection.gateway.placeholder': '与区域节点相同',
    'settings.connection.portal': '门户（可选——用于重定向）',
    'settings.connection.portal.placeholder': '区域可公布自己的门户',
    'settings.connection.customCa': '自定义 CA（PEM，用于本地/自签名区域节点）',
    'settings.connection.save': '保存连接',
    'settings.connection.saving': '正在保存…',
    'settings.connection.saved': '已保存',
    'settings.connection.runner': '本地 GPU 运行器（BYOK）',
    'settings.connection.runner.help':
      '将此机器的本地模型服务器开放给你的智能体。运行器提供一个回环 TLS 代理，并在区域中注册为 BYOK 的 edge_gpu_sidecar 提供商，使你的智能体无需购买云端 token 即可使用自己的 GPU。',
    'settings.connection.runner.enabled': '登录时运行本地运行器',
    'settings.connection.runner.name': '模型选择器中的标签',
    'settings.connection.runner.upstream': '上游本地服务器（兼容 OpenAI）',
    'settings.connection.runner.scope': '范围',
    'settings.connection.runner.scope.user': 'user（私有）',
    'settings.connection.runner.scope.org': 'org（与成员共享）',
    'settings.connection.runner.notRunning': '未运行',
    'settings.connection.runner.registered': '已注册',
    'settings.connection.runner.registeredWith': '已注册 · {id}',
    'settings.connection.runner.notRegistered': '未注册',
    'settings.connection.runner.cert': '回环证书 {fingerprint}… · 到期 {expires}',
    'settings.connection.runner.register': '在区域中注册',
    'settings.connection.runner.stop': '停止',
    'settings.connection.runner.failed': '注册失败',

    'settings.integrations.nexusApps': 'Nexus 应用',
    'settings.integrations.certificates': '受信任证书',
    'settings.integrations.lanAgents': '局域网资产智能体',
    'settings.integrations.lanAgents.help':
      '资产节点通过 mDNS（_anx._tcp）在局域网上广播自身。启用后，桌面客户端会优先选择直连你自己的资产智能体的局域网/内网路径，而不是经由区域路由。来自其他区域的节点永远不会被信任。',
    'settings.integrations.lanAgents.prefer': '优先使用到我的资产智能体的本地路径',
    'settings.integrations.lanAgents.hostsRooms': '承载房间',
    'settings.integrations.lanAgents.none': '在此网络上未找到匹配的资产智能体。',
    'settings.integrations.lanAgents.scan': '立即扫描',
    'settings.integrations.lanAgents.scanning': '正在扫描…',
    'settings.integrations.lanAgents.region': '区域 {region}',
    'settings.integrations.lanAgents.regionForeign': '区域 {region} · 已忽略 {count} 个外来节点',

    'settings.localAi.models': '本地模型',
    'settings.localAi.speech': '本地语音模型',
    'settings.localAi.audio': '音频设备',

    'settings.workspaces': '智能体工作区',
    'settings.workspaces.help':
      '智能体可读取或写入的目录。在主进程中强制执行——这些根目录之外的路径（包括符号链接逃逸）都会被拒绝。',
    'settings.workspaces.remove': '移除',
    'settings.workspaces.empty': '尚无工作区。',
    'settings.workspaces.add': '添加',
    'settings.commands': '本地命令技能',
    'settings.commands.help':
      '智能体可运行的分操作系统命令，以客户端工具的形式提供。CPU + GPU 负载技能默认随附（只读）。',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': '唤起与自动弹出',
    'settings.companion.wake.help': '伙伴何时自行打开。控件就在行为所在之处：唤醒词决定语音触发，通知决定新消息行为。',
    'settings.companion.wake.onWake': '唤醒词',
    'settings.companion.wake.onWake.help': '哪句话唤起哪个智能体。',
    'settings.companion.wake.openWake': '配置唤醒词',
    'settings.companion.wake.onMessage': '收到新消息时',
    'settings.companion.wake.onMessage.help': '当聊天处于后台时，其智能体给你发消息是否弹出伙伴。',
    'settings.companion.wake.openNotifications': '配置通知',
    'settings.companion.camera':
      "镜头取景",
    'settings.companion.camera.help':
      "伙伴在屏幕上的取景方式：面部特写、头部与肩部、全身，或你自己的镜头参数。",
    'settings.companion.camera.face':
      "面部特写",
    'settings.companion.camera.bust':
      "头部与肩部",
    'settings.companion.camera.fullBody':
      "全身",
    'settings.companion.camera.custom':
      "自定义",
    'settings.companion.camera.distance':
      "距离（{m} 米）",
    'settings.companion.camera.distance.help':
      "镜头与虚拟形象之间的距离。",
    'settings.companion.camera.height':
      "高度（{m} 米）",
    'settings.companion.camera.height.help':
      "镜头高出地面的高度。",
    'settings.companion.camera.pitch':
      "向下俯仰（{deg}°）",
    'settings.companion.camera.pitch.help':
      "镜头向虚拟形象俯视的程度。",
    'settings.companion.camera.fov':
      "视场角（{deg}°）",
    'settings.companion.camera.fov.help':
      "垂直镜头角度 — 越宽可容纳的房间越多。",
    'settings.companion.defaultVrm': '默认形象模型',
    'settings.companion.defaultVrm.help': '为所有没有自身模型的智能体渲染所用的 VRM 模型。',
    'settings.companion.defaultVrm.none': '无（使用智能体自带的）',
    'settings.companion.defaultVrm.empty': '暂无本地形象模型。',
    'settings.companion.defaultVrm.openLibrary': '管理形象',
    'settings.companion.size': '伙伴窗口大小',
    'settings.companion.size.help': '新打开的伙伴窗口有多大。在下次打开时生效。',
    'settings.companion.size.compact': '紧凑',
    'settings.companion.size.standard': '标准',
    'settings.companion.size.large': '大',
    'settings.companion.size.custom': '自定义…',
    'settings.companion.size.width': '宽度（px）',
    'settings.companion.size.height': '高度（px）',
    'settings.companion.size.preview': '将以 {w} × {h} px 打开。',
    'settings.companion.tts': '回复语音（应用默认）',
    'settings.companion.tts.help': '任何没有自身语音的智能体所用的文本转语音模型与语音。',
    'settings.companion.tts.enabled': '使用默认语音朗读回复',
    'settings.companion.tts.enabled.help': '— 当智能体没有自身语音时，使用下方的模型与语音。',
    'settings.companion.tts.chunking': '语音分段',
    'settings.companion.tts.chunking.help':
      '在长回复流式生成时按段朗读，而不是等待整条回复和一段很长的音频文件。',
    'settings.companion.tts.chunking.enabled': '长回复分段',
    'settings.companion.tts.chunking.enabled.help':
      '将回复切分为段落/句子，并在每段就绪时立即朗读。',
    'settings.companion.tts.chunking.parallel': '当前段播放时合成下一段',
    'settings.companion.tts.chunking.parallel.help':
      '消除段间停顿；使用更多并发 TTS 工作。',
    'settings.companion.tts.chunking.minChars': '最小段长度（字符）',
    'settings.companion.tts.chunking.minChars.help':
      '较长的段意味着更少但更大的 TTS 任务；较短的段更早开始。',
    'settings.companion.tts.chunking.highlight': '在聊天中高亮已朗读的段',
    'settings.companion.tts.chunking.highlight.help':
      '在消息下方显示进度条，展示各段的排队、播放和完成状态。',
    'settings.companion.tts.signIn': '登录以加载订阅所含的语音。',
    'settings.tts.model': '语音模型',
    'settings.tts.model.help': '仅列出订阅所含的模型。',
    'settings.tts.model.none': '无',
    'settings.tts.voice': '语音',
    'settings.tts.voice.help': '该模型所用的语音、预设或参考 ID。',
    'settings.tts.voice.default': '模型默认',
    'settings.tts.voice.none': '无语音',
    'settings.tts.voice.custom': '{id}（自定义）',
    'settings.tts.voice.unavailable': '语音列表不可用。',
    'settings.tts.cap.voiceSample': '语音样本',
    'settings.tts.cap.streaming': '流式',
    'settings.tts.cap.multilingual': '多语言',
    'settings.tts.cap.referenceId': '参考 ID',
    'settings.tts.cap.namedVoices': '具名语音',
    'settings.tts.test': '测试语音',
    'settings.tts.testing': '测试中…',
    'settings.tts.test.help': '用此模型与语音朗读一小段样本。',
    'settings.tts.testFailed': '无法播放测试。',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': '语音样本（WAV）',
    'settings.tts.sample.help': '用一段简短的 WAV 片段克隆此语音（支持该功能的模型）。',
    'settings.tts.sample.attached': '已附加样本 · {key}',
    'settings.tts.sample.none': '未附加样本。',
    'settings.tts.sample.clear': '移除样本',
    'settings.tts.sample.transcript': '样本文本',
    'settings.tts.sample.transcript.help': '可选：片段所说的内容，有助于克隆。',
    'settings.tts.sample.uploading': '正在上传样本…',
    'settings.tts.sample.failed': '无法上传样本。',
    'settings.agents.avatar.fallback': '未选择时使用默认形象模型。',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': '语音',
    'settings.nav.voiceUsage': '语音用量',
    'settings.voiceUsage.help': '此应用使用了哪些语音模型、它们在本机还是云端运行，以及花费多少。',
    'settings.voiceUsage.title': '语音用量',
    'settings.voiceUsage.summary.calls': '{count} 次调用',
    'settings.voiceUsage.summary.cost': '费用',
    'settings.voiceUsage.filter.kind': '类型',
    'settings.voiceUsage.filter.location': '位置',
    'settings.voiceUsage.filter.agent': '智能体',
    'settings.voiceUsage.filter.all': '全部',
    'settings.voiceUsage.kind.stt': '语音转文字',
    'settings.voiceUsage.kind.tts': '文字转语音',
    'settings.voiceUsage.location.local': '本机',
    'settings.voiceUsage.location.cloud': '云端',
    'settings.voiceUsage.col.time': '时间',
    'settings.voiceUsage.col.kind': '类型',
    'settings.voiceUsage.col.model': '模型',
    'settings.voiceUsage.col.agent': '智能体',
    'settings.voiceUsage.col.subscription': '订阅',
    'settings.voiceUsage.col.duration': '时长',
    'settings.voiceUsage.col.generation': '生成',
    'settings.voiceUsage.col.playback': '播放',
    'settings.voiceUsage.col.cost': '费用',
    'settings.voiceUsage.col.status': '状态',
    'settings.voiceUsage.empty': '尚未记录语音调用。口述、唤醒智能体或让它说话后即可在此查看。',
    'settings.voiceUsage.clear': '清除历史',
    'settings.voiceUsage.clearConfirm': '清除语音用量历史？',
    'settings.voiceUsage.status.ok': '正常',
    'settings.voiceUsage.status.error': '失败',
    'settings.voiceUsage.status.cancelled': '已取消',
    'settings.voiceUsage.status.live': '实时',
    'settings.voiceUsage.unknownAgent': '无智能体',
    'settings.voiceUsage.note': '仅记录在本机。云端费用为区域计费金额；本机调用免费。',
    'settings.nav.privacy': '隐私',
    'settings.voice.help': '你与智能体交谈的方式：轮流语音或实时通话，以及新消息对正在播放的语音有何影响。',
    'settings.voice.mode': '语音模式',
    'settings.voice.mode.help': '轮流语音会转录你所说的话，以文本回复，并可朗读回复。实时通话保持持续音频连接，让你自然交谈和打断。',
    'settings.voice.mode.turns': '轮流语音（语音转文字 + 文字转语音）',
    'settings.voice.mode.realtime': '实时语音通话（WebRTC）',
    'settings.voice.interrupt': '当我发送消息时',
    'settings.voice.interrupt.help': '当你发送新消息时，仍在播放或排队的语音会怎样。',
    'settings.voice.interrupt.skip_current': '停止当前回复，其余保留在队列中',
    'settings.voice.interrupt.clear_queue': '全部停止（清空队列）',
    'settings.voice.interrupt.off': '让语音播完',
    'settings.voice.autoSpeak': '朗读智能体的回复',
    'settings.voice.autoSpeak.help': '与聊天输入框的「自动语音」开关共用：开启时，回复到达即朗读，并要求智能体保持简短、适合朗读。',
    'settings.privacy.pipeline': '你的语音与聊天管线',
    'settings.privacy.pipeline.help': '每个已配置环节的运行位置。 「设备上」表示处理绝不离开这台电脑；「区域」是你的 ANX 节点；「公共云」是第三方提供商。',
    'settings.privacy.stage.llm': '聊天模型（LLM）',
    'settings.privacy.stage.stt': '语音转文字（STT）',
    'settings.privacy.stage.tts': '文字转语音（TTS）',
    'settings.privacy.stage.wake': '唤醒词',
    'settings.privacy.stage.unset': '未配置',
    'settings.privacy.where.onDevice': '设备上',
    'settings.privacy.where.region': '区域（私有）',
    'settings.privacy.where.publicCloud': '公共云',
    'settings.privacy.where.unknown': '未知',
    'settings.privacy.catalog': '聊天中可用的模型',
    'settings.privacy.catalog.help': '你的订阅所涵盖的模型如何托管。私有与边缘路由可能指向同一台硬件；你自己的节点显示「私有」，他人的则显示「边缘」。',
    'settings.privacy.catalog.empty': '暂无可用模型。',
    'settings.privacy.badge.public_cloud': '公共云',
    'settings.privacy.badge.managed_cloud': '托管云',
    'settings.privacy.badge.private_cloud': '私有 / 自托管',
    'settings.privacy.badge.edge_processing': '边缘 / 设备上',
    'settings.privacy.badge.no_logging': '不记录日志',
    'settings.privacy.badge.no_training': '不用于训练',
    'settings.privacy.badge.no_moderation': '无内容审核',
    'settings.privacy.badge.uncensored': '无审查',
    'settings.privacy.badge.self_hosted': '自托管',
    'settings.privacy.badge.cloud': '云',
    'settings.privacy.help': '你使用的模型实际在哪里运行——公共云、私有节点或本设备，以及哪些管线环节保留在本地。',
  },

  ja: {
    'settings.nav.general': '一般',
    'settings.nav.notifications': '通知',
    'settings.nav.companion': 'コンパニオン',
    'settings.nav.agents': 'エージェント',
    'settings.nav.wake': 'ウェイクワード',
    'settings.nav.localAi': 'ローカル AI',
    'settings.nav.integrations': '連携',
    'settings.nav.security': 'セキュリティ',
    'settings.nav.connection': '接続',
    'settings.nav.developer': '開発者',
    'settings.loading': '読み込み中…',
    'settings.general.help': 'このアプリのインターフェース言語を選択します。',
    'settings.autostart.title': 'スタートアップ',
    'settings.autostart.enabled': 'サインイン時に Nexus を起動',
    'settings.autostart.help':
      'サインイン時に Nexus を自動で開き、アプリを起動しなくてもメッセージや承認が届くようにします。',
    'settings.autostart.unsupported':
      'このシステムでは自動起動を利用できません。Nexus をスタートアップアプリに手動で追加してください。',
    'settings.autostart.info': '手動で有効にする方法',
    'settings.autostart.infoBody':
      'Windows: 設定 → アプリ → スタートアップ。macOS: システム設定 → 一般 → ログイン項目。Linux: デスクトップ環境の自動起動アプリに Nexus を追加します。',
    'settings.companion.help': '3D エージェントコンパニオンの見た目と画面での表示位置。',
    'settings.agents.help':
      '1 つのエージェントについてアバター、音声、ウェイクのニックネーム、コンパニオンの動作を上書きします。',
    'settings.wake.help': '話した言葉でエージェントを呼び出し、呼び出し時の動作を選びます。',
    'settings.localAi.help': 'デバイス上のモデル、音声、オーディオ出力のルーティング。',
    'settings.integrations.help': 'Nexus アプリ、信頼済み証明書、LAN のアセットエージェント。',
    'settings.security.help': '一定時間操作がないと PIN でインターフェースをロックします。',
    'settings.connection.help': 'このデスクトップが接続するリージョン、ゲートウェイ、ポータル。',
    'settings.developer.help':
      'ワークスペース、ローカルコマンドスキル、監査トレイル、チャットキャッシュ。',

    'settings.notifications.suppressWhenLocked.on':
      'オン — ロック中のカードは内容を表示しません',
    'settings.notifications.suppressWhenLocked.off':
      'オフ — ロック中でも内容を表示します',

    'settings.appLock': 'アプリロック',
    'settings.appLock.help':
      '一定時間操作がないと PIN でインターフェースをロックします。ロックは画面を隠すだけで、サインイン、2FA、安全な操作を妨げることはありません。',
    'settings.appLock.enable': '操作がないとアプリをロック',
    'settings.appLock.needPin': '（先に PIN を設定してください）',
    'settings.appLock.timeout': '次の時間後にロック（操作なしの分数）',
    'settings.appLock.minuteOne': '1 分',
    'settings.appLock.minutes': '{count} 分',
    'settings.appLock.replacePin': 'PIN を変更',
    'settings.appLock.setPin': 'PIN を設定（{min}～12 桁）',
    'settings.appLock.replacePinAction': 'PIN を変更',
    'settings.appLock.setPinAction': 'PIN を設定',
    'settings.appLock.removePin': 'PIN を削除',
    'settings.appLock.lockNow': '今すぐロック',
    'settings.appLock.armed': '有効 · {minutes} 分後にロック',
    'settings.appLock.notArmed': '無効',
    'settings.appLock.recovery':
      'PIN を忘れましたか？サインアウトするかユーザーを切り替えると解除されます。',

    'settings.companion.avatar': 'コンパニオンのアバター',
    'settings.companion.avatar.help':
      '3D エージェントコンパニオンの動作。アバターはコンパニオンウィンドウ内にいる間はカーソルを追い、ポインタがウィンドウを離れると画面全体で追跡を続けます。',
    'settings.companion.clickNod': 'クリックでうなずく',
    'settings.companion.clickNod.help':
      '— コンパニオンをクリックしたときにうなずきのジェスチャーを再生します。',
    'settings.companion.clickNodGesture': 'クリック時のうなずきジェスチャー',
    'settings.companion.clickNodGesture.help':
      'エージェントのジェスチャーパックのクリップ ID（例: nod、agree）。',
    'settings.companion.gazeYaw': '頭の回転範囲 — {deg}°',
    'settings.companion.gazeYaw.help':
      '頭と首がカーソルの方向へ回る量（10～60°）。カーソルが画面を横切るときに追跡が硬く感じる場合は上げてください。',
    'settings.companion.gazePitch': '頭の傾き範囲 — {deg}°',
    'settings.companion.gazePitch.help':
      '頭がカーソルの方向へ上下にうなずく量（8～40°）。',
    'settings.companion.placement': 'コンパニオンの配置',
    'settings.companion.placement.help':
      '新しく開いたコンパニオンウィンドウが表示される位置。ウィンドウが収まるまでずらして重なりを避け、モニターが切断されると記憶した位置を再び制限します。',
    'settings.companion.placement.mode': '既定の位置',
    'settings.companion.placement.mode.bottomRight': '右下',
    'settings.companion.placement.mode.bottomLeft': '左下',
    'settings.companion.placement.mode.topRight': '右上',
    'settings.companion.placement.mode.topLeft': '左上',
    'settings.companion.placement.mode.center': '中央',
    'settings.companion.placement.mode.rightOfMain': 'メインウィンドウの右',
    'settings.companion.placement.mode.rememberLast': '最後の位置を記憶',
    'settings.companion.placement.gap': '端の余白 — {px} px',
    'settings.companion.placement.gap.help': '画面の端から保つ距離。',
    'settings.companion.placement.rememberPerAgent': 'エージェントごとに別々の位置を記憶',
    'settings.companion.placement.rememberPerAgent.help':
      '「最後の位置を記憶」とエージェント単位の上書きで使用します。',
    'settings.companion.placement.bringMainToFront': 'メインウィンドウを前面に出す',
    'settings.companion.placement.bringMainToFront.help':
      'コンパニオンが自動で開くたびにメインウィンドウを前面に持ち上げます。',
    'settings.companion.debug': 'コンパニオンのデバッグ',
    'settings.companion.debug.help':
      '3D エージェントコンパニオン向けの開発者向け画面。既定ではすべてオフで、通常のコンパニオンウィンドウはすっきりしたままです。',
    'settings.companion.debug.motionFeed': 'モーションフィードパネル',
    'settings.companion.debug.motionFeed.help':
      'ライブのアクションフィード（ソース / 状態 / Δ / 操作 / 詳細）。',
    'settings.companion.debug.gestureTest': 'ジェスチャーテスター',
    'settings.companion.debug.gestureTest.help':
      '読み込んだ任意のクリップを再生、またはすべてのワンショットを実行します。',
    'settings.companion.debug.statusMotions': 'ステータスモーションエディター',
    'settings.companion.debug.statusMotions.help':
      'エージェントが思考 / 執筆中に循環再生されるクリップ。',
    'settings.companion.debug.sceneMode': '歩けるシーン',
    'settings.companion.debug.sceneMode.help':
      '床グリッド + 部屋の境界で、歩行 / 接近が見えるようにします。',
    'settings.companion.debug.forceHint':
      'コンパニオンウィンドウの URL に ?companionDebug=1 を付けてこれらすべてを強制することもできます。',

    'settings.agents': 'エージェント',
    'settings.agents.shared': '共有',
    'settings.agents.empty':
      '利用できるエージェントがまだありません。サインインして先にエージェントを追加してください。',
    'settings.agents.avatar': 'アバター',
    'settings.agents.avatar.default': '既定（エージェント自身のもの）',
    'settings.agents.placement': 'コンパニオンの位置',
    'settings.agents.placement.inherit': '既定を使用（{mode}）',
    'settings.agents.wakeAliases': 'ウェイクのニックネーム',
    'settings.agents.wakeAliases.help':
      '名前以外にこのエージェントを呼び出せる追加のフレーズ。',
    'settings.agents.ttsModel': '応答音声モデル',
    'settings.agents.ttsVoice': '応答音声',
    'settings.agents.tts.inherit': '既定を使用',
    'settings.agents.ttsVoice.default': '既定の音声',
    'settings.agents.ttsVoice.none': '音声なし',
    'settings.agents.tts.save': '音声を保存',
    'settings.agents.tts.clear': '音声を消去',
    'settings.agents.tts.effective': '有効: {model} · {voice}',
    'settings.agents.tts.failed': '音声を保存できませんでした。',
    'settings.agents.openCompanion': '新着メッセージでこのエージェントのコンパニオンを開く',

    'settings.connection': '接続',
    'settings.connection.region': 'リージョンノード',
    'settings.connection.gateway': 'ゲートウェイ（任意 — 既定はリージョン）',
    'settings.connection.gateway.placeholder': 'リージョンノードと同じ',
    'settings.connection.portal': 'ポータル（任意 — リダイレクト用）',
    'settings.connection.portal.placeholder': 'リージョンが独自のものを通知できます',
    'settings.connection.customCa':
      'カスタム CA（PEM、ローカル/自己署名のリージョンノード用）',
    'settings.connection.save': '接続を保存',
    'settings.connection.saving': '保存中…',
    'settings.connection.saved': '保存しました',
    'settings.connection.runner': 'ローカル GPU ランナー（BYOK）',
    'settings.connection.runner.help':
      'このマシンのローカルモデルサーバーをエージェントに公開します。ランナーはループバック TLS プロキシを提供し、リージョンに BYOK の edge_gpu_sidecar プロバイダーとして登録されるため、エージェントはクラウドトークンを購入せずに自身の GPU を使用できます。',
    'settings.connection.runner.enabled': 'サインイン中はローカルランナーを実行',
    'settings.connection.runner.name': 'モデルピッカーでの表示名',
    'settings.connection.runner.upstream': '上流のローカルサーバー（OpenAI 互換）',
    'settings.connection.runner.scope': 'スコープ',
    'settings.connection.runner.scope.user': 'user（プライベート）',
    'settings.connection.runner.scope.org': 'org（メンバーと共有）',
    'settings.connection.runner.notRunning': '実行していません',
    'settings.connection.runner.registered': '登録済み',
    'settings.connection.runner.registeredWith': '登録済み · {id}',
    'settings.connection.runner.notRegistered': '未登録',
    'settings.connection.runner.cert':
      'ループバック証明書 {fingerprint}… · 有効期限 {expires}',
    'settings.connection.runner.register': 'リージョンに登録',
    'settings.connection.runner.stop': '停止',
    'settings.connection.runner.failed': '登録に失敗しました',

    'settings.integrations.nexusApps': 'Nexus アプリ',
    'settings.integrations.certificates': '信頼済み証明書',
    'settings.integrations.lanAgents': 'LAN アセットエージェント',
    'settings.integrations.lanAgents.help':
      'アセットノードは mDNS（_anx._tcp）でローカルネットワーク上に自身を通知します。有効にすると、デスクトップはリージョン経由ではなく、自分のアセットエージェントへの直接の LAN/イントラネット経路を優先します。別のリージョンのピアは決して信頼されません。',
    'settings.integrations.lanAgents.prefer':
      '自分のアセットエージェントへのローカル経路を優先する',
    'settings.integrations.lanAgents.hostsRooms': 'ルームをホスト',
    'settings.integrations.lanAgents.none':
      'このネットワーク上に一致するアセットエージェントが見つかりません。',
    'settings.integrations.lanAgents.scan': '今すぐスキャン',
    'settings.integrations.lanAgents.scanning': 'スキャン中…',
    'settings.integrations.lanAgents.region': 'リージョン {region}',
    'settings.integrations.lanAgents.regionForeign':
      'リージョン {region} · 外部 {count} 件を無視',

    'settings.localAi.models': 'ローカルモデル',
    'settings.localAi.speech': 'ローカル音声モデル',
    'settings.localAi.audio': 'オーディオデバイス',

    'settings.workspaces': 'エージェントワークスペース',
    'settings.workspaces.help':
      'エージェントが読み書きできるディレクトリ。メインプロセスで強制され、これらのルート外のパス（シンボリックリンクによる脱出を含む）は拒否されます。',
    'settings.workspaces.remove': '削除',
    'settings.workspaces.empty': 'ワークスペースはまだありません。',
    'settings.workspaces.add': '追加',
    'settings.commands': 'ローカルコマンドスキル',
    'settings.commands.help':
      'エージェントが実行できる OS 別のコマンドで、クライアントツールとして公開されます。CPU + GPU 負荷スキルは既定で同梱されています（読み取り専用）。',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': '呼びかけと自動表示',
    'settings.companion.wake.help': 'コンパニオンが自動で開く条件。設定は動作のある場所にあります。呼びかけの言葉が音声トリガーを決め、通知が新着メッセージの動作を決めます。',
    'settings.companion.wake.onWake': '呼びかけの言葉',
    'settings.companion.wake.onWake.help': 'どの語句がどのエージェントを呼び起こすか。',
    'settings.companion.wake.openWake': '呼びかけの言葉を設定',
    'settings.companion.wake.onMessage': '新着メッセージ時',
    'settings.companion.wake.onMessage.help': 'チャットがバックグラウンドのとき、エージェントからメッセージが届いたらコンパニオンを表示するかどうか。',
    'settings.companion.wake.openNotifications': '通知を設定',
    'settings.companion.camera':
      "カメラの構図",
    'settings.companion.camera.help':
      "コンパニオンを画面にどう収めるか：顔のアップ、頭と肩、全身、または独自のカメラ値。",
    'settings.companion.camera.face':
      "顔のアップ",
    'settings.companion.camera.bust':
      "頭と肩",
    'settings.companion.camera.fullBody':
      "全身",
    'settings.companion.camera.custom':
      "カスタム",
    'settings.companion.camera.distance':
      "距離（{m} m）",
    'settings.companion.camera.distance.help':
      "カメラがアバターからどれだけ離れているか。",
    'settings.companion.camera.height':
      "高さ（{m} m）",
    'settings.companion.camera.height.help':
      "カメラが床からどれだけ高い位置にあるか。",
    'settings.companion.camera.pitch':
      "下向きの傾き（{deg}°）",
    'settings.companion.camera.pitch.help':
      "カメラがアバターを見下ろす角度。",
    'settings.companion.camera.fov':
      "視野角（{deg}°）",
    'settings.companion.camera.fov.help':
      "レンズの垂直角度 — 広いほど部屋を広く映します。",
    'settings.companion.defaultVrm': '既定のアバターモデル',
    'settings.companion.defaultVrm.help': '自分のモデルを持たないすべてのエージェントの表示に使う VRM モデル。',
    'settings.companion.defaultVrm.none': 'なし（エージェント自身を使用）',
    'settings.companion.defaultVrm.empty': 'ローカルアバターモデルはまだありません。',
    'settings.companion.defaultVrm.openLibrary': 'アバターを管理',
    'settings.companion.size': 'コンパニオンウィンドウのサイズ',
    'settings.companion.size.help': '新しく開くコンパニオンウィンドウの大きさ。次に開くときに適用されます。',
    'settings.companion.size.compact': 'コンパクト',
    'settings.companion.size.standard': '標準',
    'settings.companion.size.large': '大',
    'settings.companion.size.custom': 'カスタム…',
    'settings.companion.size.width': '幅（px）',
    'settings.companion.size.height': '高さ（px）',
    'settings.companion.size.preview': '{w} × {h} px で開きます。',
    'settings.companion.tts': '返信の声（アプリ既定）',
    'settings.companion.tts.help': '自分の声を持たないすべてのエージェントが使う音声合成モデルと声。',
    'settings.companion.tts.enabled': '既定の声で返信を読み上げる',
    'settings.companion.tts.enabled.help': '— エージェントに自分の声がない場合、下のモデルと声を使います。',
    'settings.companion.tts.chunking': '音声チャンク',
    'settings.companion.tts.chunking.help':
      '長い返答をストリーム中にチャンクごとに読み上げ、返答全体と1つの長い音声ファイルを待たない。',
    'settings.companion.tts.chunking.enabled': '長い返答を分割',
    'settings.companion.tts.chunking.enabled.help':
      '返答を段落/文に分割し、準備できたものから読み上げます。',
    'settings.companion.tts.chunking.parallel': '現在のチャンク再生中に次のチャンクを合成',
    'settings.companion.tts.chunking.parallel.help':
      'チャンク間の間隔をなくします。より多くの並行 TTS 処理を使います。',
    'settings.companion.tts.chunking.minChars': '最小チャンク長（文字）',
    'settings.companion.tts.chunking.minChars.help':
      '長いチャンクは TTS 処理が少なく大きくなり、短いチャンクは早く始まります。',
    'settings.companion.tts.chunking.highlight': 'チャット内で読み上げ済みチャンクを強調',
    'settings.companion.tts.chunking.highlight.help':
      'チャンクのキュー投入・再生・完了に合わせてメッセージ下に進行バーを表示します。',
    'settings.companion.tts.signIn': 'サブスクリプションに含まれる声を読み込むにはサインインしてください。',
    'settings.tts.model': '音声モデル',
    'settings.tts.model.help': 'サブスクリプションの対象モデルのみ表示されます。',
    'settings.tts.model.none': 'なし',
    'settings.tts.voice': '声',
    'settings.tts.voice.help': 'このモデルで使う声、プリセット、または参照 ID。',
    'settings.tts.voice.default': 'モデル既定',
    'settings.tts.voice.none': '声なし',
    'settings.tts.voice.custom': '{id}（カスタム）',
    'settings.tts.voice.unavailable': '声の一覧を取得できません。',
    'settings.tts.cap.voiceSample': '声のサンプル',
    'settings.tts.cap.streaming': 'ストリーミング',
    'settings.tts.cap.multilingual': '多言語',
    'settings.tts.cap.referenceId': '参照 ID',
    'settings.tts.cap.namedVoices': '名前付きの声',
    'settings.tts.test': '声をテスト',
    'settings.tts.testing': 'テスト中…',
    'settings.tts.test.help': 'このモデルと声で短いサンプルを読み上げます。',
    'settings.tts.testFailed': 'テストを再生できませんでした。',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': '音声サンプル（WAV）',
    'settings.tts.sample.help': '短い WAV クリップからこの声をクローンします（対応モデル）。',
    'settings.tts.sample.attached': 'サンプルを添付済み · {key}',
    'settings.tts.sample.none': 'サンプルは添付されていません。',
    'settings.tts.sample.clear': 'サンプルを削除',
    'settings.tts.sample.transcript': 'サンプルの文字起こし',
    'settings.tts.sample.transcript.help': '任意：クリップの内容。クローンの精度が上がります。',
    'settings.tts.sample.uploading': 'サンプルをアップロード中…',
    'settings.tts.sample.failed': 'サンプルをアップロードできませんでした。',
    'settings.agents.avatar.fallback': '未選択の場合は既定のアバターモデルを使います。',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': '音声',
    'settings.nav.voiceUsage': '音声使用量',
    'settings.voiceUsage.help':
      'このアプリが使用した音声モデル、それがこの端末かクラウドのどちらで動作したか、いくらかかったか。',
    'settings.voiceUsage.title': '音声使用量',
    'settings.voiceUsage.summary.calls': '{count} 回の呼び出し',
    'settings.voiceUsage.summary.cost': '費用',
    'settings.voiceUsage.filter.kind': '種類',
    'settings.voiceUsage.filter.location': '場所',
    'settings.voiceUsage.filter.agent': 'エージェント',
    'settings.voiceUsage.filter.all': 'すべて',
    'settings.voiceUsage.kind.stt': '音声からテキスト',
    'settings.voiceUsage.kind.tts': 'テキストから音声',
    'settings.voiceUsage.location.local': 'この端末',
    'settings.voiceUsage.location.cloud': 'クラウド',
    'settings.voiceUsage.col.time': '時刻',
    'settings.voiceUsage.col.kind': '種類',
    'settings.voiceUsage.col.model': 'モデル',
    'settings.voiceUsage.col.agent': 'エージェント',
    'settings.voiceUsage.col.subscription': 'サブスクリプション',
    'settings.voiceUsage.col.duration': '時間',
    'settings.voiceUsage.col.generation': '生成',
    'settings.voiceUsage.col.playback': '再生',
    'settings.voiceUsage.col.cost': '費用',
    'settings.voiceUsage.col.status': '状態',
    'settings.voiceUsage.empty':
      '音声呼び出しはまだ記録されていません。口述するか、エージェントを起こすか、話させるとここに表示されます。',
    'settings.voiceUsage.clear': '履歴を消去',
    'settings.voiceUsage.clearConfirm': '音声使用量の履歴を消去しますか？',
    'settings.voiceUsage.status.ok': 'OK',
    'settings.voiceUsage.status.error': '失敗',
    'settings.voiceUsage.status.cancelled': 'キャンセル',
    'settings.voiceUsage.status.live': 'ライブ',
    'settings.voiceUsage.unknownAgent': 'エージェントなし',
    'settings.voiceUsage.note':
      'この端末にのみ記録されます。クラウド費用はリージョンが請求した金額です。端末上の呼び出しは無料です。',
    'settings.nav.privacy': 'プライバシー',
    'settings.voice.help': 'エージェントとの話し方：ターン制の音声かライブ通話か、そして新しいメッセージが再生中の音声に何をするか。',
    'settings.voice.mode': '音声モード',
    'settings.voice.mode.help': 'ターン制音声は話した内容を文字起こしし、テキストで応答し、応答を読み上げられます。ライブ通話は継続的な音声接続を保ち、自然に話したり遮ったりできます。',
    'settings.voice.mode.turns': 'ターン制音声（音声認識＋読み上げ）',
    'settings.voice.mode.realtime': 'ライブ音声通話（WebRTC）',
    'settings.voice.interrupt': 'メッセージを送信したとき',
    'settings.voice.interrupt.help': '新しいメッセージを送信したとき、再生中または待機中の音声がどうなるか。',
    'settings.voice.interrupt.skip_current': '現在の応答を停止し、残りは待機させる',
    'settings.voice.interrupt.clear_queue': 'すべて停止（キューを消去）',
    'settings.voice.interrupt.off': '音声を最後まで再生',
    'settings.voice.autoSpeak': 'エージェントの返信を読み上げる',
    'settings.voice.autoSpeak.help': 'チャット入力欄の「自動音声」トグルを共有します。オンの間、返信は届き次第読み上げられ、エージェントには短く読み上げやすい文を求めます。',
    'settings.privacy.pipeline': '音声とチャットのパイプライン',
    'settings.privacy.pipeline.help': '設定された各段階がどこで動くか。「デバイス上」は処理がこのコンピューターから出ないことを意味し、「リージョン」はあなたの ANX ノード、「パブリッククラウド」は第三者プロバイダーです。',
    'settings.privacy.stage.llm': 'チャットモデル（LLM）',
    'settings.privacy.stage.stt': '音声認識（STT）',
    'settings.privacy.stage.tts': '読み上げ（TTS）',
    'settings.privacy.stage.wake': 'ウェイクワード',
    'settings.privacy.stage.unset': '未設定',
    'settings.privacy.where.onDevice': 'デバイス上',
    'settings.privacy.where.region': 'リージョン（プライベート）',
    'settings.privacy.where.publicCloud': 'パブリッククラウド',
    'settings.privacy.where.unknown': '不明',
    'settings.privacy.catalog': 'チャットで利用可能なモデル',
    'settings.privacy.catalog.help': 'サブスクリプションで利用できるモデルのホスティング方法。プライベートとエッジのルートは同じハードウェアを指すことがあります。自分のノードは「プライベート」、他人のものは「エッジ」と表示されます。',
    'settings.privacy.catalog.empty': '利用可能なモデルはまだありません。',
    'settings.privacy.badge.public_cloud': 'パブリッククラウド',
    'settings.privacy.badge.managed_cloud': 'マネージドクラウド',
    'settings.privacy.badge.private_cloud': 'プライベート / セルフホスト',
    'settings.privacy.badge.edge_processing': 'エッジ / デバイス上',
    'settings.privacy.badge.no_logging': 'ログなし',
    'settings.privacy.badge.no_training': '学習なし',
    'settings.privacy.badge.no_moderation': 'モデレーションなし',
    'settings.privacy.badge.uncensored': '無検閲',
    'settings.privacy.badge.self_hosted': 'セルフホスト',
    'settings.privacy.badge.cloud': 'クラウド',
    'settings.privacy.help': '使用するモデルが実際にどこで動くか — パブリッククラウド、プライベートノード、またはこのデバイス — そしてどのパイプライン段階がローカルに留まるか。',
  },

  ko: {
    'settings.nav.general': '일반',
    'settings.nav.notifications': '알림',
    'settings.nav.companion': '컴패니언',
    'settings.nav.agents': '에이전트',
    'settings.nav.wake': '웨이크 워드',
    'settings.nav.localAi': '로컬 AI',
    'settings.nav.integrations': '연동',
    'settings.nav.security': '보안',
    'settings.nav.connection': '연결',
    'settings.nav.developer': '개발자',
    'settings.loading': '불러오는 중…',
    'settings.general.help': '이 앱의 인터페이스 언어를 선택하세요.',
    'settings.autostart.title': '시작 프로그램',
    'settings.autostart.enabled': '로그인할 때 Nexus 시작',
    'settings.autostart.help':
      '로그인할 때 Nexus를 자동으로 열어 앱을 실행하지 않아도 메시지와 승인이 도착하게 합니다.',
    'settings.autostart.unsupported':
      '이 시스템에서는 자동 시작을 사용할 수 없습니다. Nexus를 시작 프로그램에 수동으로 추가하세요.',
    'settings.autostart.info': '수동으로 사용하는 방법',
    'settings.autostart.infoBody':
      'Windows: 설정 → 앱 → 시작 프로그램. macOS: 시스템 설정 → 일반 → 로그인 항목. Linux: 데스크톱 환경의 자동 시작 앱에 Nexus를 추가하세요.',
    'settings.companion.help': '3D 에이전트 컴패니언의 모습과 화면에서 나타나는 위치.',
    'settings.agents.help':
      '단일 에이전트의 아바타, 음성, 웨이크 별칭, 컴패니언 동작을 재정의합니다.',
    'settings.wake.help': '말한 단어로 에이전트를 깨우고 웨이크 시 동작을 선택하세요.',
    'settings.localAi.help': '기기 내 모델, 음성, 오디오 출력 라우팅.',
    'settings.integrations.help': 'Nexus 앱, 신뢰할 수 있는 인증서, LAN 자산 에이전트.',
    'settings.security.help': '일정 시간 입력이 없으면 PIN으로 인터페이스를 잠급니다.',
    'settings.connection.help': '이 데스크톱이 연결하는 리전, 게이트웨이, 포털.',
    'settings.developer.help':
      '워크스페이스, 로컬 명령 스킬, 감사 기록, 채팅 캐시.',

    'settings.notifications.suppressWhenLocked.on':
      '켜짐 — 잠긴 카드는 내용을 표시하지 않음',
    'settings.notifications.suppressWhenLocked.off':
      '꺼짐 — 잠긴 상태에서도 내용을 표시',

    'settings.appLock': '앱 잠금',
    'settings.appLock.help':
      '일정 시간 입력이 없으면 PIN으로 인터페이스를 잠급니다. 잠금은 화면만 가릴 뿐 로그인, 2FA, 보안 작업을 막지 않습니다.',
    'settings.appLock.enable': '입력이 없으면 앱 잠금',
    'settings.appLock.needPin': '(먼저 PIN을 설정하세요)',
    'settings.appLock.timeout': '다음 시간 후 잠금(입력 없음 분)',
    'settings.appLock.minuteOne': '1분',
    'settings.appLock.minutes': '{count}분',
    'settings.appLock.replacePin': 'PIN 변경',
    'settings.appLock.setPin': 'PIN 설정({min}–12자리)',
    'settings.appLock.replacePinAction': 'PIN 변경',
    'settings.appLock.setPinAction': 'PIN 설정',
    'settings.appLock.removePin': 'PIN 제거',
    'settings.appLock.lockNow': '지금 잠금',
    'settings.appLock.armed': '활성 · {minutes}분 후 잠금',
    'settings.appLock.notArmed': '비활성',
    'settings.appLock.recovery':
      'PIN을 잊으셨나요? 로그아웃하거나 사용자를 전환하면 지워집니다.',

    'settings.companion.avatar': '컴패니언 아바타',
    'settings.companion.avatar.help':
      '3D 에이전트 컴패니언의 동작 방식. 아바타는 컴패니언 창에 있는 동안 커서를 따라가며, 포인터가 창을 벗어나면 화면 전체에서 계속 추적합니다.',
    'settings.companion.clickNod': '클릭 시 끄덕임',
    'settings.companion.clickNod.help':
      '— 컴패니언을 클릭하면 끄덕임 제스처를 재생합니다.',
    'settings.companion.clickNodGesture': '클릭 시 끄덕임 제스처',
    'settings.companion.clickNodGesture.help':
      '에이전트 제스처 팩의 클립 id(예: nod, agree).',
    'settings.companion.gazeYaw': '머리 회전 범위 — {deg}°',
    'settings.companion.gazeYaw.help':
      '머리와 목이 커서를 향해 회전하는 정도(10–60°). 커서가 화면을 가로지를 때 추적이 뻣뻣하면 값을 높이세요.',
    'settings.companion.gazePitch': '머리 기울기 범위 — {deg}°',
    'settings.companion.gazePitch.help':
      '머리가 커서를 향해 위/아래로 끄덕이는 정도(8–40°).',
    'settings.companion.placement': '컴패니언 배치',
    'settings.companion.placement.help':
      '새로 열린 컴패니언 창이 나타나는 위치. 창이 들어갈 때까지 밀어 겹침을 피하며, 모니터가 분리되면 기억된 위치를 다시 제한합니다.',
    'settings.companion.placement.mode': '기본 위치',
    'settings.companion.placement.mode.bottomRight': '오른쪽 아래',
    'settings.companion.placement.mode.bottomLeft': '왼쪽 아래',
    'settings.companion.placement.mode.topRight': '오른쪽 위',
    'settings.companion.placement.mode.topLeft': '왼쪽 위',
    'settings.companion.placement.mode.center': '가운데',
    'settings.companion.placement.mode.rightOfMain': '기본 창 오른쪽',
    'settings.companion.placement.mode.rememberLast': '마지막 위치 기억',
    'settings.companion.placement.gap': '가장자리 여백 — {px} px',
    'settings.companion.placement.gap.help': '화면 가장자리에서 유지하는 거리.',
    'settings.companion.placement.rememberPerAgent': '에이전트별로 별도 위치 기억',
    'settings.companion.placement.rememberPerAgent.help':
      '“마지막 위치 기억”과 에이전트별 재정의에서 사용됩니다.',
    'settings.companion.placement.bringMainToFront': '기본 창을 앞으로 가져오기',
    'settings.companion.placement.bringMainToFront.help':
      '컴패니언이 자동으로 열릴 때마다 기본 창을 앞으로 올립니다.',
    'settings.companion.debug': '컴패니언 디버그',
    'settings.companion.debug.help':
      '3D 에이전트 컴패니언용 개발자 화면. 기본적으로 모두 꺼져 있으며, 일반 컴패니언 창은 깔끔하게 유지됩니다.',
    'settings.companion.debug.motionFeed': '모션 피드 패널',
    'settings.companion.debug.motionFeed.help':
      '실시간 동작 피드(소스 / 상태 / Δ / 동작 / 세부 정보).',
    'settings.companion.debug.gestureTest': '제스처 테스터',
    'settings.companion.debug.gestureTest.help':
      '불러온 아무 클립이나 재생하거나 모든 원샷을 실행합니다.',
    'settings.companion.debug.statusMotions': '상태 모션 편집기',
    'settings.companion.debug.statusMotions.help':
      '에이전트가 생각/작성하는 동안 반복 재생되는 클립.',
    'settings.companion.debug.sceneMode': '걸어다닐 수 있는 장면',
    'settings.companion.debug.sceneMode.help':
      '바닥 그리드 + 방 경계로 걷기/접근이 보이게 합니다.',
    'settings.companion.debug.forceHint':
      '컴패니언 창 URL에 ?companionDebug=1을 추가해 이 모두를 강제로 켤 수도 있습니다.',

    'settings.agents': '에이전트',
    'settings.agents.shared': '공유됨',
    'settings.agents.empty':
      '아직 사용할 수 있는 에이전트가 없습니다. 로그인한 뒤 먼저 에이전트를 추가하세요.',
    'settings.agents.avatar': '아바타',
    'settings.agents.avatar.default': '기본(에이전트 자체)',
    'settings.agents.placement': '컴패니언 위치',
    'settings.agents.placement.inherit': '기본 사용({mode})',
    'settings.agents.wakeAliases': '웨이크 별칭',
    'settings.agents.wakeAliases.help':
      '이름 외에 이 에이전트를 깨우는 추가 문구.',
    'settings.agents.ttsModel': '응답 음성 모델',
    'settings.agents.ttsVoice': '응답 음성',
    'settings.agents.tts.inherit': '기본 사용',
    'settings.agents.ttsVoice.default': '기본 음성',
    'settings.agents.ttsVoice.none': '음성 없음',
    'settings.agents.tts.save': '음성 저장',
    'settings.agents.tts.clear': '음성 지우기',
    'settings.agents.tts.effective': '적용: {model} · {voice}',
    'settings.agents.tts.failed': '음성을 저장하지 못했습니다.',
    'settings.agents.openCompanion': '새 메시지에서 이 에이전트의 컴패니언 열기',

    'settings.connection': '연결',
    'settings.connection.region': '리전 노드',
    'settings.connection.gateway': '게이트웨이(선택 — 기본값은 리전)',
    'settings.connection.gateway.placeholder': '리전 노드와 동일',
    'settings.connection.portal': '포털(선택 — 리디렉션용)',
    'settings.connection.portal.placeholder': '리전이 자체 포털을 알릴 수 있음',
    'settings.connection.customCa':
      '사용자 지정 CA(PEM, 로컬/자체 서명 리전 노드용)',
    'settings.connection.save': '연결 저장',
    'settings.connection.saving': '저장 중…',
    'settings.connection.saved': '저장됨',
    'settings.connection.runner': '로컬 GPU 러너(BYOK)',
    'settings.connection.runner.help':
      '이 컴퓨터의 로컬 모델 서버를 에이전트에 노출합니다. 러너는 리전에 BYOK edge_gpu_sidecar 공급자로 등록된 루프백 TLS 프록시를 제공하므로, 에이전트가 클라우드 토큰을 구매하지 않고도 자체 GPU를 사용할 수 있습니다.',
    'settings.connection.runner.enabled': '로그인한 동안 로컬 러너 실행',
    'settings.connection.runner.name': '모델 선택기의 라벨',
    'settings.connection.runner.upstream': '업스트림 로컬 서버(OpenAI 호환)',
    'settings.connection.runner.scope': '범위',
    'settings.connection.runner.scope.user': 'user(비공개)',
    'settings.connection.runner.scope.org': 'org(멤버와 공유)',
    'settings.connection.runner.notRunning': '실행 중이 아님',
    'settings.connection.runner.registered': '등록됨',
    'settings.connection.runner.registeredWith': '등록됨 · {id}',
    'settings.connection.runner.notRegistered': '등록되지 않음',
    'settings.connection.runner.cert':
      '루프백 인증서 {fingerprint}… · 만료 {expires}',
    'settings.connection.runner.register': '리전에 등록',
    'settings.connection.runner.stop': '중지',
    'settings.connection.runner.failed': '등록 실패',

    'settings.integrations.nexusApps': 'Nexus 앱',
    'settings.integrations.certificates': '신뢰할 수 있는 인증서',
    'settings.integrations.lanAgents': 'LAN 자산 에이전트',
    'settings.integrations.lanAgents.help':
      '자산 노드는 mDNS(_anx._tcp)를 통해 로컬 네트워크에 자신을 알립니다. 활성화하면 데스크톱은 리전을 경유하는 대신 내 자산 에이전트로 가는 직접 LAN/인트라넷 경로를 우선합니다. 다른 리전의 피어는 절대 신뢰하지 않습니다.',
    'settings.integrations.lanAgents.prefer': '내 자산 에이전트로 가는 로컬 경로 우선',
    'settings.integrations.lanAgents.hostsRooms': '룸 호스팅',
    'settings.integrations.lanAgents.none':
      '이 네트워크에서 일치하는 자산 에이전트를 찾지 못했습니다.',
    'settings.integrations.lanAgents.scan': '지금 검색',
    'settings.integrations.lanAgents.scanning': '검색 중…',
    'settings.integrations.lanAgents.region': '리전 {region}',
    'settings.integrations.lanAgents.regionForeign':
      '리전 {region} · 외부 {count}개 무시됨',

    'settings.localAi.models': '로컬 모델',
    'settings.localAi.speech': '로컬 음성 모델',
    'settings.localAi.audio': '오디오 장치',

    'settings.workspaces': '에이전트 워크스페이스',
    'settings.workspaces.help':
      '에이전트가 읽거나 쓸 수 있는 디렉터리. 메인 프로세스에서 적용되며, 이 루트 밖의 경로(심볼릭 링크 이탈 포함)는 거부됩니다.',
    'settings.workspaces.remove': '제거',
    'settings.workspaces.empty': '아직 워크스페이스가 없습니다.',
    'settings.workspaces.add': '추가',
    'settings.commands': '로컬 명령 스킬',
    'settings.commands.help':
      '에이전트가 실행할 수 있는 OS별 명령으로, 클라이언트 도구로 노출됩니다. CPU + GPU 부하 스킬은 기본 제공됩니다(읽기 전용).',

    // Companion wake/size/default-VRM + TTS voice picker (Phase 3).
    'settings.companion.wake': '호출과 자동 표시',
    'settings.companion.wake.help': '컴패니언이 스스로 열리는 시점. 설정은 동작이 있는 곳에 있습니다. 호출 단어는 음성 트리거를, 알림은 새 메시지 동작을 결정합니다.',
    'settings.companion.wake.onWake': '호출 단어',
    'settings.companion.wake.onWake.help': '어떤 문구가 어떤 에이전트를 깨우는지.',
    'settings.companion.wake.openWake': '호출 단어 설정',
    'settings.companion.wake.onMessage': '새 메시지 수신 시',
    'settings.companion.wake.onMessage.help': '채팅이 백그라운드일 때 그 에이전트가 메시지를 보내면 컴패니언을 표시할지 여부.',
    'settings.companion.wake.openNotifications': '알림 설정',
    'settings.companion.camera':
      "카메라 프레이밍",
    'settings.companion.camera.help':
      "컴패니언이 화면에 어떻게 담기는지: 얼굴 클로즈업, 머리와 어깨, 전신 또는 직접 지정한 카메라 값.",
    'settings.companion.camera.face':
      "얼굴 클로즈업",
    'settings.companion.camera.bust':
      "머리와 어깨",
    'settings.companion.camera.fullBody':
      "전신",
    'settings.companion.camera.custom':
      "사용자 지정",
    'settings.companion.camera.distance':
      "거리 ({m} m)",
    'settings.companion.camera.distance.help':
      "카메라가 아바타에서 얼마나 떨어져 있는지.",
    'settings.companion.camera.height':
      "높이 ({m} m)",
    'settings.companion.camera.height.help':
      "카메라가 바닥에서 얼마나 높은지.",
    'settings.companion.camera.pitch':
      "아래로 기울기 ({deg}°)",
    'settings.companion.camera.pitch.help':
      "카메라가 아바타를 내려다보는 정도.",
    'settings.companion.camera.fov':
      "시야각 ({deg}°)",
    'settings.companion.camera.fov.help':
      "수직 렌즈 각도 — 넓을수록 방을 더 많이 담습니다.",
    'settings.companion.defaultVrm': '기본 아바타 모델',
    'settings.companion.defaultVrm.help': '자체 모델이 없는 모든 에이전트를 렌더링하는 VRM 모델.',
    'settings.companion.defaultVrm.none': '없음(에이전트 자체 사용)',
    'settings.companion.defaultVrm.empty': '로컬 아바타 모델이 아직 없습니다.',
    'settings.companion.defaultVrm.openLibrary': '아바타 관리',
    'settings.companion.size': '컴패니언 창 크기',
    'settings.companion.size.help': '새로 여는 컴패니언 창의 크기. 다음에 열 때 적용됩니다.',
    'settings.companion.size.compact': '컴팩트',
    'settings.companion.size.standard': '표준',
    'settings.companion.size.large': '크게',
    'settings.companion.size.custom': '사용자 지정…',
    'settings.companion.size.width': '너비(px)',
    'settings.companion.size.height': '높이(px)',
    'settings.companion.size.preview': '{w} × {h} px로 열립니다.',
    'settings.companion.tts': '응답 음성(앱 기본)',
    'settings.companion.tts.help': '자체 음성이 없는 모든 에이전트가 사용하는 텍스트 음성 변환 모델과 음성.',
    'settings.companion.tts.enabled': '기본 음성으로 응답 읽기',
    'settings.companion.tts.enabled.help': '— 에이전트에 자체 음성이 없으면 아래 모델과 음성을 사용합니다.',
    'settings.companion.tts.chunking': '음성 분할',
    'settings.companion.tts.chunking.help':
      '긴 응답을 스트리밍되는 동안 청크로 읽어, 전체 응답과 하나의 긴 오디오 파일을 기다리지 않습니다.',
    'settings.companion.tts.chunking.enabled': '긴 응답 분할',
    'settings.companion.tts.chunking.enabled.help':
      '응답을 문단/문장으로 나누고 준비되는 즉시 읽습니다.',
    'settings.companion.tts.chunking.parallel': '현재 청크가 재생되는 동안 다음 청크 합성',
    'settings.companion.tts.chunking.parallel.help':
      '청크 사이의 간격을 없앱니다. 더 많은 동시 TTS 작업을 사용합니다.',
    'settings.companion.tts.chunking.minChars': '최소 청크 길이(문자)',
    'settings.companion.tts.chunking.minChars.help':
      '긴 청크는 더 적고 큰 TTS 작업을 의미하며, 짧은 청크는 더 빨리 시작합니다.',
    'settings.companion.tts.chunking.highlight': '채팅에서 읽은 청크 강조',
    'settings.companion.tts.chunking.highlight.help':
      '청크가 대기·재생·완료되는 동안 메시지 아래에 진행 표시줄을 보여 줍니다.',
    'settings.companion.tts.signIn': '구독에 포함된 음성을 불러오려면 로그인하세요.',
    'settings.tts.model': '음성 모델',
    'settings.tts.model.help': '구독에 포함된 모델만 표시됩니다.',
    'settings.tts.model.none': '없음',
    'settings.tts.voice': '음성',
    'settings.tts.voice.help': '이 모델에 사용할 음성, 프리셋 또는 참조 ID.',
    'settings.tts.voice.default': '모델 기본',
    'settings.tts.voice.none': '음성 없음',
    'settings.tts.voice.custom': '{id}(사용자 지정)',
    'settings.tts.voice.unavailable': '음성 목록을 사용할 수 없습니다.',
    'settings.tts.cap.voiceSample': '음성 샘플',
    'settings.tts.cap.streaming': '스트리밍',
    'settings.tts.cap.multilingual': '다국어',
    'settings.tts.cap.referenceId': '참조 ID',
    'settings.tts.cap.namedVoices': '이름 있는 음성',
    'settings.tts.test': '음성 테스트',
    'settings.tts.testing': '테스트 중…',
    'settings.tts.test.help': '이 모델과 음성으로 짧은 샘플을 읽습니다.',
    'settings.tts.testFailed': '테스트를 재생할 수 없습니다.',

    // Voice-clone sample (Phase 3b).
    'settings.tts.sample': '음성 샘플(WAV)',
    'settings.tts.sample.help': '짧은 WAV 클립으로 이 음성을 복제합니다(지원 모델).',
    'settings.tts.sample.attached': '샘플 첨부됨 · {key}',
    'settings.tts.sample.none': '첨부된 샘플이 없습니다.',
    'settings.tts.sample.clear': '샘플 제거',
    'settings.tts.sample.transcript': '샘플 텍스트',
    'settings.tts.sample.transcript.help': '선택 사항: 클립의 내용. 복제 품질을 높입니다.',
    'settings.tts.sample.uploading': '샘플 업로드 중…',
    'settings.tts.sample.failed': '샘플을 업로드할 수 없습니다.',
    'settings.agents.avatar.fallback': '선택하지 않으면 기본 아바타 모델을 사용합니다.',

    // Voice modes + privacy (added with the voice/privacy sections).
    'settings.nav.voice': '음성',
    'settings.nav.voiceUsage': '음성 사용량',
    'settings.voiceUsage.help':
      '이 앱이 사용한 음성 모델, 해당 모델이 이 기기에서 실행되었는지 클라우드에서 실행되었는지, 비용은 얼마인지 보여 줍니다.',
    'settings.voiceUsage.title': '음성 사용량',
    'settings.voiceUsage.summary.calls': '{count}회 호출',
    'settings.voiceUsage.summary.cost': '비용',
    'settings.voiceUsage.filter.kind': '유형',
    'settings.voiceUsage.filter.location': '위치',
    'settings.voiceUsage.filter.agent': '에이전트',
    'settings.voiceUsage.filter.all': '전체',
    'settings.voiceUsage.kind.stt': '음성-텍스트',
    'settings.voiceUsage.kind.tts': '텍스트-음성',
    'settings.voiceUsage.location.local': '이 기기',
    'settings.voiceUsage.location.cloud': '클라우드',
    'settings.voiceUsage.col.time': '시간',
    'settings.voiceUsage.col.kind': '유형',
    'settings.voiceUsage.col.model': '모델',
    'settings.voiceUsage.col.agent': '에이전트',
    'settings.voiceUsage.col.subscription': '구독',
    'settings.voiceUsage.col.duration': '기간',
    'settings.voiceUsage.col.generation': '생성',
    'settings.voiceUsage.col.playback': '재생',
    'settings.voiceUsage.col.cost': '비용',
    'settings.voiceUsage.col.status': '상태',
    'settings.voiceUsage.empty':
      '아직 기록된 음성 호출이 없습니다. 받아쓰기, 에이전트 깨우기 또는 말하기를 하면 여기에 표시됩니다.',
    'settings.voiceUsage.clear': '기록 지우기',
    'settings.voiceUsage.clearConfirm': '음성 사용 기록을 지울까요?',
    'settings.voiceUsage.status.ok': '정상',
    'settings.voiceUsage.status.error': '실패',
    'settings.voiceUsage.status.cancelled': '취소됨',
    'settings.voiceUsage.status.live': '라이브',
    'settings.voiceUsage.unknownAgent': '에이전트 없음',
    'settings.voiceUsage.note':
      '이 기기에만 기록됩니다. 클라우드 비용은 리전에서 청구한 금액이며, 기기 내 호출은 무료입니다.',
    'settings.nav.privacy': '개인정보 보호',
    'settings.voice.help': '에이전트와 대화하는 방식: 차례별 음성 또는 실시간 통화, 그리고 새 메시지가 재생 중인 음성에 미치는 영향.',
    'settings.voice.mode': '음성 모드',
    'settings.voice.mode.help': '차례별 음성은 말한 내용을 받아쓰고 텍스트로 응답하며 답변을 소리 내어 읽을 수 있습니다. 실시간 통화는 지속적인 오디오 연결을 유지해 자연스럽게 말하고 끼어들 수 있습니다.',
    'settings.voice.mode.turns': '차례별 음성(음성-텍스트 + 텍스트-음성)',
    'settings.voice.mode.realtime': '실시간 음성 통화(WebRTC)',
    'settings.voice.interrupt': '메시지를 보낼 때',
    'settings.voice.interrupt.help': '새 메시지를 보낼 때 아직 재생 중이거나 대기 중인 음성이 어떻게 되는지.',
    'settings.voice.interrupt.skip_current': '현재 응답을 중지하고 나머지는 대기열에 유지',
    'settings.voice.interrupt.clear_queue': '모두 중지(대기열 비우기)',
    'settings.voice.interrupt.off': '음성이 끝까지 재생되도록 둠',
    'settings.voice.autoSpeak': '에이전트 답변을 소리 내어 읽기',
    'settings.voice.autoSpeak.help': '채팅 입력창의 「자동 음성」 토글을 공유합니다. 켜져 있으면 답변이 도착하는 대로 읽어 주고 에이전트에게 짧고 말하기 쉬운 문장을 요청합니다.',
    'settings.privacy.pipeline': '음성 및 채팅 파이프라인',
    'settings.privacy.pipeline.help': '구성된 각 단계가 어디에서 실행되는지. 「기기에서」는 작업이 이 컴퓨터를 떠나지 않음을, 「리전」은 사용자의 ANX 노드를, 「퍼블릭 클라우드」는 제3자 제공자를 뜻합니다.',
    'settings.privacy.stage.llm': '채팅 모델(LLM)',
    'settings.privacy.stage.stt': '음성-텍스트(STT)',
    'settings.privacy.stage.tts': '텍스트-음성(TTS)',
    'settings.privacy.stage.wake': '호출어',
    'settings.privacy.stage.unset': '구성되지 않음',
    'settings.privacy.where.onDevice': '기기에서',
    'settings.privacy.where.region': '리전(프라이빗)',
    'settings.privacy.where.publicCloud': '퍼블릭 클라우드',
    'settings.privacy.where.unknown': '알 수 없음',
    'settings.privacy.catalog': '채팅에서 사용 가능한 모델',
    'settings.privacy.catalog.help': '구독으로 사용할 수 있는 모델이 어떻게 호스팅되는지. 프라이빗 및 엣지 라우트는 같은 하드웨어를 가리킬 수 있으며, 본인 노드는 「프라이빗」, 다른 사람의 것은 「엣지」로 표시됩니다.',
    'settings.privacy.catalog.empty': '아직 사용 가능한 모델이 없습니다.',
    'settings.privacy.badge.public_cloud': '퍼블릭 클라우드',
    'settings.privacy.badge.managed_cloud': '관리형 클라우드',
    'settings.privacy.badge.private_cloud': '프라이빗 / 자체 호스팅',
    'settings.privacy.badge.edge_processing': '엣지 / 기기에서',
    'settings.privacy.badge.no_logging': '로깅 없음',
    'settings.privacy.badge.no_training': '학습 없음',
    'settings.privacy.badge.no_moderation': '검열 없음',
    'settings.privacy.badge.uncensored': '검열 없음',
    'settings.privacy.badge.self_hosted': '자체 호스팅',
    'settings.privacy.badge.cloud': '클라우드',
    'settings.privacy.help': '사용하는 모델이 실제로 어디에서 실행되는지(퍼블릭 클라우드, 프라이빗 노드 또는 이 기기), 그리고 어떤 파이프라인 단계가 로컬에 남는지.',
  },
};
