export default function Footer() {
  return (
    <footer className="bg-navy text-white text-center py-6 mt-10">
      <p className="text-teal font-semibold tracking-wide">
        © {new Date().getFullYear()} EventifyPass — All Rights Reserved
      </p>
    </footer>
  );
}
