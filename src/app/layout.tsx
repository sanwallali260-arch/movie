import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Movie Recommendation System",
  description: "AI-powered movie recommendation system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-blue-700 text-white p-4">
          <nav className="max-w-6xl mx-auto flex justify-between">
            <h1 className="text-xl font-bold">🎬 Movie Recommender</h1>
            <div className="space-x-6">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/movies">Movies</Link>
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <footer className="bg-blue-700 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Movie Recommender
        </footer>
      </body>
    </html>
  );
}
