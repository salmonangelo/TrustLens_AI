import { BadgeCheck, Lock, Link as LinkIcon, Clock } from 'lucide-react'
import AnimatedSection from '../../animations/AnimatedSection'
import HashField from '../ui/HashField'
import JsonBlock from '../ui/JsonBlock'
import GlassPanel from '../ui/GlassPanel'
import { CyberButton } from '../ui/CyberButton'
import { formatPercent } from '../../utils/format'

export default function ManifestSummary({ manifest }) {
  const content = manifest.manifest?.content || {}
  
  return (
    <AnimatedSection className="mt-8 space-y-6">
      {/* Provenance Metadata */}
      <GlassPanel className="border border-cyan-500/20 p-6">
        <div className="flex items-start gap-3">
          <Lock className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-cyan-300">Tamper-Evident Provenance</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              <p>
                <span className="text-slate-400">Created:</span>{' '}
                <span className="font-mono text-sm text-slate-200">{manifest.created_at}</span>
              </p>
              {content.analysis_confidence && (
                <p>
                  <span className="text-slate-400">Analysis Confidence:</span>{' '}
                  <span className="font-mono text-emerald-400">
                    {formatPercent(content.analysis_confidence)}
                  </span>
                </p>
              )}
              {content.risk_level && (
                <p>
                  <span className="text-slate-400">Risk Level:</span>{' '}
                  <span className={`font-mono capitalize ${
                    content.risk_level === 'low' ? 'text-emerald-400' :
                    content.risk_level === 'medium' ? 'text-amber-400' :
                    'text-red-400'
                  }`}>
                    {content.risk_level}
                  </span>
                </p>
              )}
              {content.frames_analyzed && (
                <p>
                  <span className="text-slate-400">Frames Analyzed:</span>{' '}
                  <span className="font-mono text-blue-400">{content.frames_analyzed}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </GlassPanel>

      {/* Hash Information */}
      <GlassPanel className="border border-emerald-500/20 p-6">
        <div className="flex items-start gap-3 mb-4">
          <LinkIcon className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <h3 className="font-semibold text-emerald-300">Hash Chain</h3>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-slate-400">
            Any modification to this manifest will change the hash, making tampering immediately detectable.
          </p>
          <div className="space-y-2">
            <div className="bg-slate-900/50 rounded p-3 border border-slate-700/50">
              <p className="text-slate-500 text-xs mb-1">Content Hash (payload)</p>
              <p className="font-mono text-emerald-400 break-all text-xs leading-relaxed">
                {manifest.content_hash}
              </p>
            </div>
            <div className="bg-slate-900/50 rounded p-3 border border-slate-700/50">
              <p className="text-slate-500 text-xs mb-1">Manifest Hash (structure)</p>
              <p className="font-mono text-cyan-400 break-all text-xs leading-relaxed">
                {manifest.manifest_hash}
              </p>
            </div>
            {manifest.chain_link && (
              <div className="bg-slate-900/50 rounded p-3 border border-slate-700/50">
                <p className="text-slate-500 text-xs mb-1">Chain Link (previous manifest)</p>
                <p className="font-mono text-amber-400 break-all text-xs leading-relaxed">
                  {manifest.chain_link}
                </p>
              </div>
            )}
          </div>
        </div>
      </GlassPanel>

      {/* Signature and Details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <HashField 
          label="Manifest ID" 
          value={manifest.manifest_id} 
          valueClassName="text-cyan-300" 
        />
        <HashField
          label="Simulated Signature"
          value={manifest.signature_simulated}
          valueClassName="text-amber-400/90"
        />
      </div>

      {/* Full Manifest JSON */}
      <GlassPanel className="p-6 border border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Complete Manifest JSON</h3>
        <JsonBlock data={manifest.manifest} />
      </GlassPanel>

      {/* Disclaimer */}
      {manifest.tamper_notes && (
        <p className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-xs text-blue-200/80">
          {manifest.tamper_notes}
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-4">
        <CyberButton to="/verify" className="inline-flex">
          <BadgeCheck className="h-4 w-4" />
          Verify This Manifest
        </CyberButton>
        <CyberButton to="/scan" variant="secondary" className="inline-flex">
          New Scan
        </CyberButton>
      </div>
    </AnimatedSection>
  )
}
