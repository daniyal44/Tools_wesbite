#!/usr/bin/env python3
"""
LeadTools Icon Generator (category-shape placeholder generator).

NOTE (2026-12-18 audit): this script writes generic category shapes into
`Leadtools/icons/` and repeats the same shape for many tools. It is NOT the
final per-tool icon pipeline. Tool definitions currently reference
`@/icons/...` paths that do not resolve under the app's tsconfig.

Planned migration (see `.md files/MASTER_PROMPT_EXPANSION.md` §7):
  - generate/fetch unique, recognizable per-tool SVGs;
  - serve them from `Leadtools/public/icons/<category>/<slug>.svg` at `/icons/...`;
  - rewrite definition `icon` values to `/icons/<category>/<slug>.svg`;
  - validate with `scripts/validate-icons.mjs` (no duplicate hashes, no missing files).

Keep this script for reference only until the real icon pipeline replaces it.
"""

import os
import hashlib

# Category colors (hex without #)
CATEGORY_COLORS = {
    'coding': '3B82F6',
    'business': '10B981',
    'seo': 'F59E0B',
    'aeo': '8B5CF6',
    'geo': 'EC4899',
    'skills': '14B8A6',
    'marketing': 'F97316',
    'image_quality': '6366F1',
    'industrial': '78716C',
    'commercial': '8B5CF6',
    'real_estate': '10B981',
    'web': '3B82F6',
    'data_scrapping': 'EF4444',
    'food_quality': 'F59E0B',
    'chemical': '10B981',
    'physics': '6366F1',
    'bio': '14B8A6',
    'engineer': '78716C',
    'electrical_engineer': '3B82F6',
    'civil_engineer': '10B981',
    'physical_fitness': 'EF4444',
    'diet_control': '10B981',
    'alarm': 'F59E0B',
    'gym': 'EF4444',
    'washing': '3B82F6',
    'windows': '6366F1',
    'idea_suggestions': '8B5CF6',
    'drinks': '3B82F6',
    'house': '10B981',
    'kitchen': 'F59E0B',
    'appliances': '78716C',
    'dustbins': '78716C',
    'art': '8B5CF6',
    'creations': '8B5CF6',
    'prompt_quality': '6366F1',
    'prompt': '6366F1',
    'army': 'EF4444',
    'guns': 'EF4444',
    'fighter': 'EF4444',
    'self_defense': 'EF4444',
    'martial_arts': 'EF4444',
    'languages': '3B82F6',
    'relationship': 'F59E0B',
    'friends': '10B981',
    'friendship': '10B981',
    'jokes': 'F97316',
    'comedy': 'F97316',
    'divorced': 'EF4444',
    'rules': '78716C',
    'lawyers': '10B981',
    'court': '10B981',
    'appearance': '8B5CF6',
    'application': '3B82F6',
    'country': '10B981',
    'welding': '78716C',
    'clothes': 'F59E0B',
    'services': '10B981',
    'business_management': '10B981',
    'physical_education': 'EF4444',
    'bulk': '6366F1',
    'open_source': '3B82F6',
    'plugin': '6366F1',
    'mcp': '6366F1',
    'commands': '3B82F6',
    'comments': '6366F1',
    'emojis': 'F59E0B',
    'letter_writing': '3B82F6',
    'application_submit': '3B82F6',
    'requesting': '3B82F6',
    'structures': '78716C',
    'cli': '3B82F6',
    'gli': '3B82F6',
    'artifacts': '6366F1',
    'history': '78716C',
    'country_cities': '10B981',
    'topic_pick': '8B5CF6',
    'gas': 'F59E0B',
    'water': '3B82F6',
    'fuel': 'F59E0B',
    'assets': '10B981',
    '3d': '6366F1',
    '2d': '6366F1',
    'mathematics': '6366F1',
    'wooden': '78716C',
    'construction': '10B981',
}

