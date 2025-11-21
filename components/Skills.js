export default function Skills() {
const skills = ["Brand Strategy","UX / Web Design","Campaign Creative","Growth & Ads","Process Design","Product Positioning","Content Strategy","Client Reporting"]
return (
<section id="skills" className="mt-16">
<h3 className="text-2xl font-bold">Skills</h3>
<div className="mt-4 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
{skills.map(s => <div key={s} className="bg-white p-4 rounded-lg shadow-sm text-sm">{s}</div>)}
</div>
</section>
)
}
