// Gère les deux formes : 'Paye' (DB) et 'Payé' (affichage)
const CONFIG = {
  'Payé':      { label: 'Payé',      cls: 'bg-pfs-green-tint text-[#2f6b1f] border border-[#b9e0aa]' },
  'Paye':      { label: 'Payé',      cls: 'bg-pfs-green-tint text-[#2f6b1f] border border-[#b9e0aa]' },
  'En cours':  { label: 'En cours',  cls: 'bg-amber-50 text-amber-800 border border-amber-300' },
  'En retard': { label: 'En retard', cls: 'bg-red-100 text-red-800 border border-red-300' },
  'Actif':     { label: 'Actif',     cls: 'bg-pfs-green-tint text-[#2f6b1f] border border-[#b9e0aa]' },
  'Prospect':  { label: 'Prospect',  cls: 'bg-pfs-blue-tint text-pfs-blue border border-[#b9d6ec]' },
  'Dormant':   { label: 'Dormant',   cls: 'bg-red-100 text-red-800 border border-red-300' },
}

export default function StatutBadge({ statut }) {
  const { label, cls } = CONFIG[statut] || { label: statut, cls: 'bg-gray-100 text-gray-700 border border-gray-300' }
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${cls}`}>
      {label}
    </span>
  )
}