# Category shapes (icon design)
CATEGORY_SHAPES = {
    'coding': '<rect x="3" y="3" width="18" height="18" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="14" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'business': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="10" x2="20" y2="10" stroke="#fff" stroke-width="2"/><line x1="10" y1="4" x2="10" y2="20" stroke="#fff" stroke-width="2"/>',
    'seo': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="16" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/>',
    'aeo': '<path d="M12 3 L20 12 L12 21 L4 12 Z" stroke="#fff" stroke-width="2" fill="none"/>',
    'geo': '<path d="M12 2 L22 12 L12 22 L2 12 Z" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="2" fill="none"/>',
    'skills': '<path d="M12 3 L3 12 L12 21 L21 12 Z" stroke="#fff" stroke-width="2" fill="none"/>',
    'marketing': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><path d="M8 16 L12 8 L16 16" stroke="#fff" stroke-width="2" fill="none"/>',
    'image_quality': '<rect x="3" y="5" width="18" height="14" rx="2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="2" fill="none"/>',
    'industrial': '<path d="M12 2 L12 22 M4 12 L20 12" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="2" fill="none"/>',
    'commercial': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="16" stroke="#fff" stroke-width="2"/><line x1="16" y1="8" x2="8" y2="16" stroke="#fff" stroke-width="2"/>',
    'real_estate': '<path d="M3 21 L12 3 L21 21 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="3" x2="12" y2="21" stroke="#fff" stroke-width="2"/>',
    'web': '<circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2" fill="none"/><line x1="4.5" y1="12" x2="19.5" y2="12" stroke="#fff" stroke-width="2"/><line x1="12" y1="4.5" x2="12" y2="19.5" stroke="#fff" stroke-width="2"/>',
    'data_scrapping': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'food_quality': '<circle cx="12" cy="12" r="6" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 6 L12 18" stroke="#fff" stroke-width="2"/><path d="M8 12 L16 12" stroke="#fff" stroke-width="2"/>',
    'chemical': '<path d="M12 3 L22 12 L12 21 L2 12 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'physics': '<path d="M5 19 L19 5" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="2" fill="none"/>',
    'bio': '<path d="M12 3 C12 3 17 8 17 12 C17 16 12 17 12 17 C12 17 7 16 7 12 C7 8 12 3 12 3 Z" stroke="#fff" stroke-width="2" fill="none"/>',
    'engineer': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="16" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="16" y2="8" stroke="#fff" stroke-width="2"/>',
    'electrical_engineer': '<path d="M3 12 L7 8 L11 16 L15 4 L19 12 L21 10" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="2" stroke="#fff" stroke-width="2" fill="none"/>',
    'civil_engineer': '<path d="M4 20 L12 4 L20 20 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="20" x2="20" y2="20" stroke="#fff" stroke-width="2"/>',
    'physical_fitness': '<circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'diet_control': '<path d="M12 3 L22 12 L12 21 L2 12 Z" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="2" fill="none"/>',
    'alarm': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><path d="M10 7 L14 7 L14 11 L16 13 L12 13 L12 17 L10 17 L10 13 L8 13 L10 11 Z" stroke="#fff" stroke-width="2" fill="none"/>',
    'gym': '<path d="M6 18 L12 4 L18 18" stroke="#fff" stroke-width="2" fill="none"/><line x1="6" y1="18" x2="18" y2="18" stroke="#fff" stroke-width="2"/>',
    'washing': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><path d="M8 12 L16 12" stroke="#fff" stroke-width="2"/><path d="M12 8 L12 16" stroke="#fff" stroke-width="2"/>',
    'windows': '<rect x="3" y="3" width="18" height="18" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="3" x2="12" y2="21" stroke="#fff" stroke-width="2"/><line x1="3" y1="12" x2="21" y2="12" stroke="#fff" stroke-width="2"/>',
    'idea_suggestions': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="2" fill="none"/><line x1="6" y1="12" x2="18" y2="12" stroke="#fff" stroke-width="2"/>',
    'drinks': '<path d="M8 20 L16 20 L18 8 L6 8 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="20" stroke="#fff" stroke-width="2"/>',
    'house': '<path d="M3 21 L12 3 L21 21 Z" stroke="#fff" stroke-width="2" fill="none"/><rect x="9" y="15" width="6" height="6" stroke="#fff" stroke-width="2" fill="none"/>',
    'kitchen': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'appliances': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'dustbins': '<path d="M4 20 L4 8 L20 8 L20 20" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="14" x2="20" y2="14" stroke="#fff" stroke-width="2"/>',
    'art': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'creations': '<path d="M12 3 L22 12 L12 21 L2 12 Z" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" stroke="#fff" stroke-width="2" fill="none"/>',
    'prompt_quality': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="14" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'prompt': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="14" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'army': '<path d="M12 3 L22 12 L12 21 L2 12 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="16" stroke="#fff" stroke-width="2"/><line x1="8" y1="8" x2="8" y2="16" stroke="#fff" stroke-width="2"/><line x1="16" y1="8" x2="16" y2="16" stroke="#fff" stroke-width="2"/>',
    'guns': '<path d="M3 12 L8 8 L14 16 L19 12" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="2" stroke="#fff" stroke-width="2" fill="none"/>',
    'fighter': '<circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'self_defense': '<circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'martial_arts': '<path d="M6 18 L12 4 L18 18" stroke="#fff" stroke-width="2" fill="none"/><line x1="6" y1="18" x2="18" y2="18" stroke="#fff" stroke-width="2"/>',
    'languages': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="6" x2="12" y2="18" stroke="#fff" stroke-width="2"/><line x1="6" y1="12" x2="18" y2="12" stroke="#fff" stroke-width="2"/>',
    'relationship': '<path d="M12 3 C12 3 17 8 17 12 C17 16 12 17 12 17 C12 17 7 16 7 12 C7 8 12 3 12 3 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'friends': '<circle cx="8" cy="10" r="3" stroke="#fff" stroke-width="2" fill="none"/><circle cx="16" cy="10" r="3" stroke="#fff" stroke-width="2" fill="none"/><path d="M11 10 L13 10" stroke="#fff" stroke-width="2"/>',
    'friendship': '<circle cx="8" cy="10" r="3" stroke="#fff" stroke-width="2" fill="none"/><circle cx="16" cy="10" r="3" stroke="#fff" stroke-width="2" fill="none"/><path d="M11 10 L13 10" stroke="#fff" stroke-width="2"/>',
    'jokes': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="16" stroke="#fff" stroke-width="2"/><line x1="16" y1="8" x2="8" y2="16" stroke="#fff" stroke-width="2"/>',
    'comedy': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="16" stroke="#fff" stroke-width="2"/><line x1="16" y1="8" x2="8" y2="16" stroke="#fff" stroke-width="2"/>',
    'divorced': '<path d="M6 10 L18 14 M18 10 L6 14" stroke="#fff" stroke-width="2" fill="none"/><circle cx="6" cy="10" r="2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="18" cy="14" r="2" stroke="#fff" stroke-width="2" fill="none"/>',
    'rules': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="10" x2="20" y2="10" stroke="#fff" stroke-width="2"/><line x1="10" y1="4" x2="10" y2="20" stroke="#fff" stroke-width="2"/>',
    'lawyers': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'court': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'appearance': '<circle cx="12" cy="10" r="5" stroke="#fff" stroke-width="2" fill="none"/><path d="M8 18 C8 15 10 14 12 14 C14 14 16 15 16 18" stroke="#fff" stroke-width="2" fill="none"/>',
    'application': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'country': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'welding': '<path d="M4 20 L12 4 L20 20" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="20" x2="20" y2="20" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="2" stroke="#fff" stroke-width="2" fill="none"/>',
    'clothes': '<path d="M4 20 L4 8 L20 8 L20 20" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="8" x2="12" y2="20" stroke="#fff" stroke-width="2"/>',
    'services': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'business_management': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'physical_education': '<circle cx="12" cy="12" r="9" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'bulk': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'open_source': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'plugin': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'mcp': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'commands': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'comments': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'emojis': '<circle cx="12" cy="12" r="6" stroke="#fff" stroke-width="2" fill="none"/><circle cx="9" cy="10" r="1" fill="#fff"/><circle cx="15" cy="10" r="1" fill="#fff"/><path d="M9 15 Q12 18 15 15" stroke="#fff" stroke-width="2" fill="none"/>',
    'letter_writing': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'application_submit': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'requesting': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'structures': '<path d="M4 20 L12 4 L20 20" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="20" x2="20" y2="20" stroke="#fff" stroke-width="2"/>',
    'cli': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'gli': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'artifacts': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'history': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'country_cities': '<circle cx="12" cy="12" r="8" stroke="#fff" stroke-width="2" fill="none"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/><line x1="4" y1="12" x2="20" y2="12" stroke="#fff" stroke-width="2"/>',
    'topic_pick': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'gas': '<circle cx="12" cy="12" r="6" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 6 L12 18" stroke="#fff" stroke-width="2"/><path d="M8 12 L16 12" stroke="#fff" stroke-width="2"/>',
    'water': '<path d="M4 20 L12 4 L20 20 Z" stroke="#fff" stroke-width="2" fill="none"/><path d="M8 16 L12 8 L16 16" stroke="#fff" stroke-width="2" fill="none"/>',
    'fuel': '<circle cx="12" cy="12" r="6" stroke="#fff" stroke-width="2" fill="none"/><path d="M12 6 L12 18" stroke="#fff" stroke-width="2"/><path d="M8 12 L16 12" stroke="#fff" stroke-width="2"/>',
    'assets': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    '3d': '<rect x="3" y="5" width="18" height="14" rx="2" stroke="#fff" stroke-width="2" fill="none"/><path d="M3 5 L9 11 L21 11" stroke="#fff" stroke-width="2" fill="none"/>',
    '2d': '<rect x="3" y="5" width="18" height="14" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="3" y1="12" x2="21" y2="12" stroke="#fff" stroke-width="2"/>',
    'mathematics': '<rect x="4" y="4" width="16" height="16" rx="2" stroke="#fff" stroke-width="2" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke="#fff" stroke-width="2"/><line x1="8" y1="12" x2="16" y2="12" stroke="#fff" stroke-width="2"/><line x1="8" y1="16" x2="12" y2="16" stroke="#fff" stroke-width="2"/>',
    'wooden': '<path d="M4 20 L12 4 L20 20 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="3" y1="20" x2="21" y2="20" stroke="#fff" stroke-width="2"/>',
    'construction': '<path d="M4 20 L12 4 L20 20 Z" stroke="#fff" stroke-width="2" fill="none"/><line x1="4" y1="20" x2="20" y2="20" stroke="#fff" stroke-width="2"/><line x1="12" y1="4" x2="12" y2="20" stroke="#fff" stroke-width="2"/>',
}

