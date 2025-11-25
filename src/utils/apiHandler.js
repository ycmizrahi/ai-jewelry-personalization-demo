import { imageUrlToBase64, loadAssetAsBase64 } from './imageConverter.js';

/**
 * API Configuration
 * IMPORTANT: Replace with your actual API key
 */
export const API_CONFIG = {
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  baseUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
};

/**
 * Default generation configuration
 * From Chrome extension sidepanel.js
 */
export const DEFAULT_GENERATION_CONFIG = {
  temperature: 0.4,
  topK: 32,
  topP: 1,
  maxOutputTokens: 4096,
};

/**
 * Validation generation configuration (stricter for validation)
 */
export const VALIDATION_GENERATION_CONFIG = {
  temperature: 0.3,
  topK: 32,
  topP: 1,
  maxOutputTokens: 512,
};

/**
 * Pricing constants from extension (lines 33-37)
 */
export const PRICING = {
  INPUT_PER_MILLION: 0.075,      // $0.075 per 1M input tokens
  OUTPUT_TEXT_PER_MILLION: 0.30,  // $0.30 per 1M text output
  OUTPUT_IMAGE_PER_MILLION: 30.00 // $30.00 per 1M image output
};

/**
 * Calculates output pricing based on model name
 */
function getOutputPricing(modelName) {
  if (modelName && modelName.toLowerCase().includes('image')) {
    return PRICING.OUTPUT_IMAGE_PER_MILLION;
  }
  return PRICING.OUTPUT_TEXT_PER_MILLION;
}

/**
 * Single-step generation (Fast Mode)
 * Ported from Chrome extension sidepanel.js (lines 1338-1536)
 * @param {Object} params - Generation parameters
 * @returns {Promise<Object>} - Result with image and usage stats
 */
