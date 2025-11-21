export default function Contact() {
    return (
        <section id="contact" className="mt-16 pb-12">
            <h3 className="text-2xl font-bold">Contact</h3>
            <div className="mt-4 grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <p className="text-gray-700"><strong>Ready to start?</strong></p>
                    <p className="text-gray-900" ></p></div>
                <div className="mt-6 space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-3"><svg className="w-5 h-5" /><div>denningsmith5@gmail.com</div></div>
                    <div className="flex items-center gap-3"><svg className="w-5 h-5" /><div>+237 673 359 909</div></div>
                </div>
            </div>


            <form className="bg-white p-6 rounded-xl shadow-sm">
                <label className="block text-sm font-medium">Name</label>
                <input className="mt-1 w-full border rounded-md p-2 text-sm" placeholder="Ansambom Denning Smith" />
                <label className="block text-sm font-medium mt-3">Email</label>
                <input className="mt-1 w-full border rounded-md p-2 text-sm" placeholder="Denning Neurobyte" />
                <label className="block text-sm font-medium mt-3">Project brief</label>
                <textarea className="mt-1 w-full border rounded-md p-2 text-sm" rows={4} placeholder="Short description and timeline" />
                <div className="mt-4"><button type="button" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md">Send message</button></div>
            </form>

        </section>
    )
}