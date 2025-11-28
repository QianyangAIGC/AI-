import React from 'react';

export type TagCategory = 'camera' | 'lighting' | 'movement' | 'shot_type' | 'style' | 'action' | 'color_palettes';

export interface PromptTag {
  id: string;
  label: string; // English Label
  label_cn: string; // Chinese Label
  value: string; // Actual Prompt
  description: string; // Short Description
  explanation: string; // Detailed Concept Explanation
  category: TagCategory;
}

export interface DictionarySection {
  id: TagCategory;
  title: string;
  title_cn: string;
  icon: React.ReactNode;
  tags: PromptTag[];
}

export type StructureCategory = 'visual' | 'text' | 'agent';

export interface PromptStructure {
  id: string;
  title: string;
  title_cn: string;
  description: string;
  formula: string; // English Formula display
  formula_cn: string; // Chinese Formula display
  template: string; // The raw copyable template with placeholders
  logic: string; // Educational explanation of the structure
  example: string;
  type: 'image' | 'video' | 'script' | 'code' | 'agent';
  category: StructureCategory;
}

export interface OptimizationResult {
  original: string;
  optimized: string;
  explanation: string;
}