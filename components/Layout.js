import Header from './Header'
export default function Layout({ children }) {
return (
<div className="min-h-screen antialiased">
<Header />
{children}
<footer className="mt-16 text-center text-sm text-gray-500 pb-12">© {new Date().getFullYear()} Ansambom Denning Smith</footer>
</div>
)
}