import './styles.css';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  FluentProvider,
  webLightTheme,
  Input,
  Dropdown,
  Option,
  Combobox,
  SearchBox,
  Badge,
  Button,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  OverlayDrawer,
  DrawerHeader,
  DrawerHeaderTitle,
  DrawerBody,
  Checkbox,
  Textarea,
  Tooltip,
  Switch,
  Field,
  Divider,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbButton,
  BreadcrumbDivider,
  Avatar,
  TabList,
  Tab,
  MenuDivider,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogContent,
  DialogActions,
} from '@fluentui/react-components';
import htm from 'htm';

const html = htm.bind(React.createElement);

// ---------- Inline SVG icons ----------
const AddIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M8.5 2.5a.5.5 0 0 0-1 0v5h-5a.5.5 0 0 0 0 1h5v5a.5.5 0 0 0 1 0v-5h5a.5.5 0 0 0 0-1h-5v-5z"/>
  </svg>
`;
const DismissIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M2.22 2.22a.75.75 0 0 1 1.06 0L8 6.94l4.72-4.72a.75.75 0 1 1 1.06 1.06L9.06 8l4.72 4.72a.75.75 0 1 1-1.06 1.06L8 9.06l-4.72 4.72a.75.75 0 1 1-1.06-1.06L6.94 8 2.22 3.28a.75.75 0 0 1 0-1.06z"/>
  </svg>
`;
const ColumnsIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h9A1.5 1.5 0 0 1 14 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12.5v-9zM3 3.5V12.5a.5.5 0 0 0 .5.5H6V3H3.5a.5.5 0 0 0-.5.5zM7 3v10h2V3H7zm3 0v10h2.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5H10z"/>
  </svg>
`;
const SettingsIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M9.4 1.5c.3 0 .56.2.63.49l.3 1.28c.42.16.8.38 1.16.65l1.25-.4a.65.65 0 0 1 .76.29l.9 1.56c.15.26.1.58-.12.78l-.98.88c.04.22.06.45.06.68s-.02.46-.06.68l.98.88c.22.2.27.52.12.78l-.9 1.56a.65.65 0 0 1-.76.29l-1.25-.4c-.36.27-.74.49-1.16.65l-.3 1.28a.65.65 0 0 1-.63.49H7.6a.65.65 0 0 1-.63-.49l-.3-1.28a4.6 4.6 0 0 1-1.16-.65l-1.25.4a.65.65 0 0 1-.76-.29l-.9-1.56a.65.65 0 0 1 .12-.78l.98-.88A4.7 4.7 0 0 1 3.72 8c0-.23.02-.46.06-.68l-.98-.88a.65.65 0 0 1-.12-.78l.9-1.56a.65.65 0 0 1 .76-.29l1.25.4c.36-.27.74-.49 1.16-.65l.3-1.28a.65.65 0 0 1 .63-.49h1.8zM8 5.75A2.25 2.25 0 1 0 8 10.25 2.25 2.25 0 0 0 8 5.75z"/>
  </svg>
`;
const GripIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
    <circle cx="6" cy="3" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="6" cy="13" r="1"/>
    <circle cx="10" cy="3" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="10" cy="13" r="1"/>
  </svg>
`;
const ChevronUpIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M3.47 10.03a.75.75 0 0 0 1.06 0L8 6.56l3.47 3.47a.75.75 0 1 0 1.06-1.06l-4-4a.75.75 0 0 0-1.06 0l-4 4a.75.75 0 0 0 0 1.06z"/>
  </svg>
`;
const ChevronDownIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M3.47 5.97a.75.75 0 0 1 1.06 0L8 9.44l3.47-3.47a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 0 1 0-1.06z"/>
  </svg>
`;
const SortUpIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M8 3.75a.75.75 0 0 1 .53.22l4 4a.75.75 0 1 1-1.06 1.06L8 5.56 4.53 9.03a.75.75 0 0 1-1.06-1.06l4-4A.75.75 0 0 1 8 3.75z"/>
  </svg>
`;
const SortDownIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M8 12.25a.75.75 0 0 1-.53-.22l-4-4a.75.75 0 1 1 1.06-1.06L8 10.44l3.47-3.47a.75.75 0 0 1 1.06 1.06l-4 4a.75.75 0 0 1-.53.22z"/>
  </svg>
`;
const SortIdleIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M8 2.5a.75.75 0 0 1 .53.22l2.5 2.5a.75.75 0 1 1-1.06 1.06L8 4.31 6.03 6.28a.75.75 0 0 1-1.06-1.06l2.5-2.5A.75.75 0 0 1 8 2.5zm0 11a.75.75 0 0 1-.53-.22l-2.5-2.5a.75.75 0 1 1 1.06-1.06L8 11.69l1.97-1.97a.75.75 0 0 1 1.06 1.06l-2.5 2.5a.75.75 0 0 1-.53.22z"/>
  </svg>
`;
const BackIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M10.53 3.47a.75.75 0 0 1 0 1.06L6.06 9h7.19a.75.75 0 0 1 0 1.5H6.06l4.47 4.47a.75.75 0 1 1-1.06 1.06l-5.75-5.75a.75.75 0 0 1 0-1.06l5.75-5.75a.75.75 0 0 1 1.06 0z" transform="translate(0 -1)"/>
  </svg>
`;
const TrashIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M6.5 1.5a.5.5 0 0 0-.5.5V3H3a.75.75 0 0 0 0 1.5h.5l.61 8.18A1.75 1.75 0 0 0 5.85 14.5h4.3a1.75 1.75 0 0 0 1.74-1.82L12.5 4.5H13A.75.75 0 0 0 13 3h-3v-1a.5.5 0 0 0-.5-.5h-3zM7 3V2h2v1H7zm-1.51 1.5h5.02l-.6 8.07a.25.25 0 0 1-.25.23h-3.32a.25.25 0 0 1-.25-.23L5.49 4.5z"/>
  </svg>
`;
const CheckmarkIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06L6.25 10.69l6.47-6.47a.75.75 0 0 1 1.06 0z"/>
  </svg>
`;
const BlockIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM3 8a5 5 0 0 1 8.06-3.94L4.06 11.06A4.97 4.97 0 0 1 3 8zm9.94 3.94a5 5 0 0 1-7-7l7 7z"/>
  </svg>
`;
// Tier requirements icons — small, monochrome glyphs designed to live next to
// short labels in the requirements table. Each is sized 14×14 by default and
// inherits `currentColor` so the surrounding text controls the tint.
const LightbulbIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M5.5 10.5a3.5 3.5 0 1 1 5 0c-.4.4-.7.95-.85 1.5h-3.3c-.15-.55-.45-1.1-.85-1.5z" stroke-linejoin="round"/>
    <path d="M6.75 13.25h2.5M7.25 14.5h1.5" stroke-linecap="round"/>
  </svg>
`;
const TrophyIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M5 2.5h6v3a3 3 0 1 1-6 0v-3z" stroke-linejoin="round"/>
    <path d="M5 3.5H3.25A.75.75 0 0 0 2.5 4.25V5a2 2 0 0 0 2 2M11 3.5h1.75a.75.75 0 0 1 .75.75V5a2 2 0 0 1-2 2" stroke-linecap="round"/>
    <path d="M8 8.5v3M5.5 13.5h5" stroke-linecap="round"/>
  </svg>
`;
const ClipboardIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <rect x="3.5" y="3" width="9" height="11" rx="1.25"/>
    <path d="M6 2.5h4v2H6z" fill="currentColor" stroke="none"/>
    <path d="M6 8h4M6 10.5h4" stroke-linecap="round"/>
  </svg>
`;
const LinkIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M9.25 6.75a2.25 2.25 0 0 1 0 3.18l-2 2a2.25 2.25 0 1 1-3.18-3.18l1-1" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6.75 9.25a2.25 2.25 0 0 1 0-3.18l2-2a2.25 2.25 0 1 1 3.18 3.18l-1 1" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;
const EyeIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M1.5 8S3.9 3.75 8 3.75 14.5 8 14.5 8 12.1 12.25 8 12.25 1.5 8 1.5 8z" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="8" cy="8" r="2"/>
  </svg>
`;
const EyeOffIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M6.3 6.3A2 2 0 0 0 8 10a2 2 0 0 0 1.7-1M4 4.4C2.5 5.4 1.5 8 1.5 8s2.4 4.25 6.5 4.25c1.05 0 1.98-.28 2.77-.7M12.4 11.1C13.7 10.1 14.5 8 14.5 8s-2.4-4.25-6.5-4.25c-.6 0-1.16.09-1.68.24" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2.5 2.5l11 11" stroke-linecap="round"/>
  </svg>
`;
const UsersIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <circle cx="6" cy="6" r="2.25"/>
    <path d="M2 13c.6-1.7 2.2-2.75 4-2.75S9.4 11.3 10 13" stroke-linecap="round"/>
    <circle cx="11" cy="6.75" r="1.75"/>
    <path d="M10 11c1.5 0 2.7.7 3.4 1.85" stroke-linecap="round"/>
  </svg>
`;
// Left nav glyphs — Badge Management (medal) and Tier Manager (stacked
// layers), plus a matched chevron pair used by the collapse toggle.
const MedalIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <circle cx="8" cy="6.5" r="4"/>
    <path d="M5.7 9.8 4.5 14.5 8 12.5l3.5 2-1.2-4.7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;
const LayersIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <path d="M8 1.75 14 5.2 8 8.65 2 5.2 8 1.75z" stroke-linejoin="round"/>
    <path d="M2 8.4 8 11.85l6-3.45M2 11.6 8 15.05l6-3.45" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>
`;
const ChevronLeftIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M10.03 3.47a.75.75 0 0 1 0 1.06L6.56 8l3.47 3.47a.75.75 0 1 1-1.06 1.06l-4-4a.75.75 0 0 1 0-1.06l4-4a.75.75 0 0 1 1.06 0z"/>
  </svg>
`;
const ChevronRightIcon = () => html`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true">
    <path d="M5.97 3.47a.75.75 0 0 1 1.06 0l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 1 1-1.06-1.06L9.44 8 5.97 4.53a.75.75 0 0 1 0-1.06z"/>
  </svg>
`;

// ---------- 50 unique badges ----------
const ALL_BADGES = [
  { id: 'honor_roll',       label: 'Honor Roll',       appearance: 'filled',  color: 'brand',       shape: 'rounded'  },
  { id: 'deans_list',       label: "Dean's List",      appearance: 'filled',  color: 'success',     shape: 'rounded'  },
  { id: 'perfect_attend',   label: 'Perfect Attend.',  appearance: 'filled',  color: 'important',   shape: 'rounded'  },
  { id: 'new_student',      label: 'New Student',      appearance: 'tint',    color: 'brand',       shape: 'rounded'  },
  { id: 'alumni',           label: 'Alumni',           appearance: 'tint',    color: 'subtle',      shape: 'rounded'  },
  { id: 'board_member',     label: 'Board Member',     appearance: 'outline', color: 'brand',       shape: 'rounded'  },
  { id: 'captain',          label: 'Captain',          appearance: 'filled',  color: 'warning',     shape: 'rounded'  },
  { id: 'tutor',            label: 'Tutor',            appearance: 'tint',    color: 'informative', shape: 'rounded'  },
  { id: 'mentor',           label: 'Mentor',           appearance: 'filled',  color: 'informative', shape: 'rounded'  },
  { id: 'volunteer',        label: 'Volunteer',        appearance: 'tint',    color: 'success',     shape: 'rounded'  },
  { id: 'leadership',       label: 'Leadership',       appearance: 'filled',  color: 'severe',      shape: 'rounded'  },
  { id: 'stem_club',        label: 'STEM Club',        appearance: 'filled',  color: 'brand',       shape: 'square'   },
  { id: 'debate_team',      label: 'Debate Team',      appearance: 'outline', color: 'severe',      shape: 'square'   },
  { id: 'chess_club',       label: 'Chess Club',       appearance: 'tint',    color: 'subtle',      shape: 'square'   },
  { id: 'robotics',         label: 'Robotics',         appearance: 'filled',  color: 'informative', shape: 'square'   },
  { id: 'math_olympiad',    label: 'Math Olympiad',    appearance: 'filled',  color: 'danger',      shape: 'square'   },
  { id: 'science_fair',     label: 'Science Fair',     appearance: 'outline', color: 'success',     shape: 'square'   },
  { id: 'art_award',        label: 'Art Award',        appearance: 'filled',  color: 'warning',     shape: 'square'   },
  { id: 'music_honors',     label: 'Music Honors',     appearance: 'tint',    color: 'important',   shape: 'square'   },
  { id: 'drama_club',       label: 'Drama Club',       appearance: 'outline', color: 'danger',      shape: 'square'   },
  { id: 'sports_mvp',       label: 'Sports MVP',       appearance: 'filled',  color: 'warning',     shape: 'circular' },
  { id: 'all_star',         label: 'All-Star',         appearance: 'filled',  color: 'important',   shape: 'circular' },
  { id: 'scholar',          label: 'Scholar',          appearance: 'tint',    color: 'brand',       shape: 'circular' },
  { id: 'ambassador',       label: 'Ambassador',       appearance: 'outline', color: 'informative', shape: 'circular' },
  { id: 'tech_lead',        label: 'Tech Lead',        appearance: 'filled',  color: 'informative', shape: 'circular' },
  { id: 'certified',        label: 'Certified',        appearance: 'filled',  color: 'success',     shape: 'circular' },
  { id: 'published',        label: 'Published',        appearance: 'tint',    color: 'severe',      shape: 'circular' },
  { id: 'researcher',       label: 'Researcher',       appearance: 'outline', color: 'brand',       shape: 'circular' },
  { id: 'presenter',        label: 'Presenter',        appearance: 'filled',  color: 'severe',      shape: 'circular' },
  { id: 'finalist',         label: 'Finalist',         appearance: 'tint',    color: 'danger',      shape: 'circular' },
  { id: 'champion',         label: 'Champion',         appearance: 'filled',  color: 'danger',      shape: 'rounded'  },
  { id: 'rookie',           label: 'Rookie',           appearance: 'ghost',   color: 'brand',       shape: 'rounded'  },
  { id: 'veteran',          label: 'Veteran',          appearance: 'ghost',   color: 'subtle',      shape: 'rounded'  },
  { id: 'premium',          label: 'Premium',          appearance: 'filled',  color: 'important',   shape: 'square'   },
  { id: 'verified',         label: 'Verified',         appearance: 'filled',  color: 'success',     shape: 'square'   },
  { id: 'vip',              label: 'VIP',              appearance: 'filled',  color: 'danger',      shape: 'circular' },
  { id: 'beta_tester',      label: 'Beta Tester',      appearance: 'tint',    color: 'informative', shape: 'square'   },
  { id: 'early_adopter',    label: 'Early Adopter',    appearance: 'outline', color: 'warning',     shape: 'square'   },
  { id: 'contributor',      label: 'Contributor',      appearance: 'tint',    color: 'success',     shape: 'square'   },
  { id: 'moderator',        label: 'Moderator',        appearance: 'filled',  color: 'severe',      shape: 'square'   },
  { id: 'trainer',          label: 'Trainer',          appearance: 'ghost',   color: 'success',     shape: 'square'   },
  { id: 'coach',            label: 'Coach',            appearance: 'ghost',   color: 'warning',     shape: 'square'   },
  { id: 'speaker',          label: 'Speaker',          appearance: 'outline', color: 'important',   shape: 'circular' },
  { id: 'author',           label: 'Author',           appearance: 'tint',    color: 'brand',       shape: 'circular' },
  { id: 'editor',           label: 'Editor',           appearance: 'outline', color: 'subtle',      shape: 'circular' },
  { id: 'translator',       label: 'Translator',       appearance: 'tint',    color: 'informative', shape: 'rounded'  },
  { id: 'reviewer',         label: 'Reviewer',         appearance: 'ghost',   color: 'informative', shape: 'rounded'  },
  { id: 'organizer',        label: 'Organizer',        appearance: 'outline', color: 'success',     shape: 'rounded'  },
  { id: 'sponsor',          label: 'Sponsor',          appearance: 'ghost',   color: 'important',   shape: 'rounded'  },
  { id: 'partner',          label: 'Partner',          appearance: 'ghost',   color: 'brand',       shape: 'rounded'  },
];
// Mutable lookup keyed by badge id. The `App` component keeps this in sync
// with current `badges` state so existing components (BadgesCell, profile
// rendering) read the latest definitions without prop-drilling.
// (Seed values for `dateCreated`/`assignedTiers` are applied in-place below
// once application/tier constants are defined; entries in BADGE_MAP point to
// the same objects so they pick up those mutations automatically.)
let BADGE_MAP = Object.fromEntries(ALL_BADGES.map(b => [b.id, b]));

function renderBadge(badge, size = 'small') {
  if (!badge) return null;
  return html`
    <${Badge}
      appearance=${badge.appearance}
      color=${badge.color}
      shape=${badge.shape}
      size=${size}
    >
      ${badge.label}
    <//>
  `;
}

// ---------- Fake data ----------
const firstNames = [
  'Emma','Liam','Olivia','Noah','Ava','Ethan','Sophia','Mason','Isabella','William',
  'Mia','James','Charlotte','Benjamin','Amelia','Lucas','Harper','Henry','Evelyn','Alexander',
  'Abigail','Michael','Emily','Daniel','Elizabeth','Jacob','Sofia','Logan','Avery','Jackson'
];
const lastNames = [
  'Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez',
  'Hernandez','Lopez','Gonzalez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin',
  'Lee','Perez','Thompson','White','Harris','Clark','Lewis','Robinson','Walker','Young'
];
const roles = ['Student', 'Teacher', 'Administrator', 'Parent', 'Counselor'];
const schools = [
  'Lincoln High School','Washington Elementary','Jefferson Middle School','Roosevelt Academy',
  'Madison Prep','Monroe Charter','Adams High','Kennedy Elementary','Reagan Middle School',
  'Cleveland Academy','Franklin High','Hamilton Prep'
];
const schoolTypes = [
  'Public','Private','Charter','Parochial','International','Homeschool','Higher Education','Vocational'
];
// Kept in sync with the Application Management pivot tabs (Approved /
// Declined / Needs review) so the Status column always uses the exact same
// vocabulary as the pivots a reviewer navigates between.
const statuses = ['Approved','Declined','Needs review'];
const STATUS_COLOR = {
  'Needs review': 'warning',
  'Approved':     'success',
  'Declined':     'danger',
};
const countries = [
  'United States','Canada','United Kingdom','Australia','Germany','France',
  'Brazil','Mexico','Japan','India','Singapore','South Africa'
];
// Emoji flags for the Country column. Keyed by the exact country label above;
// falls back to a neutral globe when a country isn't mapped.
const COUNTRY_FLAG = {
  'United States':  '🇺🇸',
  'Canada':         '🇨🇦',
  'United Kingdom': '🇬🇧',
  'Australia':      '🇦🇺',
  'Germany':        '🇩🇪',
  'France':         '🇫🇷',
  'Brazil':         '🇧🇷',
  'Mexico':         '🇲🇽',
  'Japan':          '🇯🇵',
  'India':          '🇮🇳',
  'Singapore':      '🇸🇬',
  'South Africa':   '🇿🇦',
};
const PROGRAMS = ['Educators', 'Schools'];
const APPLICATIONS_BY_PROGRAM = {
  Educators: ['Explorer', 'Expert', 'Fellow'],
  Schools:   ['Pathfinder', 'Showcase', 'Beacon'],
};
const ALL_APPLICATIONS = [
  ...APPLICATIONS_BY_PROGRAM.Educators,
  ...APPLICATIONS_BY_PROGRAM.Schools,
];
const APPLICATION_TO_PROGRAM = Object.fromEntries(
  PROGRAMS.flatMap(p => APPLICATIONS_BY_PROGRAM[p].map(a => [a, p]))
);
const APPLICATION_STYLE = {
  // Educators — blue family, intensity rises with tier
  'Explorer':   { bg: '#dff1fb', fg: '#005775' },
  'Expert':     { bg: '#9ed3ec', fg: '#003a52' },
  'Fellow':     { bg: '#0078a8', fg: '#ffffff' },
  // Schools — purple family
  'Pathfinder': { bg: '#ece0fa', fg: '#4a2376' },
  'Showcase':   { bg: '#c9a9ec', fg: '#3a1a5c' },
  'Beacon':     { bg: '#6a3bb6', fg: '#ffffff' },
};

// Each application level maps to a tier number (1 = lowest, 3 = highest)
// within its program:
//   Educators: Explorer=1, Expert=2, Fellow=3
//   Schools:   Pathfinder=1, Showcase=2, Beacon=3
const APPLICATION_TIER = Object.fromEntries(
  PROGRAMS.flatMap(p => APPLICATIONS_BY_PROGRAM[p].map((lvl, idx) => [lvl, idx + 1]))
);

// "Previous" application level — the tier immediately below the given level
// in the same program (or null if the given level is the lowest tier).
function previousLevelForApplication(level) {
  const program = APPLICATION_TO_PROGRAM[level];
  if (!program) return null;
  const list = APPLICATIONS_BY_PROGRAM[program];
  const idx = list.indexOf(level);
  return idx > 0 ? list[idx - 1] : null;
}

// Levels that can ever appear as a "Current Tier" value — i.e., any level
// that has at least one tier above it. Tier-3 levels are excluded since
// they have no "next" application.
const CURRENT_TIER_OPTIONS = ALL_APPLICATIONS.filter(lvl => {
  const program = APPLICATION_TO_PROGRAM[lvl];
  const list = APPLICATIONS_BY_PROGRAM[program];
  return list.indexOf(lvl) < list.length - 1;
});

// ---------- Badge seed values ----------
// Apply deterministic `dateCreated` and `assignedTiers` values to every badge
// in-place so the badge-management table has stable, varied seed data on
// every reload. Tiers reuse the same level vocabulary as the user table's
// Current Tier column (Explorer/Expert/.../Beacon) — see APPLICATION_TIER —
// rather than a separate numeric scheme. `assignedTiers` is multi-valued so
// a single badge can map to multiple application levels (e.g. cross-program).
function badgeSeedDate(i) {
  const year = 2022 + ((i * 3 + 1) % 4);
  const month = 1 + ((i * 7) % 12);
  const day = 1 + ((i * 11 + 4) % 28);
  return `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}
function badgeSeedTiers(i) {
  const cycle = i % 4;
  if (cycle === 3) return []; // Unassigned
  const program = (i % 2 === 0) ? 'Educators' : 'Schools';
  const primary = APPLICATIONS_BY_PROGRAM[program][cycle];
  // Sprinkle in some cross-program multi-tier badges for visible variety.
  if (i % 5 === 0) {
    const other = program === 'Educators' ? 'Schools' : 'Educators';
    const secondary = APPLICATIONS_BY_PROGRAM[other][cycle];
    return [primary, secondary];
  }
  return [primary];
}
ALL_BADGES.forEach((b, i) => {
  b.dateCreated = badgeSeedDate(i);
  b.assignedTiers = badgeSeedTiers(i);
});

// ---------- Tier type model ----------
// A "tier type" is the configurable record behind each application level
// (Explorer / Expert / Pathfinder / …). The Tier Manager pivot lets users
// rename, reprogram, re-rank, or delete these — and customize the form fields
// each one exposes on its application page. The legacy module-level constants
// (APPLICATIONS_BY_PROGRAM, APPLICATION_TIER, APPLICATION_TO_PROGRAM, ALL_APPLICATIONS,
// APPLICATION_STYLE) stay the source of truth for the rest of the app, and
// `rebuildApplicationConstants` keeps them in sync when tier types change.
const TIER_FIELD_TYPES = [
  { value: 'text',     label: 'Single-line text' },
  { value: 'textarea', label: 'Multi-line text' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
];
const TIER_FIELD_TYPE_LABEL = Object.fromEntries(
  TIER_FIELD_TYPES.map(t => [t.value, t.label])
);

let _fieldIdCounter = 0;
function makeFieldId() { return `fld_${Date.now().toString(36)}_${(_fieldIdCounter++).toString(36)}`; }

let _tierTypeIdCounter = 0;
function tierTypeIdFromName(name, existingIds = new Set()) {
  const slug = (name || 'tier').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'tier';
  let id = `tt_${slug}`;
  while (existingIds.has(id)) {
    _tierTypeIdCounter += 1;
    id = `tt_${slug}_${_tierTypeIdCounter}`;
  }
  return id;
}

// Seed defaults — every tier type starts with these four fields. Editing in
// the Tier Manager is what later differentiates them.
function defaultFieldsForLevel() {
  return [
    {
      id: makeFieldId(),
      label: 'Vision and mission',
      type: 'textarea',
      required: true,
      hint: 'Describe your overarching vision and mission for this application.',
      options: [],
    },
    {
      id: makeFieldId(),
      label: 'Examples of impact',
      type: 'textarea',
      required: false,
      hint: 'Provide concrete examples that demonstrate impact in your community.',
      options: [],
    },
    {
      id: makeFieldId(),
      label: 'Evidence link',
      type: 'text',
      required: false,
      hint: 'Optional URL to supporting evidence.',
      options: [],
    },
    {
      id: makeFieldId(),
      label: 'Additional information',
      type: 'textarea',
      required: false,
      hint: '',
      options: [],
    },
  ];
}

// Pleasant default style for tier types created at runtime. Mirrors the
// blue/purple progressions used by the seed types.
function defaultStyleForTier(program, rank) {
  const family = program === 'Schools'
    ? [{ bg: '#ece0fa', fg: '#4a2376' }, { bg: '#c9a9ec', fg: '#3a1a5c' }, { bg: '#6a3bb6', fg: '#ffffff' }]
    : [{ bg: '#dff1fb', fg: '#005775' }, { bg: '#9ed3ec', fg: '#003a52' }, { bg: '#0078a8', fg: '#ffffff' }];
  const idx = Math.max(0, Math.min(family.length - 1, (rank || 1) - 1));
  return family[idx];
}

// Tier requirement types render with distinct icons and tones. Adding a new
// type here automatically picks up icon + pill styling in the Tier
// requirements pivot. Keep the keys lowercase and stable — they're persisted
// on each requirement record.
const REQUIREMENT_TYPES = {
  achievement: { label: 'Achievement', tone: 'red',    icon: TrophyIcon },
  survey:      { label: 'Survey',      tone: 'blue',   icon: ClipboardIcon },
  course:      { label: 'Course',      tone: 'purple', icon: ClipboardIcon },
};
const REQUIREMENT_TYPE_KEYS = Object.keys(REQUIREMENT_TYPES);

let _requirementIdCounter = 0;
function makeRequirementId() {
  return `req_${Date.now().toString(36)}_${(_requirementIdCounter++).toString(36)}`;
}

// Stable, deterministic per-tier completion counts so the Completions column
// reads the same across reloads. Hash the tier name + requirement title into
// a small int and fold it into a 30–180 user range. Real implementations
// would derive this from actual user progress.
function seedCompletionsFor(tierName, reqIndex) {
  const s = `${tierName}::${reqIndex}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const n = Math.abs(h) % 150;
  return 30 + n;
}

// Default requirements seeded for every tier type. Two each is enough to
// communicate the table's structure (Achievement + Survey) without bloating
// the demo. Per-tier customization happens by editing in the pivot — but
// for now requirements are read-only seed data driving the screenshot view.
function defaultRequirementsForTier(tierName) {
  return [
    {
      id: makeRequirementId(),
      order: 1,
      type: 'achievement',
      name: `Elevate Educator - ${tierName} (AI)`,
      description: '1. Join Microsoft Learn and create your profile to start tracking progress toward this requirement.',
      resourceLabel: 'View Resource',
      resourceUrl: '#',
      required: true,
      status: 'active',
      completions: seedCompletionsFor(tierName, 0),
    },
    {
      id: makeRequirementId(),
      order: 2,
      type: 'survey',
      name: `2025-2026 Microsoft Elevate Ed…`,
      description: '1. Join Microsoft Learn and create your profile to start tracking progress toward this requirement.',
      resourceLabel: 'View Resource',
      resourceUrl: '#',
      required: true,
      status: 'active',
      completions: seedCompletionsFor(tierName, 1),
    },
  ];
}

function seedTierTypes() {
  const used = new Set();
  return ALL_APPLICATIONS.map(name => {
    const id = tierTypeIdFromName(name, used);
    used.add(id);
    return {
      id,
      name,
      program: APPLICATION_TO_PROGRAM[name],
      rank: APPLICATION_TIER[name],
      fields: defaultFieldsForLevel(),
      requirements: defaultRequirementsForTier(name),
    };
  });
}

// Rebuild the legacy module-level lookups (APPLICATIONS_BY_PROGRAM,
// APPLICATION_TIER, APPLICATION_TO_PROGRAM, ALL_APPLICATIONS, APPLICATION_STYLE,
// CURRENT_TIER_OPTIONS_REF.current) from the current tier-types list. Keeping
// these in sync means the rest of the app — table cells, application pills,
// badge tier dropdowns, current-tier sorting — picks up renames / additions
// / deletions automatically without further plumbing.
function rebuildApplicationConstants(tierTypes) {
  const byProg = {};
  for (const p of PROGRAMS) byProg[p] = [];
  for (const t of tierTypes) {
    if (!byProg[t.program]) byProg[t.program] = [];
    byProg[t.program].push(t);
  }
  for (const p of Object.keys(byProg)) {
    byProg[p].sort((a, b) => (a.rank || 0) - (b.rank || 0));
  }

  for (const p of Object.keys(APPLICATIONS_BY_PROGRAM)) delete APPLICATIONS_BY_PROGRAM[p];
  for (const p of PROGRAMS) {
    APPLICATIONS_BY_PROGRAM[p] = (byProg[p] || []).map(t => t.name);
  }

  for (const k of Object.keys(APPLICATION_TIER)) delete APPLICATION_TIER[k];
  for (const k of Object.keys(APPLICATION_TO_PROGRAM)) delete APPLICATION_TO_PROGRAM[k];
  for (const t of tierTypes) {
    APPLICATION_TIER[t.name] = t.rank;
    APPLICATION_TO_PROGRAM[t.name] = t.program;
  }

  ALL_APPLICATIONS.length = 0;
  for (const p of PROGRAMS) {
    for (const t of (byProg[p] || [])) ALL_APPLICATIONS.push(t.name);
  }

  for (const t of tierTypes) {
    if (!APPLICATION_STYLE[t.name]) {
      APPLICATION_STYLE[t.name] = defaultStyleForTier(t.program, t.rank);
    }
  }

  CURRENT_TIER_OPTIONS_REF.current = ALL_APPLICATIONS.filter(lvl => {
    const program = APPLICATION_TO_PROGRAM[lvl];
    const list = APPLICATIONS_BY_PROGRAM[program] || [];
    return list.indexOf(lvl) < list.length - 1;
  });
}

// CURRENT_TIER_OPTIONS was originally a `const` array — wrap it in a ref so
// callers always read the latest list after a rebuild without needing a new
// import binding. The legacy `CURRENT_TIER_OPTIONS` name still works via
// Proxy-style getter below for any code that already imported it by name.
const CURRENT_TIER_OPTIONS_REF = { current: CURRENT_TIER_OPTIONS.slice() };

// ---------- Survey constants ----------
const APPLICATION_STATUSES = ['Approved', 'Needs review', 'Declined'];

