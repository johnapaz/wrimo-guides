import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guide: [
    'getting-started',
    'whats-new-0-1-3',
    {type: 'category', label: 'Write', collapsed: false, items: ['projects', 'chapters', 'notes', 'context-and-search', 'settings']},
    {type: 'category', label: 'Keep it safe', collapsed: false, items: ['saving-and-backup', 'backup-files', 'recovery']},
    {type: 'category', label: 'Bring writing in and out', collapsed: false, items: ['import', 'publication', 'export']},
    {type: 'category', label: 'Help', collapsed: false, items: ['troubleshooting', 'privacy-and-ownership', 'limitations']},
    {type: 'category', label: 'Earlier releases', items: ['whats-new-0-1-1']},
    {type: 'category', label: 'For developers', items: ['developers/file-format']},
  ],
};

export default sidebars;
