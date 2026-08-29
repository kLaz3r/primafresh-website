export interface Category {
	slug: string;
	name: string;
	title: string;
	intro: string;
	image: string;
	icon: string;
}

export const categories: Category[] = [
	{
		slug: 'legume',
		name: 'Legume',
		title: 'Legume proaspete',
		intro:
			'Descoperă legume proaspete, atent selecționate pentru clienții PrimaFresh. Avem produse românești și din import, în funcție de sezon și disponibilitate.',
		image: '/images/products/rosii.jpeg',
		icon: 'salad',
	},
	{
		slug: 'fructe',
		name: 'Fructe',
		title: 'Fructe proaspete',
		intro:
			'Fructe proaspete, dulci și atent selecționate, pentru orice moment al zilei. Produse românești și din import, în funcție de sezon.',
		image: '/images/products/capsuni.jpeg',
		icon: 'apple',
	},
	{
		slug: 'verdeturi',
		name: 'Verdețuri',
		title: 'Verdețuri proaspete',
		intro:
			'Verdețuri proaspete care dau gust oricărui preparat, alese cu grijă pentru mesele tale de zi cu zi.',
		image: '/images/products/telina.jpeg',
		icon: 'sprout',
	},
	{
		slug: 'cartofi-radacinoase',
		name: 'Cartofi și rădăcinoase',
		title: 'Cartofi și rădăcinoase',
		intro:
			'Cartofi și rădăcinoase, esențiale pentru bucătăria ta.',
		image: '/images/products/cartofi.jpeg',
		icon: 'potato',
	},
];
