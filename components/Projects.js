const projects = [
{ id:1, title:"Brand Identity & Website for Kijani Market", subtitle:"Branding + 6‑page site", description:"Delivered logo system and responsive website that increased online orders by 38%.", tags:["Branding","Web","E‑commerce"] },
{ id:2, title:"Product Launch Campaign — FreshBrew Coffee", subtitle:"Launch strategy & creatives", description:"Strategy, social ads and packaging design delivering strong retail uptake.", tags:["Strategy","Ads","Packaging"] },
{ id:3, title:"Operational Toolkit for MobiHealth", subtitle:"Process design & templates", description:"Onboarding templates cut setup from 10 to 3 days.", tags:["Operations","UX","Templates"] }
]
export default function Projects(){
return (
<section id="projects" className="mt-16">
<h3 className="text-2xl font-bold">Selected Projects</h3>
<div className="mt-6 grid md:grid-cols-3 gap-6">
{projects.map(p => (
<article key={p.id} className="bg-white rounded-xl shadow-sm p-5">
<div className="h-40 bg-gray-100 rounded-md flex items-center justify-center text-gray-400">Image placeholder</div>
<h4 className="mt-4 font-semibold">{p.title}</h4>
<div className="text-sm text-gray-500">{p.subtitle}</div>
<p className="mt-3 text-gray-600 text-sm">{p.description}</p>
<div className="mt-4 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="text-xs px-2 py-1 bg-indigo-50 rounded-full">{t}</span>)}</div>
<a href="#" className="mt-4 inline-block text-sm text-indigo-600">View case study →</a>
</article>
))}
</div>
</section>
)
}