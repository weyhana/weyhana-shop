export type Product = {
  id_produit: number;
  nom: string;
  prix: number;
  stock: number;
  image_url: string | null;
  description: string | null;
  categorie: string | null;
};

export type CartItem = {
  id: number;
  nom: string;
  prix: number;
  image: string | null;
  categorie: string | null;
  qty: number;
  stock: number;
};

export type Etape = { Statut: string; Commentaire: string | null; DateEtape: string };

export type Suivi = {
  numeroSuivi: string;
  statut: string;
  datePrevue: string | null;
  dateCommande: string;
  total: string | number;
  etapes: Etape[];
  lignes: { Produit: string; Quantite: number; PrixUnitaire: string | number }[];
};
