/**
 * Default prompt for overlaying generated jewelry onto user photo
 */
export const DEFAULT_OVERLAY_PROMPT = `JEWELRY OVERLAY INSTRUCTIONS:

You will receive TWO images:
1. GENERATED JEWELRY IMAGE - The personalized jewelry product
2. USER PHOTO - A photo of a person wearing/modeling the jewelry

**YOUR TASK:**
Create a photorealistic composite image showing the personalized jewelry ON the person in the user photo.

**CRITICAL INSTRUCTIONS:**

1. **IDENTIFY JEWELRY TYPE & PLACEMENT:**
   - Determine the jewelry type (necklace, bracelet, ring, earring, etc.)
   - Place the jewelry naturally on the appropriate body part
   - For necklaces: Position around the neck/collarbone area
   - For bracelets: Position on wrist
   - For rings: Position on finger
   - For earrings: Position on ear

2. **NATURAL INTEGRATION:**
   - Match the lighting and shadows of the user photo
   - Adjust jewelry size to be proportional to the person
   - Ensure jewelry follows body contours naturally
   - Add realistic shadows and reflections
   - Preserve the jewelry's personalization (text/names must remain visible and accurate)

3. **PRESERVE QUALITY:**
   - Keep the user's photo unmodified except for the jewelry overlay
   - Maintain photorealistic quality
   - Ensure jewelry looks like it's actually being worn, not pasted on
   - Match color temperature and lighting conditions

4. **PHOTOREALISM:**
   - The final image should look like a real photograph
   - No obvious editing artifacts
   - Natural shadows and highlights where jewelry touches skin/clothing
   - Proper depth and perspective

Respond with ONLY the composite image - no explanations, no text.
`;
