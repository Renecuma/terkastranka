import {content,slugs} from '../../lib/content';
import {notFound} from 'next/navigation';
export function generateStaticParams(){return [{slug:undefined},...slugs.filter(s=>s!=='home').map(s=>({slug:s.split('/')}))];};
export async function generateMetadata({params}) {const p=await params;const slug=p.slug?.join('/')||'home';if(!slugs.includes(slug)) return {};const data=await content(slug);return {title:data.title};}
export default async function Page({params}) {
 const p=await params;const slug=p.slug?.join('/')||'home';if(!slugs.includes(slug))notFound();
 const data=await content(slug);
 return <><a className="skip" href="#obsah">Přejít na obsah</a><div className="site-shell"><div suppressHydrationWarning dangerouslySetInnerHTML={{__html:data.global.header}}/><main suppressHydrationWarning id="obsah" dangerouslySetInnerHTML={{__html:data.html}}/><div suppressHydrationWarning dangerouslySetInnerHTML={{__html:data.global.footer}}/></div><script src="/site.js" key={slug}/></>;
}
