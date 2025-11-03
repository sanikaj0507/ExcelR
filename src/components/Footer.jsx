export default function Footer() {
  return (
    <footer className="bg-gray-900 text-center py-6 border-t border-gray-700">
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} <span className="text-teal-400">Sanika Jadhav</span>. All rights reserved.
      </p>
    </footer>
  );
}
