import React from 'react';

export interface VideoMedia {
  url: string;
  quality: string;
  extension: string;
  size?: number;
  formattedSize?: string;
  videoAvailable?: boolean;
  audioAvailable?: boolean;
  chunked?: boolean;
  cached?: boolean;
}

export interface VideoResponse {
  title?: string;
  source?: string;
  duration?: number;
  thumbnail?: string;
  medias?: VideoMedia[];
  url?: string; // Sometimes APIs return the direct url here
}

export type PageView = 'home' | 'disclaimer' | 'privacy' | 'terms' | 'about';

export interface NavItem {
  id: PageView;
  label: string;
  icon: React.ReactNode;
}