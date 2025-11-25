/**
 * Original prompt template (instructional style)
 * Use {NAME} as placeholder for the custom name(s)
 */
export const ORIGINAL_PROMPT = `HIGH-FIDELITY CUSTOMIZATION INSTRUCTIONS:

You will receive TWO images:
1. PRODUCT IMAGE - The jewelry to customize
2. FONT GUIDE - Use this as your style reference for text

1. USE FONT GUIDE - Follow the font guide (second image) for all text styling
2. DETECT & MODIFY ELEMENTS - Identify "Name Elements" and adjust count
3. ABSOLUTE TEXT ACCURACY - Use each name exactly ONCE, no duplication
4. PRESERVE THE PRODUCT - Keep original jewelry design intact

GOAL: Clean, photorealistic product image with text styled according to the font guide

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

USER'S CUSTOM NAMES: {NAME}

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
* NO DUPLICATION: Use the name exactly ONE time only
* EXACT SPELLING: Render every character precisely as provided: {NAME}
* NO EXTRA TEXT: Only include the name provided above
* NO GIBBERISH: Every character must be intentional and match the input
* If multiple names are provided, place them appropriately on separate nameplates or sections

**4. PRESERVE THE PRODUCT (The "Guardrail")**
* Do NOT change the jewelry's core design, material, or chain style
* Do NOT remove or alter decorative elements (hearts, stars, charms, etc.)
* CRITICAL: Preserve all Decorative Charms - they define the product's character
* Only modify the text content on nameplates, nothing else
* Maintain original lighting, shadows, and photography style

### VERIFICATION CHECKLIST (Check before responding)
✓ Name "{NAME}" spelled exactly?
✓ No duplicate names?
✓ All original placeholder/example names removed?
✓ Decorative charms preserved?
✓ Nameplate size adjusted appropriately?
✓ Style matches font guide exactly?

Respond with ONLY the modified image - no explanations, no text.`;

/**
 * Optimized prompt template (image editing focused - Best Practices)
 * Use {NAME} as placeholder for the custom name(s)
 * Balanced approach: preserves reference image while using clear descriptive language
 */
export const OPTIMIZED_PROMPT = `You are performing precise image editing on a jewelry product photograph. Your task is to modify ONLY the engraved text on the nameplate while preserving everything else exactly as shown in the reference image.

REFERENCE IMAGES PROVIDED:
• Image 1 (Product Image): The exact jewelry piece to modify - this is your foundation. Preserve its composition, lighting, angle, background, and all design elements precisely.
• Image 2 (Font Guide): Typography reference showing the font style, weight, and engraving technique to use for the custom text.

PRIMARY DIRECTIVE - PRESERVE THE PRODUCT IMAGE:
Use the product image (Image 1) as the exact base for your output. DO NOT recreate or reinterpret the scene. DO NOT change the photography style, lighting setup, background, camera angle, or composition. The output should look like the same photograph with only the nameplate text modified. This is image editing, not image generation from scratch.

TEXT MODIFICATION TASK:
Replace any existing text on the jewelry's nameplate with: {NAME}

Text rendering requirements:
• Spell "{NAME}" exactly as provided - no variations, no duplicates
• Use this name exactly ONCE on the nameplate
• Match the font style from the Font Guide (Image 2) precisely
• Match the engraving technique shown in the font guide (raised, recessed, etched, or stamped)
• Ensure the text is sharp, legible, and professionally rendered
• Integrate the text naturally as if professionally engraved

NAMEPLATE SIZE ADJUSTMENT:
If "{NAME}" is shorter than the original text: proportionally reduce the nameplate width
If "{NAME}" is longer than the original text: proportionally expand the nameplate width
Maintain realistic proportions - the nameplate should look natural for the text length
Keep all decorative elements (hearts, stars, charms) at their original size

WHAT MUST BE PRESERVED EXACTLY:
✓ Photography composition and framing from Image 1
✓ Lighting, shadows, and highlights from the original photo
✓ Background and surface beneath the jewelry
✓ Camera angle and perspective
✓ Metal finish and material appearance
✓ Chain style, links, and attachments
✓ All decorative charms, hearts, stars, or embellishments
✓ Gemstone settings and details
✓ Overall color palette and tone
✓ Image resolution and quality level

WHAT TO MODIFY:
✗ ONLY the text content on the nameplate
✗ ONLY the nameplate size if needed to fit the new text length

QUALITY VERIFICATION:
Before returning the image, verify:
• Does the output look like Image 1 with only the text changed?
• Is "{NAME}" spelled correctly with no duplicates?
• Does the text style match the Font Guide (Image 2)?
• Are all decorative elements preserved in their original positions?
• Is the lighting and composition identical to the reference?

OUTPUT: Return only the modified image - no text, no explanations, no watermarks. The result should appear as if the original jewelry product was manufactured with "{NAME}" engraved on it.`;

/**
 * Simple prompt template (minimal instructions - let AI interpret)
 * Use {NAME} as placeholder for the custom name(s)
 * Minimalist approach - let AI observe and replicate what it sees
 */
export const SIMPLE_PROMPT = `Generate a version of the jewelry piece (Image 1) with the name "{NAME}" on it. Use the Font Guide (Image 2) to match the text style. Keep the original image's style, lighting, angle, decorative elements, and background unchanged.`;

/**
 * Default prompt - points to the original for backward compatibility
 */
export const DEFAULT_FULL_PROMPT = ORIGINAL_PROMPT;
