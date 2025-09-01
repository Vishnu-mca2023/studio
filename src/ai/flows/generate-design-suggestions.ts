'use server';

/**
 * @fileOverview Generates design suggestions (color palettes, pattern variations, etc.) based on the uploaded image.
 *
 * - generateDesignSuggestions - A function that handles the generation of design suggestions.
 * - GenerateDesignSuggestionsInput - The input type for the generateDesignSuggestions function.
 * - GenerateDesignSuggestionsOutput - The return type for the generateDesignSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDesignSuggestionsInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      "An embroidery pattern image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateDesignSuggestionsInput = z.infer<typeof GenerateDesignSuggestionsInputSchema>;

const GenerateDesignSuggestionsOutputSchema = z.object({
  colorPaletteSuggestions: z
    .array(z.string())
    .describe('Suggested color palettes based on the image.'),
  patternVariationSuggestions: z
    .array(z.string())
    .describe('Suggested pattern variations based on the image.'),
});
export type GenerateDesignSuggestionsOutput = z.infer<typeof GenerateDesignSuggestionsOutputSchema>;

export async function generateDesignSuggestions(
  input: GenerateDesignSuggestionsInput
): Promise<GenerateDesignSuggestionsOutput> {
  return generateDesignSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDesignSuggestionsPrompt',
  input: {schema: GenerateDesignSuggestionsInputSchema},
  output: {schema: GenerateDesignSuggestionsOutputSchema},
  prompt: `You are an AI assistant specializing in generating design suggestions for embroidery patterns.

  Based on the uploaded image, provide a variety of color palette suggestions and pattern variations to inspire the user's customization process.

  Image: {{media url=imageUri}}

  Please provide your output as a JSON object conforming to the following schema:
  ${JSON.stringify(GenerateDesignSuggestionsOutputSchema.shape, null, 2)}`,
});

const generateDesignSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateDesignSuggestionsFlow',
    inputSchema: GenerateDesignSuggestionsInputSchema,
    outputSchema: GenerateDesignSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
