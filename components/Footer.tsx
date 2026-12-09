export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 px-6 py-10 text-center text-sm text-white/65">
      <p className="font-display tracking-widest"><span className="neon-text">WEYHANA</span> SHOP</p>
      <p className="mt-2">Livraison rapide · Paiement à la livraison · Service client réactif</p>
      <p className="mt-1">© {new Date().getFullYear()} Weyhana Shop</p>
    </footer>
  );
}
