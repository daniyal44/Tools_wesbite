// Tool Registry Type System - Single Source of Truth
// Every tool must conform to ToolDefinition

export type ExecutionMode = 'client' | 'server' | 'hybrid' | 'external-api' | 'ai';
export type ToolStatus = 'active' | 'beta' | 'maintenance' | 'disabled';
export type ToolVisibility = 'public' | 'private' | 'premium';

export interface ToolSEO {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: ToolCategory;
  subcategory?: string;
  icon: string;
  keywords: string[];
  searchableText: string;
  version: string;

  executionMode: ExecutionMode;

  requiresAuth: boolean;
  requiresUpload: boolean;
  supportsBatch: boolean;
  supportsDownload: boolean;
  supportsShare: boolean;
  supportsCopy: boolean;

  seo: ToolSEO;
  faq?: ToolFAQ[];
  relatedTools: string[];

  status: ToolStatus;
  visibility: ToolVisibility;
  sortOrder: number;

  // Component path for dynamic loading
  component: string;
}

export type ToolCategory =
  | 'text'
  | 'developer'
  | 'seo'
  | 'image'
  | 'calculators'
  | 'converters'
  | 'generators'
  | 'security'
  | 'color'
  | 'pdf'
  | 'business'
  | 'education'
  | 'productivity'
  | 'audio'
  | 'video'
  | 'ai'
  | 'date-time'
  | 'marketing'
  | 'website'
  | 'website_development'
  | 'website_optimization'
  | 'seo_tools'
  | 'aeo_tools'
  | 'geo_tools'
  | 'keyword_research'
  | 'backlink_analysis'
  | 'website_auditing'
  | 'technical_seo'
  | 'content_writing'
  | 'content_optimization'
  | 'grammar_proofreading'
  | 'pdf_tools'
  | 'image_editing'
  | 'image_compression'
  | 'background_removal'
  | 'video_editing'
  | 'audio_tools'
  | 'file_conversion'
  | 'calculators_advanced'
  | 'productivity_advanced'
  | 'project_management'
  | 'developer_tools'
  | 'api_testing'
  | 'code_formatting'
  | 'database_tools'
  | 'cybersecurity'
  | 'marketing_social'
  | 'email_marketing'
  | 'lead_generation'
  | 'analytics_advanced'
  | 'business_management'
  | 'design'
  | 'ui_ux'
  | 'presentations'
  | 'research'
  | 'education_advanced'
  | 'translation'
  | 'automation'
  | 'ecommerce'
  | 'finance'
  | 'data_analysis'
  | 'cloud_infrastructure'
  | 'ai_powered_utilities'
  | 'physics'
  | 'chemical'
  | 'electrical_engineer'
  | 'civil_engineer'
  | 'real_estate'
  | 'mathematics'
  | 'physical_fitness'
  | 'beauty_parlor_tools'
  | 'thinking_tools'
  | 'plumber_tools'
  | 'hanging_tools'
  | 'mobile_tools'
  | 'mobile_accessory_tools'
  | 'clothing_tools'
  | 'cricket_tools'
  | 'football_tools'
  | 'sports_tools'
  | 'swimming_tools'
  | 'payment_tools'
  | 'bag_tools'
  | 'seat_tools'
  | 'paint_tools'
  | 'light_tools'
  | 'extension_tools'
  | 'watching_tools'
  | 'countdown_tools'
  | 'gaming_tools'
  | 'screen_recording_tools'
  | 'notes_tools'
  | 'wallet_tools'
  | 'music_tools'
  | 'map_tools'
  | 'mouse_tools'
  | 'system_tools'
  | 'international_tools'
  | 'keys_tools'
  | 'internet_tools'
  | 'ai_latest_tools'
  | 'tower_tools'
  | 'master_tools'
  | 'body_tools'
  | 'view_tools'
  | 'media_tools'
  | 'anime_tools'
  | 'cartoon_tools'
  | 'sticker_tools'
  | 'candy_tools'
  | 'vending_machine_tools'
  | 'handfree_tools'
  | 'hotpot_tools'
  | 'name_suggest_tools'
  | 'smoking_tools'
  | 'fire_tools'
  | 'campfire_tools'
  | 'beach_tools'
  | 'skincare_tools'
  | 'motor_tools'
  | 'emoji_tools'
  | 'glasses_tools'
  | 'eyes_tools'
  | 'weather_tools'
  | 'reels_tools'
  | 'facebook_tools'
  | 'youtube_tools'
  | 'instagram_tools'
  | 'pinterest_tools'
  | 'reddit_tools'
  | 'toss_tools'
  | 'coin_tools'
  | 'match_making_tools'
  | 'basic_tools'
  | 'advanced_tools'
  | 'beginner_tools'
  | 'intermediate_tools'
  | 'professional_tools'
  | 'ninja_tools'
  | 'finding_anything_tools'
;

export interface CategoryDefinition {
  id: ToolCategory;
  name: string;
  slug: string;
  description: string;
  icon: string;
  sortOrder: number;
  color: string;
}

export interface ToolExecutionResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  duration?: number;
}

export interface ToolInput {
  [key: string]: unknown;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
  } | null;
  requestId: string;
}
