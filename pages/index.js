import Head from 'next/head'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Pricing from '../components/Pricing'
import Contact from '../components/Contact'


export default function Home() {
return (
<Layout>
<Head>
<title>Ansambom Denning Smith — Business Portfolio</title>
<meta name="description" content="Business design, branding and growth — Ansambom Denning Smith" />
</Head>


<main className="max-w-6xl mx-auto px-6 py-12">
<Hero />
<About />
<Skills />
<Projects />
<Pricing />
<Contact />
</main>
</Layout>
)
}