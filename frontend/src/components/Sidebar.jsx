export default function Sidebar() {
  return (
    <div className="w-56 bg-black text-white p-5">
      <h1 className="text-2xl font-bold text-green-500 mb-6">Spotify</h1>
      <ul className="space-y-3 text-sm">
        <li className="hover:text-green-500 cursor-pointer">Home</li>
        <li className="hover:text-green-500 cursor-pointer">Search</li>
        <li className="hover:text-green-500 cursor-pointer">Your Library</li>
      </ul>
    </div>
  )
}