export async function generateSingleStep({
  selectedImageUrl,
  customName,
  promptText,  // Now accepting full prompt directly
  model,
  generationConfig,
  apiKey,
  aspectRatio,
  imageSize,
  customFontGuide, // Optional: custom uploaded font guide
}) {
  try {
    // Use the prompt directly (already processed with name replacement)

    // Handle product image - check if it's a data URL or file path
    let productImageBase64;
    if (selectedImageUrl.startsWith('data:image')) {
      // It's already a data URL from file upload, extract base64 part
      productImageBase64 = selectedImageUrl.split(',')[1];
    } else {
      // It's a file path, load it
      productImageBase64 = await imageUrlToBase64(selectedImageUrl);
    }

    // Handle font guide - use custom if provided, otherwise load default
    let fontGuideBase64;
    if (customFontGuide) {
      // Custom font guide provided (data URL)
      fontGuideBase64 = customFontGuide.split(',')[1];
    } else {
      // Load default font guide
      fontGuideBase64 = await loadAssetAsBase64('font-guide.png');
    }

    // Construct API request
    const apiUrl = `${API_CONFIG.baseUrl}/${model}:generateContent`;

    // Check if model supports new image generation features (Gemini 3+)
    const supportsImageConfig = model.toLowerCase().includes('gemini-3');

    // Build generationConfig based on model capabilities
    const finalGenerationConfig = { ...generationConfig };

    if (supportsImageConfig) {
      // Gemini 3 models support imageConfig and responseModalities
      finalGenerationConfig.responseModalities = ["TEXT", "IMAGE"];
      finalGenerationConfig.imageConfig = {
        aspectRatio: aspectRatio,
        imageSize: imageSize
      };
    }

    const requestBody = {
      contents: [{
        parts: [
          { text: promptText },
          { text: '\n**PRODUCT IMAGE (Image 1):**' },
          {
            inlineData: {
              mimeType: 'image/png',
              data: productImageBase64
            }
          },
          { text: '\n**FONT GUIDE (Image 2):**' },
          {
            inlineData: {
              mimeType: 'image/png',
              data: fontGuideBase64
            }
          }
        ]
      }],
      generationConfig: finalGenerationConfig
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();

    // Extract generated image
    const generatedImage = extractGeneratedImage(data);

    // Calculate usage
    const usage = calculateUsage(data, model);

    return {
      success: true,
      image: generatedImage,
      usage,
      mode: 'single-step'
    };

  } catch (error) {
    console.error('Single-step generation error:', error);
    return {
      success: false,
      error: error.message,
      mode: 'single-step'
    };
  }
}

/**
 * Two-step generation (Quality Mode with validation)
 * Ported from Chrome extension sidepanel.js (lines 1539-1959)
 * @param {Object} params - Generation parameters
 * @returns {Promise<Object>} - Result with images, validation, and usage stats
 */
export async function generateTwoStep({
  selectedImageUrl,
  customName,
  promptText,  // Now accepting full prompt directly
  model,
  generationConfig,
  apiKey,
  aspectRatio,
  imageSize,
  customFontGuide, // Optional: custom uploaded font guide
}) {
  try {
    // STEP 1: Generate
    const step1Result = await generateSingleStep({
      selectedImageUrl,
      customName,
      promptText,
      model,
      generationConfig,
      apiKey,
      aspectRatio,
      imageSize,
      customFontGuide
    });

    if (!step1Result.success) {
      return step1Result;
    }

    const firstGeneration = step1Result.image;
    const step1Usage = step1Result.usage;

    // STEP 2: Validate
    const validationResult = await validateGeneration({
      originalImageUrl: selectedImageUrl,
      generatedImageBase64: firstGeneration.split(',')[1], // Remove data URI prefix
      customName,
      model,
      apiKey
    });

    const totalUsage = {
      inputTokens: step1Usage.inputTokens + validationResult.usage.inputTokens,
      outputTokens: step1Usage.outputTokens + validationResult.usage.outputTokens,
      totalCost: step1Usage.totalCost + validationResult.usage.totalCost
    };

    // STEP 3: Regenerate if rejected
    let finalImage = firstGeneration;
    let regenerated = false;

    if (validationResult.decision === 'REJECT') {
      const step3Result = await generateSingleStep({
        selectedImageUrl,
        customName,
        promptText,
        model,
        generationConfig,
        apiKey,
        aspectRatio,
        imageSize,
        customFontGuide
      });

      if (step3Result.success) {
        finalImage = step3Result.image;
        regenerated = true;
        totalUsage.inputTokens += step3Result.usage.inputTokens;
        totalUsage.outputTokens += step3Result.usage.outputTokens;
        totalUsage.totalCost += step3Result.usage.totalCost;
      }
    }

    return {
      success: true,
      image: finalImage,
      firstGeneration,
      validation: validationResult.validation,
      decision: validationResult.decision,
      regenerated,
      usage: totalUsage,
      mode: 'two-step'
    };

  } catch (error) {
    console.error('Two-step generation error:', error);
    return {
      success: false,
      error: error.message,
      mode: 'two-step'
    };
  }
}

/**
 * Validates a generated image against the original
 * @param {Object} params - Validation parameters
 * @returns {Promise<Object>} - Validation result
 */
async function validateGeneration({
  originalImageUrl,
  generatedImageBase64,
  customName,
  model,
  apiKey
}) {
  const names = customName.split(' ').filter(n => n.trim().length > 0);

  const validationPrompt = `You are a quality control expert for jewelry personalization.
Compare the ORIGINAL image with the GENERATED image.

**USER REQUESTED NAMES:** ${names.map(n => `"${n}"`).join(', ')} (${names.length} total)

**NOTE:** The generated image should have used a provided font guide as a reference for font styling.

**VALIDATION CRITERIA:**
1. **Text Accuracy**: All names spelled EXACTLY as provided, no duplicates, no gibberish, no extra text
2. **Spacing & Layout**: Element spacing looks natural and proportional
3. **Visual Quality**: Photorealistic quality maintained, proper lighting, shadows, and reflections
4. **Element Count**: Exactly ${names.length} name element${names.length > 1 ? 's' : ''} visible (no more, no less)
5. **Style Consistency**: Font style, size, color, engraving style should be consistent with typical jewelry engraving

**RESPOND IN THIS EXACT JSON FORMAT (no other text):**
{
  "text_accurate": true or false,
  "spacing_good": true or false,
  "quality_good": true or false,
  "element_count_correct": true or false,
  "style_consistent": true or false,
  "overall_acceptable": true or false,
  "issues": ["list any issues found, or empty array if none"],
  "decision": "ACCEPT or REJECT"
}

Be strict but fair. Only REJECT if there are significant issues that would be noticeable to a customer.`;

  // Load original image
  const originalImageBase64 = await imageUrlToBase64(originalImageUrl);

  const apiUrl = `${API_CONFIG.baseUrl}/${model}:generateContent`;

  const requestBody = {
    contents: [{
      parts: [
        { text: validationPrompt },
        {
          inlineData: {
            mimeType: 'image/png',
            data: originalImageBase64
          }
        },
        { text: '**ORIGINAL IMAGE ABOVE** ↑\n\n**GENERATED IMAGE BELOW** ↓' },
        {
          inlineData: {
            mimeType: 'image/png',
            data: generatedImageBase64
          }
        }
      ]
    }],
    generationConfig: VALIDATION_GENERATION_CONFIG
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify(requestBody)
  });

  const data = await response.json();

  // Extract and parse JSON response
  const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
  const validation = jsonMatch ? JSON.parse(jsonMatch[0]) : {
    decision: 'REJECT',
    issues: ['Failed to parse validation response']
  };

  const usage = calculateUsage(data, model);

  return {
    validation,
    decision: validation.decision || 'REJECT',
    usage
  };
}

/**
 * Extracts the generated image from API response
 * @param {Object} data - API response data
 * @returns {string} - Base64 image with data URI prefix
 */
function extractGeneratedImage(data) {
  const parts = data.candidates?.[0]?.content?.parts || [];

  for (const part of parts) {
    if (part.inlineData?.data) {
      const mimeType = part.inlineData.mimeType || 'image/jpeg';
      return `data:${mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error('No image found in API response');
}

/**
 * Calculates token usage and cost from API response
 * @param {Object} data - API response data
 * @param {string} model - Model name
 * @returns {Object} - Usage statistics
 */
function calculateUsage(data, model) {
  const usageMetadata = data.usageMetadata || {};
  const inputTokens = usageMetadata.promptTokenCount || 0;
  const outputTokens = usageMetadata.candidatesTokenCount || 0;

  const inputCost = (inputTokens / 1000000) * PRICING.INPUT_PER_MILLION;
  const outputPricing = getOutputPricing(model);
  const outputCost = (outputTokens / 1000000) * outputPricing;
  const totalCost = inputCost + outputCost;

  return {
    inputTokens,
    outputTokens,
    totalCost: parseFloat(totalCost.toFixed(6))
  };
}
