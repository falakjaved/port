export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">Projects</h2>
      <ul className="grid md:grid-cols-2 gap-6">
        <li className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="font-bold text-lg">Clean Setup</h4>
          <p className="text-gray-600">A minimal Next.js + Tailwind starter project.</p>
        </li>
        <li className="p-6 border rounded-xl shadow-sm hover:shadow-md transition">
          <h4 className="font-bold text-lg">Portfolio Website</h4>
          <p className="text-gray-600">This personal portfolio you are viewing now!</p>
        </li>
      </ul>
    </div>
  );
}