# Original project categories (from actual tool definitions)
ORIGINAL_TOOLS = {
    'developer': [
        'code-editor', 'code-to-image', 'json-formatter', 'json-to-typescript',
        'sql-formatter', 'html-entity-encoder', 'css-gradient-generator',
        'regex-tester', 'base64', 'hash-generator', 'cron-generator',
        'url-encoder', 'chmod-calculator', 'keycode-inspector', 'code-minifier',
        'prompt-enhancer', 'css-neumorphism-generator', 'css-border-radius-generator',
        'css-flexbox-playground', 'gitignore-generator', 'http-header-analyzer',
        'user-agent-parser', 'subnet-calculator', 'curl-to-fetch-converter',
        'number-base-converter', 'csv-json-converter', 'xml-formatter',
        'jwt-decoder', 'css-clamp-generator', 'css-box-shadow-generator',
        'css-glassmorphism-generator', 'yaml-json-converter',
    ],
    'calculators': [
        'average-calculator', 'percentage-calculator', 'profit-margin-calculator',
        'roi-calculator', 'loan-emi-calculator', 'compound-interest-calculator',
        'sales-tax-calculator', 'salary-calculator', 'gpa-calculator',
        'fuel-cost-calculator', 'date-difference-calculator', 'scientific-calculator',
        'dice-roller', 'age-calculator', 'discount-calculator', 'tip-calculator',
        'steps-to-distance', 'profit-loss-calculator', 'crypto-profit-calculator',
        'inflation-calculator', 'gst-calculator', 'sip-calculator',
        'pregnancy-due-date-calculator', 'bmi-calculator', 'tdee-calculator',
    ],
    'image': [
        'image-compressor', 'sketch-canvas', 'aspect-ratio-calculator',
        'image-cropper', 'svg-to-png', 'favicon-generator', 'meme-generator',
        'image-filters', 'ascii-art-generator', 'png-to-jpg', 'png-to-webp',
        'jpg-to-png', 'jpg-to-webp', 'webp-to-png', 'webp-to-jpg',
        'png-to-ico', 'jpg-to-ico', 'webp-to-ico', 'image-to-pdf',
        'image-resizer', 'image-size-checker', 'image-combiner',
        'image-comparator', 'image-background-remover', 'gif-maker',
        'exif-remover', 'image-to-datauri', 'jpg-to-pdf', 'avif-to-jpg',
        'heic-to-jpg', 'bmp-to-png', 'bulk-image-converter',
        'bulk-image-watermarker', 'bulk-image-cropper', 'bulk-image-resizer',
        'bulk-image-compressor', 'passport-photo-maker', 'view-metadata',
        'lottie-to-gif',
    ],
    'text': [
        'case-converter', 'text-diff', 'word-counter', 'lorem-ipsum-generator',
        'slug-generator', 'readability-calculator', 'markdown-table-generator',
        'remove-duplicate-lines', 'find-replace', 'text-sorter',
        'whitespace-cleaner', 'text-repeater', 'markdown-previewer',
        'number-to-words', 'stylish-text-generator', 'text-extractor',
        'slug-to-title-converter', 'bulk-find-replace', 'bulk-text-case-converter',
        'remove-line-breaks', 'bionic-reading-converter',
        'upside-down-text-generator', 'zalgo-glitch-text-generator',
    ],
    'converters': [
        'data-size-converter', 'timestamp-converter', 'unit-converter',
        'binary-text-converter', 'rot13-encoder', 'srt-to-vtt-converter',
        'morse-code-translator', 'currency-converter', 'timezone-converter',
        'html-to-markdown', 'braille-translator', 'roman-numeral-converter',
    ],
    'generators': [
        'random-number-generator', 'password-generator', 'qr-code-generator',
        'utm-builder', 'uuid-generator', 'barcode-generator',
        'random-name-picker', 'bulk-qr-generator',
    ],
    'security': ['password-strength', 'hmac-generator'],
    'color': [
        'color-contrast-checker', 'color-converter', 'color-palette-extractor',
        'color-generator', 'color-palette-generator',
    ],
    'pdf': [
        'pdf-merge-split', 'pdf-rotator', 'pdf-to-text', 'pdf-watermark',
        'pdf-to-image', 'crop-pdf', 'pdf-page-numberer', 'protect-pdf',
        'pdf-metadata-editor', 'compress-pdf', 'text-to-pdf',
    ],
    'audio': [
        'tap-bpm', 'metronome', 'tone-generator', 'piano-chords',
        'text-to-speech', 'voice-to-text', 'audio-trimmer', 'audio-speed-changer',
    ],
    'ai': [
        'ai-prompt-generator', 'ai-humanizer', 'ai-content-detector',
        'ai-code-assistant', 'ai-sql-regex-generator', 'ai-social-hook-generator',
        'ai-story-generator', 'ai-business-name-generator', 'ai-article-writer',
        'geo-aeo-optimizer', 'youtube-summarizer', 'ai-presentation-generator',
        'ai-email-subject-line-generator', 'ai-bio-generator',
        'ai-excel-formula-generator', 'ai-faq-schema-generator',
    ],
    'video': [
        'video-to-frames', 'video-to-jpg', 'video-to-png', 'video-compressor',
        'video-trimmer', 'video-quality-checker', 'video-to-gif', 'gif-to-mp4',
        'rotate-video', 'reverse-video', 'video-speed-changer', 'mute-video',
        'screen-recorder', 'crop-video', 'video-to-mp4', 'mp4-to-mp3', 'cut-video',
    ],
    'productivity': [
        'pomodoro-timer', 'stl-viewer', 'sprint-retro-board', 'coin-flip',
        'signature-pad', 'online-stopwatch', 'typing-speed-test', 'bulk-rename',
        'invoice-generator',
    ],
    'business': ['resume-cv-builder', 'price-estimator'],
    'seo': [
        'meta-tag-generator', 'og-generator', 'robots-txt-generator', 'serp-preview',
        'keyword-density-analyzer', 'sitemap-generator', 'serp-pixel-checker',
        'twitter-card-preview', 'url-cleaner', 'hreflang-generator',
        'hashtag-generator', 'heading-structure-analyzer', 'canonical-tag-checker',
        'llms-txt-generator',
    ],
    'marketing': [
        'youtube-tag-generator', 'social-video-downloader-helper', 'bulk-email-generator',
    ],
    'translation': [
        'language-detector', 'rtl-text-formatter', 'unicode-text-inspector',
        'arabic-diacritics-remover',
    ],
    'education': ['assignment-writing-helper', 'handwriting-generator'],
    'date-time': ['countdown-timer', 'birthday-calculator', 'alarm-clock-timer'],
    'website_auditing': ['broken-link-checker', 'redirect-checker', 'indexability-checker'],
    'keyword_research': ['keyword-idea-generator', 'keyword-density-checker'],
    'aeo_tools': ['aeo-answer-readiness', 'aeo-faq-builder', 'direct-answer-snapshot'],
    'geo_tools': [
        'geo-entity-prompt-tester', 'geo-citation-prompt-tester',
        'ai-search-readiness-checklist',
    ],
}

