import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
export default function Hero() {
return (
<section id="home" className="grid md:grid-cols-2 gap-8 items-center">
<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
<p className="text-indigo-600 font-medium">Business Portfolio</p>
<h2 className="mt-4 text-3xl md:text-4xl font-extrabold">I’m Ansambom Denning Smith — I help businesses grow with strategy, brand and web.</h2>
<p className="mt-4 text-gray-600 leading-relaxed">I combine design thinking and practical growth tactics to deliver high‑impact brand experiences and measurable business results.</p>


<div className="mt-6 flex gap-4">
<a href="#projects" className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-md shadow-sm">See Projects <ArrowRight size={16} /></a>
<a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 border rounded-md">Contact Me</a>
</div>


<div className="mt-6 text-sm text-gray-500"><strong>Available for:</strong> Brand strategy, web builds, campaign creative, ops tooling</div>
</motion.div>


<motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="bg-white p-6 rounded-2xl shadow-md">
<h3 className="text-lg font-semibold">Quick snapshot</h3>
<ul className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-700">
<li><strong>Clients:</strong><div className="text-gray-500">SMEs, startups, retailers</div></li>
<li><strong>Delivery:</strong><div className="text-gray-500">Remote / onsite</div></li>
<li><strong>Languages:</strong><div className="text-gray-500">English, French (basic)</div></li>
<li><strong>Estimate:</strong><div className="text-gray-500">2–8 weeks</div></li>
</ul>
</motion.div>
</section>
)
}