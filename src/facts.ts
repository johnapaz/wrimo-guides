// Shared facts for public pages. The guides import nothing from the application, so they can live and build in
// their own repository. Every value below is a checked copy: the application repository's
// scripts/check-public-facts.mjs fails when app source no longer matches it.

export const product = {name: 'WriMo', appUrl: 'https://wrimo.app'} as const;

// Status text the browser app shows. Checked against src/renderer.ts and web/entry.ts.
export const status = {
  pending: 'Pending edits…',
  saved: 'Saved locally',
  saveFailed: 'Save failed — retry Save now',
  pendingNotBackedUp: 'Pending edits · GitHub backup does not include these edits',
  backedUp: 'Backed up to GitHub',
  backedUpEarlier: 'Saved locally · last GitHub backup',
  notBackedUp: 'Saved locally · not backed up to GitHub',
  backupFailed: 'Saved locally · backup failed — retry Back up to GitHub',
} as const;

// Control labels. Checked against src/index.html, scripts/build-web.mjs, web/entry.ts and web/first-backup-ui.ts.
// newProject, openLocal and localProjects are no longer shown in the browser app and no page uses them; they stay
// until the application repository's check stops requiring them.
export const ui = {
  startWriting: 'Just start writing',
  existingProject: 'Already have a project?',
  newBlankProject: 'New Project',
  createProject: 'Create Project',
  nameProject: 'Name Project',
  rename: 'Rename',
  saveName: 'Save name',
  beforeSignIn: 'Started before sign-in',
  copyAndOpen: 'Copy and open',
  signOutForOriginals: 'Sign out to open the originals',
  connectOrRecover: 'Restore a Project',
  fromSavedFile: 'From a saved file',
  fromGitHub: 'From GitHub',
  projectOptions: 'Create a Project with options',
  onThisDevice: 'On this device',
  recoverFile: 'Choose a file',
  createAndBackUp: 'Create and back up',
  useExistingRepository: 'Use an existing repository',
  account: 'Account',
  newProject: 'New project',
  newChapter: '+ New chapter',
  saveNow: 'Save now',
  backUp: 'Back up to GitHub',
  openLocal: 'Open local project',
  recover: 'Recover from GitHub',
  signIn: 'Sign in with GitHub',
  tryGitHubAgain: 'Try GitHub again',
  exportState: 'Export current state (no history)',
  localProjects: 'Local projects',
} as const;

// Labels for Notes, Context, Search, backup files, Import, Publication and Settings (0.1.2.2 and 0.1.3). Each is checked
// against the file the application repository's check names for it.
export const feature = {
  quickNote: '+ Note',
  notes: 'Notes',
  notesHome: 'Notes home',
  recentNotes: 'Recent notes',
  allNotes: 'All Notes',
  noProject: 'No project',
  compost: 'Compost',
  reactivate: 'Reactivate',
  moveToTrash: 'Move to Trash',
  restoreNote: 'Restore',
  destroyNote: 'Destroy…',
  context: 'Context',
  outline: 'Outline',
  goTo: 'Go to',
  returnToWriting: 'Return to writing',
  search: 'Search',
  searchEverywhere: 'Search everywhere',
  exactMatch: 'Exact match only',
  openInContext: 'Open in Context',
  openInWriting: 'Open in writing',
  rememberChoice: 'Remember my choice',
  goToInWriting: 'Go to in writing',
  backUpToFile: 'Back up to a file',
  makeBackupFile: 'Make backup file',
  includeTrash: 'Include Trash',
  chooseBackupFile: 'Choose a backup file',
  earlierRestores: 'Earlier restores',
  reviewUndo: 'Review Undo',
  importWriting: 'Import writing',
  chooseImportFile: 'Choose writing file (TXT or DOCX, up to 10 MB)', reviewImport: 'Review structure and changes',
  keepAsOneDocument: 'Keep as one document',
  publication: 'Publication',
  preview: 'Preview',
  saveNamedPublication: 'Save as a named Publication',
  switchToDocx: 'Switch to DOCX',
  settings: 'Settings',
  moreFormatting: 'More formatting',
  allSettings: 'All settings',
  savePreset: 'Save current settings as a preset…',
  saveSettingsFile: 'Save a settings file',
  openSettingsFile: 'Open a settings file',
  applyTicked: 'Apply ticked items',
  resetAll: 'Reset all settings…',
  onThisDeviceOnly: 'On this device only',
  yourDefault: 'Your default in this browser',
} as const;

// GitHub sign-in renews itself while you keep using WriMo; it ends after this many months
// without use. Checked against web/github-session.ts (GitHub's documented refresh-token lifetime).
export const signInIdleMonths = 6;

// Autosave interval in milliseconds. Checked against src/renderer.ts.
export const autosaveMs = 500;

// Largest backup in bytes. Checked against MAX_BACKUP_BYTES in web/backup-format.ts.
export const backupLimitBytes = 5_000_000;
export const backupLimitLabel = `${backupLimitBytes / 1_000_000} MB`;
// Largest backup file WriMo makes or reads (Back up to a file). Checked against MAX_BACKUP_FILE_BYTES in the app.
export const backupFileLimitBytes = 10_000_000;
export const backupFileLimitLabel = `${backupFileLimitBytes / 1_000_000} MB`;

// Usage event names, in app order. Checked against the keys of usageRules in src/usage.ts.
export const usageEvents = [
  'page_view', 'cta_click', 'faq_open', 'splash_interaction',
  'marketing_intro', 'marketing_press', 'marketing_effect', 'marketing_celebration',
  'marketing_signup', 'marketing_beta_interest', 'marketing_dialog', 'marketing_phrase', 'early_access_submit', 'auth_state', 'sign_in_start', 'sign_in_return', 'sign_out',
  'project_create', 'project_open', 'project_close', 'project_rename', 'welcome_route', 'writing_resume', 'backup_destination',
  'backup_space', 'chapter_create', 'chapter_select', 'chapter_rename', 'outline_jump', 'format_use', 'sidebar_toggle',
  'sidebar_resize', 'focus_toggle', 'account_toggle', 'tools_toggle', 'zoom_change', 'appearance_change', 'skin_change',
  'protection_details', 'save_request', 'local_save', 'backup', 'recovery', 'writing_import', 'project_export', 'writing_activity',
] as const;
