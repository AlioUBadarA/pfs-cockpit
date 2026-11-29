const CONFIG = {
  rizier:     { label: 'Rizier',     cls: 'bg-pfs-green-tint text-[#2f6b1f] border border-[#b9e0aa]' },
  directeur:  { label: 'Directeur',  cls: 'bg-pfs-blue-dark text-white border border-pfs-blue-dark' },
  manager:    { label: 'Manager',    cls: 'bg-pfs-blue-tint text-pfs-blue border border-[#b9d6ec]' },
  vendeur:    { label: 'Commercial', cls: 'bg-gray-100 text-gray-700 border border-gray-300' },
  superadmin: { label: 'Super-admin','cls': 'bg-red-100 text-red-800 border border-red-300' },
  support:    { label: 'Support',    cls: 'bg-pfs-blue-tint text-pfs-blue-dark border border-[#b9d6ec]' },
  comptable:  { label: 'Comptable',  cls: 'bg-pfs-blue-line text-pfs-blue-ink border border-[#b9d6ec]' },
}

export default function RoleBadge({ role }) {
  const { label, cls } = CONFIG[role] || { label: role, cls: 'bg-gray-100 text-gray-600 border border-gray-200' }
  return (
    <span className={`inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide ${cls}`}>
      {label}
    </span>
  )
}
