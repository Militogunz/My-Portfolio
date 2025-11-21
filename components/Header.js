export default function Header() {
return (
<header className="bg-white shadow-sm">
<div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
<div>
<h1 className="text-xl font-semibold">Ansambom Denning Smith</h1>
<p className="text-sm text-gray-500">Business Design & Growth</p>
</div>
<nav className="hidden md:flex gap-6 text-sm">
<a href="#home" className="hover:underline">Home</a>
<a href="#about" className="hover:underline">About</a>
<a href="#skills" className="hover:underline">Skills</a>
<a href="#projects" className="hover:underline">Projects</a>
<a href="#pricing" className="hover:underline">Pricing</a>
<a href="#contact" className="px-4 py-2 rounded-md border border-gray-200">Contact</a>
</nav>
</div>
</header>
)
}