import Link from "next/link";
export default function Navbar() {
    return (
      <nav className="flex items-center justify-between px-8 py-5 bg-white border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          PrintEase
        </h1>
  
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Services</a>
          <a href="#" className="hover:text-blue-600">Pricing</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </div>
  
        <div className="flex gap-3">
        <Link href="/login">
  <button className="border px-4 py-2 rounded-lg">
    Login
  </button>
</Link>
  
<Link href="/signup">
  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
    Sign Up
  </button>
</Link>
        </div>
      </nav>
    );
  }