import { site } from '@/data/site';

export function waLink(message: string): string {
	const text = encodeURIComponent(message);
	return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function mailtoLink(subject: string, body: string): string {
	const s = encodeURIComponent(subject);
	const b = encodeURIComponent(body);
	return `mailto:${site.orderEmail}?subject=${s}&body=${b}`;
}

export const messages = {
	general:
		'Bună! Aș dori să comand fructe și legume de la PrimaFresh. Mă puteți ajuta cu disponibilitatea și prețurile?',
	b2b: 'Bună! Reprezint o afacere și sunt interesat(ă) de o ofertă de aprovizionare cu fructe și legume.',
	product: (name: string) =>
		`Bună! Sunt interesat(ă) de produsul „${name}” și aș dori să știu disponibilitatea și să plasez o comandă.`,
	category: (name: string) =>
		`Bună! Aș dori să comand produse din categoria „${name}” de la PrimaFresh. Mă puteți ajuta cu disponibilitatea și prețurile?`,
};

export const mail = {
	subject: 'Comandă PrimaFresh',
	body: (productName?: string) => {
		const lines = [
			'Bună ziua,',
			'',
			'Doresc să comand următoarele produse:',
			'',
		];
		if (productName) {
			lines.push(`- ${productName}`);
		} else {
			lines.push('-', '-', '-');
		}
		lines.push(
			'',
			'Cantități:',
			'',
			'Nume:',
			'Telefon:',
			'Adresa de livrare:',
			'',
			'Mulțumesc!'
		);
		return lines.join('\n');
	},
	b2bSubject: 'Solicitare ofertă B2B PrimaFresh',
};