// Sections rendered in the application form (details tab), in display order.
// The section filter chips in the flyout hide/show these; the hidden set is
// keyed by these stable `key`s so it survives label changes, and is persisted
// (see below) so hiding a section applies to every application a reviewer
// opens until they choose to show it again.
const SURVEY_SECTIONS = [
  { key: 'nominee',     label: 'Nominee Information' },
  { key: 'school',      label: 'School / Institution' },
  { key: 'designation', label: 'School Designation & Type' },
  { key: 'ages',        label: 'Age ranges served' },
  { key: 'role',        label: 'Current role' },
  { key: 'counts',      label: 'Educator counts' },
  { key: 'usage',       label: 'Microsoft 365 & Copilot usage' },
  { key: 'pillars',     label: 'Pillar levels' },
  { key: 'chosen',      label: 'Chosen Pillar' },
  { key: 'evidence',    label: 'Pillar Evidence Slide' },
  { key: 'additional',  label: 'Additional information' },
];
const SURVEY_HIDDEN_SECTIONS_KEY = 'survey_hidden_sections';
// Load/save the hidden-section set from localStorage so the reviewer's choice
// persists across applications and reloads. Falls back to an empty set when
// storage is unavailable (e.g. private browsing) or the value is malformed.
function loadHiddenSections() {
  try {
    const arr = JSON.parse(localStorage.getItem(SURVEY_HIDDEN_SECTIONS_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch { return new Set(); }
}
function saveHiddenSections(set) {
  try { localStorage.setItem(SURVEY_HIDDEN_SECTIONS_KEY, JSON.stringify([...set])); } catch { /* ignore */ }
}
const AGE_RANGES = [
  { key: '0-5',   label: '0–5 years' },
  { key: '6-8',   label: '6–8 years' },
  { key: '9-11',  label: '9–11 years' },
  { key: '12-14', label: '12–14 years' },
  { key: '15-18', label: '15–18 years' },
  { key: '18+',   label: 'Over 18 years' },
  { key: 'pd',    label: 'Professional development responsibility only' },
];
const CURRENT_ROLES = [
  { key: 'k12',       label: 'K–12 instructor / educator' },
  { key: 'trainer',   label: 'Trainer / Microsoft Certified Trainer' },
  { key: 'leader',    label: 'School leader (Principal, Head teacher, etc.)' },
  { key: 'highered',  label: 'Higher education faculty' },
  { key: 'it',        label: 'School IT admin' },
  { key: 'dean',      label: 'Dean / District leader' },
  { key: 'cio',       label: 'CIO / CTO' },
  { key: 'gov',       label: 'Government / Ministry of Education leader' },
  { key: 'other',     label: 'Other' },
];
const PERCENTAGE_BUCKETS = [
  { key: 'lt25',   label: 'Less than 25%' },
  { key: '25-50',  label: '25% – 50%' },
  { key: '50-90',  label: '50% – 90%' },
  { key: 'gt90',   label: 'More than 90%' },
];
const M365_PRODUCTS = [
  { key: 'm365',             label: 'Microsoft 365 overall (Word, Excel, PowerPoint, Outlook)' },
  { key: 'minecraft',        label: 'Minecraft Education' },
  { key: 'teams',            label: 'Microsoft Teams for instructional purposes' },
  { key: 'copilotChat',      label: 'Copilot Chat' },
  { key: 'm365Copilot',      label: 'Microsoft 365 Copilot' },
  { key: 'copilotAgents',    label: 'Copilot Agents' },
  { key: 'learnAccel',       label: 'Microsoft Learning Accelerators' },
  { key: 'forms',            label: 'Microsoft Forms' },
  { key: 'copilotTeach',     label: 'Teach module in Copilot App' },
  { key: 'copilotStudy',     label: 'Study & Learn in Copilot App' },
  { key: 'oneNotePersonal',  label: 'OneNote for personal use' },
  { key: 'oneNoteProf',      label: 'OneNote for professional use' },
];
const PILLARS = [
  { key: 'p1', number: 1, title: 'Pillar 1: Leadership & Vision',
    description: 'Establish and communicate a clear AI vision and strategy.' },
  { key: 'p2', number: 2, title: 'Pillar 2: Educator Empowerment',
    description: 'Support educators in building AI literacy and teaching practice.' },
  { key: 'p3', number: 3, title: 'Pillar 3: Student Experience',
    description: 'Integrate AI-enabled learning into the student experience.' },
  { key: 'p4', number: 4, title: 'Pillar 4: Technology & Infrastructure',
    description: 'Ensure the technology foundation needed to scale AI in schools.' },
];
const PILLAR_LEVELS = [
  { value: 0, label: '0 — Not Yet Started' },
  { value: 1, label: '1 — Exploring' },
  { value: 2, label: '2 — Planning' },
  { value: 3, label: '3 — Implementing' },
];
const SCHOOL_DESIGNATIONS = ['Pathfinder', 'Showcase'];

function pct(i, salt) {
  return PERCENTAGE_BUCKETS[(i * salt) % PERCENTAGE_BUCKETS.length].key;
}

const APPLICATION_BASELINE = {
  'Explorer':   [1, 1, 1, 0],
  'Expert':     [3, 3, 2, 2],
  'Fellow':     [3, 3, 3, 3],
  'Pathfinder': [2, 2, 1, 1],
  'Showcase':   [2, 3, 2, 2],
  'Beacon':     [3, 3, 3, 3],
};

// Build a survey payload for one (user, program, application-level) triple.
// `salt` jitters values so the same user's two programs end up with distinct
// survey answers even when their levels happen to coincide.
function defaultSurveyForProgram(i, row, program, level, salt) {
  const tierBase = APPLICATION_BASELINE[level] || [1, 1, 1, 1];
  const seed = i + salt;

  const pillarLevels = {};
  const pillarText = {};
  const verbs = ['piloted', 'rolled out', 'expanded', 'refined'];
  const focuses = ['educator readiness', 'student outcomes', 'data literacy', 'infrastructure'];
  const goals = ['learning', 'engagement', 'achievement', 'operations'];
  PILLARS.forEach((p, idx) => {
    const jitter = ((seed + idx) % 3) === 0 ? -1 : 0;
    pillarLevels[p.key] = Math.max(0, Math.min(3, tierBase[idx] + jitter));
    pillarText[p.key] =
      `For our ${program} ${level} application, our team has ` +
      `${verbs[(seed + idx) % verbs.length]} AI-assisted practice in this area. ` +
      `We focused on ${focuses[(seed + idx + 1) % focuses.length]} ` +
      `and measured impact against our ${program === 'Schools' ? "school's" : "program's"} ` +
      `${goals[(seed + idx) % goals.length]} goals.`;
  });

  const percentages = {};
  M365_PRODUCTS.forEach((p, idx) => {
    percentages[p.key] = pct(seed + idx, 3 + (idx % 4));
  });

  const ageCount = 2 + ((seed) % 3);
  const ages = {};
  AGE_RANGES.forEach((r, idx) => {
    ages[r.key] = (idx + seed) % AGE_RANGES.length < ageCount;
  });

  const roles = {};
  CURRENT_ROLES.forEach((r) => { roles[r.key] = false; });
  const primaryRoleIdx = (seed) % CURRENT_ROLES.length;
  roles[CURRENT_ROLES[primaryRoleIdx].key] = true;
  if ((seed % 4) === 0) {
    roles[CURRENT_ROLES[(primaryRoleIdx + 2) % CURRENT_ROLES.length].key] = true;
  }

  const isPathfinder = level === 'Pathfinder' || level === 'Beacon' || (seed % 3 === 0);
  const isShowcase   = level === 'Showcase'   || level === 'Beacon' || (seed % 4 === 0);

  return {
    program,
    level,
    firstName: row.firstName,
    lastName: row.lastName,
    primaryEmail: row.primaryEmail,
    schoolEmail: `${row.firstName.toLowerCase()}.${row.lastName.toLowerCase()}@${row.schoolName.toLowerCase().replace(/[^a-z]+/g, '')}.edu`,
    schoolName: row.schoolName,
    schoolAddress: row.orgAddress1,
    schoolCity: row.orgCity,
    schoolState: row.orgStateProvince,
    schoolCountry: row.orgCountry,
    schoolWebsite: row.organizationWebsite,
    isPathfinder,
    isShowcase,
    schoolType: row.schoolType === 'Private' ? 'private' : 'public',
    ages,
    roles,
    otherRoleText: '',
    totalEducators: 30 + ((seed * 37) % 450),
    numExplorers:   5 + ((seed * 11) % 80),
    numExpertApps:  1 + ((seed * 5) % 20),
    percentages,
    pillarLevels,
    pillarText,
    chosenPillar: PILLARS[(seed * 2) % PILLARS.length].key,
    evidenceLink: seed % 3 === 0 ? `https://onedrive.live.com/slides/${program.toLowerCase()}-evidence-${i}.pptx` : '',
    additionalInfo: seed % 2 === 0
      ? `Additional context for our ${program} ${level} nomination: this work reflects multi-year investment across pillars.`
      : '',
  };
}
const orgNames = [
  'Contoso Education Foundation','Fabrikam Learning Institute','Northwind Academy',
  'Adventure Works School District','Wide World Education Partners','Blue Yonder Learning Network',
  'Tailspin Educators Alliance','Proseware Schools Group','VanArsdel Education Services',
  'Relecloud Learning Collective'
];
const orgRoles = [
  'Member','Regional Lead','Program Coordinator','Chapter President','Board Advisor',
  'Volunteer','Fellow','Alumni'
];
const titles = [
  'Microsoft Innovative Educator','Microsoft Certified Trainer','STEM Champion',
  'Digital Learning Specialist','Classroom Innovator','AI Literacy Educator',
  'Accessibility Champion','Computational Thinking Mentor','STEM Curriculum Leader',
  'Global Education Ambassador'
];
const streets = [
  'Maple Ave','Oak St','Pine Rd','Cedar Ln','Elm St','Birch Blvd','Willow Way','Spruce Dr',
  'Aspen Ct','Magnolia Pl','Sycamore St','Juniper Rd'
];
const cities = [
  'Seattle','Austin','Boston','Denver','Atlanta','Chicago','San Francisco','Miami',
  'Portland','New York','Raleigh','Phoenix'
];
const statesProvinces = ['CA','TX','NY','FL','WA','IL','MA','CO','GA','NC','VA','OR'];
const reviewers = [
  'System-MSLearn','System-PendingUsersProcessor','System-SCS',
  'System-ApplicationReviewer','System-AuditBot'
];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Per-month accent colors for the date-cell calendar icons — a seasonal
// arc from cool winter blues → spring greens → warm summer oranges →
// autumn rust → back to winter, so each month reads as a distinct hue.
const MONTH_COLORS = [
  '#4f6bed', // Jan — winter blue
  '#7a6ff0', // Feb — periwinkle
  '#2a9d8f', // Mar — spring teal
  '#43a047', // Apr — green
  '#7cb342', // May — leaf green
  '#f4a261', // Jun — warm sand
  '#fb8c00', // Jul — summer orange
  '#e8590c', // Aug — deep orange
  '#c98a3e', // Sep — harvest gold
  '#c1666b', // Oct — autumn rust
  '#8d6a9f', // Nov — muted plum
  '#2c7da0', // Dec — winter cyan
];

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}
function toISODate(y, m, day) {
  return `${y}-${String(m).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}

function assignBadges(i) {
  const count = 3 + (i % 2); // 3 or 4 badges
  const used = new Set();
  const out = [];
  let k = 0;
  while (out.length < count && k < 500) {
    const idx = (i * 7 + k * 11 + (i % 13)) % ALL_BADGES.length;
    if (!used.has(idx)) {
      used.add(idx);
      out.push(ALL_BADGES[idx].id);
    }
    k++;
  }
  return out;
}

function generateData(n) {
  const data = [];
  // Anchor all application dates to "now" so the Application Management
  // dashboard's rolling windows (last 7 / 30 / 90 days) and trend sparklines
  // are always populated relative to whenever the app is loaded.
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[(i * 7) % lastNames.length];
    const idNum = 10001 + i;
    const primaryEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${idNum}@school.edu`;
    const additionalEmail = i % 3 === 0
      ? `${firstName.toLowerCase()}.${lastName.toLowerCase()}@gmail.com`
      : '';
    const badges = assignBadges(i);
    const primaryBadge = badges[0];
    const issuedYear = 2024 + (i % 3);
    const issuedMonth = 1 + ((i * 5) % 12);
    const issuedDay = 1 + ((i * 13) % 28);
    const homeStreetNum = 100 + ((i * 19) % 900);
    const orgStreetNum = 50 + ((i * 23) % 950);
    const slug = `${firstName}${lastName}`.toLowerCase().replace(/[^a-z]/g, '');
    const msLearnId = i % 5 === 0 ? '' : `${slug}-${1000 + ((i * 131) % 9000)}`;
    const userIdNum = 74000 + ((i * 31) % 999);

    // Pick programs: most users have one, some have both.
    const mode = i % 5;
    const userPrograms = mode === 0 ? ['Educators', 'Schools']
                       : (mode === 1 || mode === 3) ? ['Educators']
                       : ['Schools'];

    // Build per-program application records (level + status + history + review + survey).
    const applications = {};
    userPrograms.forEach((p, pIdx) => {
      const levels = APPLICATIONS_BY_PROGRAM[p];
      const lvlIdx = (i * (p === 'Educators' ? 7 : 11) + pIdx) % levels.length;
      const level = levels[lvlIdx];

      // Status starts in lockstep with the AI Analysis recommendation for this
      // application (same score, same Approved / Declined / Needs review
      // bucket) so the two columns agree until a reviewer actually acts on
      // it — matching what a reviewer would expect walking in cold.
      const status = aiRecommendation(aiScoreFor({ id: idNum, _program: p })).label;

      // Application dates are generated relative to *now*. Each application
      // gets a deterministic "reference" date — the decision date for decided
      // applications, or the submission date for pending ones — spread across
      // the past ~5 months and weighted (via DAYS_AGO_SPREAD) so every rolling
      // dashboard window (7 / 30 / 90 days) and the trend charts have data.
      const reviewer = reviewers[(i + pIdx * 3) % reviewers.length];
      const dSeed = (i * 2654435761 + pIdx * 40503) >>> 0;
      const DAYS_AGO_SPREAD = [2, 4, 5, 6, 9, 12, 16, 19, 23, 27, 31, 38, 45, 52, 60, 70, 82, 95, 110, 125, 140, 155];
      const refDaysAgo = DAYS_AGO_SPREAD[dSeed % DAYS_AGO_SPREAD.length] + ((dSeed >> 5) % 3);
      const refDateObj = new Date(now);
      refDateObj.setDate(refDateObj.getDate() - refDaysAgo);

      let submitDate, reviewDate;
      if (status === 'Needs review') {
        // Pending: only a submission date exists (it is the reference date).
        submitDate = refDateObj.toISOString().slice(0, 10);
        reviewDate = '';
      } else {
        // Decided: reference date is the decision/review date; the submission
        // precedes it by 4–24 days.
        reviewDate = refDateObj.toISOString().slice(0, 10);
        const submitDateObj = new Date(refDateObj);
        submitDateObj.setDate(submitDateObj.getDate() - (4 + (dSeed % 21)));
        submitDate = submitDateObj.toISOString().slice(0, 10);
      }

      // Per-program history with program-aware text, anchored to the
      // submission/decision dates above so the timeline stays consistent.
      const historyCount = 2 + ((i * 7 + pIdx * 5) % 5);
      const history = [];
      const decisionISO = reviewDate || submitDate;
      for (let h = 0; h < historyCount; h++) {
        const evtObj = new Date(decisionISO);
        evtObj.setDate(evtObj.getDate() - h * (2 + (dSeed % 5)));
        history.push({
          date: evtObj.toISOString().slice(0, 10),
          text: h === 0
            ? (status === 'Needs review'
                ? `${p} application submitted for review`
                : `${status} by ${reviewer}`)
            : (h === historyCount - 1
                ? `${p} ${level} application created`
                : `${p} application submitted for review`),
        });
      }

      // Per-program survey (salt with program index so values diverge between programs).
      const survey = defaultSurveyForProgram(i, {
        firstName, lastName, primaryEmail,
        schoolName: schools[(i * 3) % schools.length],
        orgAddress1: `${orgStreetNum} ${streets[(i * 3) % streets.length]}`,
        orgCity: cities[(i * 5) % cities.length],
        orgStateProvince: statesProvinces[(i * 5) % statesProvinces.length],
        orgCountry: countries[(i * 6) % countries.length],
        organizationWebsite: `https://www.${orgNames[(i * 3) % orgNames.length].toLowerCase().replace(/[^a-z]+/g, '')}.org`,
        schoolType: schoolTypes[(i * 2) % schoolTypes.length],
      }, p, level, pIdx + 1);

      applications[p] = {
        level,
        status,
        history,
        reviewedBy: reviewer,
        submitDate,
        reviewDate,
        survey,
      };
    });

    data.push({
      id: String(idNum),
      active: i % 5 !== 0,
      firstName,
      lastName,
      primaryEmail,
      emailConfirmed: i % 3 !== 0,
      role: roles[i % roles.length],
      additionalEmail,
      schoolName: schools[(i * 3) % schools.length],
      badges,

      badge: primaryBadge,
      schoolType: schoolTypes[(i * 2) % schoolTypes.length],
      organizationName: orgNames[(i * 3) % orgNames.length],
      organizationRole: orgRoles[(i * 5) % orgRoles.length],
      organizationWebsite: `https://www.${orgNames[(i * 3) % orgNames.length].toLowerCase().replace(/[^a-z]+/g, '')}.org`,
      title: titles[(i * 7) % titles.length],
      recipientEmail: i % 4 === 0 ? additionalEmail || primaryEmail : primaryEmail,
      issuedAt: toISODate(issuedYear, issuedMonth, issuedDay),
      userId: String(userIdNum),
      applicant: i % 2 === 0,
      msLearnId,
      country: countries[(i * 4) % countries.length],
      programs: userPrograms,
      applications,

      homeAddress1: `${homeStreetNum} ${streets[i % streets.length]}`,
      homeAddress2: i % 4 === 0 ? `Apt ${100 + (i % 40)}` : '',
      homeCity: cities[(i * 2) % cities.length],
      homeStateProvince: statesProvinces[(i * 2) % statesProvinces.length],
      homePostalCode: String(10000 + ((i * 97) % 89999)),
      homeCountry: countries[(i * 4) % countries.length],
      orgAddress1: `${orgStreetNum} ${streets[(i * 3) % streets.length]}`,
      orgAddress2: i % 5 === 0 ? `Suite ${200 + (i % 50)}` : '',
      orgCity: cities[(i * 5) % cities.length],
      orgStateProvince: statesProvinces[(i * 5) % statesProvinces.length],
      orgPostalCode: String(10000 + ((i * 53) % 89999)),
      orgCountry: countries[(i * 6) % countries.length],
    });
  }
  return data;
}

// ---------- Columns ----------
const COLUMNS = [
  // Core identity
  { key: 'id',                  label: 'ID',                  width: 5,  filterType: 'text', sortType: 'number' },
  { key: 'active',              label: 'Active',              width: 6,  filterType: 'bool', sortType: 'bool' },
  { key: 'firstName',           label: 'First Name',          width: 9,  filterType: 'text', sortType: 'string' },
  { key: 'lastName',            label: 'Last Name',           width: 9,  filterType: 'text', sortType: 'string' },
  { key: 'primaryEmail',        label: 'Primary Email',       width: 15, filterType: 'text', sortType: 'string' },
  { key: 'emailConfirmed',      label: 'Email Confirmed',     width: 8,  filterType: 'bool', sortType: 'bool' },
  { key: 'role',                label: 'Role',                width: 8,  filterType: 'enum', options: roles,        sortType: 'string' },
  { key: 'additionalEmail',     label: 'Additional Email',    width: 15, filterType: 'text', sortType: 'string' },
  { key: 'schoolName',          label: 'School Name',         width: 12, filterType: 'enum', options: schools,      sortType: 'string' },
  { key: 'badges',              label: 'Badges',              width: 13, filterType: 'badge', sortType: 'badgeCount' },
  // New columns (default hidden to preserve table density — toggle in Columns drawer)
  { key: 'schoolType',          label: 'School Type',         width: 8,  filterType: 'enum', options: schoolTypes,  sortType: 'string' },
  { key: 'organizationName',    label: 'Organization Name',   width: 14, filterType: 'enum', options: orgNames,     sortType: 'string' },
  { key: 'organizationRole',    label: 'Organization Role',   width: 10, filterType: 'enum', options: orgRoles,     sortType: 'string' },
  { key: 'organizationWebsite', label: 'Organization Website',width: 14, filterType: 'text', sortType: 'string' },
  { key: 'title',               label: 'Title',               width: 14, filterType: 'enum', options: titles,       sortType: 'string' },
  { key: 'recipientEmail',      label: 'Recipient Email',     width: 15, filterType: 'text', sortType: 'string' },
  { key: 'status',              label: 'Status',              width: 9,  filterType: 'enum', options: statuses,     sortType: 'string' },
  { key: 'issuedAt',            label: 'Issued At',           width: 9,  filterType: 'text', sortType: 'date' },
  { key: 'userId',              label: 'User ID',             width: 6,  filterType: 'text', sortType: 'number' },
  { key: 'applicant',           label: 'Applicant',           width: 13, filterType: 'text', sortType: 'applicant' },
  { key: 'msLearnId',           label: 'MSLearn ID',          width: 11, filterType: 'text', sortType: 'string' },
  { key: 'country',             label: 'Country',             width: 10, filterType: 'enum', options: countries,    sortType: 'string' },
  { key: 'programs',            label: 'Program',             width: 10, filterType: 'enum', options: PROGRAMS,           sortType: 'programs' },
  { key: 'application',         label: 'Application',         width: 12, filterType: 'enum', options: ALL_APPLICATIONS,   sortType: 'application' },
  { key: 'currentTier',         label: 'Current Tier',        width: 10, filterType: 'enum', options: CURRENT_TIER_OPTIONS, sortType: 'currentTier' },
  { key: 'history',             label: 'History',             width: 8,  filterType: null,   sortType: 'historyCount' },
  { key: 'reviewedBy',          label: 'Reviewed By',         width: 10, filterType: 'enum', options: reviewers,    sortType: 'string' },
  { key: 'submitDate',          label: 'Submission Date',     width: 9,  filterType: 'text', sortType: 'date' },
  { key: 'reviewDate',          label: 'Review Date',         width: 9,  filterType: 'text', sortType: 'date' },
  // AI Analysis — gauge chart in cell. Score is derived per (user, program)
  // so it varies across rows; the recommendation buckets to red/yellow/green.
  { key: 'aiAnalysis',          label: 'AI Analysis',         width: 13, filterType: 'enum', options: ['Approved','Needs review','Declined'], sortType: 'aiAnalysis' },
];
const DEFAULT_VISIBLE_KEYS = new Set([
  'id','active','firstName','lastName','primaryEmail','emailConfirmed',
  'role','additionalEmail','schoolName','badges'
]);

// Saved pivot views — each maps to an ordered list of default-visible column keys
const VIEWS = {
  users: {
    label: 'User Management',
    keys: ['id','active','firstName','lastName','primaryEmail','emailConfirmed','role','additionalEmail','schoolName','badges'],
  },
  applications: {
    label: 'Application Management',
    // Default-visible columns (in display order) for the Applications pivot.
    // Intentionally does NOT overlap with the Users pivot defaults
    // (id/firstName/lastName/etc.), so each pivot opens with its own focused
    // column set out of the box.
    keys: ['applicant','aiAnalysis','application','submitDate','country','history'],
  },
  badges: {
    label: 'Badge Management',
    // Badge management has its own dedicated panel — no shared user columns.
    keys: [],
  },
  tiers: {
    label: 'Tier Manager',
    // Tier manager has its own dedicated panel — no shared user columns.
    keys: [],
  },
};
const VIEW_ORDER = ['applications','users','badges','tiers'];
// Icon shown for each top-level section in the collapsible left nav.
const NAV_ICONS = {
  users: UsersIcon,
  applications: ClipboardIcon,
  badges: MedalIcon,
  tiers: LayersIcon,
};
// Sub-tables for the Application Management pivot. Membership is driven by the
// AI Analysis recommendation (the `tone` bucket each application scores into),
// so a row lives in whichever pivot matches its AI Analysis column value.
// `tone` is the AI recommendation bucket each tab filters to; `null` means
// show everything.
const APP_STATUS_TABS = [
  { value: 'all',      label: 'All',          tone: null },
  { value: 'approved', label: 'Approved',     tone: 'green' },
  { value: 'declined', label: 'Declined',     tone: 'red' },
  { value: 'review',   label: 'Needs review', tone: 'yellow' },
];
const COLUMN_MAP = Object.fromEntries(COLUMNS.map(c => [c.key, c]));

const BOOL_LABEL = { all: 'All', true: 'Yes', false: 'No' };

// Default filter value when a filter is first added.
// - Text: empty string (no constraint)
// - All other dropdown types: empty array (no constraint). Filter dropdowns
//   are multi-select, so an empty array == "no values selected" == match all.
function defaultFilterValue(col) {
  return col.filterType === 'text' ? '' : [];
}
// Default operator for a newly-added filter. Text columns use the
// "contains / does not contain" pair; everything else uses "is / is not".
function defaultFilterOp(col) {
  return col.filterType === 'text' ? 'contains' : 'is';
}
// Filter chips that should be visible the moment a user lands in a data
// view. Application + Status are the two most common review-flow filters,
// so we pre-populate them as empty (no-constraint) chips for both the
// User Management and Application Management pivots so the dropdowns are
// one click away. Badge / Tier panels don't share these columns.
const DEFAULT_FILTER_KEYS_BY_VIEW = {
  // User Management opens with no filter chips — most user-list workflows
  // start with a search or a manual filter pick, so we don't want the chip
  // bar pre-populated.
  users:        [],
  // Application Management pre-seeds an Application filter but renders it
  // as a pill row (see PILL_FILTER_KEYS_BY_VIEW) instead of a dropdown chip.
  // The state still lives in activeFilters so all the matching, sorting, and
  // clear-all logic keeps working unchanged. Status is no longer pre-seeded
  // here — it's handled by the All/Approved/Declined/Needs review sub-tabs.
  applications: ['application'],
  badges:       [],
  tiers:        [],
};
// Filters that are rendered as always-present pill rows (one pill per
// option) instead of removable dropdown chips. Pill filters never appear
// in the regular filter-chip bar and never show up in the "Add filter"
// combobox — they're permanent for their view.
const PILL_FILTER_KEYS_BY_VIEW = {
  applications: ['application'],
};
function isPillFilterKey(viewKey, columnKey) {
  const keys = PILL_FILTER_KEYS_BY_VIEW[viewKey] || [];
  return keys.indexOf(columnKey) >= 0;
}
// Optional per-(view, column) overrides for the *value* a filter starts
// with. Returning a non-`undefined` value here pre-selects pills/options
// for that filter. Functions are used so the value snapshots the latest
// dynamic options (`ALL_APPLICATIONS` shifts as tier types change in the
// Tier Manager pivot).
const DEFAULT_FILTER_VALUE_OVERRIDES = {
  applications: {
    // Every application kind selected by default so reviewers see the full
    // catalog and can narrow via the pill row. The status-driven inbox is
    // now handled by the All/Approved/Declined/Needs review sub-tabs.
    application: () => ALL_APPLICATIONS.slice(),
  },
};
function defaultActiveFiltersForView(viewKey, columnMap) {
  const keys = DEFAULT_FILTER_KEYS_BY_VIEW[viewKey] || [];
  const overrides = DEFAULT_FILTER_VALUE_OVERRIDES[viewKey] || {};
  return keys
    .map(k => columnMap[k])
    .filter(col => col && col.filterType)
    .map(col => {
      const override = overrides[col.key];
      const value = typeof override === 'function' ? override() : defaultFilterValue(col);
      return {
        columnKey: col.key,
        value,
        op: defaultFilterOp(col),
      };
    });
}
// Default sort applied when the user lands on (or "Clear all"s back to)
// a view. Application Management opens with the oldest submissions first
// so reviewers naturally work down the queue from the longest-waiting
// application. Other views default to "no sort" — list order matches the
// underlying data array.
const DEFAULT_SORT_BY_VIEW = {
  applications: { key: 'submitDate', direction: 'asc' },
};
function defaultSortForView(viewKey) {
  return DEFAULT_SORT_BY_VIEW[viewKey] || { key: null, direction: 'asc' };
}

const FILTER_OP_LABEL = {
  contains: 'Contains',
  does_not_contain: 'Does not contain',
  is: 'Is',
  is_not: 'Is not',
};
const FILTER_OP_PAIR = {
  text: ['contains', 'does_not_contain'],
  bool: ['is', 'is_not'],
  enum: ['is', 'is_not'],
  badge: ['is', 'is_not'],
};
const FILTER_OP_NEGATIVE = new Set(['does_not_contain', 'is_not']);

function initials(firstName, lastName) {
  return `${(firstName || '?')[0] ?? '?'}${(lastName || '?')[0] ?? ''}`.toUpperCase();
}

// ---------- Cell rendering ----------
function BoolCell({ value }) {
  return html`
    <${Badge}
      appearance="filled"
      color=${value ? 'success' : 'danger'}
      size="small"
    >
      ${value ? 'Yes' : 'No'}
    <//>
  `;
}

function BadgesCell({ badgeIds }) {
  const MAX = 2;
  const visible = badgeIds.slice(0, MAX);
  const overflow = badgeIds.length - visible.length;
  return html`
    <div class="badge-group">
      ${visible.map(id => html`<${React.Fragment} key=${id}>${renderBadge(BADGE_MAP[id], 'small')}<//>`)}
      ${overflow > 0 && html`
        <${Badge} appearance="tint" color="subtle" size="small" shape="rounded">
          +${overflow}
        <//>
      `}
    </div>
  `;
}

// Per-status SVG glyphs. Inline so they tint via `currentColor` and
// inherit the surrounding status pill's foreground; sized 12×12 so they
// sit cleanly next to the 11px pill text without ballooning the pill
// height. Adding a new application status to APPLICATION_STATUSES is
// just a matter of adding a new entry here.
function StatusIcon({ value }) {
  const v = (value || '').toLowerCase();
  if (v === 'approved') {
    return html`
      <svg class="status-pill-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5"/>
        <path d="M5 8.25 7 10.25l4-4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  if (v === 'declined') {
    return html`
      <svg class="status-pill-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5"/>
        <path d="m5.5 5.5 5 5M10.5 5.5l-5 5" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (v === 'needs review') {
    return html`
      <svg class="status-pill-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5"/>
        <path d="M8 4.5v3.75L10.5 9.75" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  return null;
}

function StatusBadgeCell({ value }) {
  const cls = `status-pill status-${(value || '').toLowerCase().replace(/\s+/g, '-')}`;
  return html`
    <span class=${cls}>
      <${StatusIcon} value=${value} />
      ${value}
    </span>
  `;
}

function ApplicationPill({ value, onOpenSurvey, status }) {
  const style = APPLICATION_STYLE[value] || { bg: '#eaeaea', fg: '#424242' };
  // When a status is provided we show the matching status glyph inline,
  // tinted with the pill's foreground color so it reads as an inseparable
  // part of the pill rather than a foreign chip. Used by the Application
  // and Current Tier columns to repeat the status cue alongside the tier
  // identity ("Explorer ✓", "Pathfinder ✗").
  const icon = status ? html`<${StatusIcon} value=${status} />` : null;
  if (onOpenSurvey) {
    return html`
      <button
        type="button"
        class=${`tier-pill is-button${status ? ' has-status-icon' : ''}`}
        style=${{ backgroundColor: style.bg, color: style.fg }}
        onClick=${(e) => { e.stopPropagation(); onOpenSurvey(); }}
        aria-label=${`Open ${value} application`}
        title=${`Open ${value} application${status ? ` — ${status}` : ''}`}
      >
        ${icon}
        ${value}
      </button>
    `;
  }
  return html`
    <span
      class=${`tier-pill${status ? ' has-status-icon' : ''}`}
      style=${{ backgroundColor: style.bg, color: style.fg }}
      title=${status ? `${value} — ${status}` : undefined}
    >
      ${icon}
      ${value}
    </span>
  `;
}

function ApplicationCell({ applications, programs, onOpenSurvey }) {
  const list = (programs && programs.length ? programs : PROGRAMS);
  const entries = list
    .map(p => [p, applications?.[p]?.level, applications?.[p]?.status])
    .filter(([, v]) => !!v);
  if (entries.length === 0) return '—';
  return html`
    <div class="program-pill-group">
      ${entries.map(([p, v, s]) => html`
        <${ApplicationPill}
          key=${p}
          value=${v}
          status=${s}
          onOpenSurvey=${onOpenSurvey ? () => onOpenSurvey(p) : undefined}
        />
      `)}
    </div>
  `;
}

const PROGRAM_STYLE = {
  Educators: { bg: '#e0f0ff', fg: '#0a3d72' },
  Schools:   { bg: '#f3e6ff', fg: '#4a2376' },
};
function ProgramsCell({ programs }) {
  const list = Array.isArray(programs) ? programs : [];
  if (list.length === 0) return '—';
  return html`
    <div class="program-pill-group">
      ${list.map(p => {
        const s = PROGRAM_STYLE[p] || { bg: '#eaeaea', fg: '#424242' };
        return html`
          <span
            key=${p}
            class="program-pill"
            style=${{ backgroundColor: s.bg, color: s.fg }}
          >${p}</span>
        `;
      })}
    </div>
  `;
}

function ApplicantCell({ row }) {
  const name = `${row.firstName || ''} ${row.lastName || ''}`.trim();
  return html`
    <div class="applicant-cell">
      <div class="applicant-name">${name}</div>
      <div class="applicant-email">${row.primaryEmail}</div>
    </div>
  `;
}

function HistoryCell({ history, onView }) {
  const count = Array.isArray(history) ? history.length : 0;
  if (count <= 1) return `${count} application`;
  // Click is wired so the History column always lands on the
  // application's History pivot — even when the underlying row's
  // default click would otherwise open the form. We stop propagation
  // and prevent the default link navigation so only the explicit
  // `onView` handler fires.
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onView?.();
  };
  return html`
    <a
      class="history-link"
      href="#"
      onClick=${handleClick}
      title="View the application history timeline"
    >
      <svg class="history-clock" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" />
        <path d="M8 4.5v3.75L10.5 9.75" stroke-linecap="round" />
      </svg>
      View All (${count})
    </a>
  `;
}

function ReviewedByCell({ value }) {
  return html`<span class="reviewer-link">${value || '—'}</span>`;
}

// Small calendar glyph whose header band + day number are tinted with the
// month's accent color (see MONTH_COLORS), giving each date value a
// color-coded, month-specific icon. The day number sits in the body so the
// icon doubles as a compact visual of the actual date.
function MonthDateIcon({ iso }) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  const m = d.getMonth();
  const day = d.getDate();
  const color = MONTH_COLORS[m] || '#616161';
  return html`
    <svg class="month-date-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="2" fill="#ffffff" stroke=${color} stroke-width="1.1" />
      <rect x="2" y="3" width="12" height="3.4" rx="2" fill=${color} />
      <rect x="2" y="4.6" width="12" height="1.8" fill=${color} />
      <line x1="5.5" y1="1.7" x2="5.5" y2="3.6" stroke=${color} stroke-width="1.4" stroke-linecap="round" />
      <line x1="10.5" y1="1.7" x2="10.5" y2="3.6" stroke=${color} stroke-width="1.4" stroke-linecap="round" />
      <text x="8" y="12.1" text-anchor="middle" font-size="6.2" font-weight="700" fill=${color} font-family="inherit">${day}</text>
    </svg>
  `;
}

// A date value rendered as a month-colored calendar icon + formatted text.
// Shared by the Submission Date and Review Date columns.
function MonthDateValue({ iso, className }) {
  const formatted = formatDate(iso);
  if (!formatted) return html`<span class="date-cell is-empty">—</span>`;
  return html`
    <span class=${`date-cell${className ? ` ${className}` : ''}`}>
      <${MonthDateIcon} iso=${iso} />
      <span class="date-cell-text">${formatted}</span>
    </span>
  `;
}

function ReviewDateCell({ date, status }) {
  const formatted = formatDate(date);
  if (!formatted) return '—';
  // Keep the approve/decline text tint as a secondary cue; the month icon
  // is the primary (color-coded) glyph.
  const statusClass = status === 'Approved' ? 'review-date-approved'
    : status === 'Declined' ? 'review-date-rejected' : '';
  return html`<${MonthDateValue} iso=${date} className=${`review-date${statusClass ? ` ${statusClass}` : ''}`} />`;
}

// ---------- Per-application accessors ----------
// Flat rows from the Applications view carry `_program` and use that program's
// data; user-level rows aggregate across all programs the user holds.
function appPrograms(row) {
  return row._program ? [row._program] : (row.programs || []);
}
function appLevels(row) {
  return appPrograms(row).map(p => row.applications?.[p]?.level).filter(Boolean);
}
function appStatuses(row) {
  return appPrograms(row).map(p => row.applications?.[p]?.status).filter(Boolean);
}
function appReviewers(row) {
  return appPrograms(row).map(p => row.applications?.[p]?.reviewedBy).filter(Boolean);
}
function appReviewDates(row) {
  return appPrograms(row).map(p => row.applications?.[p]?.reviewDate).filter(Boolean);
}
function appSubmitDates(row) {
  return appPrograms(row).map(p => row.applications?.[p]?.submitDate).filter(Boolean);
}
function appHistories(row) {
  return appPrograms(row).flatMap(p => row.applications?.[p]?.history || []);
}

