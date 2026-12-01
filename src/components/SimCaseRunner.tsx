import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { AulaFormat, SimCase, SimMetrics, SimMode, SimOption } from '../types/portal';
import { PanelDissolve } from './PageTransition';

interface SimCaseRunnerProps {
  simCase: SimCase;
  mode: SimMode;
  aulaFormat?: AulaFormat;
  accessLabel?: string;
  onBackToCatalog?: () => void;
}

function clampMetric(value: number): number {
  return Math.max(15, Math.min(98, value));
}

export function SimCaseRunner({
  simCase,
  mode,
  aulaFormat = 'coppie',
  accessLabel,
  onBackToCatalog,
}: SimCaseRunnerProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, SimOption>>({});
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  useEffect(() => {
    setSelectedOptions({});
    setExportNotice(null);
  }, [simCase.id]);

  const step1Selection = selectedOptions['node-1'];
  const step2Selection = selectedOptions['node-2'];
  const isCompleted = Boolean(step1Selection && step2Selection);

  const activeNodeIndex = !step1Selection ? 0 : !step2Selection ? 1 : 1;
  const activeNode = simCase.nodes[activeNodeIndex];

  const currentMetrics: SimMetrics = useMemo(() => {
    const picks = [step1Selection, step2Selection].filter(Boolean) as SimOption[];
    return picks.reduce<SimMetrics>(
      (acc, pick) => ({
        alignment: clampMetric(acc.alignment + pick.deltas.alignment),
        windowAdherence: clampMetric(acc.windowAdherence + pick.deltas.windowAdherence),
        patientClarity: clampMetric(acc.patientClarity + pick.deltas.patientClarity),
        riskControl: clampMetric(acc.riskControl + pick.deltas.riskControl),
      }),
      simCase.initialMetrics
    );
  }, [step1Selection, step2Selection, simCase.initialMetrics]);

  const handleSelectOption = (nodeId: string, option: SimOption) => {
    setExportNotice(null);
    setSelectedOptions((prev) => ({
      ...prev,
      [nodeId]: option,
    }));
  };

  const handleReset = () => {
    setSelectedOptions({});
    setExportNotice(null);
  };

  const handleDownloadReport = () => {
    const lines = [
      `2getSIM — REPORT DEL CASO COMPLETATO`,
      `Codice caso: ${simCase.code}`,
      `Area: ${simCase.specialty} (${simCase.pairLabel})`,
      `Titolo: ${simCase.title}`,
      `Modalità: ${
        mode === 'aula'
          ? `Aula / Evento live (${
              aulaFormat === 'singolo'
                ? 'Singolo con aiuti'
                : aulaFormat === 'coppie'
                  ? `A Coppie (${simCase.pairLabel})`
                  : 'A Squadra (tavolo multidisciplinare)'
            })`
          : `Online Solo Utente (autonomo senza aiuti)${accessLabel ? ` · ${accessLabel}` : ''}`
      }`,
      ``,
      `PARAMETRI FINALI:`,
      `- Allineamento ${simCase.pairLabel}: ${currentMetrics.alignment}/100`,
      `- Aderenza finestra terapeutica: ${currentMetrics.windowAdherence}/100`,
      `- Chiarezza percorso clinico: ${currentMetrics.patientClarity}/100`,
      `- Controllo profilo di rischio: ${currentMetrics.riskControl}/100`,
      ``,
      `TRACCIAMENTO DECISIONI:`,
      step1Selection
        ? `1) Scelta ${step1Selection.code}: ${step1Selection.reportNote}`
        : '1) Non completata',
      step2Selection
        ? `2) Scelta ${step2Selection.code}: ${step2Selection.reportNote}`
        : '2) Non completata',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `report-2getSIM-${simCase.code.toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice('Sintesi del Report scaricata (.txt).');
  };

  const showAulaHints = mode === 'aula' && aulaFormat === 'singolo';

  const metricRows = [
    {
      label: `Allineamento ${simCase.pairLabel}`,
      value: currentMetrics.alignment,
      base: simCase.initialMetrics.alignment,
    },
    {
      label: 'Aderenza finestra terapeutica',
      value: currentMetrics.windowAdherence,
      base: simCase.initialMetrics.windowAdherence,
    },
    {
      label: 'Chiarezza percorso clinico',
      value: currentMetrics.patientClarity,
      base: simCase.initialMetrics.patientClarity,
    },
    {
      label: 'Controllo profilo di rischio',
      value: currentMetrics.riskControl,
      base: simCase.initialMetrics.riskControl,
    },
  ];

  const overallAverage = Math.round(
    (currentMetrics.alignment +
      currentMetrics.windowAdherence +
      currentMetrics.patientClarity +
      currentMetrics.riskControl) /
      4
  );

  return (
    <div className="border-2 border-[#09090B] bg-white p-6 sm:p-8">
      {/* Optional Top Back-to-Catalog Bar */}
      {onBackToCatalog && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-4">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09090B] underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>Torna al catalogo casi clinici</span>
          </button>
          {accessLabel && (
            <span className="font-metrics text-xs font-semibold text-[#DC2626]">
              {accessLabel}
            </span>
          )}
        </div>
      )}

      {/* Case Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
            <span className="font-metrics font-semibold text-[#DC2626]">{simCase.code}</span>
            <span aria-hidden="true">·</span>
            <span>{simCase.specialty}</span>
            <span aria-hidden="true">·</span>
            <span>Coppia al tavolo: {simCase.pairLabel}</span>
          </div>
          <h3 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#09090B]">
            {simCase.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#52525B]">{simCase.patientSummary}</p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#09090B] px-3 py-1.5 text-xs font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4F4F5]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Riavvia caso</span>
        </button>
      </div>

      {/* Live Clinical Parameters Strip */}
      <div className="mt-5 grid grid-cols-2 gap-4 border-b border-[#E4E4E7] pb-5 sm:grid-cols-4">
        {metricRows.map((item) => {
          const delta = item.value - item.base;
          return (
            <div key={item.label}>
              <div className="flex items-baseline justify-between gap-1">
                <span className="font-metrics text-xl font-semibold text-[#09090B]">
                  {item.value}
                </span>
                {delta !== 0 && (
                  <span
                    className={`font-metrics text-xs font-semibold ${
                      delta > 0 ? 'text-[#09090B]' : 'text-[#DC2626]'
                    }`}
                  >
                    {delta > 0 ? `+${delta}` : delta}
                  </span>
                )}
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-[#E4E4E7]">
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: item.value < 50 ? '#DC2626' : '#09090B',
                  }}
                />
              </div>
              <div className="mt-1.5 text-[11px] leading-snug text-[#52525B]">{item.label}</div>
            </div>
          );
        })}
      </div>

      {/* Simulation Stepper or Final Report */}
      <AnimatePresence mode="wait" initial={false}>
        {!isCompleted ? (
          <PanelDissolve key={`${simCase.id}-${activeNode.id}`} className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#09090B]">{activeNode.title}</span>
            <span className="font-metrics text-[#52525B]">
              Snodo {activeNode.stepNumber} di {simCase.nodes.length}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
            {activeNode.clinicalContext}
          </p>

          {showAulaHints && (
            <div className="mt-4 flex items-start gap-2.5 border border-[#09090B] bg-[#F4F4F5] px-3.5 py-2.5 text-xs text-[#09090B]">
              <SlidersHorizontal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]" />
              <span>{activeNode.aulaGuidance}</span>
            </div>
          )}

          <p className="mt-5 text-sm font-bold text-[#09090B]">{activeNode.question}</p>

          <div className="mt-3 space-y-2.5">
            {activeNode.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectOption(activeNode.id, option)}
                className="group flex w-full items-start gap-3.5 rounded-[4px] border border-[#E4E4E7] bg-white p-4 text-left transition-colors hover:border-[#09090B] hover:bg-[#F4F4F5]"
              >
                <span className="font-metrics mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] border-2 border-[#09090B] text-xs font-bold text-[#09090B] transition-colors group-hover:border-[#DC2626] group-hover:bg-[#DC2626] group-hover:text-white">
                  {option.code}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold leading-snug text-[#09090B]">
                    {option.label}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    {option.rationale}
                  </div>
                  {showAulaHints && (
                    <div className="mt-2 text-[11px] font-semibold text-[#DC2626]">
                      Aiuto aula: {option.aulaHint}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
          </PanelDissolve>
        ) : (
          /* Report Finale del Caso Completato */
          <PanelDissolve key={`${simCase.id}-report`} className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#09090B] bg-[#09090B] px-5 py-4 text-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="h-4 w-4 text-[#DC2626]" />
                <span>
                  Report del caso completato ·{' '}
                  {mode === 'aula' ? 'Sessione Aula' : 'Solo Utente autonomo'}
                </span>
              </div>
              <div className="font-display mt-1 text-2xl font-bold">
                Indice di allineamento clinico:{' '}
                <span className="font-metrics">{overallAverage}/100</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#DC2626] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-colors hover:bg-[#B91C1C]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Esporta Report</span>
            </button>
          </div>

          {exportNotice && (
            <p className="text-xs font-semibold text-[#09090B]" role="status">
              {exportNotice}
            </p>
          )}

          <div className="space-y-3">
            {[step1Selection, step2Selection].map((choice, idx) => {
              if (!choice) return null;
              const isCritical = choice.outcomeTag === 'critico';
              return (
                <div key={choice.id} className="border border-[#E4E4E7] bg-[#F4F4F5] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#09090B]">
                      Snodo {idx + 1} · Opzione {choice.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCritical ? 'text-[#DC2626]' : 'text-[#09090B]'
                      }`}
                    >
                      {isCritical ? (
                        <ShieldAlert className="h-3.5 w-3.5" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {choice.outcomeTag === 'ottimale'
                          ? 'Allineamento ottimale'
                          : choice.outcomeTag === 'parziale'
                            ? 'Allineamento parziale'
                            : 'Criticità rilevata'}
                      </span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                    {choice.reportNote}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E7] pt-4 text-xs">
            <span className="text-[#52525B]">
              {mode === 'aula'
                ? `Assetto aula: ${
                    aulaFormat === 'squadra'
                      ? 'A Squadra (tavolo multidisciplinare)'
                      : aulaFormat === 'coppie'
                        ? `A Coppie (${simCase.pairLabel})`
                        : 'Singolo con aiuti'
                  }`
                : 'Rilasciato in modalità autonoma senza aiuti di regia'}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {onBackToCatalog && (
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="font-bold text-[#09090B] underline-offset-4 hover:underline"
                >
                  Scegli un altro caso
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="font-bold text-[#DC2626] underline-offset-4 hover:underline"
              >
                Prova scelte alternative
              </button>
            </div>
          </div>
          </PanelDissolve>
        )}
      </AnimatePresence>
    </div>
  );
}