# New category icons (for future use)
NEW_CATEGORY_TOOLS = {
    'coding': [
        'code-editor', 'code-to-image', 'json-formatter', 'json-to-typescript',
        'sql-formatter', 'html-entity-encoder', 'css-gradient-generator',
        'regex-tester', 'base64', 'hash-generator', 'cron-generator',
        'url-encoder', 'chmod-calculator', 'keycode-inspector', 'code-minifier',
        'prompt-enhancer', 'css-neumorphism-generator', 'css-border-radius-generator',
        'css-flexbox-playground', 'gitignore-generator', 'http-header-analyzer',
        'user-agent-parser', 'subnet-calculator', 'curl-to-fetch-converter',
    ],
    'business': [
        'invoice-generator', 'resume-cv-builder', 'price-estimator',
        'bulk-email-generator',
    ],
    'seo': [
        'meta-tag-generator', 'og-generator', 'robots-txt-generator', 'serp-preview',
        'keyword-density-analyzer', 'sitemap-generator', 'serp-pixel-checker',
        'twitter-card-preview', 'url-cleaner', 'hreflang-generator', 'hashtag-generator',
        'heading-structure-analyzer', 'canonical-tag-checker', 'llms-txt-generator',
    ],
    'aeo': [
        'aeo-answer-readiness', 'aeo-faq-builder', 'direct-answer-snapshot',
    ],
    'geo': [
        'geo-entity-prompt-tester', 'geo-citation-prompt-tester',
        'ai-search-readiness-checklist',
    ],
    'skills': [],
    'marketing': [
        'youtube-tag-generator', 'social-video-downloader-helper', 'bulk-email-generator',
    ],
    'image_quality': [],
    'industrial': [],
    'commercial': [],
    'real_estate': [],
    'web': [],
    'data_scrapping': [],
    'food_quality': [],
    'chemical': [],
    'physics': [],
    'bio': [],
    'engineer': [],
    'electrical_engineer': [],
    'civil_engineer': [],
    'physical_fitness': ['bmi-calculator', 'tdee-calculator'],
    'diet_control': ['tdee-calculator'],
    'alarm': ['alarm-clock-timer'],
    'gym': [],
    'washing': [],
    'windows': [],
    'idea_suggestions': [],
    'drinks': [],
    'house': [],
    'kitchen': [],
    'appliances': [],
    'dustbins': [],
    'art': ['ascii-art-generator'],
    'creations': [],
    'prompt_quality': ['prompt-enhancer'],
    'prompt': [],
    'army': [],
    'guns': [],
    'fighter': [],
    'self_defense': [],
    'martial_arts': [],
    'languages': ['language-detector'],
    'relationship': [],
    'friends': [],
    'friendship': [],
    'jokes': [],
    'comedy': [],
    'divorced': [],
    'rules': [],
    'lawyers': [],
    'court': [],
    'appearance': [],
    'application': [],
    'country': [],
    'welding': [],
    'clothes': [],
    'services': [],
    'business_management': [],
    'physical_education': [],
    'bulk': [
        'bulk-image-converter', 'bulk-image-watermarker', 'bulk-image-cropper',
        'bulk-image-resizer', 'bulk-image-compressor', 'bulk-qr-generator',
        'bulk-text-case-converter', 'bulk-find-replace',
    ],
    'open_source': [],
    'plugin': [],
    'mcp': [],
    'commands': [],
    'comments': [],
    'emojis': [],
    'letter_writing': [],
    'application_submit': [],
    'requesting': [],
    'structures': [],
    'cli': [],
    'gli': [],
    'artifacts': [],
    'history': [],
    'country_cities': [],
    'topic_pick': [],
    'gas': [],
    'water': [],
    'fuel': [],
    'assets': [],
    '3d': ['stl-viewer'],
    '2d': [],
    'mathematics': [],
    'wooden': [],
    'construction': [],
}