// Computes the "Current Tier" for a row: the previous (one-step-lower) level
// of the user's highest-tier active application across all of their programs.
// Returns the level name (e.g. "Explorer"), or null if the user is at the
// lowest tier in every program (no prior achievement to surface).
function currentTierFor(row) {
  const candidates = appLevels(row)
    .map(lvl => previousLevelForApplication(lvl))
    .filter(Boolean)
    .map(lvl => ({ level: lvl, tier: APPLICATION_TIER[lvl] || 0 }));
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.tier - a.tier);
  return candidates[0].level;
}

// Auto-assignment: any badge whose `assignedTiers` array includes the given
// application level is granted "for free" to users whose current tier is
// that level. Reads from `BADGE_MAP` (kept in sync with the App's `badges`
// state via useMemo), so updates propagate immediately when a badge's
// assigned tiers change in Badge Management.
function tierBadgeIds(level) {
  if (!level) return [];
  return Object.values(BADGE_MAP)
    .filter(b => Array.isArray(b.assignedTiers) && b.assignedTiers.includes(level))
    .map(b => b.id);
}
// Returns the user's full badge list with tier-mapped badges merged in. The
// manually-assigned ids come first (preserving order), then any auto badges
// not already present. Use this anywhere we display, filter, count, or sort
// by a user's badges so the auto-assignment is reflected everywhere.
function effectiveBadgeIds(user) {
  const manual = (user && user.badges) || [];
  const auto = tierBadgeIds(currentTierFor(user));
  if (auto.length === 0) return manual;
  const seen = new Set(manual);
  const merged = manual.slice();
  for (const id of auto) {
    if (!seen.has(id)) { seen.add(id); merged.push(id); }
  }
  return merged;
}

// ---------- AI Analysis ----------
// Deterministic per-(user, program) "AI score" 0–99 used as a stand-in for a
// real model output. Bucketed into Decline / Review / Approve recommendations
// rendered as a R-Y-G gauge in the Application Management table.
function aiScoreFor(row) {
  const program = row?._program || (row?.programs || [])[0] || '';
  const id = Number(row?.id) || 0;
  const seed = (id * 73856093) ^ (program.length * 19349663) ^ ((program.charCodeAt(0) || 0) * 83492791);
  const x = Math.abs(Math.sin(seed)) * 10000;
  return Math.floor((x - Math.floor(x)) * 100);
}
const AI_RECS = {
  green:  { label: 'Approved',     color: '#107c10', bg: '#e6f4e6' },
  yellow: { label: 'Needs review', color: '#876200', bg: '#fff4ce' },
  red:    { label: 'Declined',     color: '#a4262c', bg: '#fde7e9' },
};
// Score cut-points that bucket an AI score into a recommendation:
//   score < review           → Declined
//   review <= score < approve → Needs review
//   score >= approve          → Approved
// User-configurable via the Application settings flyout; persisted to
// localStorage and mirrored into this module-level `AI_THRESHOLDS` (kept in
// sync from the App via useMemo) so every score-derived read — table gauge,
// sub-tab counts/filtering, dashboard — reflects the current cut-points.
const AI_THRESHOLDS_DEFAULT = { review: 34, approve: 67 };
const AI_THRESHOLDS_KEY = 'ai_score_thresholds';
function loadAiThresholds() {
  try {
    const raw = JSON.parse(localStorage.getItem(AI_THRESHOLDS_KEY) || 'null');
    if (raw && Number.isFinite(raw.review) && Number.isFinite(raw.approve)
        && raw.review >= 1 && raw.approve <= 99 && raw.review < raw.approve) {
      return { review: Math.round(raw.review), approve: Math.round(raw.approve) };
    }
  } catch { /* ignore malformed/unavailable storage */ }
  return { ...AI_THRESHOLDS_DEFAULT };
}
function saveAiThresholds(t) {
  try { localStorage.setItem(AI_THRESHOLDS_KEY, JSON.stringify(t)); } catch { /* ignore */ }
}
let AI_THRESHOLDS = loadAiThresholds();
function aiRecommendation(score) {
  if (score >= AI_THRESHOLDS.approve) return { tone: 'green',  ...AI_RECS.green };
  if (score >= AI_THRESHOLDS.review)  return { tone: 'yellow', ...AI_RECS.yellow };
  return { tone: 'red', ...AI_RECS.red };
}

// Curated signal pools the mock "model" draws from to compose a brief,
// human-readable breakdown of each application. Real signals (pillar,
// evidence, status) are layered on top where the data exists.
const AI_STRENGTHS = [
  'Consistent Microsoft Learn progress across the required modules',
  'Narrative aligns closely with the selected pillar',
  'Verifiable evidence of measurable classroom impact',
  'Clear leadership and peer-mentoring signals',
  'Complete profile with confirmed contact and school details',
  'Sustained community engagement across multiple terms',
  'Goals are specific with concrete, measurable outcomes',
];
const AI_RISKS = [
  'Supporting evidence is missing or hard to verify',
  'Pillar responses are brief and could use more depth',
  'Limited activity during the most recent review period',
  'A few required profile fields are still incomplete',
  'Impact claims are not backed by supporting metrics',
  'Minor inconsistencies that a reviewer should confirm',
];

// Deterministic, per-(user, program) qualitative breakdown to accompany the
// 0–100 score. Seeded so the same application always yields the same write-up.
function aiBreakdownFor(row) {
  const score = aiScoreFor(row);
  const rec = aiRecommendation(score);
  const program = row?._program || (row?.programs || [])[0] || '';
  const pa = row?.applications?.[program] || {};
  const survey = pa.survey || {};
  const level = pa.level || program || 'this application';

  // Small seeded PRNG so selections are stable per application.
  let s = ((Number(row?.id) || 1) * 2654435761) ^ (program.length * 40503) ^ (score * 2246822519);
  const rng = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  const pick = (arr, n) => {
    const pool = arr.slice();
    const out = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
    return out;
  };

  const nStr = rec.tone === 'green' ? 3 : rec.tone === 'yellow' ? 2 : 1;
  const nRisk = rec.tone === 'green' ? 1 : rec.tone === 'yellow' ? 2 : 3;
  const strengths = pick(AI_STRENGTHS, nStr);
  const risks = pick(AI_RISKS, nRisk);

  // Layer in a couple of data-grounded bullets when the survey provides them.
  const chosen = PILLARS.find(pl => pl.key === survey.chosenPillar);
  if (chosen) strengths.unshift(`Focused on ${chosen.title.replace(/^Pillar \d+: /, '')}`);
  if (!survey.evidenceLink) risks.unshift('No evidence link attached to the submission');

  const summaryByTone = {
    green: `Strong candidate for ${level}. The submission meets the key criteria with limited risk.`,
    yellow: `Borderline submission for ${level}. Several strengths, but a few areas need reviewer confirmation.`,
    red: `Weak submission for ${level}. Multiple gaps suggest it does not yet meet the bar.`,
  };

  return { score, rec, summary: summaryByTone[rec.tone], strengths, risks };
}

// Flat horizontal R-Y-G bar with a thumb marker at `score` (0..100) and the
// recommendation label as a tinted pill on the right. Three equal 33% segments
// map to Decline / Review / Approve via hard-stop gradient steps so the
// boundaries read crisply at small sizes.
// Color stops mirroring the `.ai-bar-track` CSS gradient exactly, so the
// score chip's background can be sampled from the same curve the marker
// sits on — the chip color therefore always matches the marker's position
// along the gauge.
const AI_GAUGE_STOPS = [
  { p: 0,   c: [224, 64, 63] },
  { p: 22,  c: [224, 64, 63] },
  { p: 34,  c: [239, 122, 61] },
  { p: 48,  c: [245, 184, 0] },
  { p: 56,  c: [245, 184, 0] },
  { p: 68,  c: [140, 193, 82] },
  { p: 82,  c: [41, 167, 69] },
  { p: 100, c: [31, 155, 60] },
];
// Sample the gauge gradient at `score` (0..100) and return a background /
// foreground pair. Foreground flips to dark on the bright mid-scale yellows
// so the number stays legible across the whole track.
function aiScoreColor(score) {
  const s = Math.max(0, Math.min(100, score));
  let lo = AI_GAUGE_STOPS[0];
  let hi = AI_GAUGE_STOPS[AI_GAUGE_STOPS.length - 1];
  for (let i = 0; i < AI_GAUGE_STOPS.length - 1; i++) {
    if (s >= AI_GAUGE_STOPS[i].p && s <= AI_GAUGE_STOPS[i + 1].p) {
      lo = AI_GAUGE_STOPS[i];
      hi = AI_GAUGE_STOPS[i + 1];
      break;
    }
  }
  const span = (hi.p - lo.p) || 1;
  const t = (s - lo.p) / span;
  const [r, g, b] = lo.c.map((c, i) => Math.round(c + (hi.c[i] - c) * t));
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return { bg: `rgb(${r}, ${g}, ${b})`, fg: lum > 0.62 ? '#3a2600' : '#ffffff', rgb: [r, g, b] };
}
function AIAnalysisGauge({ score }) {
  const clamped = Math.max(0, Math.min(100, score));
  const { bg, fg, rgb } = aiScoreColor(clamped);
  const [r, g, b] = rgb;
  const ring = `rgba(${r}, ${g}, ${b}, 0.55)`;
  // Score value: flat, solid sampled color — no gloss, glow, or shadow, so it
  // reads as a colored label rather than a clickable button.
  const scoreStyle = {
    color: fg,
    background: bg,
  };
  // Marker: white thumb with a colored center dot + same-hue ring, so it
  // reads as part of the score's color while staying crisp on the track.
  const markerStyle = {
    left: `${clamped}%`,
    background: `radial-gradient(circle at 50% 50%, ${bg} 0 2.4px, #ffffff 2.7px)`,
    boxShadow: `0 0 0 1.5px ${ring}, 0 1px 4px rgba(0,0,0,0.3)`,
  };
  return html`
    <div class="ai-bar" aria-label=${`AI Analysis score ${clamped} of 100`}>
      <span class="ai-bar-score" style=${scoreStyle}>${clamped}</span>
      <div class="ai-bar-track" style=${{ '--ai-pct': `${clamped}%` }} role="img" aria-hidden="true">
        <span class="ai-bar-marker" style=${markerStyle}></span>
      </div>
    </div>
  `;
}

