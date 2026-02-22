// Poop Analysis Service using GPT-4V

import { BristolType, PoopAnalysis, BRISTOL_SCALE } from '../types';
import { getRandomBristolComment, getSpecialItemComment } from '../data/comments';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

interface GPTAnalysisResponse {
  bristolType: BristolType;
  healthScore: number;
  detectedItems: string[];
  funnyComment: string;
}

/**
 * Analyze a poop image using GPT-4V
 */
export async function analyzePoop(imageBase64: string): Promise<PoopAnalysis> {
  if (!OPENAI_API_KEY) {
    // Fallback to mock analysis for development
    return mockAnalysis();
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: `You are PoopDex, a funny and helpful poop health analyzer. 
Analyze the image and return a JSON object with:
- bristolType: number 1-7 based on Bristol Stool Scale
- healthScore: number 0-100
- detectedItems: array of visible items like ["金針菇", "玉米"] or [] if none
- funnyComment: a hilarious but not gross comment about this poop (mix Chinese and English is fine)

Be funny but also informative. Keep the comment under 50 characters.
Return ONLY valid JSON, no markdown.`,
          },
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                },
              },
              {
                type: 'text',
                text: 'Analyze this poop and give me the results!',
              },
            ],
          },
        ],
        max_tokens: 300,
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error('No response from GPT');
    }

    const analysis: GPTAnalysisResponse = JSON.parse(content);
    
    return buildAnalysisResult(analysis, imageBase64);
  } catch (error) {
    console.error('GPT analysis failed:', error);
    // Fallback to mock
    return mockAnalysis(imageBase64);
  }
}

/**
 * Build the full analysis result
 */
function buildAnalysisResult(
  gptResult: GPTAnalysisResponse,
  imageUri: string
): PoopAnalysis {
  const bristolInfo = BRISTOL_SCALE[gptResult.bristolType];
  
  // Determine health status
  let healthStatus: PoopAnalysis['healthStatus'];
  if (gptResult.healthScore >= 80) healthStatus = 'excellent';
  else if (gptResult.healthScore >= 60) healthStatus = 'good';
  else if (gptResult.healthScore >= 40) healthStatus = 'fair';
  else healthStatus = 'concerning';

  // Add special item comments
  let comment = gptResult.funnyComment;
  for (const item of gptResult.detectedItems) {
    const specialComment = getSpecialItemComment(item);
    if (specialComment) {
      comment += ` ${specialComment}`;
      break; // Only add one special comment
    }
  }

  return {
    id: generateId(),
    imageUri,
    bristolType: gptResult.bristolType,
    funName: bristolInfo.funName,
    healthScore: gptResult.healthScore,
    healthStatus,
    comment,
    detectedItems: gptResult.detectedItems,
    analyzedAt: new Date(),
  };
}

/**
 * Mock analysis for development/testing
 */
function mockAnalysis(imageUri: string = 'mock'): PoopAnalysis {
  const bristolType = (Math.floor(Math.random() * 7) + 1) as BristolType;
  const bristolInfo = BRISTOL_SCALE[bristolType];
  
  const healthScore = bristolType === 4 ? 95 : 
    bristolType === 3 || bristolType === 5 ? 75 :
    bristolType === 2 || bristolType === 6 ? 50 : 30;

  let healthStatus: PoopAnalysis['healthStatus'];
  if (healthScore >= 80) healthStatus = 'excellent';
  else if (healthScore >= 60) healthStatus = 'good';
  else if (healthScore >= 40) healthStatus = 'fair';
  else healthStatus = 'concerning';

  return {
    id: generateId(),
    imageUri,
    bristolType,
    funName: bristolInfo.funName,
    healthScore,
    healthStatus,
    comment: getRandomBristolComment(bristolType),
    detectedItems: Math.random() > 0.7 ? ['金針菇'] : [],
    analyzedAt: new Date(),
  };
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}