# Combine all tools to generate
ALL_TOOLS = {}
ALL_TOOLS.update(ORIGINAL_TOOLS)
ALL_TOOLS.update(NEW_CATEGORY_TOOLS)

# Remove duplicates (keep first occurrence)
for cat in NEW_CATEGORY_TOOLS:
    if cat in ORIGINAL_TOOLS:
        # Only add tools that aren't already in ORIGINAL_TOOLS
        existing = set(ORIGINAL_TOOLS.get(cat, []))
        new_tools = [t for t in NEW_CATEGORY_TOOLS[cat] if t not in existing]
        if new_tools:
            ALL_TOOLS[cat] = ORIGINAL_TOOLS.get(cat, []) + new_tools

# Tools per category (empty list = no tools yet)
EXISTING_TOOLS = ALL_TOOLS


def generate_svg(category: str, tool_name: str, size: int = 24) -> str:
    """Generate SVG icon content for a tool."""
    color = CATEGORY_COLORS.get(category, '3B82F6')
    shape = CATEGORY_SHAPES.get(category, CATEGORY_SHAPES['coding'])
    
    # Generate unique hash for icon
    icon_key = f"{category}_{tool_name}"
    hash_val = hashlib.md5(icon_key.encode()).hexdigest()[:8]
    
    svg = f'''<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="24" height="24" rx="4" fill="#{color}"/>
  {shape}
</svg>'''
    return svg


