"use client";

// Designation d'une ligne de devis / facture / BL en deux phrases (retour client du 10/12/2026) :
// la designation en bleu, puis la 2e phrase a la ligne suivante, en vert. Sans 2e phrase, la designation
// garde son aspect habituel (aucun changement sur les documents existants).
export const COULEUR_DESIGNATION = "#1F5FBF";
export const COULEUR_DESCRIPTION = "#1E7B3A";

export default function DesignationLigne({ ligne }) {
  if (!ligne.description) return <>{ligne.designation}</>;
  return (
    <>
      <div style={{ color: COULEUR_DESIGNATION }}>{ligne.designation}</div>
      <div style={{ color: COULEUR_DESCRIPTION, fontStyle: "italic", fontSize: 12, marginTop: 2 }}>{ligne.description}</div>
    </>
  );
}

// Champ de saisie de la 2e phrase (sous le champ designation d'une ligne en edition).
export function ChampDescriptionLigne({ valeur, onChange, placeholder, style }) {
  return (
    <input
      type="text"
      maxLength={500}
      value={valeur || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ ...style, marginTop: 4, color: COULEUR_DESCRIPTION, borderColor: COULEUR_DESCRIPTION }}
    />
  );
}