function renderCell(col, row, handlers) {
  const v = row[col.key];
  if (col.key === 'badges') return html`<${BadgesCell} badgeIds=${effectiveBadgeIds(row)} />`;
  if (col.key === 'application') {
    return html`<${ApplicationCell}
      applications=${row.applications}
      programs=${appPrograms(row)}
      onOpenSurvey=${handlers?.onOpenSurvey}
    />`;
  }
  if (col.key === 'programs') {
    return html`<${ProgramsCell} programs=${appPrograms(row)} />`;
  }
  if (col.key === 'currentTier') {
    const lvl = currentTierFor(row);
    if (!lvl) return html`<span style=${{ color: '#888' }}>—</span>`;
    const tier = APPLICATION_TIER[lvl];
    // The user actively holds this tier, so the matching status is
    // always Approved — render the green check next to the pill so the
    // column reads consistently with the Application + Status columns.
    return html`
      <span class="current-tier-cell">
        <span class="current-tier-rank" aria-hidden="true">Tier ${tier}</span>
        <${ApplicationPill} value=${lvl} status="Approved" />
      </span>
    `;
  }
  if (col.key === 'status') {
    const statuses = appStatuses(row);
    if (statuses.length === 0) return '—';
    if (statuses.length === 1) return html`<${StatusBadgeCell} value=${statuses[0]} />`;
    return html`
      <div class="program-pill-group">
        ${statuses.map((s, idx) => html`<${React.Fragment} key=${idx}><${StatusBadgeCell} value=${s} /><//>`)}
      </div>
    `;
  }
  if (col.key === 'reviewedBy') {
    const list = appReviewers(row);
    if (list.length === 0) return html`<${ReviewedByCell} value="" />`;
    if (list.length === 1) return html`<${ReviewedByCell} value=${list[0]} />`;
    return html`<span class="reviewer-link">${list.join(', ')}</span>`;
  }
  if (col.key === 'reviewDate') {
    if (row._program) {
      const pa = row.applications?.[row._program] || {};
      return html`<${ReviewDateCell} date=${pa.reviewDate} status=${pa.status} />`;
    }
    const isos = appReviewDates(row).filter(Boolean);
    if (isos.length === 0) return '—';
    return html`<div class="date-cell-group">
      ${isos.map((iso, i) => html`<${MonthDateValue} key=${i} iso=${iso} />`)}
    </div>`;
  }
  if (col.key === 'submitDate') {
    if (row._program) {
      const pa = row.applications?.[row._program] || {};
      return html`<${MonthDateValue} iso=${pa.submitDate} />`;
    }
    const isos = appSubmitDates(row).filter(Boolean);
    if (isos.length === 0) return '—';
    return html`<div class="date-cell-group">
      ${isos.map((iso, i) => html`<${MonthDateValue} key=${i} iso=${iso} />`)}
    </div>`;
  }
  if (col.key === 'history') {
    return html`<${HistoryCell} history=${appHistories(row)} onView=${handlers?.onViewHistory} />`;
  }
  if (col.key === 'aiAnalysis') {
    // Only meaningful on per-application rows (Application Management view).
    if (!row._program) return html`<span style=${{ color: '#888' }}>—</span>`;
    return html`<${AIAnalysisGauge} score=${aiScoreFor(row)} />`;
  }
  if (col.key === 'country') {
    if (!v) return '—';
    return html`
      <span class="country-cell">
        <span class="country-flag" aria-hidden="true">${COUNTRY_FLAG[v] || '🌐'}</span>
        <span class="country-name">${v}</span>
      </span>
    `;
  }
  if (col.key === 'applicant') return html`<${ApplicantCell} row=${row} />`;
  if (col.key === 'userId') return html`<span class="user-id-pill">${v}</span>`;
  if (col.key === 'msLearnId') return v ? html`<span class="mslearn-pill">${v}</span>` : '—';
  if (col.key === 'issuedAt') return formatDate(v) || '—';
  if (col.filterType === 'bool') return html`<${BoolCell} value=${v} />`;
  if (col.key === 'additionalEmail') return v || '—';
  return v;
}

function cellTitle(col, row) {
  if (col.key === 'badges') {
    const labels = effectiveBadgeIds(row).map(id => BADGE_MAP[id]?.label).filter(Boolean);
    return labels.join(', ');
  }
  if (col.key === 'applicant') {
    return `${row.firstName || ''} ${row.lastName || ''}`.trim() + ` · ${row.primaryEmail || ''}`;
  }
  if (col.key === 'history') {
    return appHistories(row).map(h => `${formatDate(h.date)} — ${h.text}`).join('\n');
  }
  if (col.key === 'programs') {
    return appPrograms(row).join(', ');
  }
  if (col.key === 'application') {
    return appPrograms(row)
      .map(p => row.applications?.[p]?.level && `${p}: ${row.applications[p].level}`)
      .filter(Boolean)
      .join(' · ');
  }
  if (col.key === 'currentTier') {
    const lvl = currentTierFor(row);
    return lvl ? `Tier ${APPLICATION_TIER[lvl]} — ${lvl}` : '';
  }
  if (col.key === 'status') return appStatuses(row).join(', ');
  if (col.key === 'reviewedBy') return appReviewers(row).join(', ');
  if (col.key === 'reviewDate') return appReviewDates(row).map(d => formatDate(d)).join(', ');
  if (col.key === 'submitDate') return appSubmitDates(row).map(d => formatDate(d)).join(', ');
  if (col.key === 'aiAnalysis') {
    if (!row._program) return '';
    const s = aiScoreFor(row);
    return `${aiRecommendation(s).label} — score ${s}/100`;
  }
  if (col.key === 'issuedAt') return formatDate(row[col.key]);
  if (col.filterType === 'bool') return row[col.key] ? 'Yes' : 'No';
  return String(row[col.key] ?? '');
}

// ---------- Filter fields ----------
function FilterField({ col, value, onChange }) {
  if (col.filterType === 'text') {
    return html`
      <${Input}
        size="small"
        placeholder="Contains…"
        value=${value}
        onChange=${(_, data) => onChange(data.value)}
      />
    `;
  }
  // All dropdown filters below are multi-select. The selected values are
  // stored as a string array on the active filter; an empty array means "no
  // constraint" so the row passes regardless of the column value.
  if (col.filterType === 'bool') {
    const selected = Array.isArray(value) ? value : [];
    const display = selected.length === 0
      ? ''
      : selected.map(v => BOOL_LABEL[v] ?? v).join(', ');
    return html`
      <${Dropdown}
        multiselect
        size="small"
        placeholder="All"
        value=${display}
        selectedOptions=${selected}
        onOptionSelect=${(_, data) => onChange(data.selectedOptions || [])}
      >
        <${Option} value="true">Yes<//>
        <${Option} value="false">No<//>
      <//>
    `;
  }
  if (col.filterType === 'enum') {
    const selected = Array.isArray(value) ? value : [];
    const display = selected.length === 0 ? '' : selected.join(', ');
    return html`
      <${Dropdown}
        multiselect
        size="small"
        placeholder="All"
        value=${display}
        selectedOptions=${selected}
        onOptionSelect=${(_, data) => onChange(data.selectedOptions || [])}
      >
        ${col.options.map(o => html`<${Option} key=${o} value=${o}>${o}<//>`)}
      <//>
    `;
  }
  if (col.filterType === 'badge') {
    // Multi-select badge filter. Stores badge ids in state but displays the
    // human-readable label and a small preview pill in each option.
    const selected = Array.isArray(value) ? value : [];
    const display = selected.length === 0
      ? ''
      : selected.map(id => BADGE_MAP[id]?.label || id).join(', ');
    return html`
      <${Dropdown}
        multiselect
        size="small"
        placeholder="All"
        value=${display}
        selectedOptions=${selected}
        onOptionSelect=${(_, data) => onChange(data.selectedOptions || [])}
      >
        ${ALL_BADGES.map(b => html`
          <${Option} key=${b.id} value=${b.id} text=${b.label}>
            <span class="filter-badge-option">
              ${renderBadge(b, 'small')}
              <span class="filter-badge-option-label">${b.label}</span>
            </span>
          <//>
        `)}
      <//>
    `;
  }
  return null;
}

// Status pills get semantic colors when active so the filter affordance
// hints at what's being filtered for. Anything outside the canonical set
// falls back to the neutral blue tone.
function pillToneForStatus(opt) {
  if (opt === 'Approved') return 'green';
  if (opt === 'Declined') return 'red';
  return 'blue';
}
function pillToneForKey(columnKey, opt) {
  if (columnKey === 'status') return pillToneForStatus(opt);
  if (columnKey === 'application') return 'tier';
  if (columnKey === 'program') return 'blue';
  return 'neutral';
}

// Always-present filter pill rows for fields like Status and Application.
// Each row renders one toggleable pill per allowed value; clicking a pill
// adds/removes its value from the corresponding `activeFilters` entry's
// `value` array (multi-select OR semantics, identical to the chip-based
// dropdown filter so the matching code already does the right thing).
function FilterPillsBar({ filters, columnKeys, onUpdate }) {
  const byKey = new Map(filters.map(f => [f.columnKey, f]));
  const rows = columnKeys
    .map(key => COLUMN_MAP[key])
    .filter(col => col && Array.isArray(col.options) && col.options.length > 0);
  if (rows.length === 0) return null;
  return html`
    <div class="filter-pills-bar" role="region" aria-label="Quick filters">
      ${rows.map(col => {
        const key = col.key;
        const entry = byKey.get(key);
        const selected = Array.isArray(entry?.value) ? entry.value : [];
        const togglePill = (opt) => {
          const next = selected.includes(opt)
            ? selected.filter(v => v !== opt)
            : [...selected, opt];
          onUpdate(key, next);
        };
        return html`
          <div class="filter-pills-row" key=${key}>
            <span class="filter-pills-label">${col.label}:</span>
            <div class="filter-pills">
              ${col.options.map(opt => {
                const active = selected.includes(opt);
                const tone = pillToneForKey(key, opt);
                return html`
                  <button
                    type="button"
                    key=${opt}
                    class=${`filter-pill is-tone-${tone}${active ? ' is-active' : ''}`}
                    aria-pressed=${active}
                    onClick=${() => togglePill(opt)}
                  >
                    ${opt}
                  </button>
                `;
              })}
            </div>
          </div>
        `;
      })}
    </div>
  `;
}

function FilterChip({ col, value, op, onChange, onOpChange, onRemove }) {
  const ops = FILTER_OP_PAIR[col.filterType] || ['is', 'is_not'];
  const currentOp = ops.includes(op) ? op : ops[0];
  return html`
    <div class="filter-chip">
      <span class="chip-label">${col.label}</span>
      <div class="chip-op">
        <${Dropdown}
          size="small"
          value=${FILTER_OP_LABEL[currentOp]}
          selectedOptions=${[currentOp]}
          onOptionSelect=${(_, data) => onOpChange?.(data.optionValue)}
          aria-label=${`${col.label} filter operator`}
        >
          ${ops.map(o => html`
            <${Option} key=${o} value=${o}>${FILTER_OP_LABEL[o]}<//>
          `)}
        <//>
      </div>
      <div class="chip-field">
        <${FilterField} col=${col} value=${value} onChange=${onChange} />
      </div>
      <${Button}
        size="small"
        appearance="subtle"
        aria-label=${`Remove ${col.label} filter`}
        icon=${html`<${DismissIcon} />`}
        onClick=${onRemove}
      />
    </div>
  `;
}

// ---------- Sorting ----------
function sortValueFor(col, row) {
  const t = col.sortType;
  if (t === 'applicant') {
    return `${row.firstName || ''} ${row.lastName || ''}`.trim().toLowerCase();
  }
  if (t === 'badgeCount') return effectiveBadgeIds(row).length;
  if (t === 'historyCount') return appHistories(row).length;
  if (t === 'programs') {
    const list = appPrograms(row);
    if (list.length === 0) return null;
    return list.slice().sort().join(',').toLowerCase();
  }
  if (t === 'application') {
    const vals = appLevels(row);
    if (vals.length === 0) return null;
    return vals.join(',').toLowerCase();
  }
  if (t === 'currentTier') {
    const lvl = currentTierFor(row);
    return lvl ? APPLICATION_TIER[lvl] : null;
  }
  if (col.key === 'status') {
    const v = appStatuses(row).join(',').toLowerCase();
    return v || null;
  }
  if (col.key === 'reviewedBy') {
    const v = appReviewers(row).join(',').toLowerCase();
    return v || null;
  }
  if (col.key === 'reviewDate') {
    const dates = appReviewDates(row).map(d => Date.parse(d)).filter(Number.isFinite);
    if (dates.length === 0) return null;
    return Math.max(...dates);
  }
  if (col.key === 'submitDate') {
    const dates = appSubmitDates(row).map(d => Date.parse(d)).filter(Number.isFinite);
    if (dates.length === 0) return null;
    return Math.max(...dates);
  }
  if (t === 'aiAnalysis') {
    return row._program ? aiScoreFor(row) : null;
  }
  if (t === 'number') {
    const n = Number(row[col.key]);
    return Number.isFinite(n) ? n : null;
  }
  if (t === 'date') {
    const v = row[col.key];
    if (!v) return null;
    const ms = Date.parse(v);
    return Number.isFinite(ms) ? ms : null;
  }
  if (t === 'bool') return !!row[col.key];
  // default string
  const s = row[col.key];
  if (s === null || s === undefined || s === '') return null;
  return String(s).toLowerCase();
}

function compareRows(col, a, b) {
  const va = sortValueFor(col, a);
  const vb = sortValueFor(col, b);
  // Empty / missing values always sort to the end regardless of direction
  const aEmpty = va === null || va === undefined || va === '';
  const bEmpty = vb === null || vb === undefined || vb === '';
  if (aEmpty && bEmpty) return 0;
  if (aEmpty) return 1;
  if (bEmpty) return -1;
  if (typeof va === 'number' && typeof vb === 'number') return va - vb;
  if (typeof va === 'boolean' && typeof vb === 'boolean') return (va === vb) ? 0 : (va ? 1 : -1);
  return String(va).localeCompare(String(vb), undefined, { numeric: true, sensitivity: 'base' });
}

// ---------- Filter evaluation ----------
function searchableText(col, row) {
  if (col.key === 'applicant') {
    return `${row.firstName || ''} ${row.lastName || ''} ${row.primaryEmail || ''}`;
  }
  if (col.key === 'history') {
    return appHistories(row).map(h => `${h.date} ${h.text}`).join(' ');
  }
  if (col.key === 'programs') return appPrograms(row).join(' ');
  if (col.key === 'application') return appLevels(row).join(' ');
  if (col.key === 'status') return appStatuses(row).join(' ');
  if (col.key === 'reviewedBy') return appReviewers(row).join(' ');
  if (col.key === 'reviewDate') return appReviewDates(row).join(' ');
  if (col.key === 'submitDate') return appSubmitDates(row).join(' ');
  if (col.key === 'currentTier') {
    const lvl = currentTierFor(row);
    return lvl || '';
  }
  if (col.key === 'aiAnalysis') {
    return row._program ? aiRecommendation(aiScoreFor(row)).label : '';
  }
  return String(row[col.key] ?? '');
}

function matchesActiveFilters(row, activeFilters) {
  for (const f of activeFilters) {
    const col = COLUMN_MAP[f.columnKey];
    if (!col || !col.filterType) continue;
    const v = f.value;

    // First compute whether the row matches this filter (positive form),
    // then invert at the end if the operator is the negative variant.
    // Dropdown filters are multi-select: `v` is an array of selected values
    // and the row matches if ANY selected value matches the row's value(s).
    // An empty array means "no constraint" — skip the filter entirely.
    let matched;
    if (col.filterType === 'text') {
      if (!v) continue; // empty text == no constraint
      matched = searchableText(col, row).toLowerCase().includes(v.toLowerCase());
    } else if (col.filterType === 'bool') {
      const sel = Array.isArray(v) ? v : (v === 'all' || v == null ? [] : [v]);
      if (sel.length === 0) continue;
      matched = sel.includes(String(row[col.key]));
    } else if (col.filterType === 'badge') {
      const sel = Array.isArray(v) ? v : (v === 'all' || v == null ? [] : [v]);
      if (sel.length === 0) continue;
      matched = effectiveBadgeIds(row).some(id => sel.includes(id));
    } else if (col.filterType === 'enum') {
      const sel = Array.isArray(v) ? v : (v === 'all' || v == null ? [] : [v]);
      if (sel.length === 0) continue;
      if (col.key === 'programs') {
        matched = appPrograms(row).some(p => sel.includes(p));
      } else if (col.key === 'application') {
        matched = appLevels(row).some(p => sel.includes(p));
      } else if (col.key === 'status') {
        matched = appStatuses(row).some(p => sel.includes(p));
      } else if (col.key === 'reviewedBy') {
        matched = appReviewers(row).some(p => sel.includes(p));
      } else if (col.key === 'currentTier') {
        matched = sel.includes(currentTierFor(row));
      } else if (col.key === 'aiAnalysis') {
        matched = row._program ? sel.includes(aiRecommendation(aiScoreFor(row)).label) : false;
      } else {
        matched = sel.includes(row[col.key]);
      }
    } else {
      continue;
    }

    const passes = FILTER_OP_NEGATIVE.has(f.op) ? !matched : matched;
    if (!passes) return false;
  }
  return true;
}

function matchesGlobalSearch(row, q) {
  if (!q) return true;
  const needle = q.toLowerCase();
  for (const c of COLUMNS) {
    if (c.key === 'badges') {
      const labels = effectiveBadgeIds(row).map(id => BADGE_MAP[id]?.label ?? '').join(' ').toLowerCase();
      if (labels.includes(needle)) return true;
      continue;
    }
    if (c.key === 'applicant' || c.key === 'history' || c.key === 'programs' || c.key === 'application'
        || c.key === 'status' || c.key === 'reviewedBy' || c.key === 'reviewDate' || c.key === 'submitDate' || c.key === 'currentTier') {
      if (searchableText(c, row).toLowerCase().includes(needle)) return true;
      continue;
    }
    const raw = row[c.key];
    if (typeof raw === 'boolean') {
      if ((raw ? 'yes' : 'no').includes(needle) || (raw ? 'true' : 'false').includes(needle)) return true;
      continue;
    }
    if (String(raw ?? '').toLowerCase().includes(needle)) return true;
  }
  return false;
}

// ---------- Columns drawer ----------
function ColumnsDrawer({ open, onOpenChange, columnState, onToggleVisible, onMove, onReset, onDragReorder }) {
  const [draggedIdx, setDraggedIdx] = useState(null);
  const [dropIdx, setDropIdx] = useState(null);

  const visibleCount = columnState.filter(c => c.visible).length;

  const handleDragStart = (e, idx) => {
    setDraggedIdx(idx);
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', String(idx)); } catch {}
  };
  const handleDragOver = (e, idx) => {
    if (draggedIdx === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dropIdx !== idx) setDropIdx(idx);
  };
  const handleDragLeave = (idx) => { if (dropIdx === idx) setDropIdx(null); };
  const handleDrop = (e, idx) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) {
      setDraggedIdx(null); setDropIdx(null); return;
    }
    onDragReorder(draggedIdx, idx);
    setDraggedIdx(null); setDropIdx(null);
  };
  const handleDragEnd = () => { setDraggedIdx(null); setDropIdx(null); };

  return html`
    <${OverlayDrawer}
      position="end"
      open=${open}
      onOpenChange=${(_, data) => onOpenChange(data.open)}
      size="small"
    >
      <${DrawerHeader}>
        <${DrawerHeaderTitle}
          action=${html`
            <${Button}
              appearance="subtle"
              aria-label="Close"
              icon=${html`<${DismissIcon} />`}
              onClick=${() => onOpenChange(false)}
            />
          `}
        >
          Edit columns
        <//>
      <//>
      <${DrawerBody}>
        <p class="drawer-hint">
          Check a column to show it in the table. Drag, or use the arrow buttons, to reorder.
        </p>
        <div class="col-list">
          ${columnState.map((c, idx) => {
            const col = COLUMN_MAP[c.key];
            const isDragging = draggedIdx === idx;
            const isDropTarget = dropIdx === idx && draggedIdx !== null && draggedIdx !== idx;
            const disableHide = c.visible && visibleCount === 1;
            return html`
              <div
                key=${c.key}
                class=${`col-item${isDragging ? ' is-dragging' : ''}${isDropTarget ? ' is-drop-target' : ''}`}
                draggable="true"
                onDragStart=${(e) => handleDragStart(e, idx)}
                onDragOver=${(e) => handleDragOver(e, idx)}
                onDragLeave=${() => handleDragLeave(idx)}
                onDrop=${(e) => handleDrop(e, idx)}
                onDragEnd=${handleDragEnd}
              >
                <span class="drag-handle" aria-label="Drag to reorder" title="Drag to reorder">
                  <${GripIcon} />
                </span>
                <${Checkbox}
                  checked=${c.visible}
                  disabled=${disableHide}
                  onChange=${(_, data) => onToggleVisible(c.key, !!data.checked)}
                  label=""
                />
                <span class="col-name">${col.label}</span>
                <div class="move-buttons">
                  <${Button}
                    size="small" appearance="subtle"
                    aria-label=${`Move ${col.label} up`}
                    icon=${html`<${ChevronUpIcon} />`}
                    disabled=${idx === 0}
                    onClick=${() => onMove(idx, idx - 1)}
                  />
                  <${Button}
                    size="small" appearance="subtle"
                    aria-label=${`Move ${col.label} down`}
                    icon=${html`<${ChevronDownIcon} />`}
                    disabled=${idx === columnState.length - 1}
                    onClick=${() => onMove(idx, idx + 1)}
                  />
                </div>
              </div>
            `;
          })}
        </div>
        <div class="drawer-footer">
          <${Button} appearance="secondary" onClick=${onReset}>Reset to default<//>
        </div>
      <//>
    <//>
  `;
}

// ---------- Bulk badges drawer ----------
function BulkBadgesDrawer({ mode, selectedUserCount, onApply, onCancel }) {
  const [picked, setPicked] = useState(() => new Set());
  const [query, setQuery] = useState('');

  // Reset state whenever drawer opens for a new mode
  useEffect(() => {
    if (mode) {
      setPicked(new Set());
      setQuery('');
    }
  }, [mode]);

  const open = !!mode;
  const titleText = mode === 'remove' ? 'Remove badges from users' : 'Assign badges to users';
  const applyText = mode === 'remove' ? 'Remove from selected' : 'Assign to selected';
  const q = query.trim().toLowerCase();
  const visible = q
    ? ALL_BADGES.filter(b => b.label.toLowerCase().includes(q))
    : ALL_BADGES;

  const togglePick = (id) => {
    setPicked(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return html`
    <${OverlayDrawer}
      position="end"
      open=${open}
      onOpenChange=${(_, data) => !data.open && onCancel()}
      size="small"
    >
      <${DrawerHeader}>
        <${DrawerHeaderTitle}
          action=${html`
            <${Button}
              appearance="subtle"
              aria-label="Close"
              icon=${html`<${DismissIcon} />`}
              onClick=${onCancel}
            />
          `}
        >
          ${titleText}
        <//>
      <//>
      <${DrawerBody}>
        <p class="drawer-hint">
          ${mode === 'remove'
            ? `Select which badges to remove from ${selectedUserCount} selected user${selectedUserCount === 1 ? '' : 's'}.`
            : `Select which badges to add to ${selectedUserCount} selected user${selectedUserCount === 1 ? '' : 's'}.`
          }
        </p>
        <${SearchBox}
          placeholder="Search badges…"
          value=${query}
          onChange=${(_, data) => setQuery(data.value)}
          style=${{ width: '100%', marginBottom: '10px' }}
        />
        <div class="bulk-badge-list">
          ${visible.length === 0
            ? html`<div class="bulk-badge-empty">No badges match "${query}".</div>`
            : visible.map(b => html`
                <label
                  key=${b.id}
                  class=${`bulk-badge-row${picked.has(b.id) ? ' is-picked' : ''}`}
                >
                  <${Checkbox}
                    checked=${picked.has(b.id)}
                    onChange=${() => togglePick(b.id)}
                    label=""
                  />
                  <span class="bulk-badge-pill">${renderBadge(b, 'small')}</span>
                  <span class="bulk-badge-label">${b.label}</span>
                </label>
              `)
          }
        </div>
        <div class="drawer-footer">
          <${Button} appearance="secondary" onClick=${onCancel}>Cancel<//>
          <${Button}
            appearance="primary"
            disabled=${picked.size === 0}
            onClick=${() => onApply(Array.from(picked))}
          >
            ${applyText} (${picked.size})
          <//>
        </div>
      <//>
    <//>
  `;
}

// ---------- Profile page ----------
const PROFILE_TABS = [
  { value: 'details',      label: 'Details' },
  { value: 'home',         label: 'Home Address' },
  { value: 'organization', label: 'Organization' },
  { value: 'application',  label: 'Applications' },
  { value: 'badges',       label: 'Badges' },
];

function ProfilePage({ user, onSave, onCancel, onOpenSurvey }) {
  const [draft, setDraft] = useState(user);
  const [activeTab, setActiveTab] = useState('details');
  const close = () => onCancel && onCancel();

  const update = (key, val) => setDraft(d => ({ ...d, [key]: val }));

  // Auto-assigned badges flow from the user's current tier (configured in
  // Badge Management's "Assigned Tiers"). They're displayed as assigned but
  // can't be toggled off from the profile — the lock follows the tier.
  const autoBadgeIdSet = useMemo(
    () => new Set(tierBadgeIds(currentTierFor(draft))),
    [draft]
  );
  const effectiveBadgeList = useMemo(
    () => effectiveBadgeIds(draft),
    [draft]
  );

  const toggleBadge = (badgeId) => {
    if (autoBadgeIdSet.has(badgeId)) return;
    setDraft(d => ({
      ...d,
      badges: d.badges.includes(badgeId)
        ? d.badges.filter(b => b !== badgeId)
        : [...d.badges, badgeId]
    }));
  };

  const assignedSet = new Set(effectiveBadgeList);

  const fullName = `${draft.firstName} ${draft.lastName}`.trim() || 'User';

  return html`
    <${React.Fragment}>
      <${DrawerHeader} className="user-details-header">
        <div class="profile-breadcrumb">
          <${Breadcrumb} aria-label="User breadcrumb">
            <${BreadcrumbItem}>
              <${BreadcrumbButton} onClick=${close}>User Management<//>
            <//>
            <${BreadcrumbDivider} />
            <${BreadcrumbItem}>
              <${BreadcrumbButton} current=${true}>${fullName}<//>
            <//>
          <//>
        </div>
        <${DrawerHeaderTitle}
          action=${html`
            <${Button}
              appearance="subtle"
              aria-label="Close"
              icon=${html`<${DismissIcon} />`}
              onClick=${close}
            />
          `}
        >
          <div class="ud-identity">
            <div class="profile-avatar">${initials(draft.firstName, draft.lastName)}</div>
            <div class="profile-title-group">
              <div class="profile-name">${fullName}</div>
              <div class="profile-sub">${draft.role} · ${draft.schoolName}</div>
            </div>
          </div>
        <//>
        <div class="profile-tabs ud-tabs">
          <${TabList}
            selectedValue=${activeTab}
            onTabSelect=${(_, data) => setActiveTab(data.value)}
          >
            ${PROFILE_TABS.map(t => html`
              <${Tab} key=${t.value} value=${t.value}>${t.label}<//>
            `)}
          <//>
        </div>
      <//>

      <${DrawerBody} className="user-details-body">

      ${activeTab === 'details' && html`
      <div class="profile-card">
        <h2 class="profile-section-title">Details</h2>
        <div class="profile-form">
          <${Field} label="ID">
            <div class="readonly-field">${draft.id}</div>
          <//>
          <${Field} label="Role">
            <${Dropdown}
              value=${draft.role}
              selectedOptions=${[draft.role]}
              onOptionSelect=${(_, data) => update('role', data.optionValue)}
            >
              ${roles.map(r => html`<${Option} key=${r} value=${r}>${r}<//>`)}
            <//>
          <//>

          <${Field} label="First Name">
            <${Input}
              value=${draft.firstName}
              onChange=${(_, data) => update('firstName', data.value)}
            />
          <//>
          <${Field} label="Last Name">
            <${Input}
              value=${draft.lastName}
              onChange=${(_, data) => update('lastName', data.value)}
            />
          <//>

          <${Field} label="Primary Email">
            <${Input}
              type="email"
              value=${draft.primaryEmail}
              onChange=${(_, data) => update('primaryEmail', data.value)}
            />
          <//>
          <${Field} label="Additional Email">
            <${Input}
              type="email"
              value=${draft.additionalEmail}
              placeholder="Optional"
              onChange=${(_, data) => update('additionalEmail', data.value)}
            />
          <//>

          <${Field} label="School Name">
            <${Dropdown}
              value=${draft.schoolName}
              selectedOptions=${[draft.schoolName]}
              onOptionSelect=${(_, data) => update('schoolName', data.optionValue)}
            >
              ${schools.map(s => html`<${Option} key=${s} value=${s}>${s}<//>`)}
            <//>
          <//>

          <${Field} label="Active">
            <${Switch}
              checked=${!!draft.active}
              onChange=${(_, data) => update('active', !!data.checked)}
              label=${draft.active ? 'Active' : 'Inactive'}
            />
          <//>
          <${Field} label="Email Confirmed">
            <${Switch}
              checked=${!!draft.emailConfirmed}
              onChange=${(_, data) => update('emailConfirmed', !!data.checked)}
              label=${draft.emailConfirmed ? 'Confirmed' : 'Unconfirmed'}
            />
          <//>
        </div>
      </div>

      <div class="profile-card">
        <h2 class="profile-section-title">Application & Certification</h2>
        <div class="profile-form">
          <${Field} label="User ID">
            <div class="readonly-field">${draft.userId || ''}</div>
          <//>
          <${Field} label="MSLearn ID">
            <${Input}
              value=${draft.msLearnId || ''}
              onChange=${(_, data) => update('msLearnId', data.value)}
            />
          <//>

          <${Field} label="Title">
            <${Dropdown}
              value=${draft.title || ''}
              selectedOptions=${[draft.title || '']}
              onOptionSelect=${(_, data) => update('title', data.optionValue)}
            >
              ${titles.map(t => html`<${Option} key=${t} value=${t}>${t}<//>`)}
            <//>
          <//>
          <${Field} label="Recipient Email">
            <${Input}
              type="email"
              value=${draft.recipientEmail || ''}
              onChange=${(_, data) => update('recipientEmail', data.value)}
            />
          <//>

          <${Field} label="Country">
            <${Dropdown}
              value=${draft.country || ''}
              selectedOptions=${[draft.country || '']}
              onOptionSelect=${(_, data) => update('country', data.optionValue)}
            >
              ${countries.map(c => html`<${Option} key=${c} value=${c}>${c}<//>`)}
            <//>
          <//>
          <${Field} label="Applicant">
            <${Switch}
              checked=${!!draft.applicant}
              onChange=${(_, data) => update('applicant', !!data.checked)}
              label=${draft.applicant ? 'Applicant' : 'Not an applicant'}
            />
          <//>

          <${Field} label="Issued At">
            <${Input}
              type="date"
              value=${draft.issuedAt || ''}
              onChange=${(_, data) => update('issuedAt', data.value)}
            />
          <//>
          <${Field} label="Current Tier">
            ${(() => {
              const lvl = currentTierFor(draft);
              if (!lvl) return html`<div class="readonly-field" style=${{ color: '#888' }}>—</div>`;
              const tier = APPLICATION_TIER[lvl];
              return html`
                <div class="readonly-field" style=${{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span class="current-tier-rank" aria-hidden="true">Tier ${tier}</span>
                  <${ApplicationPill} value=${lvl} />
                </div>
              `;
            })()}
          <//>

          <${Field} label="Programs" className="field-full">
            <div class="program-checkbox-row">
              ${PROGRAMS.map(p => {
                const checked = (draft.programs || []).includes(p);
                return html`
                  <${Checkbox}
                    key=${p}
                    label=${p}
                    checked=${checked}
                    onChange=${(_, data) => {
                      setDraft(d => {
                        const list = new Set(d.programs || []);
                        const nextApps = { ...(d.applications || {}) };
                        if (data.checked) {
                          list.add(p);
                          if (!nextApps[p]) {
                            nextApps[p] = {
                              level: '',
                              status: 'Needs review',
                              history: [],
                              reviewedBy: '',
                              submitDate: '',
                              reviewDate: '',
                              survey: defaultSurveyForProgram(0, d, p, '', 1),
                            };
                          }
                        } else {
                          list.delete(p);
                          delete nextApps[p];
                        }
                        return { ...d, programs: Array.from(list), applications: nextApps };
                      });
                    }}
                  />
                `;
              })}
            </div>
          <//>
        </div>
      </div>
      `}

      ${activeTab === 'home' && html`
      <div class="profile-card">
        <h2 class="profile-section-title">Home Address</h2>
        <div class="profile-form">
          <${Field} label="Home Address 1" className="field-full">
            <${Input}
              value=${draft.homeAddress1 || ''}
              onChange=${(_, data) => update('homeAddress1', data.value)}
            />
          <//>
          <${Field} label="Home Address 2" className="field-full">
            <${Input}
              value=${draft.homeAddress2 || ''}
              placeholder="Apt, suite, etc. (optional)"
              onChange=${(_, data) => update('homeAddress2', data.value)}
            />
          <//>
          <${Field} label="Home City">
            <${Input}
              value=${draft.homeCity || ''}
              onChange=${(_, data) => update('homeCity', data.value)}
            />
          <//>
          <${Field} label="Home State/Province">
            <${Input}
              value=${draft.homeStateProvince || ''}
              onChange=${(_, data) => update('homeStateProvince', data.value)}
            />
          <//>
          <${Field} label="Home Postal Code">
            <${Input}
              value=${draft.homePostalCode || ''}
              onChange=${(_, data) => update('homePostalCode', data.value)}
            />
          <//>
          <${Field} label="Home Country">
            <${Dropdown}
              value=${draft.homeCountry || ''}
              selectedOptions=${[draft.homeCountry || '']}
              onOptionSelect=${(_, data) => update('homeCountry', data.optionValue)}
            >
              ${countries.map(c => html`<${Option} key=${c} value=${c}>${c}<//>`)}
            <//>
          <//>
        </div>
      </div>
      `}

      ${activeTab === 'organization' && html`
      <div class="profile-card">
        <h2 class="profile-section-title">Organization</h2>
        <div class="profile-form">
          <${Field} label="Organization Name">
            <${Dropdown}
              value=${draft.organizationName || ''}
              selectedOptions=${[draft.organizationName || '']}
              onOptionSelect=${(_, data) => update('organizationName', data.optionValue)}
            >
              ${orgNames.map(o => html`<${Option} key=${o} value=${o}>${o}<//>`)}
            <//>
          <//>
          <${Field} label="Organization Role">
            <${Dropdown}
              value=${draft.organizationRole || ''}
              selectedOptions=${[draft.organizationRole || '']}
              onOptionSelect=${(_, data) => update('organizationRole', data.optionValue)}
            >
              ${orgRoles.map(r => html`<${Option} key=${r} value=${r}>${r}<//>`)}
            <//>
          <//>
          <${Field} label="School Type">
            <${Dropdown}
              value=${draft.schoolType || ''}
              selectedOptions=${[draft.schoolType || '']}
              onOptionSelect=${(_, data) => update('schoolType', data.optionValue)}
            >
              ${schoolTypes.map(t => html`<${Option} key=${t} value=${t}>${t}<//>`)}
            <//>
          <//>
          <${Field} label="Organization Website">
            <${Input}
              type="url"
              value=${draft.organizationWebsite || ''}
              onChange=${(_, data) => update('organizationWebsite', data.value)}
            />
          <//>

          <${Field} label="Organization Address 1" className="field-full">
            <${Input}
              value=${draft.orgAddress1 || ''}
              onChange=${(_, data) => update('orgAddress1', data.value)}
            />
          <//>
          <${Field} label="Organization Address 2" className="field-full">
            <${Input}
              value=${draft.orgAddress2 || ''}
              placeholder="Suite, floor, etc. (optional)"
              onChange=${(_, data) => update('orgAddress2', data.value)}
            />
          <//>
          <${Field} label="Organization City">
            <${Input}
              value=${draft.orgCity || ''}
              onChange=${(_, data) => update('orgCity', data.value)}
            />
          <//>
          <${Field} label="Organization State/Province">
            <${Input}
              value=${draft.orgStateProvince || ''}
              onChange=${(_, data) => update('orgStateProvince', data.value)}
            />
          <//>
          <${Field} label="Organization Postal Code">
            <${Input}
              value=${draft.orgPostalCode || ''}
              onChange=${(_, data) => update('orgPostalCode', data.value)}
            />
          <//>
          <${Field} label="Organization Country">
            <${Dropdown}
              value=${draft.orgCountry || ''}
              selectedOptions=${[draft.orgCountry || '']}
              onOptionSelect=${(_, data) => update('orgCountry', data.optionValue)}
            >
              ${countries.map(c => html`<${Option} key=${c} value=${c}>${c}<//>`)}
            <//>
          <//>
        </div>
      </div>
      `}

      ${activeTab === 'application' && html`
      <div class="appcard-list">
      ${(draft.programs || []).length === 0 && html`
        <div class="profile-card">
          <div class="empty-applications-hint">
            No programs selected. Go to the <strong>Details</strong> tab and pick one or more programs to add applications for this user.
          </div>
        </div>
      `}
      ${PROGRAMS.filter(p => (draft.programs || []).includes(p)).map(p => {
        const pa = draft.applications?.[p] || {};
        const s = pa.survey || {};
        const chosen = PILLARS.find(pl => pl.key === s.chosenPillar);
        const statusCls = `status-pill status-${(pa.status || '').toLowerCase().replace(/\s+/g, '-')}`;
        const statusDisplay = pa.status || '—';
        const programStyle = PROGRAM_STYLE[p] || { bg: '#eaeaea', fg: '#424242' };
        const historyCount = (pa.history || []).length;
        const appName = pa.level || p;
        const ai = aiBreakdownFor({ ...draft, _program: p });
        return html`
          <button
            type="button"
            key=${`prog-${p}`}
            class="appcard"
            onClick=${() => onOpenSurvey && onOpenSurvey(p)}
            aria-label=${`Open ${appName} application`}
          >
            <div class="appcard-head">
              <div class="appcard-identity">
                <span class="program-pill" style=${{ backgroundColor: programStyle.bg, color: programStyle.fg }}>${p}</span>
                ${pa.level
                  ? html`<${ApplicationPill} value=${pa.level} />`
                  : html`<span class="appcard-nolevel">No application level</span>`}
              </div>
              <span class=${statusCls}>
                <${StatusIcon} value=${pa.status} />
                ${statusDisplay}
              </span>
            </div>

            <div class="appcard-meta">
              <div class="appcard-meta-item">
                <span class="appcard-k">Submitted</span>
                <span class="appcard-v">${formatDate(pa.submitDate) || '—'}</span>
              </div>
              <div class="appcard-meta-item">
                <span class="appcard-k">Reviewed</span>
                <span class="appcard-v">${formatDate(pa.reviewDate) || '—'}</span>
              </div>
              <div class="appcard-meta-item">
                <span class="appcard-k">Reviewed by</span>
                <span class="appcard-v">${pa.reviewedBy || '—'}</span>
              </div>
              <div class="appcard-meta-item">
                <span class="appcard-k">History</span>
                <span class="appcard-v">${historyCount} event${historyCount === 1 ? '' : 's'}</span>
              </div>
              <div class="appcard-meta-item appcard-meta-wide">
                <span class="appcard-k">Chosen pillar</span>
                <span class="appcard-v">${chosen ? `Pillar ${chosen.number} — ${chosen.title.replace(/^Pillar \d+: /, '')}` : '—'}</span>
              </div>
            </div>

            <div class="appcard-ai">
              <div class="appcard-ai-head">
                <span class="appcard-k">AI analysis</span>
                <${AIAnalysisGauge} score=${ai.score} />
              </div>
              <p class="appcard-ai-summary">${ai.summary}</p>
            </div>

            <div class="appcard-foot">
              <span class="appcard-cta" aria-hidden="true">
                View application
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="m6 3 5 5-5 5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </div>
          </button>
        `;
      })}
      </div>
      `}

      ${activeTab === 'badges' && html`
      <div class="profile-card">
        <h2 class="profile-section-title">Badges</h2>

        <div class="badge-assigned-summary" aria-label="Assigned badges">
          ${effectiveBadgeList.length === 0
            ? html`<span class="badge-empty-hint">No badges assigned. Tap any badge below to add it.</span>`
            : effectiveBadgeList.map(id => html`
                <${React.Fragment} key=${id}>${renderBadge(BADGE_MAP[id], 'medium')}<//>
              `)
          }
          <span class="badge-count">${effectiveBadgeList.length} of ${ALL_BADGES.length}</span>
        </div>

        <div class="badge-grid">
          ${ALL_BADGES.map(b => {
            const assigned = assignedSet.has(b.id);
            const isAuto = autoBadgeIdSet.has(b.id);
            const cls = `badge-button ${assigned ? 'is-assigned' : 'is-unassigned'}${isAuto ? ' is-auto-assigned' : ''}`;
            const title = isAuto
              ? `${b.label} — auto-assigned by current tier`
              : assigned ? `Remove ${b.label}` : `Add ${b.label}`;
            return html`
              <button
                type="button"
                key=${b.id}
                class=${cls}
                aria-pressed=${assigned}
                aria-disabled=${isAuto}
                disabled=${isAuto}
                title=${title}
                onClick=${() => toggleBadge(b.id)}
              >
                ${renderBadge(b, 'medium')}
              </button>
            `;
          })}
        </div>
      </div>
      `}

      <div class="drawer-footer drawer-footer-split user-details-footer" role="region" aria-label="Profile actions">
        <${Button} appearance="secondary" onClick=${close}>Cancel<//>
        <div class="drawer-footer-right">
          <${Button}
            appearance="secondary"
            aria-label=${`Log in as ${fullName}`}
          >
            Log in as this nominee
          <//>
          <${Button} appearance="primary" onClick=${() => onSave(draft)}>Save changes<//>
        </div>
      </div>
      <//>
    <//>
  `;
}

// ---------- Survey subpage ----------
function SurveyPage({ user, program, registerClose, onSave, onCommit, onCancel, onOpenProfile, onSwitchProgram, onSetApplicationStatus, onGoToNextApplication, onGoToPreviousApplication, queuePosition, initialSurveyTab }) {
  const activeProgram = program || (user.programs || [])[0] || PROGRAMS[0];
  const [draft, setDraft] = useState(() => {
    const apps = user.applications || {};
    const cur = apps[activeProgram] || {};
    const survey = cur.survey || defaultSurveyForProgram(0, user, activeProgram, cur.level || '', 1);
    return {
      ...user,
      applications: {
        ...apps,
        [activeProgram]: { ...cur, survey },
      },
    };
  });

  // Snapshot the draft once on mount so we can detect any subsequent edits.
  // JSON-stringify works because the application form fields are simple
  // plain-data (strings, numbers, nested objects) — no Dates or Sets.
  const baselineRef = useRef(null);
  if (baselineRef.current === null) {
    baselineRef.current = JSON.stringify(draft);
  }
  const isDirty = useMemo(
    () => JSON.stringify(draft) !== baselineRef.current,
    [draft]
  );

  // Pending navigation that should fire after the user resolves the
  // unsaved-changes dialog. `null` means no dialog is open.
  // Shape: { type: 'cancel' | 'profile' | 'switchProgram', program?: string }
  const [pendingNav, setPendingNav] = useState(null);

  const performNav = (nav) => {
    if (!nav) return;
    if (nav.type === 'cancel') onCancel();
    else if (nav.type === 'profile') onOpenProfile();
    else if (nav.type === 'switchProgram') onSwitchProgram?.(nav.program);
    else if (nav.type === 'nextApplication') onGoToNextApplication?.(draft.id, activeProgram);
    else if (nav.type === 'prevApplication') onGoToPreviousApplication?.(draft.id, activeProgram);
  };
  const requestNav = (nav) => {
    if (isDirty) setPendingNav(nav);
    else performNav(nav);
  };
  const dialogSaveAndLeave = () => {
    onCommit?.(draft);
    // Reset baseline so that closing the dialog before navigation completes
    // doesn't re-mark the form as dirty.
    baselineRef.current = JSON.stringify(draft);
    const nav = pendingNav;
    setPendingNav(null);
    performNav(nav);
  };
  const dialogDiscardAndLeave = () => {
    const nav = pendingNav;
    setPendingNav(null);
    performNav(nav);
  };
  const dialogStay = () => setPendingNav(null);

  // The shared flyout drawer is owned by App. Register a guarded close
  // handler so a backdrop click / Escape while viewing the application
  // steps back to the profile (honoring the unsaved-changes dialog)
  // rather than dismissing the whole flyout. Re-register when the dirty
  // state changes so the latest guard closure is used.
  useEffect(() => {
    if (!registerClose) return undefined;
    registerClose(() => requestNav({ type: 'profile' }));
    return () => registerClose(null);
  }, [registerClose, isDirty]);

  // Save the active form draft without navigating away; the page stays
  // mounted and drops back to read-only mode so reviewers can verify the
  // result and continue working without losing context. Uses `onCommit`
  // (state-only) instead of `onSave` (which would also `backToList`).
  const handleSaveChanges = () => {
    onCommit?.(draft);
    baselineRef.current = JSON.stringify(draft);
    setEditMode(false);
  };
  const beginEdit = () => setEditMode(true);
  const cancelEdit = () => {
    // Discard any in-progress edits by snapping the draft back to the
    // baseline that was captured when the page mounted (or last save).
    try {
      const restored = JSON.parse(baselineRef.current);
      setDraft(restored);
    } catch { /* baseline parse failures are unrecoverable; leave draft as-is. */ }
    setEditMode(false);
  };

  // Approve / Deny actions in the sticky footer. We mutate only the active
  // application's `status`, persist immediately via the App-level setter,
  // and adjust the baseline so the status flip alone doesn't mark the
  // form as dirty — any other unsaved edits remain dirty until the user
  // explicitly saves.
  const applyApplicationStatus = (newStatus) => {
    setDraft(d => ({
      ...d,
      applications: {
        ...(d.applications || {}),
        [activeProgram]: {
          ...(d.applications?.[activeProgram] || {}),
          status: newStatus,
        },
      },
    }));
    try {
      const base = JSON.parse(baselineRef.current);
      if (base && base.applications && base.applications[activeProgram]) {
        base.applications[activeProgram].status = newStatus;
        baselineRef.current = JSON.stringify(base);
      }
    } catch { /* baseline parse should never fail; safe to ignore */ }
    onSetApplicationStatus?.(draft.id, activeProgram, newStatus);
  };

  // Quick-review workflow: apply the decision, then immediately hand off to
  // whatever's next in the reviewer's queue (the next application in the
  // Application Management table, or back to the list if this was the last
  // one). Routed through `requestNav` so any *other* unsaved edits on this
  // application still surface the save/discard dialog before we navigate —
  // only the status field itself is exempt from the dirty check.
  const applyAndAdvance = (newStatus) => {
    applyApplicationStatus(newStatus);
    // Only auto-advance when this page was opened from the Application
    // Management table (i.e. we have a queue to advance through) — opened
    // any other way (e.g. from a user's profile), Approve/Deny keeps its
    // original behavior of applying the decision and staying put.
    if (queuePosition) requestNav({ type: 'nextApplication' });
  };

  // Manual queue navigation — move to the next/previous application without
  // recording any decision on this one. Both go through `requestNav` so
  // in-progress edits still trigger the save/discard dialog before leaving.
  const skipApplication = () => requestNav({ type: 'nextApplication' });
  const goToPrevApplication = () => requestNav({ type: 'prevApplication' });

  const pa = draft.applications?.[activeProgram] || {};
  const survey = pa.survey || {};
  // Top-level application status (single source of truth shared with the
  // Application Management table column, AI banner, header pill, and
  // footer Approve/Deny buttons). Changing it via the header dropdown
  // applies and persists immediately, same as Approve/Deny.
  const currentStatus = pa.status || 'Needs review';
  // Two pivots: form view ("details") + read-only timeline ("history").
  // The form itself is read-only by default; reviewers explicitly opt in
  // to editing via the "Edit application" button so accidental clicks
  // don't mutate applicant-supplied content. The initial pivot can be
  // pre-selected by the caller (e.g. clicking the "View All" history link
  // in the table opens directly on the History pivot).
  const [surveyTab, setSurveyTab] = useState(initialSurveyTab || 'details');
  const [editMode, setEditMode] = useState(false);

  // Section visibility filter. Seeded from localStorage on mount so a section
  // the reviewer hid on another application is still hidden here. Toggling
  // writes straight back to storage, so the choice sticks across applications
  // and reloads until the reviewer restores the section.
  const [hiddenSections, setHiddenSections] = useState(() => loadHiddenSections());
  const isSectionVisible = (key) => !hiddenSections.has(key);
  const toggleSection = (key) => {
    setHiddenSections(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      saveHiddenSections(next);
      return next;
    });
  };
  const showAllSections = () => {
    const next = new Set();
    saveHiddenSections(next);
    setHiddenSections(next);
  };

  const updateSurvey = (key, val) => {
    setDraft(d => {
      const cur = d.applications?.[activeProgram] || {};
      return {
        ...d,
        applications: {
          ...(d.applications || {}),
          [activeProgram]: {
            ...cur,
            survey: { ...(cur.survey || {}), [key]: val },
          },
        },
      };
    });
  };
  const updateNested = (groupKey, itemKey, val) => {
    setDraft(d => {
      const cur = d.applications?.[activeProgram] || {};
      const s = cur.survey || {};
      return {
        ...d,
        applications: {
          ...(d.applications || {}),
          [activeProgram]: {
            ...cur,
            survey: {
              ...s,
              [groupKey]: { ...(s[groupKey] || {}), [itemKey]: val },
            },
          },
        },
      };
    });
  };

  const fullName = `${draft.firstName} ${draft.lastName}`.trim() || 'User';
  const programsList = Array.isArray(draft.programs) ? draft.programs : [];

  const handleEvidenceUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) updateSurvey('evidenceLink', file.name);
  };

  const appName = pa.level || activeProgram;

  return html`
    <${React.Fragment}>
      <${DrawerHeader} className="user-details-header survey-drawer-header">
        <div class="profile-breadcrumb">
          <${Breadcrumb} aria-label="Application breadcrumb">
            <${BreadcrumbItem}>
              <${BreadcrumbButton} onClick=${() => requestNav({ type: 'cancel' })}>User Management<//>
            <//>
            <${BreadcrumbDivider} />
            <${BreadcrumbItem}>
              <${BreadcrumbButton} onClick=${() => requestNav({ type: 'profile' })}>${fullName}<//>
            <//>
            <${BreadcrumbDivider} />
            <${BreadcrumbItem}>
              <${BreadcrumbButton} current=${true}>${appName}<//>
            <//>
          <//>
        </div>
        <${DrawerHeaderTitle}
          action=${html`
            <div class="survey-header-actions">
              <div class=${`survey-header-status status-${currentStatus.toLowerCase().replace(/\s+/g, '-')}`} aria-label=${`Application status: ${currentStatus}`}>
                <${StatusIcon} value=${currentStatus} />
                <span class="survey-header-status-text">${currentStatus}</span>
              </div>
              <${Button}
                appearance="subtle"
                aria-label="Close"
                icon=${html`<${DismissIcon} />`}
                onClick=${() => requestNav({ type: 'profile' })}
              />
            </div>
          `}
        >
          <div class="ud-identity">
            <div class="profile-avatar">${initials(draft.firstName, draft.lastName)}</div>
            <div class="profile-title-group">
              <div class="profile-name">${appName} Application</div>
              <div class="profile-sub">${fullName} · ${activeProgram}</div>
            </div>
          </div>
        <//>
        <div class="profile-tabs ud-tabs">
          <${TabList}
            selectedValue=${surveyTab}
            onTabSelect=${(_, data) => setSurveyTab(data.value)}
          >
            <${Tab} value="details">Application form<//>
            <${Tab} value="history">History<//>
          <//>
        </div>
      <//>

      <${DrawerBody} className="user-details-body survey-drawer-body">

      ${(() => {
        // AI Analysis banner — same deterministic per-(user, program) score
        // used by the Application Management table column, so the table and
        // detail view always tell the same story.
        const aiRow = { id: draft.id, _program: activeProgram, applications: draft.applications, programs: draft.programs };
        const ai = aiBreakdownFor(aiRow);
        return html`
          <div class=${`survey-ai-banner ai-bar-${ai.rec.tone}`} role="region" aria-label="AI Analysis">
            <div class="survey-ai-score">
              <div class="survey-ai-score-ring" style=${{ '--ai-pct': `${ai.score}%` }}>
                <span class="survey-ai-score-num">${ai.score}</span>
                <span class="survey-ai-score-max">/100</span>
              </div>
              <span class="survey-ai-score-rec">${ai.rec.label}</span>
            </div>
            <div class="survey-ai-body">
              <div class="survey-ai-banner-eyebrow">AI Analysis</div>
              <div class="survey-ai-summary">${ai.summary}</div>
              <div class="survey-ai-lists">
                ${ai.strengths.length > 0 && html`
                  <div class="survey-ai-list survey-ai-strengths">
                    <div class="survey-ai-list-title">Strengths</div>
                    <ul>${ai.strengths.map((t, i) => html`<li key=${i}>${t}</li>`)}</ul>
                  </div>
                `}
                ${ai.risks.length > 0 && html`
                  <div class="survey-ai-list survey-ai-risks">
                    <div class="survey-ai-list-title">Watch-outs</div>
                    <ul>${ai.risks.map((t, i) => html`<li key=${i}>${t}</li>`)}</ul>
                  </div>
                `}
              </div>
            </div>
          </div>
        `;
      })()}

      <div class="survey-keyfacts" aria-label="Application summary">
        <div class="survey-keyfact">
          <span class="survey-keyfact-k">Program</span>
          <span class="survey-keyfact-v"><${ProgramsCell} programs=${[activeProgram]} /></span>
        </div>
        <div class="survey-keyfact">
          <span class="survey-keyfact-k">Application</span>
          <span class="survey-keyfact-v">
            ${pa.level
              ? html`<${ApplicationPill} value=${pa.level} />`
              : html`<span class="survey-keyfact-empty">—</span>`}
          </span>
        </div>
        <div class="survey-keyfact">
          <span class="survey-keyfact-k">Submitted</span>
          <span class="survey-keyfact-v">${formatDate(pa.submitDate) || '—'}</span>
        </div>
        <div class="survey-keyfact">
          <span class="survey-keyfact-k">Reviewed</span>
          <span class="survey-keyfact-v">${formatDate(pa.reviewDate) || '—'}</span>
        </div>
        <div class="survey-keyfact survey-keyfact-wide">
          <span class="survey-keyfact-k">User ID</span>
          <span class="survey-keyfact-v"><span class="user-id-pill">${draft.userId}</span></span>
        </div>
      </div>

      <div class="survey-body-pane">
      ${surveyTab === 'details' && html`
      <div class="survey-form-toolbar">
        ${editMode
          ? html`
              <${Button}
                appearance="secondary"
                onClick=${cancelEdit}
              >
                Cancel editing
              <//>
            `
          : html`
              <${Button}
                appearance="primary"
                onClick=${beginEdit}
              >
                Edit application
              <//>
            `}
      </div>
      <div class="survey-section-filter" role="group" aria-label="Show or hide application sections">
        <div class="survey-section-filter-head">
          <span class="survey-section-filter-label">Sections</span>
          ${hiddenSections.size > 0
            ? html`
                <button type="button" class="survey-section-showall" onClick=${showAllSections}>
                  Show all (${hiddenSections.size} hidden)
                </button>
              `
            : html`<span class="survey-section-filter-hint">All shown</span>`}
        </div>
        <div class="survey-section-chips">
          ${SURVEY_SECTIONS.map(s => {
            const hidden = hiddenSections.has(s.key);
            return html`
              <button
                key=${s.key}
                type="button"
                class=${`survey-section-chip${hidden ? ' is-hidden' : ''}`}
                aria-pressed=${!hidden}
                onClick=${() => toggleSection(s.key)}
                title=${hidden ? `Show “${s.label}” section` : `Hide “${s.label}” section`}
              >
                <span class="survey-section-chip-icon" aria-hidden="true">
                  ${hidden ? html`<${EyeOffIcon} />` : html`<${EyeIcon} />`}
                </span>
                <span class="survey-section-chip-label">${s.label}</span>
              </button>
            `;
          })}
        </div>
      </div>
      <fieldset
        class=${`survey-form-fieldset${editMode ? '' : ' is-readonly'}`}
        disabled=${!editMode}
      >
      <div class=${`profile-card${isSectionVisible('nominee') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Nominee Information</h2>
        <div class="profile-form">
          <${Field} label="First Name">
            <${Input}
              value=${survey.firstName || ''}
              onChange=${(_, data) => updateSurvey('firstName', data.value)}
            />
          <//>
          <${Field} label="Last Name">
            <${Input}
              value=${survey.lastName || ''}
              onChange=${(_, data) => updateSurvey('lastName', data.value)}
            />
          <//>
          <${Field} label="Primary email">
            <${Input}
              type="email"
              value=${survey.primaryEmail || ''}
              onChange=${(_, data) => updateSurvey('primaryEmail', data.value)}
            />
          <//>
          <${Field} label="School email">
            <${Input}
              type="email"
              value=${survey.schoolEmail || ''}
              onChange=${(_, data) => updateSurvey('schoolEmail', data.value)}
            />
          <//>
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('school') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">School / Institution</h2>
        <div class="profile-form">
          <${Field} label="School / Institution / Organization Name" className="field-full">
            <${Input}
              value=${survey.schoolName || ''}
              onChange=${(_, data) => updateSurvey('schoolName', data.value)}
            />
          <//>
          <${Field} label="School address" className="field-full">
            <${Input}
              value=${survey.schoolAddress || ''}
              onChange=${(_, data) => updateSurvey('schoolAddress', data.value)}
            />
          <//>
          <${Field} label="School city">
            <${Input}
              value=${survey.schoolCity || ''}
              onChange=${(_, data) => updateSurvey('schoolCity', data.value)}
            />
          <//>
          <${Field} label="School state / province">
            <${Input}
              value=${survey.schoolState || ''}
              onChange=${(_, data) => updateSurvey('schoolState', data.value)}
            />
          <//>
          <${Field} label="School country">
            <${Dropdown}
              value=${survey.schoolCountry || ''}
              selectedOptions=${[survey.schoolCountry || '']}
              onOptionSelect=${(_, data) => updateSurvey('schoolCountry', data.optionValue)}
            >
              ${countries.map(c => html`<${Option} key=${c} value=${c}>${c}<//>`)}
            <//>
          <//>
          <${Field} label="School website">
            <${Input}
              type="url"
              value=${survey.schoolWebsite || ''}
              onChange=${(_, data) => updateSurvey('schoolWebsite', data.value)}
            />
          <//>
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('designation') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">School Designation & Type</h2>
        <p class="survey-card-intro">Select all that apply to your school's designation and type.</p>

        <div class="survey-question-block">
          <div class="survey-question-title">Is your school a Pathfinder or Showcase school?</div>
          <div class="survey-checkbox-grid">
            <${Checkbox}
              label="Pathfinder"
              checked=${!!survey.isPathfinder}
              onChange=${(_, data) => updateSurvey('isPathfinder', !!data.checked)}
            />
            <${Checkbox}
              label="Showcase"
              checked=${!!survey.isShowcase}
              onChange=${(_, data) => updateSurvey('isShowcase', !!data.checked)}
            />
          </div>
        </div>

        <div class="survey-question-block">
          <div class="survey-question-title">School Type</div>
          <div class="survey-checkbox-grid">
            <${Checkbox}
              label="Private"
              checked=${survey.schoolType === 'private'}
              onChange=${(_, data) => data.checked && updateSurvey('schoolType', 'private')}
            />
            <${Checkbox}
              label="Public / Government-funded"
              checked=${survey.schoolType === 'public'}
              onChange=${(_, data) => data.checked && updateSurvey('schoolType', 'public')}
            />
          </div>
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('ages') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Age ranges served</h2>
        <p class="survey-card-intro">Select all age groups your school or program serves.</p>
        <div class="survey-checkbox-grid">
          ${AGE_RANGES.map(r => html`
            <${Checkbox}
              key=${r.key}
              label=${r.label}
              checked=${!!survey.ages?.[r.key]}
              onChange=${(_, data) => updateNested('ages', r.key, !!data.checked)}
            />
          `)}
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('role') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Current role</h2>
        <p class="survey-card-intro">Select all that apply.</p>
        <div class="survey-checkbox-grid">
          ${CURRENT_ROLES.map(r => html`
            <${Checkbox}
              key=${r.key}
              label=${r.label}
              checked=${!!survey.roles?.[r.key]}
              onChange=${(_, data) => updateNested('roles', r.key, !!data.checked)}
            />
          `)}
        </div>
        ${survey.roles?.other && html`
          <div style=${{ marginTop: '12px' }}>
            <${Field} label="If Other, please describe">
              <${Input}
                value=${survey.otherRoleText || ''}
                onChange=${(_, data) => updateSurvey('otherRoleText', data.value)}
              />
            <//>
          </div>
        `}
      </div>

      <div class=${`profile-card${isSectionVisible('counts') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Educator counts</h2>
        <div class="survey-counts-grid">
          <${Field} label="Total educators in your school/district">
            <${Input}
              type="number"
              value=${String(survey.totalEducators ?? '')}
              onChange=${(_, data) => updateSurvey('totalEducators', Number(data.value) || 0)}
            />
          <//>
          <${Field} label="Number of MIE Explorers">
            <${Input}
              type="number"
              value=${String(survey.numExplorers ?? '')}
              onChange=${(_, data) => updateSurvey('numExplorers', Number(data.value) || 0)}
            />
          <//>
          <${Field} label="Educators who submitted 2026–2027 MIE Expert application">
            <${Input}
              type="number"
              value=${String(survey.numExpertApps ?? '')}
              onChange=${(_, data) => updateSurvey('numExpertApps', Number(data.value) || 0)}
            />
          <//>
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('usage') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Microsoft 365 & Copilot usage</h2>
        <p class="survey-card-intro">
          For each product, estimate the percentage of educators at your school actively using it.
        </p>
        ${M365_PRODUCTS.map(p => html`
          <div key=${p.key} class="survey-question-block">
            <div class="survey-question-title">
              Percentage of Educators using ${p.label}
            </div>
            <div class="survey-checkbox-grid">
              ${PERCENTAGE_BUCKETS.map(b => html`
                <${Checkbox}
                  key=${b.key}
                  label=${b.label}
                  checked=${survey.percentages?.[p.key] === b.key}
                  onChange=${(_, data) => data.checked && updateNested('percentages', p.key, b.key)}
                />
              `)}
            </div>
          </div>
        `)}
      </div>

      <div class=${`profile-card${isSectionVisible('pillars') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Pillar levels</h2>
        <p class="survey-card-intro">
          For each pillar, select the level that best reflects your school's current state and provide a
          supporting paragraph.
        </p>
        ${PILLARS.map(p => html`
          <div key=${p.key} class="survey-pillar-block">
            <div class="survey-pillar-header">
              <span class="survey-pillar-title">${p.title}</span>
            </div>
            <div class="survey-pillar-subtitle">${p.description}</div>

            <div class="survey-sub-label">Pillar ${p.number} Level</div>
            <div class="survey-pillar-levels">
              ${PILLAR_LEVELS.map(lvl => html`
                <${Checkbox}
                  key=${lvl.value}
                  label=${lvl.label}
                  checked=${survey.pillarLevels?.[p.key] === lvl.value}
                  onChange=${(_, data) => data.checked && updateNested('pillarLevels', p.key, lvl.value)}
                />
              `)}
            </div>

            <div class="survey-sub-label">Pillar ${p.number} Supporting Paragraph</div>
            <${Textarea}
              className="survey-textarea"
              resize="vertical"
              textarea=${{ rows: 4 }}
              value=${survey.pillarText?.[p.key] || ''}
              onChange=${(_, data) => updateNested('pillarText', p.key, data.value)}
            />
          </div>
        `)}
      </div>

      <div class=${`profile-card${isSectionVisible('chosen') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Chosen Pillar</h2>
        <p class="survey-card-intro">Choose only one pillar as the focus of your evidence submission.</p>
        <div class="survey-checkbox-grid">
          ${PILLARS.map(p => html`
            <${Checkbox}
              key=${p.key}
              label=${`Pillar ${p.number}`}
              checked=${survey.chosenPillar === p.key}
              onChange=${(_, data) => data.checked && updateSurvey('chosenPillar', p.key)}
            />
          `)}
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('evidence') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Pillar Evidence Slide</h2>
        <p class="survey-card-intro">Upload a single slide (link or file) that describes your chosen-pillar evidence.</p>
        <div class="survey-evidence-row">
          <div class="survey-evidence-input">
            <${Field} label="Pillar Evidence Slide link">
              <${Input}
                type="url"
                placeholder="https://…"
                value=${survey.evidenceLink || ''}
                onChange=${(_, data) => updateSurvey('evidenceLink', data.value)}
              />
            <//>
          </div>
          <label class="survey-upload-inline">
            <span class="survey-upload-button" role="button" tabIndex=${0}>Choose file…</span>
            <input type="file" style=${{ display: 'none' }} onChange=${handleEvidenceUpload} />
          </label>
        </div>
      </div>

      <div class=${`profile-card${isSectionVisible('additional') ? '' : ' is-section-hidden'}`}>
        <h2 class="profile-section-title">Additional information</h2>
        <${Textarea}
          className="survey-textarea"
          resize="vertical"
          textarea=${{ rows: 5, placeholder: "Anything else you'd like the review panel to know" }}
          value=${survey.additionalInfo || ''}
          onChange=${(_, data) => updateSurvey('additionalInfo', data.value)}
        />
      </div>
      </fieldset>
      `}

      ${surveyTab === 'history' && html`
        <div class="profile-card">
          <h2 class="profile-section-title">Application history</h2>
          ${(() => {
            // Build a unified timeline: explicit submission/review milestones
            // (with dedicated icons / tones) merged with the application's
            // free-text history events. We sort newest-first so the most
            // recent action is always at the top of the pane.
            const entries = [];
            if (pa.submitDate) {
              entries.push({
                date: pa.submitDate,
                title: 'Application submitted',
                detail: '',
                tone: 'submit',
              });
            }
            (pa.history || []).forEach((h, idx) => {
              entries.push({
                date: h.date,
                title: h.text || 'History event',
                detail: '',
                tone: 'event',
                _seq: idx,
              });
            });
            const status = pa.status || 'Needs review';
            if (pa.reviewDate && status !== 'Needs review') {
              entries.push({
                date: pa.reviewDate,
                title: `${status} by ${pa.reviewedBy || 'reviewer'}`,
                detail: pa.reviewedBy ? `Reviewed by ${pa.reviewedBy}` : '',
                tone: status === 'Approved' ? 'approved' : (status === 'Declined' ? 'rejected' : 'review'),
              });
            }
            entries.sort((a, b) => {
              const ta = Date.parse(a.date) || 0;
              const tb = Date.parse(b.date) || 0;
              if (tb !== ta) return tb - ta;
              return (b._seq ?? 0) - (a._seq ?? 0);
            });

            if (entries.length === 0) {
              return html`<p class="survey-timeline-empty">No history yet for this application.</p>`;
            }

            return html`
              <ol class="survey-timeline-list" aria-label="Application history timeline">
                ${entries.map((e, i) => html`
                  <li class=${`survey-timeline-item is-${e.tone}`} key=${i}>
                    <div class="survey-timeline-date">${formatDate(e.date) || '—'}</div>
                    <div class="survey-timeline-marker">
                      <span class="survey-timeline-dot"></span>
                    </div>
                    <div class="survey-timeline-content">
                      <div class="survey-timeline-title">${e.title}</div>
                      ${e.detail && html`<div class="survey-timeline-detail">${e.detail}</div>`}
                    </div>
                  </li>
                `)}
              </ol>
            `;
          })()}
        </div>
      `}

      </div>

      ${(() => {
        const isApproved = currentStatus === 'Approved';
        const isRejected = currentStatus === 'Declined';
        return html`
          <div class="drawer-footer survey-drawer-footer" role="region" aria-label="Page actions">
            <div class="survey-footer-status" aria-live="polite">
              ${isDirty ? html`<span class="unsaved-pill">Unsaved changes</span>` : ''}
              ${queuePosition && html`
                <span class="survey-queue-pill">Application ${queuePosition.index} of ${queuePosition.total}</span>
              `}
            </div>
            <div class="survey-footer-buttons">
              ${queuePosition && html`
                <${Button}
                  appearance="subtle"
                  className="btn-queue-prev"
                  icon=${html`<${ChevronLeftIcon} />`}
                  disabled=${!queuePosition.hasPrev}
                  onClick=${goToPrevApplication}
                  title=${queuePosition.hasPrev
                    ? 'Go back to the previous application in the table'
                    : 'This is the first application in the table'}
                >
                  Previous
                <//>
              `}
              ${queuePosition && html`
                <${Button}
                  appearance="subtle"
                  className="btn-queue-skip"
                  icon=${html`<${ChevronRightIcon} />`}
                  iconPosition="after"
                  onClick=${skipApplication}
                  title=${queuePosition.hasNext
                    ? 'Move on without changing this application\u2019s status'
                    : 'This is the last application in the table'}
                >
                  Skip
                <//>
              `}
              <${Button}
                appearance="secondary"
                className="btn-deny"
                icon=${html`<${BlockIcon} />`}
                disabled=${isRejected}
                onClick=${() => applyAndAdvance('Declined')}
                title=${isRejected
                  ? 'Application is already declined'
                  : queuePosition?.hasNext
                    ? 'Deny this application and jump to the next one in the table'
                    : queuePosition
                      ? 'Deny this application — this is the last one in the table'
                      : 'Deny this application'}
              >
                ${isRejected ? 'Declined' : queuePosition ? 'Deny & next' : 'Deny application'}
              <//>
              <${Button}
                appearance="primary"
                className="btn-approve"
                icon=${html`<${CheckmarkIcon} />`}
                disabled=${isApproved}
                onClick=${() => applyAndAdvance('Approved')}
                title=${isApproved
                  ? 'Application is already approved'
                  : queuePosition?.hasNext
                    ? 'Approve this application and jump to the next one in the table'
                    : queuePosition
                      ? 'Approve this application — this is the last one in the table'
                      : 'Approve this application'}
              >
                ${isApproved ? 'Approved' : queuePosition ? 'Approve & next' : 'Approve application'}
              <//>
              ${editMode && html`
                <${Button}
                  appearance="primary"
                  disabled=${!isDirty}
                  onClick=${handleSaveChanges}
                >
                  Save changes
                <//>
              `}
            </div>
          </div>
        `;
      })()}
      <//>

    <${Dialog}
      open=${pendingNav !== null}
      onOpenChange=${(_, data) => { if (!data.open) dialogStay(); }}
      modalType="alert"
    >
      <${DialogSurface}>
        <${DialogBody}>
          <${DialogTitle}>Save your changes?<//>
          <${DialogContent}>
            <p>You have unsaved changes to this application. What would you like to do?</p>
          <//>
          <${DialogActions}>
            <${Button} appearance="subtle" onClick=${dialogStay}>Cancel<//>
            <${Button} appearance="secondary" onClick=${dialogDiscardAndLeave}>Discard changes<//>
            <${Button} appearance="primary" onClick=${dialogSaveAndLeave}>Save changes<//>
          <//>
        <//>
      <//>
    <//>
    <//>
  `;
}

// ---------- Global header ----------
function GlobalHeader() {
  const noop = (e) => e.preventDefault();
  return html`
    <header class="global-header">
      <div class="header-left">
        <a class="ms-brand" href="#" onClick=${noop} aria-label="Microsoft">
          <svg class="ms-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 337.6 72" aria-hidden="true">
            <path fill="#737373" d="M140.4,14.4v43.2h-7.5V23.7h-0.1l-13.4,33.9h-5l-13.7-33.9h-0.1v33.9h-6.9V14.4h10.8l12.4,32h0.2l13.1-32H140.4z M146.6,17.7c0-1.2,0.4-2.2,1.3-3c0.9-0.8,1.9-1.2,3.1-1.2c1.3,0,2.4,0.4,3.2,1.2s1.3,1.8,1.3,3c0,1.2-0.4,2.2-1.3,3c-0.9,0.8-1.9,1.2-3.2,1.2s-2.3-0.4-3.1-1.2C147.1,19.8,146.6,18.8,146.6,17.7z M154.7,26.6v31h-7.3v-31H154.7z M176.8,52.3c1.1,0,2.3-0.2,3.6-0.8c1.3-0.5,2.5-1.2,3.6-2v6.8c-1.2,0.7-2.5,1.2-4,1.5c-1.5,0.3-3.1,0.5-4.9,0.5c-4.6,0-8.3-1.4-11.1-4.3c-2.9-2.9-4.3-6.6-4.3-11c0-5,1.5-9.1,4.4-12.3c2.9-3.2,7-4.8,12.4-4.8c1.4,0,2.8,0.2,4.1,0.5c1.4,0.3,2.5,0.8,3.3,1.2v7c-1.1-0.8-2.3-1.5-3.4-1.9c-1.2-0.4-2.4-0.7-3.6-0.7c-2.9,0-5.2,0.9-7,2.8s-2.6,4.4-2.6,7.6c0,3.1,0.9,5.6,2.6,7.3C171.6,51.4,173.9,52.3,176.8,52.3z M204.7,26.1c0.6,0,1.1,0,1.6,0.1s0.9,0.2,1.2,0.3v7.4c-0.4-0.3-0.9-0.6-1.7-0.8s-1.6-0.4-2.7-0.4c-1.8,0-3.3,0.8-4.5,2.3s-1.9,3.8-1.9,7v15.6h-7.3v-31h7.3v4.9h0.1c0.7-1.7,1.7-3,3-4C201.2,26.6,202.8,26.1,204.7,26.1z M207.9,42.6c0-5.1,1.5-9.2,4.3-12.2c2.9-3,6.9-4.5,12-4.5c4.8,0,8.6,1.4,11.3,4.3s4.1,6.8,4.1,11.7c0,5-1.5,9-4.3,12c-2.9,3-6.8,4.5-11.8,4.5c-4.8,0-8.6-1.4-11.4-4.2C209.3,51.3,207.9,47.4,207.9,42.6z M215.5,42.3c0,3.2,0.7,5.7,2.2,7.4s3.6,2.6,6.3,2.6c2.6,0,4.7-0.8,6.1-2.6c1.4-1.7,2.1-4.2,2.1-7.6c0-3.3-0.7-5.8-2.1-7.6c-1.4-1.7-3.5-2.6-6-2.6c-2.7,0-4.7,0.9-6.2,2.7C216.2,36.5,215.5,39,215.5,42.3z M250.5,34.8c0,1,0.3,1.9,1,2.5c0.7,0.6,2.1,1.3,4.4,2.2c2.9,1.2,5,2.5,6.1,3.9c1.2,1.5,1.8,3.2,1.8,5.3c0,2.9-1.1,5.2-3.4,7c-2.2,1.8-5.3,2.6-9.1,2.6c-1.3,0-2.7-0.2-4.3-0.5c-1.6-0.3-2.9-0.7-4-1.2v-7.2c1.3,0.9,2.8,1.7,4.3,2.2c1.5,0.5,2.9,0.8,4.2,0.8c1.6,0,2.9-0.2,3.6-0.7c0.8-0.5,1.2-1.2,1.2-2.3c0-1-0.4-1.8-1.2-2.6c-0.8-0.7-2.4-1.5-4.6-2.4c-2.7-1.1-4.6-2.4-5.7-3.8s-1.7-3.2-1.7-5.4c0-2.8,1.1-5.1,3.3-6.9c2.2-1.8,5.1-2.7,8.6-2.7c1.1,0,2.3,0.1,3.6,0.4s2.5,0.6,3.4,0.9V34c-1-0.6-2.1-1.2-3.4-1.7c-1.3-0.5-2.6-0.7-3.8-0.7c-1.4,0-2.5,0.3-3.2,0.8C250.9,33.1,250.5,33.8,250.5,34.8z M266.9,42.6c0-5.1,1.5-9.2,4.3-12.2c2.9-3,6.9-4.5,12-4.5c4.8,0,8.6,1.4,11.3,4.3s4.1,6.8,4.1,11.7c0,5-1.5,9-4.3,12c-2.9,3-6.8,4.5-11.8,4.5c-4.8,0-8.6-1.4-11.4-4.2C268.4,51.3,266.9,47.4,266.9,42.6z M274.5,42.3c0,3.2,0.7,5.7,2.2,7.4s3.6,2.6,6.3,2.6c2.6,0,4.7-0.8,6.1-2.6c1.4-1.7,2.1-4.2,2.1-7.6c0-3.3-0.7-5.8-2.1-7.6c-1.4-1.7-3.5-2.6-6-2.6c-2.7,0-4.7,0.9-6.2,2.7C275.3,36.5,274.5,39,274.5,42.3z M322.9,32.6h-10.9v25h-7.4v-25h-5.2v-6h5.2v-4.3c0-3.2,1.1-5.9,3.2-8s4.8-3.1,8.1-3.1c0.9,0,1.7,0.1,2.4,0.1s1.3,0.2,1.8,0.4v6.3c-0.2-0.1-0.7-0.3-1.3-0.5c-0.6-0.2-1.3-0.3-2.1-0.3c-1.5,0-2.7,0.5-3.5,1.4c-0.8,0.9-1.2,2.4-1.2,4.2v3.7h10.9v-7l7.3-2.2v9.2h7.4v6h-7.4v14.5c0,1.9,0.4,3.2,1,4c0.7,0.8,1.8,1.2,3.3,1.2c0.4,0,0.9-0.1,1.5-0.3c0.6-0.2,1.1-0.4,1.5-0.7v6c-0.5,0.3-1.2,0.5-2.3,0.7c-1.1,0.2-2.1,0.3-3.2,0.3c-3.1,0-5.4-0.8-6.9-2.4c-1.5-1.6-2.3-4.1-2.3-7.4L322.9,32.6L322.9,32.6z"/>
            <rect fill="#F25022" width="34.2" height="34.2"/>
            <rect x="37.8" fill="#7FBA00" width="34.2" height="34.2"/>
            <rect y="37.8" fill="#00A4EF" width="34.2" height="34.2"/>
            <rect x="37.8" y="37.8" fill="#FFB900" width="34.2" height="34.2"/>
          </svg>
        </a>
        <div class="header-separator" aria-hidden="true"></div>
        <span class="product-name">Elevate for Educators</span>
        <nav class="header-nav" aria-label="Primary">
          <a href="#" onClick=${noop}>Educators</a>
          <a href="#" onClick=${noop}>Schools</a>
          <a href="#" onClick=${noop}>Microsoft Education</a>
          <a href="#" onClick=${noop}>Microsoft Elevate</a>
        </nav>
      </div>
      <div class="header-right">
        <span class="user-email">v-ellihylton@microsoft.com</span>
        <${Avatar} size=${28} aria-label="v-ellihylton@microsoft.com" />
        <span class="user-chevron" aria-hidden="true"><${ChevronDownIcon} /></span>
      </div>
    </header>
  `;
}

// ---------- Left navigation ----------
// Collapsible left nav replacing the old horizontal pivot. Persists the
// collapsed state across reloads so a reviewer's preferred layout sticks.
function SideNav({ activeView, collapsed, onToggleCollapsed, onSelect }) {
  return html`
    <nav class=${`app-sidenav${collapsed ? ' is-collapsed' : ''}`} aria-label="Primary sections">
      <div class="sidenav-list" role="tablist" aria-orientation="vertical">
        ${VIEW_ORDER.map(key => {
          const Icon = NAV_ICONS[key];
          const isActive = activeView === key;
          const button = html`
            <button
              type="button"
              class=${`sidenav-item${isActive ? ' is-active' : ''}`}
              role="tab"
              aria-selected=${isActive}
              onClick=${() => onSelect(key)}
            >
              <span class="sidenav-icon" aria-hidden="true"><${Icon} /></span>
              ${!collapsed && html`<span class="sidenav-label">${VIEWS[key].label}</span>`}
            </button>
          `;
          return collapsed
            ? html`
                <${Tooltip} key=${key} content=${VIEWS[key].label} relationship="label" positioning="after">
                  ${button}
                <//>
              `
            : html`<${React.Fragment} key=${key}>${button}<//>`;
        })}
      </div>
      <button
        type="button"
        class="sidenav-toggle"
        aria-label=${collapsed ? 'Expand navigation' : 'Collapse navigation'}
        aria-expanded=${!collapsed}
        onClick=${onToggleCollapsed}
      >
        <span class="sidenav-icon" aria-hidden="true">
          ${collapsed ? html`<${ChevronRightIcon} />` : html`<${ChevronLeftIcon} />`}
        <//>
        ${!collapsed && html`<span class="sidenav-label">Collapse</span>`}
      </button>
    </nav>
  `;
}

// ---------- Badge Management ----------
// Badge tiers reuse the same level-name vocabulary as the user table's
// "Current Tier" column. A badge's `assignedTiers` is an array of zero or
// more level names (e.g. [], ["Explorer"], ["Explorer","Beacon"]).
const BADGE_TIER_LABEL = (tiers) => {
  if (!tiers || tiers.length === 0) return 'Unassigned';
  return tiers
    .map(t => {
      const num = APPLICATION_TIER[t];
      return num ? `Tier ${num} — ${t}` : t;
    })
    .join(', ');
};

// Generates a stable id from a free-text badge name, with a numeric suffix to
// guarantee uniqueness against the existing badge list.
function badgeIdFromName(name, existingIds) {
  const base = (name || 'badge')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32) || 'badge';
  if (!existingIds.has(base)) return base;
  let n = 2;
  while (existingIds.has(`${base}_${n}`)) n++;
  return `${base}_${n}`;
}

// Possible visual variants for a Fluent UI Badge — surfaced in the badge
// edit drawer so users can change a badge's look as well as its tiers.
const BADGE_APPEARANCES = ['filled', 'tint', 'outline', 'ghost'];
const BADGE_COLORS = [
  'brand', 'success', 'warning', 'danger',
  'important', 'severe', 'informative', 'subtle',
];
const BADGE_SHAPES = ['rounded', 'circular', 'square'];
const BADGE_OPTION_LABEL = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const EMPTY_BADGE_DRAFT = {
  label: '',
  appearance: 'filled',
  color: 'brand',
  shape: 'rounded',
  assignedTiers: [],
};

// Unified create/edit flyout. `mode` is 'create' or 'edit'. When editing,
// `badge` is the row being edited; for create it can be null.
// Inline split-screen editor for a single badge. Lives next to the badge
// table in BadgeManagementPanel rather than in an overlay drawer, so the
// table remains visible and reviewers can scan the catalog while editing.
// The pane is sticky to the viewport and self-scrolls so its action footer
// stays anchored regardless of how long the table is.
function BadgeEditorPane({ mode, badge, existingNames, onSave, onCancel, onRequestDelete, usageCount }) {
  const isCreate = mode === 'create';

  const [draft, setDraft] = useState(EMPTY_BADGE_DRAFT);

  // Reset the draft whenever the pane targets a different badge (or is
  // freshly opened in create mode). The pane is always mounted while
  // formMode is set, so this effect drives every "open" lifecycle.
  useEffect(() => {
    if (isCreate || !badge) {
      setDraft(EMPTY_BADGE_DRAFT);
    } else {
      setDraft({
        label: badge.label || '',
        appearance: badge.appearance || 'filled',
        color: badge.color || 'brand',
        shape: badge.shape || 'rounded',
        assignedTiers: (badge.assignedTiers || []).slice(),
      });
    }
  }, [isCreate, badge?.id]);

  const update = (key, val) => setDraft(d => ({ ...d, [key]: val }));

  const trimmed = draft.label.trim();
  // Duplicate check excludes the badge's own current label when editing.
  const otherNames = useMemo(() => {
    const set = new Set(existingNames || []);
    if (!isCreate && badge?.label) set.delete(badge.label.toLowerCase());
    return set;
  }, [existingNames, isCreate, badge]);
  const duplicate = !!trimmed && otherNames.has(trimmed.toLowerCase());
  const canSubmit = trimmed.length > 0 && !duplicate;

  const submit = () => {
    if (!canSubmit) return;
    onSave({
      label: trimmed,
      appearance: draft.appearance,
      color: draft.color,
      shape: draft.shape,
      assignedTiers: draft.assignedTiers.slice(),
    });
  };

  const previewBadge = {
    appearance: draft.appearance,
    color: draft.color,
    shape: draft.shape,
    label: trimmed || 'Preview',
  };

  return html`
    <aside class="badge-editor-pane" aria-label=${isCreate ? 'Create badge' : 'Edit badge'}>
      <header class="badge-editor-header">
        <h2 class="badge-editor-title">${isCreate ? 'Create badge' : 'Edit badge'}</h2>
        <${Button}
          appearance="subtle"
          aria-label="Close"
          icon=${html`<${DismissIcon} />`}
          onClick=${onCancel}
        />
      </header>

      <div class="badge-editor-body">
        <div class="badge-edit-form">
          <div class="badge-edit-preview" aria-label="Badge preview">
            <span class="badge-edit-preview-label">Preview</span>
            <div class="badge-edit-preview-stage">
              ${renderBadge(previewBadge, 'large')}
            </div>
          </div>

          <${Field}
            label="Name"
            required
            validationState=${duplicate ? 'error' : 'none'}
            validationMessage=${duplicate ? 'A badge with that name already exists.' : ''}
          >
            <${Input}
              value=${draft.label}
              onChange=${(_, data) => update('label', data.value)}
              placeholder="e.g. Innovator"
              onKeyDown=${(e) => { if (e.key === 'Enter' && canSubmit) submit(); }}
            />
          <//>

          <${Field} label="Appearance">
            <${Dropdown}
              value=${BADGE_OPTION_LABEL(draft.appearance)}
              selectedOptions=${[draft.appearance]}
              onOptionSelect=${(_, data) => update('appearance', data.optionValue)}
            >
              ${BADGE_APPEARANCES.map(opt => html`
                <${Option} key=${opt} value=${opt} text=${BADGE_OPTION_LABEL(opt)}>
                  <span class="badge-look-option">
                    ${renderBadge({ ...previewBadge, appearance: opt }, 'small')}
                    <span class="badge-look-option-label">${BADGE_OPTION_LABEL(opt)}</span>
                  </span>
                <//>
              `)}
            <//>
          <//>

          <${Field} label="Color">
            <${Dropdown}
              value=${BADGE_OPTION_LABEL(draft.color)}
              selectedOptions=${[draft.color]}
              onOptionSelect=${(_, data) => update('color', data.optionValue)}
            >
              ${BADGE_COLORS.map(opt => html`
                <${Option} key=${opt} value=${opt} text=${BADGE_OPTION_LABEL(opt)}>
                  <span class="badge-look-option">
                    ${renderBadge({ ...previewBadge, color: opt }, 'small')}
                    <span class="badge-look-option-label">${BADGE_OPTION_LABEL(opt)}</span>
                  </span>
                <//>
              `)}
            <//>
          <//>

          <${Field} label="Shape">
            <${Dropdown}
              value=${BADGE_OPTION_LABEL(draft.shape)}
              selectedOptions=${[draft.shape]}
              onOptionSelect=${(_, data) => update('shape', data.optionValue)}
            >
              ${BADGE_SHAPES.map(opt => html`
                <${Option} key=${opt} value=${opt} text=${BADGE_OPTION_LABEL(opt)}>
                  <span class="badge-look-option">
                    ${renderBadge({ ...previewBadge, shape: opt }, 'small')}
                    <span class="badge-look-option-label">${BADGE_OPTION_LABEL(opt)}</span>
                  </span>
                <//>
              `)}
            <//>
          <//>

          <${Field}
            label="Assigned tiers"
            hint="Select one or more levels. Leave empty for Unassigned."
          >
            <${Dropdown}
              multiselect
              placeholder="Unassigned"
              value=${draft.assignedTiers.length === 0 ? '' : draft.assignedTiers.join(', ')}
              selectedOptions=${draft.assignedTiers}
              onOptionSelect=${(_, data) => update('assignedTiers', data.selectedOptions || [])}
            >
              ${PROGRAMS.flatMap(program =>
                APPLICATIONS_BY_PROGRAM[program].map(level => html`
                  <${Option} key=${level} value=${level} text=${level}>
                    <span class="badge-tier-option">
                      <span class="badge-tier-option-label">${level}</span>
                      <span class="badge-tier-option-meta">
                        Tier ${APPLICATION_TIER[level]} · ${program}
                      </span>
                    </span>
                  <//>
                `)
              )}
            <//>
          <//>
        </div>
      </div>

      <footer class="badge-editor-footer">
        ${!isCreate && html`
          <${Button}
            className="btn-danger"
            appearance="subtle"
            icon=${html`<${TrashIcon} />`}
            onClick=${() => onRequestDelete?.(badge)}
            title=${usageCount
              ? `Delete badge (currently assigned to ${usageCount} user${usageCount === 1 ? '' : 's'})`
              : 'Delete badge'}
          >
            Delete badge
          <//>
        `}
        <div class="badge-editor-footer-right">
          <${Button} appearance="secondary" onClick=${onCancel}>Cancel<//>
          <${Button}
            appearance="primary"
            disabled=${!canSubmit}
            onClick=${submit}
          >
            ${isCreate ? 'Create badge' : 'Save changes'}
          <//>
        </div>
      </footer>
    </aside>
  `;
}

const BADGE_SORT_KEYS = {
  label:        (b) => (b.label || '').toLowerCase(),
  dateCreated:  (b) => b.dateCreated || '',
  // Sort by the badge's *highest* assigned tier rank (1/2/3); unassigned
  // badges fall to the end. Mirrors how the user table's Current Tier
  // column ranks users by their highest achievement.
  assignedTier: (b) => {
    const tiers = b.assignedTiers || [];
    if (tiers.length === 0) return Number.POSITIVE_INFINITY;
    return Math.max(...tiers.map(t => APPLICATION_TIER[t] || 0));
  },
  totalUsers:   (b, counts) => counts[b.id] || 0,
};

// Read-only display of a badge's assigned tiers in the management table.
// Editing happens via the row's edit flyout, not inline.
function BadgeTiersCell({ tiers }) {
  if (!tiers || tiers.length === 0) {
    return html`<span class="badge-tier-unassigned">Unassigned</span>`;
  }
  return html`
    <span class="badge-tier-pill-group">
      ${tiers.map(t => html`<${ApplicationPill} key=${t} value=${t} />`)}
    </span>
  `;
}

function BadgeManagementPanel({ badges, users, onCreate, onUpdate, onDelete, onShowAssignedUsers }) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'label', direction: 'asc' });
  // Form drawer state: 'create' | 'edit' | null. `editTarget` is set in 'edit' mode.
  const [formMode, setFormMode] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => { setEditTarget(null); setFormMode('create'); };
  const openEdit = (badge) => { setEditTarget(badge); setFormMode('edit'); };
  const closeForm = () => { setFormMode(null); setEditTarget(null); };

  const handleFormSave = (payload) => {
    if (formMode === 'create') {
      onCreate(payload);
    } else if (formMode === 'edit' && editTarget) {
      onUpdate(editTarget.id, payload);
    }
    closeForm();
  };

  // Counts include auto-assigned badges (from current tier → assigned tiers)
  // so the "Total Users Assigned" column reflects the actual badge population
  // a reviewer would see in the table / on each profile.
  const counts = useMemo(() => {
    const c = {};
    for (const u of users) {
      for (const id of effectiveBadgeIds(u)) c[id] = (c[id] || 0) + 1;
    }
    return c;
    // `badges` is in the dependency array because tier-assignment changes on
    // a badge mutate `BADGE_MAP` (via the App's useMemo) which `effectiveBadgeIds`
    // reads from — so we need to recompute counts when assigned-tiers change.
  }, [users, badges]);

  const existingNames = useMemo(
    () => new Set(badges.map(b => (b.label || '').toLowerCase())),
    [badges]
  );

  const filteredBadges = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const matches = needle
      ? badges.filter(b =>
          (b.label || '').toLowerCase().includes(needle) ||
          BADGE_TIER_LABEL(b.assignedTiers).toLowerCase().includes(needle)
        )
      : badges;
    const accessor = BADGE_SORT_KEYS[sortConfig.key] || BADGE_SORT_KEYS.label;
    const dir = sortConfig.direction === 'desc' ? -1 : 1;
    return matches.slice().sort((a, b) => {
      const va = accessor(a, counts);
      const vb = accessor(b, counts);
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
      return String(va).localeCompare(String(vb), undefined, { numeric: true, sensitivity: 'base' }) * dir;
    });
  }, [badges, search, sortConfig, counts]);

  const toggleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key !== key) return { key, direction: 'asc' };
      if (prev.direction === 'asc') return { key, direction: 'desc' };
      return { key: 'label', direction: 'asc' };
    });
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return html`<${SortIdleIcon} />`;
    return sortConfig.direction === 'asc' ? html`<${SortUpIcon} />` : html`<${SortDownIcon} />`;
  };

  // Delete is launched from the edit flyout. The flyout stays open behind
  // the (modal) confirm alert so users can cancel and return to editing;
  // a successful confirm both deletes the badge and closes the form.
  const requestDeleteFromForm = (badge) => {
    if (badge) setDeleteTarget(badge);
  };
  const handleConfirmDelete = () => {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      setDeleteTarget(null);
      closeForm();
    }
  };

  const isEditingThis = (id) => formMode === 'edit' && editTarget?.id === id;
  const editorOpen = formMode === 'create' || formMode === 'edit';

  return html`
    <div class=${`badge-mgmt${editorOpen ? ' is-split' : ''}`}>
      <div class="badge-mgmt-split">
        <div class="badge-mgmt-split-left">
      <div class="toolbar">
        <div class="search">
          <${SearchBox}
            placeholder="Search badges…"
            value=${search}
            onChange=${(_, data) => setSearch(data.value)}
            style=${{ width: '100%' }}
          />
        </div>
        <${Button}
          appearance="primary"
          icon=${html`<${AddIcon} />`}
          onClick=${openCreate}
        >
          Create badge
        <//>
      </div>

      <div class="table-wrap">
        <table class="badge-mgmt-table">
          <thead>
            <tr>
              <th class="badge-col-name">
                <button type="button" class="th-sort" onClick=${() => toggleSort('label')}>
                  <span>Name</span>${renderSortIcon('label')}
                </button>
              </th>
              <th class="badge-col-date">
                <button type="button" class="th-sort" onClick=${() => toggleSort('dateCreated')}>
                  <span>Date Created</span>${renderSortIcon('dateCreated')}
                </button>
              </th>
              <th class="badge-col-tier">
                <button type="button" class="th-sort" onClick=${() => toggleSort('assignedTier')}>
                  <span>Assigned Tiers</span>${renderSortIcon('assignedTier')}
                </button>
              </th>
              <th class="badge-col-count">
                <button type="button" class="th-sort" onClick=${() => toggleSort('totalUsers')}>
                  <span>Total Users Assigned</span>${renderSortIcon('totalUsers')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            ${filteredBadges.length === 0
              ? html`
                  <tr>
                    <td colspan="4" class="badge-empty-row">
                      ${search ? `No badges match "${search}".` : 'No badges yet. Create one to get started.'}
                    </td>
                  </tr>
                `
              : filteredBadges.map(badge => {
                  const total = counts[badge.id] || 0;
                  const handleOpen = () => openEdit(badge);
                  const editing = isEditingThis(badge.id);
                  return html`
                    <tr
                      key=${badge.id}
                      class=${`clickable${editing ? ' is-editing' : ''}`}
                      role="button"
                      aria-current=${editing ? 'true' : undefined}
                      tabIndex=${0}
                      onClick=${handleOpen}
                      onKeyDown=${(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpen();
                        }
                      }}
                    >
                      <td class="badge-col-name">
                        <div class="badge-name-cell">
                          ${renderBadge(badge, 'medium')}
                        </div>
                      </td>
                      <td class="badge-col-date">${formatDate(badge.dateCreated) || '—'}</td>
                      <td class="badge-col-tier">
                        <${BadgeTiersCell} tiers=${badge.assignedTiers} />
                      </td>
                      <td
                        class="badge-col-count"
                        onClick=${(e) => e.stopPropagation()}
                      >
                        ${total > 0
                          ? html`
                              <button
                                type="button"
                                class="badge-count-pill is-clickable"
                                title=${`Show the ${total} user${total === 1 ? '' : 's'} assigned this badge`}
                                aria-label=${`Show ${total} user${total === 1 ? '' : 's'} assigned ${badge.label}`}
                                onClick=${(e) => {
                                  e.stopPropagation();
                                  onShowAssignedUsers?.(badge.id);
                                }}
                              >
                                ${total}
                              </button>
                            `
                          : html`
                              <span class="badge-count-pill is-empty" title="No users assigned">
                                ${total}
                              </span>
                            `
                        }
                      </td>
                    </tr>
                  `;
                })
            }
          </tbody>
        </table>
      </div>

      <div class="result-info">
        Showing ${filteredBadges.length} of ${badges.length} badge${badges.length === 1 ? '' : 's'}
        ${search ? ' (filtered)' : ''}
      </div>
        </div>

        ${editorOpen && html`
          <div class="badge-mgmt-split-right">
            <${BadgeEditorPane}
              key=${formMode === 'create' ? '__create' : `edit-${editTarget?.id}`}
              mode=${formMode}
              badge=${editTarget}
              existingNames=${existingNames}
              onSave=${handleFormSave}
              onCancel=${closeForm}
              onRequestDelete=${requestDeleteFromForm}
              usageCount=${editTarget ? (counts[editTarget.id] || 0) : 0}
            />
          </div>
        `}
      </div>

      <${Dialog}
        open=${!!deleteTarget}
        onOpenChange=${(_, data) => { if (!data.open) setDeleteTarget(null); }}
        modalType="alert"
      >
        <${DialogSurface}>
          <${DialogBody}>
            <${DialogTitle}>Delete badge?<//>
            <${DialogContent}>
              ${deleteTarget && html`
                <div class="badge-delete-preview">
                  ${renderBadge(deleteTarget, 'medium')}
                </div>
              `}
              ${deleteTarget && (counts[deleteTarget.id] || 0) > 0
                ? html`
                    <p>
                      This badge is currently assigned to
                      <strong>${counts[deleteTarget.id]} user${counts[deleteTarget.id] === 1 ? '' : 's'}</strong>.
                      Deleting it will remove the badge from those users as well.
                    </p>
                  `
                : html`<p>This badge is not assigned to any users.</p>`}
              <p>This action cannot be undone.</p>
            <//>
            <${DialogActions}>
              <${Button} appearance="secondary" onClick=${() => setDeleteTarget(null)}>Cancel<//>
              <${Button} appearance="primary" onClick=${handleConfirmDelete}>Delete<//>
            <//>
          <//>
        <//>
      <//>
    </div>
  `;
}

// ---------- Tier Manager ----------
// Read-only count of how many active users currently hold a given application
// level. Used by the management table to show usage at a glance.
function countUsersAtLevel(users, levelName) {
  let n = 0;
  for (const u of users) {
    for (const p of (u.programs || [])) {
      if (u.applications?.[p]?.level === levelName) { n += 1; break; }
    }
  }
  return n;
}

// Sort key accessors for the Tier Manager table.
const TIER_TYPE_SORT_KEYS = {
  name:    (t) => (t.name || '').toLowerCase(),
  program: (t) => (t.program || '').toLowerCase(),
  rank:    (t) => t.rank || 0,
  fields:  (t) => (t.fields || []).length,
  users:   (t, counts) => counts[t.name] || 0,
};

function TierManagerPanel({ tierTypes, users, onOpenTier, onCreate }) {
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'program', direction: 'asc' });
  // Program filter pills — start with every program selected so the table
  // matches the unfiltered baseline. Toggling a pill narrows the visible
  // application types to the chosen program(s).
  const [programFilter, setProgramFilter] = useState(() => new Set(PROGRAMS));
  const toggleProgramFilter = (p) => {
    setProgramFilter(prev => {
      const next = new Set(prev);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    });
  };

  const counts = useMemo(() => {
    const c = {};
    for (const t of tierTypes) c[t.name] = countUsersAtLevel(users, t.name);
    return c;
  }, [tierTypes, users]);

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const searchMatches = needle
      ? tierTypes.filter(t =>
          (t.name || '').toLowerCase().includes(needle) ||
          (t.program || '').toLowerCase().includes(needle)
        )
      : tierTypes;
    // An empty pill set means "no programs selected" — show nothing to make
    // the active filter unambiguous (consistent with the Application
    // Management pill behavior).
    const matches = searchMatches.filter(t => programFilter.has(t.program));
    const accessor = TIER_TYPE_SORT_KEYS[sortConfig.key] || TIER_TYPE_SORT_KEYS.name;
    const dir = sortConfig.direction === 'desc' ? -1 : 1;
    return matches.slice().sort((a, b) => {
      // Sort primarily by the chosen key, then by rank as a stable tiebreaker
      // so within-program ordering matches the application progression.
      const va = accessor(a, counts);
      const vb = accessor(b, counts);
      let cmp;
      if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
      else cmp = String(va).localeCompare(String(vb), undefined, { numeric: true, sensitivity: 'base' });
      if (cmp !== 0) return cmp * dir;
      // Tiebreaker: program then rank.
      const pCmp = String(a.program || '').localeCompare(String(b.program || ''));
      if (pCmp !== 0) return pCmp;
      return (a.rank || 0) - (b.rank || 0);
    });
  }, [tierTypes, search, sortConfig, counts, programFilter]);

  const toggleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key !== key) return { key, direction: 'asc' };
      if (prev.direction === 'asc') return { key, direction: 'desc' };
      return { key: 'program', direction: 'asc' };
    });
  };
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return html`<${SortIdleIcon} />`;
    return sortConfig.direction === 'asc' ? html`<${SortUpIcon} />` : html`<${SortDownIcon} />`;
  };

  return html`
    <div class="tier-mgmt">
      <div class="filter-pills-bar" role="region" aria-label="Tier Manager filters">
        <div class="filter-pills-row">
          <span class="filter-pills-label">Program:</span>
          <div class="filter-pills">
            ${PROGRAMS.map(p => {
              const active = programFilter.has(p);
              const tone = pillToneForKey('program', p);
              return html`
                <button
                  type="button"
                  key=${p}
                  class=${`filter-pill is-tone-${tone}${active ? ' is-active' : ''}`}
                  aria-pressed=${active}
                  onClick=${() => toggleProgramFilter(p)}
                >
                  ${p}
                </button>
              `;
            })}
          </div>
        </div>
      </div>

      <div class="toolbar">
        <div class="search">
          <${SearchBox}
            placeholder="Search application types…"
            value=${search}
            onChange=${(_, data) => setSearch(data.value)}
            style=${{ width: '100%' }}
          />
        </div>
        <${Button}
          appearance="primary"
          icon=${html`<${AddIcon} />`}
          onClick=${onCreate}
        >
          Create application type
        <//>
      </div>

      <div class="table-wrap">
        <table class="tier-mgmt-table">
          <thead>
            <tr>
              <th class="tier-col-name">
                <button type="button" class="th-sort" onClick=${() => toggleSort('name')}>
                  <span>Application Type</span>${renderSortIcon('name')}
                </button>
              </th>
              <th class="tier-col-program">
                <button type="button" class="th-sort" onClick=${() => toggleSort('program')}>
                  <span>Program</span>${renderSortIcon('program')}
                </button>
              </th>
              <th class="tier-col-rank">
                <button type="button" class="th-sort" onClick=${() => toggleSort('rank')}>
                  <span>Tier</span>${renderSortIcon('rank')}
                </button>
              </th>
              <th class="tier-col-fields">
                <button type="button" class="th-sort" onClick=${() => toggleSort('fields')}>
                  <span>Form Fields</span>${renderSortIcon('fields')}
                </button>
              </th>
              <th class="tier-col-users">
                <button type="button" class="th-sort" onClick=${() => toggleSort('users')}>
                  <span>Users At Tier</span>${renderSortIcon('users')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length === 0
              ? html`
                  <tr>
                    <td colspan="5" class="tier-empty-row">
                      ${search
                        ? `No application types match "${search}".`
                        : 'No application types yet. Create one to get started.'}
                    </td>
                  </tr>
                `
              : filtered.map(t => {
                  const usage = counts[t.name] || 0;
                  const open = () => onOpenTier(t.id);
                  return html`
                    <tr
                      key=${t.id}
                      class="clickable"
                      role="button"
                      tabIndex=${0}
                      onClick=${open}
                      onKeyDown=${(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          open();
                        }
                      }}
                    >
                      <td class="tier-col-name">
                        <${ApplicationPill} value=${t.name} />
                      </td>
                      <td class="tier-col-program">
                        <span class="tier-program-pill program-${(t.program || '').toLowerCase()}">${t.program}</span>
                      </td>
                      <td class="tier-col-rank">
                        <span class="current-tier-rank">Tier ${t.rank}</span>
                      </td>
                      <td class="tier-col-fields">
                        <span class="tier-field-count">
                          ${(t.fields || []).length} field${(t.fields || []).length === 1 ? '' : 's'}
                        </span>
                      </td>
                      <td class="tier-col-users">
                        <span class=${`badge-count-pill${usage === 0 ? ' is-empty' : ''}`}>${usage}</span>
                      </td>
                    </tr>
                  `;
                })
            }
          </tbody>
        </table>
      </div>

      <div class="result-info">
        Showing ${filtered.length} of ${tierTypes.length} application type${tierTypes.length === 1 ? '' : 's'}
        ${search ? ' (filtered)' : ''}
      </div>
    </div>
  `;
}

// Single editable row in the Tier Type editor's "Form fields" list. Auto-saves
// every change up to the parent so we don't need a separate Save button —
// edits live in the tier-types state immediately.
function TierFieldRow({ field, onChange, onDelete }) {
  const update = (patch) => onChange({ ...field, ...patch });
  // Show the options input only for dropdown fields. Stored as an array, but
  // edited as a comma-separated string for simplicity.
  const isDropdown = field.type === 'dropdown';
  const optionsString = (field.options || []).join(', ');
  return html`
    <div class="tier-field-row">
      <div class="tier-field-grid">
        <${Field} label="Field label">
          <${Input}
            value=${field.label}
            onChange=${(_, data) => update({ label: data.value })}
            placeholder="e.g. Vision and mission"
          />
        <//>
        <${Field} label="Field type">
          <${Dropdown}
            value=${TIER_FIELD_TYPE_LABEL[field.type] || field.type}
            selectedOptions=${[field.type]}
            onOptionSelect=${(_, data) => update({ type: data.optionValue })}
          >
            ${TIER_FIELD_TYPES.map(opt => html`
              <${Option} key=${opt.value} value=${opt.value} text=${opt.label}>
                ${opt.label}
              <//>
            `)}
          <//>
        <//>
        <${Field} label="Helper text">
          <${Input}
            value=${field.hint || ''}
            onChange=${(_, data) => update({ hint: data.value })}
            placeholder="Shown beneath the field"
          />
        <//>
        <div class="tier-field-required">
          <${Switch}
            checked=${!!field.required}
            label="Required"
            onChange=${(_, data) => update({ required: data.checked })}
          />
        </div>
        <div class="tier-field-actions">
          <${Button}
            appearance="subtle"
            icon=${html`<${TrashIcon} />`}
            onClick=${onDelete}
            className="btn-danger"
            aria-label="Remove field"
            title="Remove field"
          />
        </div>
      </div>

      ${isDropdown && html`
        <${Field}
          label="Dropdown options"
          hint="Comma-separated list of choices, in display order."
        >
          <${Input}
            value=${optionsString}
            onChange=${(_, data) => {
              const next = data.value
                .split(',')
                .map(s => s.trim())
                .filter(Boolean);
              update({ options: next });
            }}
            placeholder="e.g. Yes, No, Maybe"
          />
        <//>
      `}
    </div>
  `;
}

const TIER_EDITOR_TABS = [
  { value: 'details',      label: 'Application details' },
  { value: 'requirements', label: 'Tier requirements' },
  { value: 'fields',       label: 'Application form builder' },
];

// Default shape for a brand-new requirement draft. Keys mirror what the
// Tier requirements table reads from (`order`, `type`, `name`, …) so the
// table picks up new entries without any per-field translation. `status`
// is collapsed into a boolean toggle in the pane (Active / Inactive) but
// stored as a string so the table can render it via the same status map.
const EMPTY_REQUIREMENT_DRAFT = {
  type: 'achievement',
  order: 1,
  name: '',
  description: '',
  resourceUrl: '',
  resourceLabel: 'View Resource',
  required: true,
  active: true,
};

// Inline split-screen editor for a single Tier requirement. Lives next to
// the requirements table in the Tier Manager → Tier requirements pivot,
// mirroring the Badge Management split editor pattern. Program and Target
// Tier are read-only since they're contextual to the tier type the user is
// editing — every other field (type, order, name, description, URL, the
// "Required" + "Active" toggles) is freely editable, and the footer commits
// or cancels the draft.
function RequirementEditorPane({
  mode,
  requirement,
  programLabel,
  tierLabel,
  onSave,
  onCancel,
  onRequestDelete,
}) {
  const isCreate = mode === 'create';

  const [draft, setDraft] = useState(EMPTY_REQUIREMENT_DRAFT);

  useEffect(() => {
    if (isCreate || !requirement) {
      setDraft(EMPTY_REQUIREMENT_DRAFT);
    } else {
      setDraft({
        type: requirement.type || 'achievement',
        order: requirement.order || 1,
        name: requirement.name || '',
        description: requirement.description || '',
        resourceUrl: requirement.resourceUrl || '',
        resourceLabel: requirement.resourceLabel || 'View Resource',
        required: !!requirement.required,
        active: (requirement.status || 'active') === 'active',
      });
    }
  }, [isCreate, requirement?.id]);

  const update = (key, val) => setDraft(d => ({ ...d, [key]: val }));

  const trimmedName = (draft.name || '').trim();
  const canSubmit = trimmedName.length > 0 && draft.order > 0;

  const submit = () => {
    if (!canSubmit) return;
    onSave({
      type: draft.type,
      order: Number(draft.order) || 1,
      name: trimmedName,
      description: (draft.description || '').trim(),
      resourceUrl: (draft.resourceUrl || '').trim(),
      resourceLabel: draft.resourceLabel || 'View Resource',
      required: !!draft.required,
      status: draft.active ? 'active' : 'inactive',
    });
  };

  return html`
    <aside class="badge-editor-pane requirement-editor-pane" aria-label=${isCreate ? 'Create requirement' : 'Edit requirement'}>
      <header class="badge-editor-header">
        <h2 class="badge-editor-title">${isCreate ? 'Create Requirement' : 'Edit Requirement'}</h2>
        <${Button}
          appearance="subtle"
          aria-label="Close"
          icon=${html`<${DismissIcon} />`}
          onClick=${onCancel}
        />
      </header>

      <div class="badge-editor-body">
        <div class="requirement-edit-form">
          <div class="requirement-edit-row">
            <${Field} label="Program">
              <${Input}
                value=${programLabel || ''}
                disabled
                readOnly
              />
            <//>
            <${Field} label="Target Tier" required>
              <${Input}
                value=${tierLabel || ''}
                disabled
                readOnly
              />
            <//>
          </div>

          <${Field}
            label="Requirement Type"
            required
            hint="Achievement: MS Learn learning paths/modules | Survey: MIEE application surveys"
          >
            <${Dropdown}
              value=${REQUIREMENT_TYPES[draft.type]?.label || ''}
              selectedOptions=${[draft.type]}
              onOptionSelect=${(_, data) => update('type', data.optionValue)}
            >
              ${REQUIREMENT_TYPE_KEYS.map(k => html`
                <${Option} key=${k} value=${k} text=${REQUIREMENT_TYPES[k].label}>
                  ${REQUIREMENT_TYPES[k].label}
                <//>
              `)}
            <//>
          <//>

          <${Field} label="Display Order" required className="requirement-edit-order">
            <${Input}
              type="number"
              min="1"
              value=${String(draft.order ?? 1)}
              onChange=${(_, data) => update('order', Math.max(1, parseInt(data.value, 10) || 1))}
            />
          <//>

          <${Field} label="Requirement Name" required>
            <${Input}
              value=${draft.name}
              onChange=${(_, data) => update('name', data.value)}
              placeholder="e.g. Elevate Educator - Explorer (AI)"
            />
          <//>

          <${Field} label="Description">
            <${Textarea}
              value=${draft.description}
              onChange=${(_, data) => update('description', data.value)}
              textarea=${{ rows: 5 }}
              resize="vertical"
              placeholder="Step-by-step instructions or supporting copy."
            />
          <//>

          <${Field} label="Requirement URL">
            <${Input}
              type="url"
              value=${draft.resourceUrl}
              onChange=${(_, data) => update('resourceUrl', data.value)}
              placeholder="https://learn.microsoft.com/…"
            />
          <//>

          <div class="requirement-edit-toggles">
            <${Checkbox}
              label="Required for tier advancement"
              checked=${draft.required}
              onChange=${(_, data) => update('required', !!data.checked)}
            />
            <${Checkbox}
              label="Active"
              checked=${draft.active}
              onChange=${(_, data) => update('active', !!data.checked)}
            />
          </div>
        </div>
      </div>

      <footer class="badge-editor-footer">
        ${!isCreate && onRequestDelete && html`
          <${Button}
            appearance="subtle"
            className="btn-danger"
            icon=${html`<${TrashIcon} />`}
            onClick=${() => onRequestDelete(requirement)}
          >
            Delete
          <//>
        `}
        <div class="badge-editor-footer-right">
          <${Button} appearance="secondary" onClick=${onCancel}>Cancel<//>
          <${Button}
            appearance="primary"
            disabled=${!canSubmit}
            onClick=${submit}
          >
            ${isCreate ? 'Create Requirement' : 'Update Requirement'}
          <//>
        </div>
      </footer>
    </aside>
  `;
}

function TierTypeEditorPage({
  tierType,
  tierTypes,
  users,
  onBack,
  onUpdate,
  onRequestDelete,
}) {
  // Editing a tier name is fully cascading — handled in App via onUpdate. We
  // still validate locally that the name isn't already taken by another tier.
  const otherNames = useMemo(
    () => new Set(tierTypes.filter(t => t.id !== tierType.id).map(t => (t.name || '').toLowerCase())),
    [tierTypes, tierType.id]
  );
  const trimmed = (tierType.name || '').trim();
  const duplicate = !!trimmed && otherNames.has(trimmed.toLowerCase());

  const usage = useMemo(() => countUsersAtLevel(users, tierType.name), [users, tierType.name]);

  const [activeTab, setActiveTab] = useState('details');

  // Tier requirements split-editor state. `requirementMode` drives whether
  // the right pane is visible: 'create' for a new requirement, 'edit' for
  // an existing row (held in `editRequirement`). All requirement edits are
  // committed back through `onUpdate({ requirements: <next> })` so the App
  // state remains the single source of truth — the pane never holds long-
  // lived requirement state of its own.
  const [requirementMode, setRequirementMode] = useState(null);
  const [editRequirement, setEditRequirement] = useState(null);
  const requirementsList = tierType.requirements || [];
  const openCreateRequirement = () => {
    setEditRequirement(null);
    setRequirementMode('create');
    setActiveTab('requirements');
  };
  const openEditRequirement = (req) => {
    setEditRequirement(req);
    setRequirementMode('edit');
  };
  const closeRequirementEditor = () => {
    setRequirementMode(null);
    setEditRequirement(null);
  };
  const saveRequirement = (payload) => {
    if (requirementMode === 'create') {
      const next = [
        ...requirementsList,
        { id: makeRequirementId(), completions: 0, ...payload },
      ];
      onUpdate(tierType.id, { requirements: next });
    } else if (requirementMode === 'edit' && editRequirement) {
      const next = requirementsList.map(r =>
        r.id === editRequirement.id ? { ...r, ...payload } : r
      );
      onUpdate(tierType.id, { requirements: next });
    }
    closeRequirementEditor();
  };
  const deleteRequirement = (req) => {
    if (!req) return;
    const next = requirementsList.filter(r => r.id !== req.id);
    onUpdate(tierType.id, { requirements: next });
    closeRequirementEditor();
  };
  const isEditingRequirement = (id) =>
    requirementMode === 'edit' && editRequirement?.id === id;
  const requirementEditorOpen =
    requirementMode === 'create' || requirementMode === 'edit';

  // Application details (name / program / rank) auto-save through onUpdate as
  // they change. The form builder pivot, however, is edited as a local draft
  // so authors can iterate on fields and commit them with an explicit Save
  // button — this matches user expectations for a structural builder UI and
  // makes the "Unsaved changes" affordance meaningful.
  const [draftFields, setDraftFields] = useState(() => tierType.fields || []);
  const [draftFormTitle, setDraftFormTitle] = useState(() => tierType.formTitle || '');
  const [draftFormSubtitle, setDraftFormSubtitle] = useState(() => tierType.formSubtitle || '');
  useEffect(() => {
    setDraftFields(tierType.fields || []);
    setDraftFormTitle(tierType.formTitle || '');
    setDraftFormSubtitle(tierType.formSubtitle || '');
    setRequirementMode(null);
    setEditRequirement(null);
  }, [tierType.id]);
  const isFieldsDirty = useMemo(
    () =>
      JSON.stringify(draftFields) !== JSON.stringify(tierType.fields || []) ||
      draftFormTitle !== (tierType.formTitle || '') ||
      draftFormSubtitle !== (tierType.formSubtitle || ''),
    [draftFields, draftFormTitle, draftFormSubtitle, tierType.fields, tierType.formTitle, tierType.formSubtitle]
  );
  const saveFields = () => {
    if (!isFieldsDirty) return;
    onUpdate(tierType.id, {
      fields: draftFields,
      formTitle: draftFormTitle,
      formSubtitle: draftFormSubtitle,
    });
  };

  const updateMeta = (patch) => onUpdate(tierType.id, patch);
  const updateField = (fieldId, nextField) => {
    setDraftFields(prev => prev.map(f => f.id === fieldId ? nextField : f));
  };
  const deleteField = (fieldId) => {
    setDraftFields(prev => prev.filter(f => f.id !== fieldId));
  };
  const addField = () => {
    setDraftFields(prev => [
      ...prev,
      {
        id: makeFieldId(),
        label: 'New field',
        type: 'text',
        required: false,
        hint: '',
        options: [],
      },
    ]);
  };

  return html`
    <div class="tier-editor">
      <div class="profile-breadcrumb">
        <${Breadcrumb} aria-label="Application editor breadcrumb">
          <${BreadcrumbItem}>
            <${BreadcrumbButton} onClick=${onBack}>Tier Manager<//>
          <//>
          <${BreadcrumbDivider} />
          <${BreadcrumbItem}>
            <${BreadcrumbButton} current=${true}>
              ${tierType.name || 'Untitled application'}
            <//>
          <//>
        <//>
      </div>

      <div class="profile-tabs">
        <${TabList}
          selectedValue=${activeTab}
          onTabSelect=${(_, data) => setActiveTab(data.value)}
        >
          ${TIER_EDITOR_TABS.map(t => html`
            <${Tab} key=${t.value} value=${t.value}>${t.label}<//>
          `)}
        <//>
      </div>

      ${activeTab === 'details' && html`
        <div class="tier-editor-card">
          <div class="tier-editor-meta">
            <${Field}
              label="Application name"
              required
              validationState=${duplicate ? 'error' : 'none'}
              validationMessage=${duplicate ? 'Another application type already uses this name.' : ''}
            >
              <${Input}
                value=${tierType.name}
                onChange=${(_, data) => updateMeta({ name: data.value })}
                placeholder="e.g. Explorer"
              />
            <//>

            <${Field} label="Program">
              <${Dropdown}
                value=${tierType.program}
                selectedOptions=${[tierType.program]}
                onOptionSelect=${(_, data) => updateMeta({ program: data.optionValue })}
              >
                ${PROGRAMS.map(p => html`
                  <${Option} key=${p} value=${p} text=${p}>${p}<//>
                `)}
              <//>
            <//>

            <${Field} label="Tier rank">
              <${Dropdown}
                value=${`Tier ${tierType.rank}`}
                selectedOptions=${[String(tierType.rank)]}
                onOptionSelect=${(_, data) => updateMeta({ rank: parseInt(data.optionValue, 10) || 1 })}
              >
                ${[1, 2, 3].map(n => html`
                  <${Option} key=${n} value=${String(n)} text=${`Tier ${n}`}>Tier ${n}<//>
                `)}
              <//>
            <//>

            <div class="tier-editor-stats">
              <span class="tier-editor-stat">
                <span class="tier-editor-stat-label">Live preview</span>
                <${ApplicationPill} value=${tierType.name || 'Preview'} />
              </span>
              <span class="tier-editor-stat">
                <span class="tier-editor-stat-label">Users at this tier</span>
                <span class=${`badge-count-pill${usage === 0 ? ' is-empty' : ''}`}>${usage}</span>
              </span>
            </div>
          </div>
        </div>
      `}

      ${activeTab === 'requirements' && html`
        <div class=${`tier-requirements${requirementEditorOpen ? ' is-split' : ''}`}>
          <div class="tier-requirements-split">
            <div class="tier-requirements-split-left">
              <div class="tier-requirements-toolbar">
                <span class="tier-requirements-count">
                  ${requirementsList.length} requirement${requirementsList.length === 1 ? '' : 's'}
                </span>
                <${Button}
                  appearance="primary"
                  icon=${html`<${AddIcon} />`}
                  onClick=${openCreateRequirement}
                >
                  Create Requirement
                <//>
              </div>

              <div class="tier-editor-card tier-requirements-card">
                <table class="tier-requirements-table">
                  <thead>
                    <tr>
                      <th class="col-order">Order</th>
                      <th class="col-tier">Tier</th>
                      <th class="col-type">Type</th>
                      <th class="col-name">Requirement Name</th>
                      <th class="col-required">Required</th>
                      <th class="col-status">Status</th>
                      <th class="col-completions">Completions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${requirementsList.map(r => {
                      const t = REQUIREMENT_TYPES[r.type] || REQUIREMENT_TYPES.achievement;
                      const TypeIcon = t.icon;
                      const editing = isEditingRequirement(r.id);
                      const open = () => openEditRequirement(r);
                      return html`
                        <tr
                          key=${r.id}
                          class=${`clickable${editing ? ' is-editing' : ''}`}
                          role="button"
                          aria-current=${editing ? 'true' : undefined}
                          tabIndex=${0}
                          onClick=${open}
                          onKeyDown=${(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              open();
                            }
                          }}
                        >
                          <td class="col-order">${r.order}</td>
                          <td class="col-tier">
                            <span class="req-tier-cell">
                              <span class="req-tier-icon" aria-hidden="true"><${LightbulbIcon} /></span>
                              ${tierType.name || '—'}
                            </span>
                          </td>
                          <td class="col-type">
                            <span class=${`req-type-cell req-type-${t.tone}`}>
                              <span class="req-type-icon" aria-hidden="true"><${TypeIcon} /></span>
                              ${t.label}
                            </span>
                          </td>
                          <td class="col-name">
                            <div class="req-name-title">${r.name}</div>
                            <div class="req-name-desc">${r.description}</div>
                            <a
                              class="req-name-link"
                              href=${r.resourceUrl || '#'}
                              onClick=${(e) => { e.preventDefault(); e.stopPropagation(); }}
                            >
                              <${LinkIcon} />
                              ${r.resourceLabel || 'View Resource'}
                            </a>
                          </td>
                          <td class="col-required">
                            ${r.required
                              ? html`<span class="req-required-pill">Required</span>`
                              : html`<span class="req-required-optional">Optional</span>`}
                          </td>
                          <td class="col-status">
                            <span class=${`req-status-cell req-status-${r.status}`}>
                              ${r.status === 'active'
                                ? html`
                                    <svg class="req-status-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                                      <circle cx="8" cy="8" r="6.5"/>
                                      <path d="M5 8.25 7 10.25l4-4.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                    Active
                                  `
                                : html`<span>${r.status}</span>`}
                            </span>
                          </td>
                          <td class="col-completions">
                            <span class="req-completions-cell">
                              <span class="req-completions-icon" aria-hidden="true"><${UsersIcon} /></span>
                              ${r.completions} Users
                            </span>
                          </td>
                        </tr>
                      `;
                    })}
                    ${requirementsList.length === 0 && html`
                      <tr><td colspan="7" class="tier-requirements-empty">
                        No requirements yet for this tier. Click “Create Requirement” to add one.
                      </td></tr>
                    `}
                  </tbody>
                </table>
              </div>
            </div>

            ${requirementEditorOpen && html`
              <div class="tier-requirements-split-right">
                <${RequirementEditorPane}
                  key=${requirementMode === 'create' ? '__create' : `edit-${editRequirement?.id}`}
                  mode=${requirementMode}
                  requirement=${editRequirement}
                  programLabel=${tierType.program || ''}
                  tierLabel=${tierType.name || ''}
                  onSave=${saveRequirement}
                  onCancel=${closeRequirementEditor}
                  onRequestDelete=${deleteRequirement}
                />
              </div>
            `}
          </div>
        </div>
      `}

      ${activeTab === 'fields' && html`
        <div class="tier-editor-card">
          <div class="tier-editor-form-meta">
            <${Field} label="Form title">
              <${Input}
                value=${draftFormTitle}
                onChange=${(_, data) => setDraftFormTitle(data.value)}
                placeholder=${`e.g. ${tierType.name || 'Application'} application`}
              />
            <//>
            <${Field} label="Form subtitle">
              <${Input}
                value=${draftFormSubtitle}
                onChange=${(_, data) => setDraftFormSubtitle(data.value)}
                placeholder="Optional supporting copy shown beneath the title"
              />
            <//>
          </div>
        </div>

        <div class="tier-editor-card">
          <div class="tier-editor-fields-header">
            <h3 class="tier-editor-fields-title">Form fields</h3>
            <div class="tier-editor-fields-actions">
              ${isFieldsDirty && html`<span class="unsaved-pill">Unsaved changes</span>`}
              <${Button}
                appearance="primary"
                disabled=${!isFieldsDirty}
                onClick=${saveFields}
              >
                Save changes
              <//>
              <${Button}
                appearance="secondary"
                icon=${html`<${AddIcon} />`}
                onClick=${addField}
              >
                Add field
              <//>
            </div>
          </div>

          ${draftFields.length === 0
            ? html`
                <div class="tier-fields-empty">
                  No fields yet. Click “Add field” to create the first form field.
                </div>
              `
            : html`
                <div class="tier-fields-list">
                  ${draftFields.map(f => html`
                    <${TierFieldRow}
                      key=${f.id}
                      field=${f}
                      onChange=${(next) => updateField(f.id, next)}
                      onDelete=${() => deleteField(f.id)}
                    />
                  `)}
                </div>
              `
          }
        </div>
      `}

      <div class="sticky-action-footer" role="region" aria-label="Tier actions">
        <div class="sticky-action-footer-status">
          <${Button}
            appearance="subtle"
            className="btn-danger"
            icon=${html`<${TrashIcon} />`}
            onClick=${() => onRequestDelete(tierType)}
            title=${usage
              ? `Delete this application type (currently held by ${usage} user${usage === 1 ? '' : 's'})`
              : 'Delete application type'}
          >
            Delete application type
          <//>
        </div>
        <div class="sticky-action-footer-buttons">
          <${Button}
            appearance="secondary"
            icon=${html`<${BackIcon} />`}
            onClick=${onBack}
          >
            Back to Tier Manager
          <//>
        </div>
      </div>
    </div>
  `;
}

// ---------- Application Management dashboard ----------
// Rolling windows shown on every KPI card. `days: Infinity` == all time.
const DASH_WINDOWS = [
  { key: 'all', label: 'All time',     short: 'All',     days: Infinity },
  { key: 'd7',  label: 'Last 7 days',  short: '7 days',  days: 7 },
  { key: 'd30', label: 'Last 30 days', short: '30 days', days: 30 },
  { key: 'd90', label: 'Last 90 days', short: '90 days', days: 90 },
];
const DASH_STATUS_KEYS = { approved: 'Approved', declined: 'Declined', review: 'Needs review' };
const DAY_MS = 86400000;

// Flatten users → one entry per application, carrying the fields the
// dashboard needs: current status, AI score, and a single "reference" time
// (decision date for decided apps, submission date for pending ones) used
// for all rolling-window and trend calculations.
function flattenApplications(users) {
  const out = [];
  for (const u of users) {
    for (const p of (u.programs || [])) {
      const rec = u.applications?.[p];
      if (!rec) continue;
      const score = aiScoreFor({ id: u.id, _program: p });
      const status = rec.status || aiRecommendation(score).label;
      const refIso = status === 'Needs review'
        ? (rec.submitDate || rec.reviewDate)
        : (rec.reviewDate || rec.submitDate);
      out.push({ status, score, refTime: refIso ? Date.parse(refIso) : NaN });
    }
  }
  return out;
}

// Per-row equivalents of the flattenApplications fields, for the Application
// table (whose rows are `{ ...user, _program }`). Keeping the table's status /
// reference-date logic identical to the dashboard's means clicking a KPI card
// value narrows the table to exactly the applications that value counted.
function rowAppStatus(r) {
  const rec = r.applications?.[r._program];
  if (!rec) return 'Needs review';
  return rec.status || aiRecommendation(aiScoreFor(r)).label;
}
function rowRefTime(r) {
  const rec = r.applications?.[r._program];
  if (!rec) return NaN;
  const status = rec.status || aiRecommendation(aiScoreFor(r)).label;
  const iso = status === 'Needs review'
    ? (rec.submitDate || rec.reviewDate)
    : (rec.reviewDate || rec.submitDate);
  return iso ? Date.parse(iso) : NaN;
}
// Cutoff timestamp for a rolling-window key, or -Infinity for "all"/unknown.
function dashWindowCutoff(key, now = Date.now()) {
  const w = DASH_WINDOWS.find(x => x.key === key);
  if (!w || w.days === Infinity) return -Infinity;
  return now - w.days * DAY_MS;
}

// Status counts + approval rate for applications whose reference date falls
// within `days` of now (all applications when days === Infinity).
function dashCountInWindow(apps, days, now) {
  const cutoff = days === Infinity ? -Infinity : now - days * DAY_MS;
  let approved = 0, declined = 0, review = 0;
  for (const a of apps) {
    if (days !== Infinity && !(a.refTime >= cutoff)) continue;
    if (a.status === 'Approved') approved += 1;
    else if (a.status === 'Declined') declined += 1;
    else review += 1;
  }
  const decided = approved + declined;
  const rate = decided ? Math.round((approved / decided) * 100) : null;
  return { approved, declined, review, rate };
}

// Weekly trend series (oldest → newest) for a metric, used by the card
// sparklines. Count metrics tally per week; the rate metric returns the
// weekly approval rate, carrying the last known rate forward across weeks
// with no decisions so the line stays continuous.
function dashWeeklySeries(apps, metric, now, weeks = 12) {
  const counts = new Array(weeks).fill(0);
  const denom = new Array(weeks).fill(0);
  const wkMs = 7 * DAY_MS;
  for (const a of apps) {
    if (isNaN(a.refTime)) continue;
    const idx = weeks - 1 - Math.floor((now - a.refTime) / wkMs);
    if (idx < 0 || idx >= weeks) continue;
    if (metric === 'rate') {
      if (a.status === 'Approved') { counts[idx] += 1; denom[idx] += 1; }
      else if (a.status === 'Declined') { denom[idx] += 1; }
    } else if (a.status === DASH_STATUS_KEYS[metric]) {
      counts[idx] += 1;
    }
  }
  if (metric === 'rate') {
    let last = 0;
    return counts.map((c, idx) => {
      if (denom[idx]) { last = Math.round((c / denom[idx]) * 100); }
      return last;
    });
  }
  return counts;
}

// Compact area sparkline. `data` is a numeric series (oldest → newest).
function Sparkline({ data, stroke = '#0f6cbd', fill = 'rgba(15,108,189,0.14)' }) {
  const w = 132, h = 40, pad = 4;
  const n = data.length;
  if (!n) return null;
  const max = Math.max(1, ...data);
  const stepX = n > 1 ? (w - pad * 2) / (n - 1) : 0;
  const pts = data.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (v / max) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const last = pts[n - 1];
  const area = `${line} L${last[0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`;
  return html`
    <svg class="dash-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
      <path d=${area} fill=${fill} stroke="none" />
      <path d=${line} fill="none" stroke=${stroke} stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      <circle cx=${last[0].toFixed(1)} cy=${last[1].toFixed(1)} r="2.6" fill=${stroke} />
    </svg>
  `;
}

// AI Analysis score distribution — a 10-bin histogram (0–9 … 90–99) colored
// with the same gauge gradient used in the table, plus the average score.
// Recomputes from `apps` so it always reflects the current data. Each bar is
// clickable and multi-selectable: clicking toggles that band in/out of the
// drill-down filter (see selectedBuckets / onToggleBucket, wired up in App),
// which jumps the table to the "All" sub-tab and narrows it to the selected
// score bands.
function AiScoreDistribution({ apps, selectedBuckets, onToggleBucket, onClearBuckets }) {
  const dist = useMemo(() => {
    const arr = new Array(10).fill(0);
    let sum = 0, cnt = 0;
    for (const a of apps) {
      if (typeof a.score !== 'number' || isNaN(a.score)) continue;
      const idx = Math.min(9, Math.max(0, Math.floor(a.score / 10)));
      arr[idx] += 1; sum += a.score; cnt += 1;
    }
    return { arr, avg: cnt ? Math.round(sum / cnt) : 0, count: cnt, max: Math.max(1, ...arr) };
  }, [apps]);
  const hasSelection = selectedBuckets && selectedBuckets.size > 0;

  return html`
    <div class="dash-card dash-ai">
      <div class="dash-ai-head">
        <div>
          <div class="dash-card-title">AI Analysis Score</div>
          <div class="dash-ai-sub">
            ${hasSelection
              ? html`Filtering to ${[...selectedBuckets].sort((a, b) => a - b).map(i => `${i * 10}–${i * 10 + 9}`).join(', ')} · <button type="button" class="dash-ai-clear" onClick=${onClearBuckets}>Clear</button>`
              : html`Distribution across ${dist.count} application${dist.count === 1 ? '' : 's'} · click a bar to filter`}
          </div>
        </div>
        <div class="dash-ai-avg">
          <span class="dash-ai-avg-num">${dist.avg}</span>
          <span class="dash-ai-avg-lbl">avg score</span>
        </div>
      </div>
      <div class="dash-ai-chart" role="group" aria-label=${`AI Analysis score distribution, average ${dist.avg} of 100. Click a bar to filter applications by score.`}>
        ${dist.arr.map((c, idx) => {
          const color = aiScoreColor(idx * 10 + 5);
          const pct = Math.round((c / dist.max) * 100);
          const selected = selectedBuckets && selectedBuckets.has(idx);
          const dimmed = hasSelection && !selected;
          return html`
            <button
              type="button"
              key=${idx}
              class=${`dash-ai-col${selected ? ' is-selected' : ''}${dimmed ? ' is-dimmed' : ''}`}
              aria-pressed=${!!selected}
              title=${`Score ${idx * 10}–${idx * 10 + 9}: ${c} application${c === 1 ? '' : 's'} — click to ${selected ? 'remove from' : 'add to'} filter`}
              onClick=${() => onToggleBucket(idx)}
            >
              <div class="dash-ai-track">
                <div class="dash-ai-fill" style=${{ height: `${pct}%`, background: color.bg }}>
                  ${c > 0 ? html`<span class="dash-ai-count">${c}</span>` : ''}
                </div>
              </div>
              <span class="dash-ai-tick">${idx * 10}</span>
            </button>
          `;
        })}
      </div>
      <div class="dash-ai-legend">
        <span class="dash-ai-legend-item"><span class="dash-dot dash-dot-red"></span>Declined (0–33)</span>
        <span class="dash-ai-legend-item"><span class="dash-dot dash-dot-yellow"></span>Needs review (34–66)</span>
        <span class="dash-ai-legend-item"><span class="dash-dot dash-dot-green"></span>Approved (67–100)</span>
      </div>
    </div>
  `;
}

// Application Management KPI dashboard: Approved / Declined / Needs Review /
// Approval Rate cards (each with all-time + rolling-window values and a trend
// sparkline) plus the AI score distribution. Derived from `users` so it
// updates live as reviewers approve/deny applications.
function ApplicationDashboard({ users, selectedScoreBuckets, onToggleScoreBucket, onClearScoreBuckets, appStatusTab, dashWindow, onSelectStatusWindow }) {
  const now = Date.now();
  const apps = useMemo(() => flattenApplications(users), [users]);
  const stats = useMemo(() => {
    const byWindow = {};
    for (const w of DASH_WINDOWS) byWindow[w.key] = dashCountInWindow(apps, w.days, now);
    return byWindow;
  }, [apps, now]);
  const series = useMemo(() => ({
    approved: dashWeeklySeries(apps, 'approved', now),
    declined: dashWeeklySeries(apps, 'declined', now),
    review: dashWeeklySeries(apps, 'review', now),
    rate: dashWeeklySeries(apps, 'rate', now),
  }), [apps, now]);

  const fmtCount = (v) => String(v ?? 0);
  const fmtRate = (v) => (v == null ? '—' : `${v}%`);

  // Each KPI card doubles as a shortcut to the matching status sub-tab
  // (Approval Rate → "All", since it summarizes the whole decided pool).
  const cards = [
    { key: 'approved', tone: 'approved', title: 'Approved',     tab: 'approved', pick: (s) => s.approved, fmt: fmtCount, spark: series.approved, stroke: '#107c10', fill: 'rgba(16,124,16,0.14)' },
    { key: 'declined', tone: 'declined', title: 'Declined',     tab: 'declined', pick: (s) => s.declined, fmt: fmtCount, spark: series.declined, stroke: '#c4314b', fill: 'rgba(196,49,75,0.14)' },
    { key: 'review',   tone: 'review',   title: 'Needs Review', tab: 'review',   pick: (s) => s.review,   fmt: fmtCount, spark: series.review,   stroke: '#b58a00', fill: 'rgba(181,138,0,0.16)' },
    { key: 'rate',     tone: 'rate',     title: 'Approval Rate', tab: 'all',     pick: (s) => s.rate,    fmt: fmtRate,  spark: series.rate,     stroke: '#0f6cbd', fill: 'rgba(15,108,189,0.14)' },
  ];

  // A given value is "selected" when the table is filtered to that card's
  // status and rolling window. Every value in the card is an independent
  // shortcut, so clicking e.g. Approved's "7 days" narrows the table to
  // applications approved within the last 7 days.
  const isSel = (tab, wKey) => appStatusTab === tab && dashWindow === wKey;
  const scope = (c) => (c.title === 'Approval Rate' ? 'applications' : `“${c.title}” applications`);

  return html`
    <section class="app-dashboard" aria-label="Application metrics">
      <div class="dash-grid">
        ${cards.map(c => {
          const cardActive = appStatusTab === c.tab;
          return html`
            <div
              class=${`dash-card dash-kpi dash-${c.tone}${cardActive ? ' is-active' : ''}`}
              key=${c.key}
            >
              <div class="dash-kpi-top">
                <div class="dash-kpi-head">
                  <span class="dash-card-title">${c.title}</span>
                  <button
                    type="button"
                    class=${`dash-kpi-hero-btn${isSel(c.tab, 'all') ? ' is-selected' : ''}`}
                    aria-pressed=${isSel(c.tab, 'all')}
                    title=${`Show all-time ${scope(c)}`}
                    onClick=${() => onSelectStatusWindow(c.tab, 'all')}
                  >
                    <span class="dash-kpi-hero">${c.fmt(c.pick(stats.all))}</span>
                    <span class="dash-kpi-heronote">All time</span>
                  </button>
                </div>
                <${Sparkline} data=${c.spark} stroke=${c.stroke} fill=${c.fill} />
              </div>
              <div class="dash-kpi-windows">
                ${DASH_WINDOWS.filter(w => w.key !== 'all').map(w => html`
                  <button
                    type="button"
                    class=${`dash-win${isSel(c.tab, w.key) ? ' is-selected' : ''}`}
                    key=${w.key}
                    aria-pressed=${isSel(c.tab, w.key)}
                    title=${`Show ${scope(c)} from the ${w.label.toLowerCase()}`}
                    onClick=${() => onSelectStatusWindow(c.tab, w.key)}
                  >
                    <span class="dash-win-v">${c.fmt(c.pick(stats[w.key]))}</span>
                    <span class="dash-win-l">${w.short}</span>
                  </button>
                `)}
              </div>
            </div>
          `;
        })}
      </div>
      <${AiScoreDistribution}
        apps=${apps}
        selectedBuckets=${selectedScoreBuckets}
        onToggleBucket=${onToggleScoreBucket}
        onClearBuckets=${onClearScoreBuckets}
      />
    </section>
  `;
}

// Dual-handle slider over the 0–100 AI score scale. The two handles set the
// Declined→Needs review (`review`) and Needs review→Approved (`approve`)
// cut-points; the track is painted with the three recommendation zones so the
// mapping is legible at a glance. Handles are keyboard-accessible (arrows /
// Home / End) and drag via pointer events. `onChange(review, approve)` fires
// with clamped, min-gap-respecting values.
function ThresholdSlider({ review, approve, onChange }) {
  const trackRef = useRef(null);
  const [drag, setDrag] = useState(null); // 'review' | 'approve' | null
  const GAP = 1; // keep at least a 1-point Needs review band

  const pctToVal = (clientX) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const pct = rect.width ? (clientX - rect.left) / rect.width : 0;
    return Math.round(Math.max(0, Math.min(100, pct * 100)));
  };
  const applyReview = (v) => onChange(Math.max(1, Math.min(v, approve - GAP)), approve);
  const applyApprove = (v) => onChange(review, Math.min(99, Math.max(v, review + GAP)));

  useEffect(() => {
    if (!drag) return;
    const onMove = (e) => {
      const v = pctToVal(e.clientX);
      if (drag === 'review') applyReview(v); else applyApprove(v);
    };
    const onUp = () => setDrag(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [drag, review, approve]);

  const onKey = (which) => (e) => {
    const step = e.shiftKey ? 10 : 1;
    let handled = true;
    const cur = which === 'review' ? review : approve;
    const apply = which === 'review' ? applyReview : applyApprove;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') apply(cur - step);
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') apply(cur + step);
    else if (e.key === 'Home') apply(0);
    else if (e.key === 'End') apply(100);
    else handled = false;
    if (handled) { e.preventDefault(); }
  };

  return html`
    <div class="thresh">
      <div class="thresh-track" ref=${trackRef}>
        <div class="thresh-zone thresh-zone-red"    style=${{ left: '0%', width: `${review}%` }}></div>
        <div class="thresh-zone thresh-zone-yellow" style=${{ left: `${review}%`, width: `${approve - review}%` }}></div>
        <div class="thresh-zone thresh-zone-green"  style=${{ left: `${approve}%`, width: `${100 - approve}%` }}></div>
        <div
          class=${`thresh-handle${drag === 'review' ? ' is-active' : ''}`}
          style=${{ left: `${review}%` }}
          role="slider"
          tabindex="0"
          aria-label="Declined / Needs review cut-point"
          aria-valuemin="1"
          aria-valuemax=${approve - GAP}
          aria-valuenow=${review}
          aria-valuetext=${`Needs review starts at ${review}`}
          onPointerDown=${(e) => { e.preventDefault(); setDrag('review'); }}
          onKeyDown=${onKey('review')}
        ><span class="thresh-handle-val">${review}</span></div>
        <div
          class=${`thresh-handle${drag === 'approve' ? ' is-active' : ''}`}
          style=${{ left: `${approve}%` }}
          role="slider"
          tabindex="0"
          aria-label="Needs review / Approved cut-point"
          aria-valuemin=${review + GAP}
          aria-valuemax="99"
          aria-valuenow=${approve}
          aria-valuetext=${`Approved starts at ${approve}`}
          onPointerDown=${(e) => { e.preventDefault(); setDrag('approve'); }}
          onKeyDown=${onKey('approve')}
        ><span class="thresh-handle-val">${approve}</span></div>
      </div>
      <div class="thresh-scale">
        <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
      </div>
    </div>
  `;
}

// AI Analysis threshold settings — the body of the Application settings
// flyout. Shows the dual slider plus a live breakdown of how the current
// cut-points classify every application's score, so the effect is visible
// immediately as the user drags.
function AiSettingsPanel({ users, thresholds, onChange, onReset }) {
  const { review, approve } = thresholds;
  const breakdown = useMemo(() => {
    const apps = flattenApplications(users);
    let approved = 0, needs = 0, declined = 0;
    for (const a of apps) {
      if (a.score >= approve) approved += 1;
      else if (a.score >= review) needs += 1;
      else declined += 1;
    }
    return { approved, needs, declined, total: apps.length };
  }, [users, review, approve]);

  const isDefault = review === AI_THRESHOLDS_DEFAULT.review && approve === AI_THRESHOLDS_DEFAULT.approve;
  const rows = [
    { key: 'declined', tone: 'red',    label: 'Declined',     range: `0 – ${review - 1}`,       count: breakdown.declined },
    { key: 'review',   tone: 'yellow', label: 'Needs review', range: `${review} – ${approve - 1}`, count: breakdown.needs },
    { key: 'approved', tone: 'green',  label: 'Approved',     range: `${approve} – 100`,          count: breakdown.approved },
  ];

  return html`
    <div class="settings-section">
      <div class="settings-section-head">
        <h3 class="settings-section-title">AI Analysis thresholds</h3>
        <p class="settings-section-desc">
          Set the AI Analysis score cut-points that decide whether an application is
          recommended as <strong>Declined</strong>, <strong>Needs review</strong>, or
          <strong>Approved</strong>. Changes apply instantly across the sub-tabs,
          counts, and dashboard.
        </p>
      </div>

      <${ThresholdSlider} review=${review} approve=${approve} onChange=${onChange} />

      <div class="settings-thresh-readout">
        <div class="settings-thresh-chip">
          <span class="settings-thresh-chip-k">Needs review at</span>
          <span class="settings-thresh-chip-v">${review}</span>
        </div>
        <div class="settings-thresh-chip">
          <span class="settings-thresh-chip-k">Approved at</span>
          <span class="settings-thresh-chip-v">${approve}</span>
        </div>
      </div>

      <div class="settings-breakdown" aria-label="Current classification breakdown">
        <div class="settings-breakdown-head">
          <span>With these thresholds</span>
          <span>${breakdown.total} application${breakdown.total === 1 ? '' : 's'}</span>
        </div>
        ${rows.map(r => {
          const pct = breakdown.total ? Math.round((r.count / breakdown.total) * 100) : 0;
          return html`
            <div class="settings-breakdown-row" key=${r.key}>
              <span class="settings-breakdown-label">
                <span class=${`dash-dot dash-dot-${r.tone}`}></span>
                ${r.label}
                <span class="settings-breakdown-range">${r.range}</span>
              </span>
              <span class="settings-breakdown-bar">
                <span class=${`settings-breakdown-fill settings-breakdown-fill-${r.tone}`} style=${{ width: `${pct}%` }}></span>
              </span>
              <span class="settings-breakdown-count">${r.count}</span>
            </div>
          `;
        })}
      </div>

      <div class="settings-actions">
        <${Button} appearance="subtle" disabled=${isDefault} onClick=${onReset}>
          Reset to defaults
        <//>
      </div>
    </div>
  `;
}

// ---------- App ----------
const defaultColumnState = () => columnStateForView('applications');

function columnStateForView(viewKey) {
  const view = VIEWS[viewKey];
  if (!view) return COLUMNS.map(c => ({ key: c.key, visible: DEFAULT_VISIBLE_KEYS.has(c.key) }));
  const viewSet = new Set(view.keys);
  const viewCols = view.keys.map(k => ({ key: k, visible: true }));
  const otherCols = COLUMNS.filter(c => !viewSet.has(c.key)).map(c => ({ key: c.key, visible: false }));
  return [...viewCols, ...otherCols];
}

function App() {
  const [users, setUsers] = useState(() => generateData(96));
  const [badges, setBadges] = useState(() => ALL_BADGES.slice());
  const [tierTypes, setTierTypes] = useState(() => seedTierTypes());
  const [selectedTierTypeId, setSelectedTierTypeId] = useState(null);
  const [tierDeleteTarget, setTierDeleteTarget] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [profileTab, setProfileTab] = useState('profile'); // 'profile' | 'survey'

  // Keep the module-level lookup in sync with current badge state so existing
  // components that read BADGE_MAP[id] (BadgesCell, profile pages, etc.) see
  // the latest badge definitions and don't render stale entries.
  BADGE_MAP = useMemo(
    () => Object.fromEntries(badges.map(b => [b.id, b])),
    [badges]
  );

  // Whenever tier-types change, rebuild the legacy module-level lookups so
  // application pills, the current-tier column, and badge dropdowns reflect
  // the new ordering / names. useMemo guarantees the rebuild happens during
  // render (synchronously, before children read these constants).
  useMemo(() => { rebuildApplicationConstants(tierTypes); return tierTypes; }, [tierTypes]);
  const [globalSearch, setGlobalSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState(
    () => defaultActiveFiltersForView('applications', COLUMN_MAP)
  );
  const [activeView, setActiveView] = useState('applications');
  // Left nav collapse state, persisted so a reviewer's preferred layout
  // sticks across reloads. Falls back to expanded if storage is unavailable
  // (e.g. private browsing) or hasn't been set yet.
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try { return localStorage.getItem('nav_collapsed') === '1'; } catch { return false; }
  });
  useEffect(() => {
    try { localStorage.setItem('nav_collapsed', navCollapsed ? '1' : '0'); } catch { /* ignore */ }
  }, [navCollapsed]);
  // Application Management sub-table: All / Approved / Declined / Needs review.
  // Defaults to "Needs review" so reviewers land on a focused, pending-only
  // inbox rather than the full unfiltered list.
  const [appStatusTab, setAppStatusTab] = useState('review');
  // AI Analysis Score dashboard drill-down: a multi-select set of histogram
  // bucket indices (0..9, each a 10-point score band). Clicking a bar jumps
  // to the "All" sub-tab and narrows the table to applications whose score
  // falls in any of the selected buckets; clicking it again deselects it.
  const [selectedScoreBuckets, setSelectedScoreBuckets] = useState(() => new Set());
  // Rolling-window drill-down driven by the KPI card values ('all' | 'd7' |
  // 'd30' | 'd90'). Combined with appStatusTab it narrows the table to a
  // status within a time window (e.g. Approved in the last 7 days).
  const [dashWindow, setDashWindow] = useState('all');
  const toggleScoreBucket = (idx) => {
    setSelectedScoreBuckets(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
    setAppStatusTab('all');
    setDashWindow('all');
  };
  const clearScoreBuckets = () => setSelectedScoreBuckets(new Set());
  // Sub-tab click: pure all-time status filter. Clears both drill-downs.
  const selectStatusTab = (tab) => {
    setAppStatusTab(tab);
    setDashWindow('all');
    clearScoreBuckets();
  };
  // KPI card value click: toggle. Selecting a value filters to that status +
  // rolling window; clicking the same value again unselects it and clears all
  // drill-down filters (back to the "All", all-time view).
  const selectStatusWindow = (tab, windowKey) => {
    const isCurrent = appStatusTab === tab && dashWindow === windowKey;
    if (isCurrent) {
      setAppStatusTab('all');
      setDashWindow('all');
      clearScoreBuckets();
      return;
    }
    setAppStatusTab(tab);
    setDashWindow(windowKey);
    clearScoreBuckets();
  };
  const clearDashWindow = () => setDashWindow('all');
  // AI Analysis score thresholds (configurable via the settings flyout).
  // Mirrored into the module-level `AI_THRESHOLDS` during render (useMemo, so
  // it lands synchronously before any child reads aiRecommendation) and
  // persisted to localStorage.
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aiThresholds, setAiThresholds] = useState(() => loadAiThresholds());
  useMemo(() => { AI_THRESHOLDS = aiThresholds; return aiThresholds; }, [aiThresholds]);
  useEffect(() => { saveAiThresholds(aiThresholds); }, [aiThresholds]);
  const updateAiThresholds = (review, approve) => setAiThresholds({ review, approve });
  const resetAiThresholds = () => setAiThresholds({ ...AI_THRESHOLDS_DEFAULT });
  const [columnState, setColumnState] = useState(defaultColumnState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Selections are tracked per view so toggling between User Management
  // (`row.id`) and Application Management (`${userId}::${program}`) doesn't
  // wipe what the user has already lined up in the other pivot. Each slot is
  // its own Set; navigating into a profile / survey page also leaves both
  // slots untouched.
  const [selectionByView, setSelectionByView] = useState(() => ({
    users: new Set(),
    applications: new Set(),
  }));
  const selectedIds = selectionByView[activeView] || new Set();
  const setSelectedIds = (updater) => {
    setSelectionByView(prev => {
      const cur = prev[activeView] || new Set();
      const next = typeof updater === 'function' ? updater(cur) : updater;
      return { ...prev, [activeView]: next };
    });
  };
  const [bulkBadgeMode, setBulkBadgeMode] = useState(null); // 'assign' | 'remove' | null
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [sortConfig, setSortConfig] = useState(() => defaultSortForView('applications'));

  const toggleSort = (key) => {
    setSortConfig(prev => {
      if (prev.key !== key) return { key, direction: 'asc' };
      if (prev.direction === 'asc') return { key, direction: 'desc' };
      return { key: null, direction: 'asc' };
    });
  };

  const handleViewChange = (viewKey) => {
    if (!VIEWS[viewKey]) return;
    setActiveView(viewKey);
    setColumnState(columnStateForView(viewKey));
    setActiveFilters(defaultActiveFiltersForView(viewKey, COLUMN_MAP));
    setSortConfig(defaultSortForView(viewKey));
    // Selections are persisted per-view in `selectionByView`, so we leave
    // them alone when switching pivots — the user's row picks for User
    // Management and Application Management round-trip independently.
    // Leave any open tier-type editor when switching away from the Tier
    // Manager pivot so we land on the table when returning.
    if (viewKey !== 'tiers') setSelectedTierTypeId(null);
    // Reset the Applications sub-table selection whenever the pivot changes.
    setAppStatusTab('review');
    clearScoreBuckets();
  };

  const visibleColumns = useMemo(() => {
    const vis = columnState
      .filter(c => c.visible)
      .map(c => COLUMN_MAP[c.key])
      .filter(Boolean);
    const total = vis.reduce((s, c) => s + c.width, 0) || 1;
    return vis.map(c => ({ ...c, widthPct: `${((c.width / total) * 100).toFixed(2)}%` }));
  }, [columnState]);

  const usedKeys = new Set(activeFilters.map(f => f.columnKey));
  const filterableColumns = COLUMNS.filter(c => c.filterType && !usedKeys.has(c.key));

  // The toolbar exposes two independent controls: a free-text global search
  // (bound to `globalSearch`) and a filter picker. The picker has its own
  // query (`filterPickerQuery`) used purely to narrow the list of columns it
  // offers — it never touches the global search text.
  const [filterPickerQuery, setFilterPickerQuery] = useState('');
  const pickerFilterColumns = useMemo(() => {
    const q = filterPickerQuery.trim().toLowerCase();
    if (!q) return filterableColumns;
    return filterableColumns.filter(c => c.label.toLowerCase().includes(q));
  }, [filterableColumns, filterPickerQuery]);

  const addFilter = (columnKey) => {
    const col = COLUMN_MAP[columnKey];
    if (!col) return;
    setActiveFilters(prev => [...prev, {
      columnKey,
      value: defaultFilterValue(col),
      op: defaultFilterOp(col),
    }]);
    setFilterPickerQuery('');
  };
  const updateFilter = (columnKey, value) => {
    setActiveFilters(prev => prev.map(f =>
      f.columnKey === columnKey ? { ...f, value } : f
    ));
  };
  const updateFilterOp = (columnKey, op) => {
    setActiveFilters(prev => prev.map(f =>
      f.columnKey === columnKey ? { ...f, op } : f
    ));
  };
  const removeFilter = (columnKey) => {
    setActiveFilters(prev => prev.filter(f => f.columnKey !== columnKey));
  };
  // "Clear all" returns the toolbar to its default state for the current view
  // (the pre-seeded Application pill filter, reset to its defaults).
  const clearAll = () => {
    setActiveFilters(defaultActiveFiltersForView(activeView, COLUMN_MAP));
    setSortConfig(defaultSortForView(activeView));
    setGlobalSearch('');
    setFilterPickerQuery('');
    clearScoreBuckets();
  };

  const toggleColumnVisible = (key, visible) => {
    setColumnState(prev => prev.map(c => c.key === key ? { ...c, visible } : c));
  };
  const moveColumn = (from, to) => {
    setColumnState(prev => {
      if (to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };
  const resetColumns = () => setColumnState(defaultColumnState());

  // ---- Selection / bulk actions ----
  // Selection is keyed by row id, which is the user id in User Management
  // and `${userId}::${program}` in Application Management (one row per
  // (user, program) pair). This lets the user select individual application
  // rows even when several share the same applicant.
  const toggleSelectOne = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };
  const clearSelection = () => setSelectedIds(new Set());

  // Decompose the current selection set into a Map<userId, programs[] | null>.
  // `null` means "all programs" (a User Management selection); an array
  // means specific programs were selected (Application Management). When
  // both styles coexist for the same user, the broader (null) wins so user-
  // level actions still apply across all of that user's programs.
  const parseSelections = (sel) => {
    const map = new Map();
    for (const id of sel) {
      const idStr = String(id);
      const sep = idStr.indexOf('::');
      const userId = Number(sep < 0 ? idStr : idStr.slice(0, sep));
      if (!Number.isFinite(userId)) continue;
      if (sep < 0) {
        map.set(userId, null);
      } else {
        const program = idStr.slice(sep + 2);
        const existing = map.get(userId);
        if (existing === null) continue;
        if (existing) existing.push(program);
        else map.set(userId, [program]);
      }
    }
    return map;
  };
  const uniqueSelectedUserIds = (sel) => {
    const ids = new Set();
    for (const id of sel) {
      const idStr = String(id);
      const sep = idStr.indexOf('::');
      const userId = Number(sep < 0 ? idStr : idStr.slice(0, sep));
      if (Number.isFinite(userId)) ids.add(userId);
    }
    return ids;
  };

  const setStatusForPrograms = (u, programs, nextStatus) => {
    if (!programs || programs.length === 0) return u;
    const nextApps = { ...(u.applications || {}) };
    for (const p of programs) {
      const cur = u.applications?.[p];
      if (!cur) continue;
      nextApps[p] = { ...cur, status: nextStatus };
    }
    return { ...u, applications: nextApps };
  };
  const setStatusForAllPrograms = (u, nextStatus) =>
    setStatusForPrograms(u, u.programs || [], nextStatus);
  const bulkSetStatus = (nextStatus) => {
    const map = parseSelections(selectedIds);
    setUsers(prev => prev.map(u => {
      if (!map.has(u.id)) return u;
      const programs = map.get(u.id);
      return programs === null
        ? setStatusForAllPrograms(u, nextStatus)
        : setStatusForPrograms(u, programs, nextStatus);
    }));
    clearSelection();
  };
  const bulkApproveSelected = () => bulkSetStatus('Approved');
  const bulkRejectSelected = () => bulkSetStatus('Declined');
  const bulkDeleteSelected = () => {
    const userIds = uniqueSelectedUserIds(selectedIds);
    setUsers(prev => prev.filter(u => !userIds.has(u.id)));
    // Also drop any selections in *other* views that referenced the deleted
    // users — otherwise a flat id like "12::Educators" would linger in the
    // Application Management selection set without a matching row.
    setSelectionByView(prev => {
      const next = { ...prev };
      for (const [view, set] of Object.entries(prev)) {
        const pruned = new Set();
        for (const id of set) {
          const idStr = String(id);
          const sep = idStr.indexOf('::');
          const uid = Number(sep < 0 ? idStr : idStr.slice(0, sep));
          if (!userIds.has(uid)) pruned.add(id);
        }
        next[view] = pruned;
      }
      return next;
    });
    setDeleteConfirmOpen(false);
  };
  const bulkAssignBadges = (badgeIds) => {
    if (!badgeIds || badgeIds.length === 0) { setBulkBadgeMode(null); return; }
    const userIds = uniqueSelectedUserIds(selectedIds);
    setUsers(prev => prev.map(u => {
      if (!userIds.has(u.id)) return u;
      const existing = new Set(u.badges || []);
      badgeIds.forEach(id => existing.add(id));
      return { ...u, badges: Array.from(existing) };
    }));
    setBulkBadgeMode(null);
    clearSelection();
  };
  const bulkRemoveBadges = (badgeIds) => {
    if (!badgeIds || badgeIds.length === 0) { setBulkBadgeMode(null); return; }
    const toRemove = new Set(badgeIds);
    const userIds = uniqueSelectedUserIds(selectedIds);
    setUsers(prev => prev.map(u => {
      if (!userIds.has(u.id)) return u;
      return { ...u, badges: (u.badges || []).filter(b => !toRemove.has(b)) };
    }));
    setBulkBadgeMode(null);
    clearSelection();
  };

  // ---- Badge management ----
  // ALL_BADGES backs the bulk-assign drawer + profile-page badge picker, so
  // we keep it in sync with state on every create/delete to avoid stale lists.
  const createBadge = ({ label, assignedTiers, appearance, color, shape }) => {
    const existingIds = new Set(badges.map(b => b.id));
    const id = badgeIdFromName(label, existingIds);
    const newBadge = {
      id,
      label,
      appearance: appearance || 'filled',
      color: color || 'brand',
      shape: shape || 'rounded',
      dateCreated: new Date().toISOString().slice(0, 10),
      assignedTiers: Array.isArray(assignedTiers) ? assignedTiers.slice() : [],
    };
    ALL_BADGES.push(newBadge);
    setBadges(prev => [...prev, newBadge]);
  };
  const deleteBadge = (badgeId) => {
    const idx = ALL_BADGES.findIndex(b => b.id === badgeId);
    if (idx >= 0) ALL_BADGES.splice(idx, 1);
    setBadges(prev => prev.filter(b => b.id !== badgeId));
    setUsers(prev => prev.map(u =>
      (u.badges || []).includes(badgeId)
        ? { ...u, badges: u.badges.filter(b => b !== badgeId) }
        : u
    ));
  };
  // General badge updater used by the edit flyout. Accepts a partial patch
  // (label / appearance / color / shape / assignedTiers) and merges it into
  // the existing badge, mutating ALL_BADGES in place + updating React state.
  const updateBadge = (badgeId, patch) => {
    const target = ALL_BADGES.find(b => b.id === badgeId);
    if (target) Object.assign(target, patch);
    setBadges(prev => prev.map(b =>
      b.id === badgeId ? { ...b, ...patch } : b
    ));
  };
  // Jumps from Badge Management to the Users pivot pre-filtered to the
  // users who have the given badge. Used when clicking the "Total Users
  // Assigned" count cell.
  const showUsersWithBadge = (badgeId) => {
    setActiveView('users');
    setColumnState(columnStateForView('users'));
    setActiveFilters([{ columnKey: 'badges', value: [badgeId], op: 'is' }]);
    setGlobalSearch('');
    clearSelection();
  };

  // ---- Tier-type management ----
  // Apply a partial patch (name / program / rank / fields) to a tier type.
  // Renames cascade to user data and badge assignedTiers so the rest of the
  // app stays consistent — a renamed level still resolves to the same users.
  const updateTierType = (tierTypeId, patch) => {
    setTierTypes(prev => {
      const target = prev.find(t => t.id === tierTypeId);
      if (!target) return prev;
      const oldName = target.name;
      const next = prev.map(t => t.id === tierTypeId ? { ...t, ...patch } : t);
      const newName = (next.find(t => t.id === tierTypeId) || {}).name;

      // Cascade name changes to users + badges + the APPLICATION_STYLE map.
      if (oldName && newName && oldName !== newName) {
        if (APPLICATION_STYLE[oldName] && !APPLICATION_STYLE[newName]) {
          APPLICATION_STYLE[newName] = APPLICATION_STYLE[oldName];
        }
        setUsers(prevUsers => prevUsers.map(u => {
          let appsCopy = u.applications;
          let mutated = false;
          for (const p of (u.programs || [])) {
            const a = u.applications?.[p];
            if (a?.level === oldName) {
              if (!mutated) { appsCopy = { ...u.applications }; mutated = true; }
              appsCopy[p] = { ...a, level: newName };
            }
          }
          return mutated ? { ...u, applications: appsCopy } : u;
        }));
        setBadges(prevBadges => prevBadges.map(b => {
          if (!(b.assignedTiers || []).includes(oldName)) return b;
          const nextTiers = b.assignedTiers.map(t => t === oldName ? newName : t);
          const inAll = ALL_BADGES.find(x => x.id === b.id);
          if (inAll) inAll.assignedTiers = nextTiers.slice();
          return { ...b, assignedTiers: nextTiers };
        }));
      }
      return next;
    });
  };

  const createTierType = () => {
    setTierTypes(prev => {
      const used = new Set(prev.map(t => t.id));
      // Find a unique placeholder name like "New tier", "New tier 2", etc.
      const usedNames = new Set(prev.map(t => (t.name || '').toLowerCase()));
      let base = 'New tier';
      let candidate = base;
      let n = 2;
      while (usedNames.has(candidate.toLowerCase())) {
        candidate = `${base} ${n}`;
        n += 1;
      }
      const id = tierTypeIdFromName(candidate, used);
      const newTier = {
        id,
        name: candidate,
        program: 'Educators',
        rank: 1,
        fields: defaultFieldsForLevel(),
        requirements: [],
      };
      // Prime APPLICATION_STYLE for the new name so its pill renders nicely.
      APPLICATION_STYLE[newTier.name] = defaultStyleForTier(newTier.program, newTier.rank);
      return [...prev, newTier];
    });
  };

  // Delete cascades: remove the tier from every user's applications/programs,
  // strip the tier name from every badge's assignedTiers, then drop it from
  // the tierTypes list. We don't auto-promote/demote users — a user who held
  // only the deleted level just loses that program (mirrors how the badge
  // deletion strips badge IDs from users).
  const deleteTierType = (tierTypeId) => {
    const target = tierTypes.find(t => t.id === tierTypeId);
    if (!target) return;
    const goneName = target.name;

    setUsers(prevUsers => prevUsers.map(u => {
      const programs = u.programs || [];
      const apps = u.applications || {};
      let nextPrograms = programs;
      let nextApps = apps;
      let mutated = false;
      for (const p of programs) {
        if (apps[p]?.level === goneName) {
          if (!mutated) { nextApps = { ...apps }; mutated = true; }
          delete nextApps[p];
          nextPrograms = nextPrograms.filter(x => x !== p);
        }
      }
      return mutated ? { ...u, applications: nextApps, programs: nextPrograms } : u;
    }));
    setBadges(prevBadges => prevBadges.map(b => {
      if (!(b.assignedTiers || []).includes(goneName)) return b;
      const nextTiers = b.assignedTiers.filter(t => t !== goneName);
      const inAll = ALL_BADGES.find(x => x.id === b.id);
      if (inAll) inAll.assignedTiers = nextTiers.slice();
      return { ...b, assignedTiers: nextTiers };
    }));
    setTierTypes(prev => prev.filter(t => t.id !== tierTypeId));

    if (selectedTierTypeId === tierTypeId) setSelectedTierTypeId(null);
    setTierDeleteTarget(null);
  };

  const handleCreateTierType = () => {
    // Stash the would-be id so we can navigate into the editor right after
    // state settles. We compute it the same way createTierType will so the
    // navigation lands on the new tier deterministically.
    const used = new Set(tierTypes.map(t => t.id));
    const usedNames = new Set(tierTypes.map(t => (t.name || '').toLowerCase()));
    let base = 'New tier';
    let candidate = base;
    let n = 2;
    while (usedNames.has(candidate.toLowerCase())) {
      candidate = `${base} ${n}`;
      n += 1;
    }
    const id = tierTypeIdFromName(candidate, used);
    createTierType();
    setSelectedTierTypeId(id);
  };

  const filtered = useMemo(() => {
    // In the Applications view, each row represents one application — explode
    // each user into one row per program they hold.
    const baseRows = activeView === 'applications'
      ? users.flatMap(u => (u.programs || []).map(p => ({
          ...u,
          _program: p,
          _flatId: `${u.id}::${p}`,
        })))
      : users;

    let rows = baseRows.filter(r =>
      matchesGlobalSearch(r, globalSearch) &&
      matchesActiveFilters(r, activeFilters)
    );
    // Application Management sub-table: narrow to a single application status
    // when a tab other than "All" is selected. Uses the stored decision status
    // so it matches the dashboard KPI counts exactly.
    if (activeView === 'applications' && appStatusTab !== 'all') {
      const wantStatus = DASH_STATUS_KEYS[appStatusTab];
      if (wantStatus) rows = rows.filter(r => rowAppStatus(r) === wantStatus);
    }
    // Rolling-window drill-down from a KPI card value (e.g. "last 7 days").
    if (activeView === 'applications' && dashWindow !== 'all') {
      const cutoff = dashWindowCutoff(dashWindow);
      rows = rows.filter(r => rowRefTime(r) >= cutoff);
    }
    // AI Analysis Score dashboard drill-down (see selectedScoreBuckets above).
    if (activeView === 'applications' && selectedScoreBuckets.size > 0) {
      rows = rows.filter(r => selectedScoreBuckets.has(Math.min(9, Math.floor(aiScoreFor(r) / 10))));
    }
    if (!sortConfig.key) return rows;
    const col = COLUMN_MAP[sortConfig.key];
    if (!col || !col.sortType) return rows;
    const dir = sortConfig.direction === 'desc' ? -1 : 1;
    return rows.slice().sort((a, b) => compareRows(col, a, b) * dir);
  }, [users, globalSearch, activeFilters, sortConfig, activeView, appStatusTab, dashWindow, selectedScoreBuckets]);

  // Counts for the Application Management sub-tables, computed over the rows
  // that match the current search/filters (but before the sub-table filter),
  // so each tab shows how many applications fall into it in the current view.
  const appStatusCounts = useMemo(() => {
    if (activeView !== 'applications') return null;
    let rows = users
      .flatMap(u => (u.programs || []).map(p => ({ ...u, _program: p, _flatId: `${u.id}::${p}` })))
      .filter(r => matchesGlobalSearch(r, globalSearch) && matchesActiveFilters(r, activeFilters));
    if (selectedScoreBuckets.size > 0) {
      rows = rows.filter(r => selectedScoreBuckets.has(Math.min(9, Math.floor(aiScoreFor(r) / 10))));
    }
    // Reflect the active rolling window so each tab badge equals the number of
    // rows that tab would show under the current drill-down.
    if (dashWindow !== 'all') {
      const cutoff = dashWindowCutoff(dashWindow);
      rows = rows.filter(r => rowRefTime(r) >= cutoff);
    }
    const c = { all: rows.length, approved: 0, declined: 0, review: 0 };
    for (const r of rows) {
      const st = rowAppStatus(r);
      if (st === 'Approved') c.approved += 1;
      else if (st === 'Declined') c.declined += 1;
      else c.review += 1;
    }
    return c;
  }, [users, globalSearch, activeFilters, activeView, dashWindow, selectedScoreBuckets]);

  // A filter chip is only "active" if it carries a value beyond the empty
  // default. We seed empty Application + Status chips on load, and an empty
  // chip is a no-op in `matchesActiveFilters`, so the search/Clear-all UX
  // should treat them as inert until the user picks a value.
  const filtersHaveValues = activeFilters.some(f => {
    if (typeof f.value === 'string') return f.value.length > 0;
    if (Array.isArray(f.value)) return f.value.length > 0;
    return f.value != null;
  });
  const hasAnyActive = filtersHaveValues || globalSearch.length > 0;
  const visibleCount = visibleColumns.length;
  const hiddenCount = columnState.length - visibleCount;

  // Selection state derived from the currently-filtered rows. In the
  // Applications view each user is flattened into multiple rows, and we now
  // track each row independently via its `_flatId` (`${userId}::${program}`)
  // so the same applicant's separate applications can be selected one-by-one.
  const filteredIds = useMemo(
    () => filtered.map(r => r._flatId || r.id),
    [filtered]
  );
  const selectedVisibleCount = filteredIds.reduce((n, id) => n + (selectedIds.has(id) ? 1 : 0), 0);
  const allVisibleSelected = filteredIds.length > 0 && selectedVisibleCount === filteredIds.length;
  const someVisibleSelected = selectedVisibleCount > 0 && !allVisibleSelected;

  const toggleSelectAllVisible = () => {
    setSelectedIds(prev => {
      if (filteredIds.every(id => prev.has(id))) {
        const next = new Set(prev);
        filteredIds.forEach(id => next.delete(id));
        return next;
      }
      const next = new Set(prev);
      filteredIds.forEach(id => next.add(id));
      return next;
    });
  };

  const selectedUser = selectedUserId !== null
    ? users.find(u => u.id === selectedUserId) ?? null
    : null;

  const saveUser = (updatedUser) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    setSelectedUserId(null);
    setProfileTab('profile');
  };
  // Commits user data to state without navigating away. Used by the survey
  // page's unsaved-changes dialog so "Save changes" can persist the edit and
  // still honor the originally-requested navigation (e.g. Back to profile).
  const commitUser = (updatedUser) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };
  // Targeted status setter used by the SurveyPage's Approve / Deny footer
  // buttons. Only mutates the (user, program) application's status so any
  // other unsaved edits in the survey form remain dirty until the user
  // explicitly saves.
  const setApplicationStatus = (userId, program, status) => {
    setUsers(prev => prev.map(u => {
      if (u.id !== userId) return u;
      const cur = u.applications?.[program];
      if (!cur) return u;
      return {
        ...u,
        applications: {
          ...u.applications,
          [program]: { ...cur, status },
        },
      };
    }));
  };

  const openUserRow = (rowId) => {
    setProfileTab('profile');
    setSelectedUserId(rowId);
    setSelectedProgram(null);
  };
  // Tracks which sub-pivot (`'details'` | `'history'`) the next-rendered
  // SurveyPage should open on. Reset to `'details'` whenever a row's
  // primary click opens the page; set to `'history'` only when an
  // explicit "View All" history link is clicked.
  const [pendingSurveyTab, setPendingSurveyTab] = useState('details');

  const openUserSurvey = (rowId, program, tab = 'details') => {
    setProfileTab('survey');
    setSelectedUserId(rowId);
    setPendingSurveyTab(tab);
    // Default to the user's first program if none specified.
    if (program) {
      setSelectedProgram(program);
    } else {
      const u = users.find(x => x.id === rowId);
      setSelectedProgram((u?.programs || [])[0] || null);
    }
  };
  const backToList = () => {
    setSelectedUserId(null);
    setSelectedProgram(null);
    setProfileTab('profile');
  };

  // Application Management review queue — lets the survey flyout's Approve /
  // Deny footer buttons jump straight to the next application in the current
  // (filtered, sorted, sub-tabbed) table instead of dropping the reviewer
  // back to the list after every decision. Position/target are derived from
  // `filtered`, which already reflects the active search, filters and status
  // sub-tab, so "next" always matches what the reviewer sees in the table.
  const applicationQueuePosition = useMemo(() => {
    if (activeView !== 'applications' || selectedUserId === null || !selectedProgram) return null;
    const idx = filtered.findIndex(r => r.id === selectedUserId && r._program === selectedProgram);
    if (idx === -1) return null;
    return { index: idx + 1, total: filtered.length, hasNext: idx < filtered.length - 1, hasPrev: idx > 0 };
  }, [activeView, filtered, selectedUserId, selectedProgram]);

  const goToNextApplication = (userId, program) => {
    if (activeView === 'applications') {
      const idx = filtered.findIndex(r => r.id === userId && r._program === program);
      if (idx !== -1 && idx < filtered.length - 1) {
        const next = filtered[idx + 1];
        openUserSurvey(next.id, next._program);
        return;
      }
    }
    // Nothing left to review (or this wasn't opened from the Application
    // Management table) — the queue is finished, so return to the list.
    backToList();
  };
  // Manual "Previous" navigation — steps back a row in the same queue
  // without touching that application's status. No-ops (rather than
  // falling back to the list) when there's nothing behind the current row,
  // since the footer button is disabled in that case anyway.
  const goToPreviousApplication = (userId, program) => {
    if (activeView !== 'applications') return;
    const idx = filtered.findIndex(r => r.id === userId && r._program === program);
    if (idx > 0) {
      const prev = filtered[idx - 1];
      openUserSurvey(prev.id, prev._program);
    }
  };

  // The user details view and the application deep-dive share a single
  // flyout drawer (rendered in the main return below). The breadcrumb inside
  // drives navigation between the two levels; the survey level registers a
  // guarded close handler here so a backdrop/Escape dismiss respects unsaved
  // changes and steps back to the profile instead of exiting outright.
  const surveyCloseRef = useRef(null);
  const handleFlyoutClose = () => {
    if (profileTab === 'survey') {
      (surveyCloseRef.current || backToList)();
    } else {
      backToList();
    }
  };

  return html`
    <${FluentProvider} theme=${webLightTheme}>
      <${GlobalHeader} />
      <div class="app-shell">
      <${SideNav}
        activeView=${activeView}
        collapsed=${navCollapsed}
        onToggleCollapsed=${() => setNavCollapsed(v => !v)}
        onSelect=${handleViewChange}
      />
      <div class="app-main">
      ${!(activeView === 'tiers' && selectedTierTypeId) && html`
        <h1 class="app-page-title">${VIEWS[activeView].label}</h1>
      `}

      ${activeView === 'applications' && html`
        <${ApplicationDashboard}
          users=${users}
          selectedScoreBuckets=${selectedScoreBuckets}
          onToggleScoreBucket=${toggleScoreBucket}
          onClearScoreBuckets=${clearScoreBuckets}
          appStatusTab=${appStatusTab}
          dashWindow=${dashWindow}
          onSelectStatusWindow=${selectStatusWindow}
        />
      `}

      ${activeView === 'applications' && html`
        <div class="app-status-subtabs">
          <div class="status-pivot" role="tablist" aria-label="Filter by application status">
            ${APP_STATUS_TABS.map(t => html`
              <button
                type="button"
                role="tab"
                key=${t.value}
                class=${`status-pivot-btn status-pivot-${t.value}${appStatusTab === t.value ? ' is-selected' : ''}`}
                aria-selected=${appStatusTab === t.value}
                onClick=${() => selectStatusTab(t.value)}
              >
                ${t.tone && html`<span class=${`status-pivot-dot status-pivot-dot-${t.tone}`} aria-hidden="true"></span>`}
                <span class="status-pivot-label">${t.label}</span>
                ${appStatusCounts && html`<span class=${`status-pivot-count status-pivot-count-${t.value}`}>${appStatusCounts[t.value]}</span>`}
              </button>
            `)}
          </div>
          ${dashWindow !== 'all' && html`
            <button type="button" class="dash-window-pill" onClick=${clearDashWindow} title="Clear time filter">
              <span>${DASH_WINDOWS.find(w => w.key === dashWindow)?.label}</span>
              <${DismissIcon} />
            </button>
          `}
        </div>
      `}

      ${activeView === 'badges' && html`
        <${BadgeManagementPanel}
          badges=${badges}
          users=${users}
          onCreate=${createBadge}
          onUpdate=${updateBadge}
          onDelete=${deleteBadge}
          onShowAssignedUsers=${showUsersWithBadge}
        />
      `}

      ${activeView === 'tiers' && (() => {
        const selectedTier = selectedTierTypeId
          ? tierTypes.find(t => t.id === selectedTierTypeId) || null
          : null;
        if (selectedTier) {
          return html`
            <${TierTypeEditorPage}
              key=${selectedTier.id}
              tierType=${selectedTier}
              tierTypes=${tierTypes}
              users=${users}
              onBack=${() => setSelectedTierTypeId(null)}
              onUpdate=${updateTierType}
              onRequestDelete=${(t) => setTierDeleteTarget(t)}
            />
          `;
        }
        return html`
          <${TierManagerPanel}
            tierTypes=${tierTypes}
            users=${users}
            onOpenTier=${(id) => setSelectedTierTypeId(id)}
            onCreate=${handleCreateTierType}
          />
        `;
      })()}

      ${activeView === 'tiers' && tierDeleteTarget && html`
        <${Dialog}
          open=${!!tierDeleteTarget}
          onOpenChange=${(_, data) => { if (!data.open) setTierDeleteTarget(null); }}
          modalType="alert"
        >
          <${DialogSurface}>
            <${DialogBody}>
              <${DialogTitle}>Delete application type?<//>
              <${DialogContent}>
                ${(() => {
                  const usage = countUsersAtLevel(users, tierDeleteTarget.name);
                  return html`
                    <p>
                      Delete <strong>${tierDeleteTarget.name}</strong>${' '}
                      (${tierDeleteTarget.program}, Tier ${tierDeleteTarget.rank})?
                    </p>
                    ${usage > 0
                      ? html`
                          <p>
                            ${usage} user${usage === 1 ? '' : 's'} currently hold this application
                            and will lose it from their profile. The associated form fields
                            will also be removed.
                          </p>
                        `
                      : html`<p>No users currently hold this application.</p>`
                    }
                    <p>This action cannot be undone.</p>
                  `;
                })()}
              <//>
              <${DialogActions}>
                <${Button} appearance="secondary" onClick=${() => setTierDeleteTarget(null)}>Cancel<//>
                <${Button} appearance="primary" onClick=${() => deleteTierType(tierDeleteTarget.id)}>Delete<//>
              <//>
            <//>
          <//>
        <//>
      `}

      ${activeView !== 'badges' && activeView !== 'tiers' && selectedIds.size > 0 && html`
        <div class="bulk-action-bar" role="region" aria-label="Bulk actions">
          <div class="bulk-action-count">
            <span class="bulk-count-pill">${selectedIds.size}</span>
            <span>selected</span>
          </div>
          <div class="bulk-action-buttons">
            ${activeView === 'applications' && html`
              <${Button}
                appearance="primary"
                className="btn-approve"
                icon=${html`<${CheckmarkIcon} />`}
                onClick=${bulkApproveSelected}
                title="Approve the selected applications"
              >
                Approve applications
              <//>
              <${Button}
                appearance="secondary"
                className="btn-deny"
                icon=${html`<${BlockIcon} />`}
                onClick=${bulkRejectSelected}
                title="Deny the selected applications"
              >
                Deny applications
              <//>
            `}
            <${Menu}>
              <${MenuTrigger} disableButtonEnhancement>
                <${Button}
                  appearance=${activeView === 'applications' ? 'secondary' : 'primary'}
                  icon=${html`<${ChevronDownIcon} />`}
                  iconPosition="after"
                >
                  More actions
                <//>
              <//>
              <${MenuPopover}>
                <${MenuList}>
                  <${MenuItem} onClick=${() => setBulkBadgeMode('assign')}>
                    Assign badges…
                  <//>
                  <${MenuItem} onClick=${() => setBulkBadgeMode('remove')}>
                    Remove badges…
                  <//>
                  <${MenuDivider} />
                  <${MenuItem} onClick=${() => setDeleteConfirmOpen(true)}>
                    Delete users…
                  <//>
                <//>
              <//>
            <//>
            <${Button} appearance="subtle" onClick=${clearSelection}>
              Clear selection
            <//>
          </div>
        </div>
      `}

      ${activeView !== 'badges' && activeView !== 'tiers' && html`
      <div class="toolbar">
        <div class="toolbar-left">
          <div class="toolbar-search">
            <${SearchBox}
              placeholder="Search all fields…"
              value=${globalSearch}
              onChange=${(_, data) => setGlobalSearch(data.value)}
            />
          </div>
          <div class="toolbar-filter-picker">
            <${Combobox}
              placeholder="Pick a filter…"
              value=${filterPickerQuery}
              selectedOptions=${[]}
              onChange=${(e) => setFilterPickerQuery(e.target.value)}
              onOptionSelect=${(_, data) => {
                const key = data?.optionValue;
                if (key) addFilter(key);
              }}
            >
              ${filterableColumns.length === 0
                ? html`<${Option} key="__empty" text="" disabled>No columns available to filter<//>`
                : pickerFilterColumns.length === 0
                  ? html`<${Option} key="__no_match" text="" disabled>No matching columns to filter<//>`
                  : pickerFilterColumns.map(col => html`
                      <${Option} key=${col.key} value=${col.key} text=${`Filter by ${col.label}`}>
                        Filter by <strong>${col.label}</strong>
                      <//>
                    `)
              }
            <//>
          </div>
        </div>

        <div class="toolbar-right">
          <${Button}
            appearance="secondary"
            className="btn-clear-all"
            disabled=${!hasAnyActive}
            onClick=${clearAll}
          >
            Clear all
          <//>

          <${Tooltip} content="Edit columns" relationship="label">
            <${Button}
              appearance="secondary"
              icon=${html`<${ColumnsIcon} />`}
              onClick=${() => setDrawerOpen(true)}
            >
              Columns${hiddenCount > 0 ? ` (${visibleCount}/${columnState.length})` : ''}
            <//>
          <//>

          ${activeView === 'applications' && html`
            <${Tooltip} content="Application settings" relationship="label">
              <${Button}
                appearance="secondary"
                icon=${html`<${SettingsIcon} />`}
                aria-label="Application settings"
                onClick=${() => setSettingsOpen(true)}
              />
            <//>
          `}
        </div>
      </div>

      ${(PILL_FILTER_KEYS_BY_VIEW[activeView] || []).length > 0 && html`
        <${FilterPillsBar}
          filters=${activeFilters}
          columnKeys=${PILL_FILTER_KEYS_BY_VIEW[activeView]}
          onUpdate=${(key, val) => updateFilter(key, val)}
        />
      `}

      ${(() => {
        const chipFilters = activeFilters.filter(
          f => !isPillFilterKey(activeView, f.columnKey)
        );
        if (chipFilters.length === 0) return null;
        return html`
          <div class="filter-bar">
            ${chipFilters.map(f => {
              const col = COLUMN_MAP[f.columnKey];
              return html`
                <${FilterChip}
                  key=${f.columnKey}
                  col=${col}
                  value=${f.value}
                  op=${f.op}
                  onChange=${v => updateFilter(f.columnKey, v)}
                  onOpChange=${o => updateFilterOp(f.columnKey, o)}
                  onRemove=${() => removeFilter(f.columnKey)}
                />
              `;
            })}
          </div>
        `;
      })()}

      <div class="table-container">
        <table class="data-table">
          <colgroup>
            <col class="col-checkbox" />
            ${visibleColumns.map(c => html`<col key=${c.key} style=${{ width: c.widthPct }} />`)}
          </colgroup>
          <thead>
            <tr>
              <th class="checkbox-cell" aria-label="Select all">
                <${Checkbox}
                  aria-label=${allVisibleSelected ? 'Deselect all' : 'Select all visible'}
                  checked=${allVisibleSelected ? true : someVisibleSelected ? 'mixed' : false}
                  onChange=${toggleSelectAllVisible}
                />
              </th>
              ${visibleColumns.map(c => {
                const sortable = !!c.sortType;
                const isActive = sortConfig.key === c.key;
                const ariaSort = !isActive ? 'none'
                  : sortConfig.direction === 'asc' ? 'ascending' : 'descending';
                const thClass = sortable
                  ? `sortable${isActive ? ' is-sorted' : ''}`
                  : '';
                return html`
                  <th
                    key=${c.key}
                    title=${c.label}
                    class=${thClass}
                    aria-sort=${ariaSort}
                    onClick=${sortable ? () => toggleSort(c.key) : undefined}
                    onKeyDown=${sortable ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleSort(c.key);
                      }
                    } : undefined}
                    tabIndex=${sortable ? 0 : -1}
                    role=${sortable ? 'button' : undefined}
                  >
                    <span class="th-inner">
                      <span class="th-label">${c.label}</span>
                      ${sortable && html`
                        <span class="th-sort-arrow" aria-hidden="true">
                          ${isActive
                            ? sortConfig.direction === 'asc'
                              ? html`<${SortUpIcon} />`
                              : html`<${SortDownIcon} />`
                            : html`<${SortIdleIcon} />`
                          }
                        </span>
                      `}
                    </span>
                  </th>
                `;
              })}
            </tr>
          </thead>
          <tbody>
            ${visibleColumns.length === 0
              ? html`
                <tr>
                  <td colSpan=${1} class="empty-state">
                    No columns are visible. Click “Columns” to show some.
                  </td>
                </tr>
              `
              : filtered.length === 0
                ? html`
                  <tr>
                    <td colSpan=${visibleColumns.length + 1} class="empty-state">
                      No users match the current search or filters.
                    </td>
                  </tr>
                `
                : filtered.map(row => {
                  const rowKey = row._flatId || row.id;
                  const isSel = selectedIds.has(rowKey);
                  // In the Applications view, clicking a row goes to that
                  // application's survey for the right program; in the Users
                  // view it opens the profile.
                  const onRowOpen = row._program
                    ? () => openUserSurvey(row.id, row._program)
                    : () => openUserRow(row.id);
                  return html`
                    <tr
                      key=${rowKey}
                      class=${`clickable${isSel ? ' is-selected' : ''}`}
                      role="button"
                      tabIndex=${0}
                      onClick=${onRowOpen}
                      onKeyDown=${(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onRowOpen();
                        }
                      }}
                    >
                      <td
                        class="checkbox-cell"
                        onClick=${(e) => { e.stopPropagation(); toggleSelectOne(rowKey); }}
                      >
                        <${Checkbox}
                          aria-label=${`Select ${row.firstName} ${row.lastName}${row._program ? ` — ${row._program}` : ''}`}
                          checked=${isSel}
                          onChange=${() => toggleSelectOne(rowKey)}
                          onClick=${(e) => e.stopPropagation()}
                        />
                      </td>
                      ${visibleColumns.map(c => {
                        const cls = c.key === 'badges' ? 'badges-cell'
                          : c.key === 'applicant' ? 'applicant-td'
                          : '';
                        const handlers =
                          c.key === 'application'
                            ? { onOpenSurvey: (program) => openUserSurvey(row.id, program || row._program) }
                            : c.key === 'history'
                              ? { onViewHistory: () => openUserSurvey(row.id, row._program, 'history') }
                              : null;
                        return html`
                          <td
                            key=${c.key}
                            class=${cls}
                            title=${cellTitle(c, row)}
                          >
                            ${renderCell(c, row, handlers)}
                          </td>
                        `;
                      })}
                    </tr>
                  `;
                })
            }
          </tbody>
        </table>
      </div>

      <div class="result-info">
        ${activeView === 'applications'
          ? html`Showing ${filtered.length} application${filtered.length === 1 ? '' : 's'} across ${new Set(filtered.map(r => r.id)).size} user${new Set(filtered.map(r => r.id)).size === 1 ? '' : 's'}`
          : html`Showing ${filtered.length} of ${users.length} users`}
        ${hasAnyActive ? ' (filtered)' : ''}
        ${hiddenCount > 0 ? ` · ${hiddenCount} column${hiddenCount === 1 ? '' : 's'} hidden` : ''}
      </div>

      ${selectedUser && html`
        <${OverlayDrawer}
          position="end"
          size="large"
          open=${true}
          onOpenChange=${(_, data) => { if (!data.open) handleFlyoutClose(); }}
          className=${`user-details-drawer${profileTab === 'survey' ? ' survey-drawer' : ''}`}
        >
          ${profileTab === 'survey'
            ? html`
                <${SurveyPage}
                  key=${`${selectedUser.id}-survey-${selectedProgram || 'default'}-${pendingSurveyTab}`}
                  user=${selectedUser}
                  program=${selectedProgram || (selectedUser.programs || [])[0] || PROGRAMS[0]}
                  initialSurveyTab=${pendingSurveyTab}
                  registerClose=${(fn) => { surveyCloseRef.current = fn; }}
                  onSave=${saveUser}
                  onCommit=${commitUser}
                  onCancel=${backToList}
                  onOpenProfile=${() => { setProfileTab('profile'); setSelectedProgram(null); }}
                  onSwitchProgram=${(p) => setSelectedProgram(p)}
                  onSetApplicationStatus=${setApplicationStatus}
                  onGoToNextApplication=${goToNextApplication}
                  onGoToPreviousApplication=${goToPreviousApplication}
                  queuePosition=${applicationQueuePosition}
                />
              `
            : html`
                <${ProfilePage}
                  key=${selectedUser.id}
                  user=${selectedUser}
                  onSave=${saveUser}
                  onCancel=${backToList}
                  onOpenSurvey=${(program) => { setSelectedProgram(program || (selectedUser.programs || [])[0] || null); setProfileTab('survey'); }}
                />
              `
          }
        <//>
      `}

      <${ColumnsDrawer}
        open=${drawerOpen}
        onOpenChange=${setDrawerOpen}
        columnState=${columnState}
        onToggleVisible=${toggleColumnVisible}
        onMove=${moveColumn}
        onReset=${resetColumns}
        onDragReorder=${(from, to) => moveColumn(from, to)}
      />

      <${OverlayDrawer}
        position="end"
        size="medium"
        open=${settingsOpen}
        onOpenChange=${(_, data) => setSettingsOpen(data.open)}
        className="settings-drawer"
      >
        <${DrawerHeader}>
          <${DrawerHeaderTitle}
            action=${html`
              <${Button}
                appearance="subtle"
                aria-label="Close"
                icon=${html`<${DismissIcon} />`}
                onClick=${() => setSettingsOpen(false)}
              />
            `}
          >
            Application settings
          <//>
        <//>
        <${DrawerBody}>
          <${AiSettingsPanel}
            users=${users}
            thresholds=${aiThresholds}
            onChange=${updateAiThresholds}
            onReset=${resetAiThresholds}
          />
        <//>
      <//>

      <${BulkBadgesDrawer}
        mode=${bulkBadgeMode}
        selectedUserCount=${uniqueSelectedUserIds(selectedIds).size}
        onCancel=${() => setBulkBadgeMode(null)}
        onApply=${(ids) => {
          if (bulkBadgeMode === 'assign') bulkAssignBadges(ids);
          else if (bulkBadgeMode === 'remove') bulkRemoveBadges(ids);
        }}
      />

      <${Dialog}
        open=${deleteConfirmOpen}
        onOpenChange=${(_, data) => setDeleteConfirmOpen(data.open)}
        modalType="alert"
      >
        <${DialogSurface}>
          <${DialogBody}>
            ${(() => {
              const userCount = uniqueSelectedUserIds(selectedIds).size;
              return html`
                <${DialogTitle}>Delete ${userCount} user${userCount === 1 ? '' : 's'}?<//>
                <${DialogContent}>
                  This will permanently remove the selected user${userCount === 1 ? '' : 's'} from the table.
                  This action cannot be undone.
                <//>
              `;
            })()}
            <${DialogActions}>
              <${Button} appearance="secondary" onClick=${() => setDeleteConfirmOpen(false)}>Cancel<//>
              <${Button} appearance="primary" onClick=${bulkDeleteSelected}>Delete<//>
            <//>
          <//>
        <//>
      <//>
      `}
      </div>
      </div>
    <//>
  `;
}

const root = createRoot(document.getElementById('root'));
root.render(html`<${App} />`);