def create_icons():
    """Create icon files for all categories."""
    base_dir = 'icons'
    
    # Create category directories and icons for ALL categories
    for category in EXISTING_TOOLS:
        cat_dir = os.path.join(base_dir, category)
        os.makedirs(cat_dir, exist_ok=True)
        
        # Create category placeholder icon (used when no specific tool icon exists)
        icon_path = os.path.join(cat_dir, f'{category}.svg')
        with open(icon_path, 'w') as f:
            f.write(generate_svg(category, category))
        print(f'Created: {icon_path}')
        
        # Create large icon
        lg_path = os.path.join(cat_dir, f'{category}-lg.svg')
        with open(lg_path, 'w') as f:
            f.write(generate_svg(category, category, size=48))
        print(f'Created: {lg_path}')
    
    # Create specific tool icons per category
    for category, tools in EXISTING_TOOLS.items():
        if not tools:
            continue
        cat_dir = os.path.join(base_dir, category)
        
        for tool in tools:
            icon_path = os.path.join(cat_dir, f'{tool}.svg')
            with open(icon_path, 'w') as f:
                f.write(generate_svg(category, tool))
            print(f'Created: {icon_path}')
            
            lg_path = os.path.join(cat_dir, f'{tool}-lg.svg')
            with open(lg_path, 'w') as f:
                f.write(generate_svg(category, tool, size=48))
            print(f'Created: {lg_path}')


def main():
    print('LeadTools Icon Generator')
    print('=' * 40)
    create_icons()
    print('=' * 40)
    # Report summary
    total_cats = len(EXISTING_TOOLS)
    total_icons = total_cats  # one placeholder per category
    for tools in EXISTING_TOOLS.values():
        total_icons += len(tools)
    print(f'Total categories: {total_cats}')
    print(f'Total icons created: {total_icons}')
    print('Icon generation complete!')


if __name__ == '__main__':
    main()
