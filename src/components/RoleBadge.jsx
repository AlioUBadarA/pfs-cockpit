const CONFIG = {
  rizier:     { label: 'Rizier',     cls: 'bg-[#eef8ea] text-[#2f6b1f] border border-[#b9e0aa]' },
  directeur:  { label: 'Directeur',  cls: 'bg-[#0f4c81] text-white border border-[#0f4c81]' },
  manager:    { label: 'Manager',    cls: 'bg-[#eaf3fb] text-[#1b75bc] border border-[#b9d6ec]' },
  vendeur:    { label: 'Commercial', cls: 'bg-gray-100 text-gray-700 border border-gray-300' },
  superadmin: { label: 'Super-admin','cls': 'bg-red-100 text-red-800 border border-red-300' },
  support:    { label: 'Support',    cls: 'bg-[#eaf3fb] text-[#0f4c81] border border-[#b9d6ec]' },
  comptable:  { label: 'Comptable',  cls: 'bg-[#d9e6f1] text-[#0b2a47] border border-[#b9d6ec]' },
}

export default function RoleBadge({ role }) {
  const { label, cls } = CONFIG[role] || { label: role, cls: 'bg-gray-100 text-gray-600 border border-gray-200' }
  return (
    <span className={`inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide ${cls}`}>
      {label}
    </span>
  )
}
