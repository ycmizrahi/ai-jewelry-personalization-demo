/**
 * Builds the prompt text for AI image generation
 * Ported from Chrome extension sidepanel.js (lines 1962-2033)
 * @param {string} customName - The name(s) to personalize (space-separated for multiple)
 * @param {string} instructions - Base instructions for the AI
 * @returns {string} - Complete prompt text
 */
export function buildPromptText(customName, instructions) {
  // Split names by space for multi-name products
  const names = customName.split(' ').filter(n => n.trim().length > 0);
  const nameCount = names.length;
  const quotedNames = names.map(n => `"${n}"`).join(', ');

  // Build letter-by-letter verification list
  const letterByLetterList = names.map((n, i) =>
    `    * Name ${i + 1}: "${n}" (${n.split('').join('-')})`
  ).join('\n');

  // Build verification checklist
  const verificationChecklist = names.map((n, i) =>
    `✓ Text ${i + 1}: "${n}" - spelled exactly?`
  ).join('\n');

  return `${instructions}

=== HIGH-FIDELITY CUSTOMIZATION INSTRUCTIONS ===

**IMAGES PROVIDED:**
1. PRODUCT IMAGE (First image) - The jewelry piece to be customized
2. FONT GUIDE (Second image) - Reference for font style, size, and appearance

**IMPORTANT:** Use the FONT GUIDE (second image) as your primary reference for font styling. This guide shows the exact font style, weight, size, and appearance that should be used for engraving the custom names on the jewelry.

1. DETECT & REPLICATE STYLE - Use Font Guide as primary "Style Template"
2. DETECT NAMEPLATE & DECORATIVE CHARMS - Identify elements
3. ABSOLUTE TEXT ACCURACY - Use each name exactly ONCE with EXACT SPELLING
4. PRESERVE PRODUCT & CHARMS - Keep original jewelry intact

GOAL: Clean, photorealistic product image with intelligently customized names using the provided font guide

USER'S CUSTOM NAMES: ${nameCount} name${nameCount > 1 ? 's' : ''} provided: ${quotedNames}

### CRITICAL INSTRUCTIONS (Follow in Order)

**1. USE FONT GUIDE & REPLICATE STYLE (The "Style Template")**
* PRIMARY REFERENCE: Use the FONT GUIDE (second image) for all font styling decisions
* Match the exact font family, weight, size, and style shown in the font guide
* Apply the engraving style shown in the font guide (raised, recessed, etched, stamped)
* Replicate text color, finish (polished, matte, oxidized) from the font guide
* If the product image has existing text, cross-reference with the font guide to ensure consistency
* THE FONT GUIDE IS YOUR AUTHORITATIVE "STYLE TEMPLATE" - follow it EXACTLY

**2. DETECT NAMEPLATE & DECORATIVE CHARMS (The "Elements")**
* Identify the main "Nameplate" or bar holding the names/text
* Identify any "Decorative Charms" (hearts, stars, symbols, gemstones, etc.)
* CRITICAL: Decorative Charms MUST NOT BE REMOVED - they are part of the product design
* Intelligent Resizing:
  - If the new name is SHORTER than original: resize the nameplate proportionally smaller
  - If the new name is LONGER than original: resize the nameplate proportionally larger
  - Maintain realistic proportions - nameplate should fit the text naturally
  - Adjust chain attachment points logically based on new nameplate size
  - Keep Decorative Charms at their original size and relative positions

**3. ABSOLUTE TEXT ACCURACY (The "Content")**
* NO DUPLICATION: Use each name exactly ONE time only
* EXACT SPELLING: Render every character precisely as provided
${letterByLetterList}
* NO EXTRA TEXT: Only include the ${nameCount} name${nameCount > 1 ? 's' : ''} provided above
* NO GIBBERISH: Every character must be intentional and match the input
* If multiple names are provided, place them appropriately on separate nameplates or sections

**4. PRESERVE THE PRODUCT (The "Guardrail")**
* Do NOT change the jewelry's core design, material, or chain style
* Do NOT remove or alter decorative elements (hearts, stars, charms, etc.)
* CRITICAL: Preserve all Decorative Charms - they define the product's character
* Only modify the text content on nameplates, nothing else
* Maintain original lighting, shadows, and photography style

### VERIFICATION CHECKLIST (Check before responding)
${verificationChecklist}
✓ No duplicate names?
✓ All original placeholder/example names removed?
✓ Decorative charms preserved?
✓ Nameplate size adjusted appropriately?
✓ Style matches original exactly?

Respond with ONLY the modified image - no explanations, no text.`;
}

/**
 * Default base instructions for the prompt
 */
export const DEFAULT_INSTRUCTIONS = `HIGH-FIDELITY CUSTOMIZATION INSTRUCTIONS:

You will receive TWO images:
1. PRODUCT IMAGE - The jewelry to customize
2. FONT GUIDE - Use this as your style reference for text

1. USE FONT GUIDE - Follow the font guide (second image) for all text styling
2. DETECT & MODIFY ELEMENTS - Identify "Name Elements" and adjust count
3. ABSOLUTE TEXT ACCURACY - Use each name exactly ONCE, no duplication
4. PRESERVE THE PRODUCT - Keep original jewelry design intact

GOAL: Clean, photorealistic product image with text styled according to the font guide`;
