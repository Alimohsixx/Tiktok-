import { VideoResponse } from '../types';

const API_KEY = 'ea4b8038c2mshb8e678296d1284ap1dd64bjsn318e95003411';
const API_HOST = 'social-download-all-in-one.p.rapidapi.com';
const API_URL = 'https://social-download-all-in-one.p.rapidapi.com/v1/social/autolink';

export const fetchVideoData = async (videoUrl: string): Promise<VideoResponse> => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-host': API_HOST,
        'x-rapidapi-key': API_KEY,
      },
      body: JSON.stringify({ url: videoUrl }),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // The API might return the data directly or wrapped. 
    // Based on "social-download-all-in-one", it usually returns specific fields.
    // We map it to our interface if necessary, or pass through if it matches.
    
    // Basic validation
    if (!data) {
      throw new Error('No data received from API');
    }

    return data as VideoResponse;
  } catch (error) {
    console.error('Download failed:', error);
    throw error;
  }
};