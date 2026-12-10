-- Deuxieme phrase de la designation des lignes de devis, de facture et de bon de livraison (retour client du 10/12/2026).
-- Texte libre facultatif, affiche a la ligne suivante sous la designation : designation en bleu, 2e phrase en vert
-- (ecran et PDF). NULL = pas de 2e phrase (documents existants inchanges). Copiee devis -> facture -> BL par le serveur.
ALTER TABLE devis_ligne ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE facture_vente_ligne ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE bon_livraison_ligne ADD COLUMN IF NOT EXISTS description TEXT;
