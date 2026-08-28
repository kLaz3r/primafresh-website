import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
	loader: glob({ base: './src/content/products', pattern: '**/*.yaml' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			category: z.string(),
			description: z.string(),
			price: z.string(),
			unit: z.string(),
			origin: z.string(),
			producer: z.string().optional(),
			local: z.boolean(),
			seasonal: z.boolean(),
			availability: z.enum([
				'Disponibil',
				'Disponibilitate limitată',
				'Sezonier',
				'Indisponibil momentan',
			]),
			featured: z.boolean().default(false),
			image: image(),
			gallery: z.array(image()).default([]),
		}),
});

export const collections = { products };
