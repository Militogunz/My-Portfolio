const pricing = [
{ id:'starter', name:'Starter', price:'$750', period:'one‑time', bullets:['Consultation & scoping','Basic branding or landing page','1 revision'] },
{ id:'growth', name:'Growth', price:'$2,500', period:'one‑time', bullets:['Full brand identity','Multi‑page website (up to 6 pages)','2 months basic support'] },
{ id:'premium', name:'Premium', price:'$6,500', period:'one‑time', bullets:['Strategy, branding & web','Campaign plan + creatives','3 months priority support'] }
]
export default function Pricing(){
return (
<section id="pricing" className="mt-16">
<h3 className="text-2xl font-bold">Pricing</h3>
<p className="mt-2 text-sm text-gray-600">Simple, transparent packages — custom quotes available.</p>
<div className="mt-6 grid md:grid-cols-3 gap-6">
{pricing.map(p => (
<div key={p.id} className="bg-white rounded-xl p-6 shadow-sm">
<div className="flex items-baseline gap-3"><div className="text-3xl font-extrabold">{p.price}</div><div className="text-sm text-gray-500">{p.period}</div></div>
<div className="mt-3 font-semibold">{p.name}</div>
<ul className="mt-3 text-sm text-gray-600 space-y-2">{p.bullets.map(b => <li key={b}>• {b}</li>)}</ul>
<div className="mt-6"><a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border">Choose</a></div>
</div>
))}
</div>
</section>
)
}