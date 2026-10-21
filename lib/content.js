import seed from '../content/seed.json';
export function content(slug) {return {...seed[slug], global:seed.global};}
export const slugs=Object.keys(seed).filter(s=>s!=='global');
