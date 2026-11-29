import { useEffect, useState, useCallback } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import api from '../services/api'
import KpiCard from '../components/KpiCard'
import Panel from '../components/Panel'
import BarList from '../components/BarList'
import DataTable from '../components/DataTable'
import { PFS } from '../theme/couleurs'

const MOIS_LABELS = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']
const fmt = (n) => Number(n).toLocaleString('fr-FR') + ' F'

export default function Forecast() {
  const [annee, setAnnee]     = useState(new Date().getFullYear())
  const [data, setData]       = useState([])
  const [parVendeur, setParVendeur] = useState([])
  const [quarterly, setQuarterly]   = useState([])
  const [projectionAnnuelle, setProjectionAnnuelle] = useState(0)
  const [contractualiseAnnuel, setContractualiseAnnuel] = useState(0)
  const [editing, setEditing] = useState({})
  const [saving, setSaving]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  const load = useCallback(() => {
    setLoading(true)
    api.get('/api/forecast', { params: { annee } })
      .then(r => {
        setData(r.data.months || [])
        setParVendeur(r.data.par_vendeur || [])
        setQuarterly(r.data.quarterly || [])
        setProjectionAnnuelle(r.data.projection_annuelle || 0)
        setContractualiseAnnuel(r.data.contractualise_annuel || 0)
        const init = {}
        r.data.months.forEach(m => { init[m.mois] = String(m.objectif || '') })
        setEditing(init)
      })
      .catch(() => setError('Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [annee])

  useEffect(() => { load() }, [load])

  const save = async (mois) => {
    const val = Number(editing[mois])
    if (isNaN(val) || val < 0) return
    setSaving(mois)
    try {
      await api.post('/api/forecast', { annee, mois, objectif_montant: val })
      setData(prev => prev.map(m => m.mois === mois ? { ...m, objectif: val } : m))
    } catch {
      setError('Erreur lors de la sauvegarde')
    } finally {
      setSaving(null)
    }
  }

  const chartData = data.map(m => ({
    name: MOIS_LABELS[m.mois - 1],
    Objectif: m.objectif,
    Réalisé:  m.realise,
    Contractualisé: m.contractualise,
  }))

  const totalObj = data.reduce((s, m) => s + m.objectif, 0)
  const totalReal = data.reduce((s, m) => s + m.realise, 0)
  const avancement = totalObj > 0 ? Math.round(totalReal / totalObj * 100) : null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-gray-900">Prévisions</h2>
          <p className="text-sm text-gray-500 mt-0.5">Objectifs mensuels et projection annuelle</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Année</label>
          <select className="input w-auto" value={annee} onChange={e => setAnnee(+e.target.value)}>
            {[2024, 2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">{error}</div>}

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <KpiCard title="Objectif annuel" value={fmt(totalObj)} sub="saisi manuellement" color={PFS.blue} />
        <KpiCard title="CA contractualisé" value={fmt(contractualiseAnnuel)} sub="engagé via les contrats récurrents" color={PFS.slate} />
        <KpiCard title="Réalisé" value={fmt(totalReal)} color={PFS.blue} />
        <KpiCard
          title="Avancement"
          value={avancement != null ? `${avancement}%` : '-'}
          sub="vs objectif manuel"
          color={avancement == null ? PFS.slateLight : avancement >= 100 ? PFS.blue : avancement >= 70 ? '#F9A825' : '#CC0000'}
        />
        <KpiCard title="Projection fin d'année" value={fmt(projectionAnnuelle)} sub="CA YTD ÷ mois écoulés × 12" color={PFS.blueDark} />
      </div>

      {!loading && data.length > 0 && (
        <Panel title="Objectif vs Réalisé par mois">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={v => (v / 1000).toFixed(0) + 'k'} />
              <Tooltip formatter={v => Number(v).toLocaleString('fr-FR') + ' F'} />
              <Legend />
              <Bar dataKey="Objectif" fill={PFS.slateLight} radius={[3,3,0,0]} />
              <Bar dataKey="Contractualisé" fill={PFS.blue} radius={[3,3,0,0]} />
              <Bar dataKey="Réalisé"  fill={PFS.green} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Panel>
      )}

      {!loading && parVendeur.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Panel title="Projection par commercial" sub="projection vs objectif annuel">
            <DataTable
              headers={['Commercial', 'Réalisé YTD', 'Projection', 'Objectif', 'Écart']}
              rows={parVendeur.map((p) => [
                p.nom, fmt(p.ca_ytd), fmt(p.forecast), fmt(p.objectif),
                { v: (p.ecart >= 0 ? '+' : '') + fmt(p.ecart), c: p.ecart >= 0 ? '#1B5E20' : '#CC0000' },
              ])}
              align={['left', 'right', 'right', 'right', 'right']}
            />
          </Panel>
          <Panel title="Projection trimestrielle" sub="réalisé par trimestre">
            <BarList items={quarterly.map((q) => ({ label: q.trimestre, val: q.valeur, disp: fmt(q.valeur) }))} labelWidth="100px" />
          </Panel>
        </div>
      )}

      <Panel title="Saisie des objectifs mensuels">
        <div className="overflow-x-auto -m-1">
          <table className="w-full text-left border-collapse p-1">
            <thead>
              <tr>
                {['Mois','Objectif (F)','Contractualisé (F)','Réalisé (F)','Avancement','Sauvegarder'].map(h => (
                  <th key={h} className="table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map(m => {
                const pct = m.objectif > 0 ? Math.round(m.realise / m.objectif * 100) : null
                return (
                  <tr key={m.mois} className="hover:bg-gray-50">
                    <td className="table-cell font-medium">{MOIS_LABELS[m.mois - 1]}</td>
                    <td className="table-cell">
                      <input
                        type="number" min="0" className="input w-36 py-1 text-sm"
                        value={editing[m.mois] ?? ''}
                        onChange={e => setEditing(prev => ({ ...prev, [m.mois]: e.target.value }))}
                        onBlur={() => save(m.mois)}
                        onKeyDown={e => e.key === 'Enter' && save(m.mois)}
                      />
                    </td>
                    <td className="table-cell text-right text-sm text-gray-500">{fmt(m.contractualise)}</td>
                    <td className="table-cell text-right font-medium text-blue-700">{fmt(m.realise)}</td>
                    <td className="table-cell">
                      {pct != null ? (
                        <div className="flex items-center gap-2">
                          <div className="bar-row-track flex-1 min-w-[60px]">
                            <div
                              className={`h-2 rounded-full ${pct >= 100 ? 'bg-green-500' : pct >= 70 ? 'bg-yellow-400' : 'bg-red-400'}`}
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold w-10 text-right">{pct}%</span>
                        </div>
                      ) : <span className="text-xs text-gray-400">-</span>}
                    </td>
                    <td className="table-cell">
                      <button
                        onClick={() => save(m.mois)} disabled={saving === m.mois}
                        className="text-xs btn-primary py-1 px-3"
                      >
                        {saving === m.mois ? '...' : 'OK'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
