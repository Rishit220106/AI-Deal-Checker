import { useState } from "react";
import {
  Info,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Lightbulb,
  ListChecks,
  FileWarning,
  BookOpen,
  Target,
} from "lucide-react";

// ----------------- Type Definitions -----------------
interface FeatureAnalysis {
  risk_score: number;
  observation: string;
  smart_clause_extracted: string;
  evidence: string;
}

interface Trigger {
  trigger: string;
  condition: string;
  evidence: string;
  potential_impact: string;
}

interface WhatIfScenario {
  scenario: string;
  predicted_outcome: string;
  suggested_mitigation: string;
}

interface NegotiationPlaybook {
  clause: string;
  negotiation_goal: string;
  fallback_option: string;
  priority: string;
}

interface AnalysisData {
  analysis_id: string;
  filename: string;
  overall_risk_score: number;
  status: string;
  clause_coverage_ratio: number;
  counterparty_trust_index: number;
  predicted_dispute_probability_pct: number;
  risk_monster_summary?: string;
  featurewise_analysis: Record<string, FeatureAnalysis>;
  missing_clauses: string[];
  triggers: Trigger[];
  what_if_scenarios: WhatIfScenario[];
  suggestions: string[];
  negotiation_playbook: NegotiationPlaybook[];
}

// ----------------- Props -----------------
interface RightPanelProps {
  issues: string[];
  analysis: AnalysisData | null; // accept null
}

// ----------------- Component -----------------
export function RightPanel({ issues, analysis }: RightPanelProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [simulationModal, setSimulationModal] = useState<null | {
    scenario: string;
    outcome: string;
    mitigation: string;
  }>(null);
  const [expandedPlaybook, setExpandedPlaybook] = useState<number | null>(null);

  const toggle = (section: string) => setOpen(open === section ? null : section);

  // Fallback analysis data if null
  const analysisData: AnalysisData = analysis || {
    analysis_id: "TS-20251004-001",
    filename: "Gala_Corp_TermSheet_DRAFT.pdf",
    overall_risk_score: 66,
    status: "High Risk",
    clause_coverage_ratio: 0.95,
    counterparty_trust_index: 920,
    predicted_dispute_probability_pct: 8,
    risk_monster_summary:
      "The term sheet has standard terms but several subjective clauses—cumulative dividends, anti-dilution exceptions, and board discretion—pose a higher interpretation and legal risk. Missing clauses such as Governing Law, Termination Rights, and Confidentiality further increase potential disputes. Overall, High Risk.",
    featurewise_analysis: {
      "Offering Size & Issue Price": {
        risk_score: 15,
        observation:
          "Standard offering size, but 'up to $50M' is open-ended; potential investor interpretation risk.",
        smart_clause_extracted:
          "Offering Size: Up to $50,000,000; Issue Price: $10.00 per Share",
        evidence: "Section 3 of Term Sheet",
      },
      Commission: {
        risk_score: 10,
        observation:
          "6% commission is higher than average; requires disclosure to investors.",
        smart_clause_extracted: "Commission: 6%",
        evidence: "Section 4",
      },
      Capitalization: {
        risk_score: 12,
        observation:
          "Approximate capitalization may cause confusion between pre- and post-money valuation.",
        smart_clause_extracted: "Capitalization: Approximately $60,000,000",
        evidence: "Section 5",
      },
      Dividends: {
        risk_score: 18,
        observation:
          "Cumulative 5% dividends increase issuer liability; ensure funding and accrual clarity.",
        smart_clause_extracted:
          "Dividends: 5% per annum, cumulative, non-participating, quarterly",
        evidence: "Section 6",
      },
      "Anti-Dilution": {
        risk_score: 14,
        observation:
          "Weighted-average anti-dilution with exceptions; ambiguity may cause disputes in future rounds.",
        smart_clause_extracted:
          "Weighted-average anti-dilution protection with standard exceptions for employee issuances",
        evidence: "Section 7",
      },
      "Use of Proceeds": {
        risk_score: 12,
        observation:
          "Vague allocation; 'primarily used for corporate purposes' can lead to interpretation differences.",
        smart_clause_extracted:
          "Use of Proceeds: General corporate purposes and working capital",
        evidence: "Section 8",
      },
      "Closing Conditions": {
        risk_score: 10,
        observation:
          "'Satisfactory due diligence' is subjective; could delay closing.",
        smart_clause_extracted:
          "Completion of satisfactory due diligence, execution of definitive agreements, receipt of approvals",
        evidence: "Section 9",
      },
      "Additional Notes": {
        risk_score: 15,
        observation:
          "'Best efforts' obligations and board discretion clauses carry interpretation risk.",
        smart_clause_extracted:
          "Best efforts obligations; board discretion on approvals",
        evidence: "Section 10",
      },
    },
    missing_clauses: [
      "Board Rep", "Voting", "Tag-Along", "Drag-Along", "Info Rights", "Governing Law",
      "Lock-Up Periods",
      "Material Adverse Change (MAC) clause",
      "Representation and Warranties",
      "Investor Rights Agreement",
      "Dispute Resolution / Arbitration",
    ],
    triggers: [
      {
        trigger: "Dividend Payment Delays",
        condition: "Quarterly dividends not paid on time",
        evidence: "Dividend clause Section 6",
        potential_impact: "Breach of investor rights; financial penalty",
      },
      {
        trigger: "Anti-Dilution Issuances",
        condition:
          "New shares issued below Issue Price without weighted-average calculation",
        evidence: "Anti-Dilution Section 7",
        potential_impact: "Investor dilution; legal dispute",
      },
    ],
    what_if_scenarios: [
      {
        scenario: "Issuance of shares at $8 (below Issue Price)",
        predicted_outcome:
          "Triggers anti-dilution clause; investor rights may be exercised; potential for dispute resolution",
        suggested_mitigation:
          "Ensure weighted-average anti-dilution calculation and notify all stakeholders",
      },
      {
        scenario: "Company fails to obtain approvals before closing",
        predicted_outcome:
          "Closing delayed; risk of offer withdrawal by investors",
        suggested_mitigation:
          "Track all approvals and incorporate mandatory checklists in closing process",
      },
    ],
    suggestions: [
      "Add missing key clauses: Governing Law, Confidentiality, Indemnification, Termination Rights.",
      "Clarify dividend accrual and payment schedule.",
      "Specify exact use of proceeds to reduce interpretation risk.",
      "Ensure anti-dilution exceptions are clearly defined.",
      "Include explicit dispute resolution mechanism.",
    ],
    negotiation_playbook: [
      {
        clause: "Dividends",
        negotiation_goal:
          "Reduce cumulative dividend burden or change to non-cumulative",
        fallback_option: "Adjust quarterly dividend rate to 3-4%",
        priority: "High",
      },
      {
        clause: "Anti-Dilution",
        negotiation_goal: "Clarify exceptions and calculation method",
        fallback_option:
          "Include mandatory notification to investors for all issuances",
        priority: "High",
      },
      {
        clause: "Use of Proceeds",
        negotiation_goal: "Define specific allocations to limit misinterpretation",
        fallback_option: "Provide a detailed capital expenditure plan",
        priority: "Medium",
      },
      {
        clause: "Closing Conditions",
        negotiation_goal:
          "Add specific timelines for due diligence and approvals",
        fallback_option: "Include explicit closing date extensions",
        priority: "Medium",
      },
      {
        clause: "Additional Notes / Board Discretion",
        negotiation_goal: "Limit board discretion in critical approvals",
        fallback_option: "Require investor consent for key decisions",
        priority: "High",
      },
    ],
  };


  return (
    <div className="col-span-3 bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Info className="w-5 h-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-800">Analysis Panel</h2>
      </div>

      {/* Summary */}
      <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-slate-50 rounded-lg border text-sm shadow">
        <div className="flex flex-wrap gap-6 items-center">
          <div>
            <span className="font-semibold">File:</span>{" "}
            <span className="text-indigo-700">{analysisData.filename}</span>
          </div>
          <div>
            <span className="font-semibold">Risk Score:</span>{" "}
            <span
              className={
                analysisData.status.includes("High")
                  ? "text-red-600 font-bold"
                  : "text-yellow-600 font-bold"
              }
            >
              {analysisData.overall_risk_score} ({analysisData.status})
            </span>
          </div>
          <div>
            <span className="font-semibold">Coverage Ratio:</span>{" "}
            <span className="text-green-700">
              {Math.round(analysisData.clause_coverage_ratio * 100)}%
            </span>
          </div>
          <div>
            <span className="font-semibold">Trust Index:</span>{" "}
            <span className="text-blue-700">{analysisData.counterparty_trust_index}</span>
          </div>
          <div>
            <span className="font-semibold">Dispute Probability:</span>{" "}
            <span className="text-orange-700">
              {analysisData.predicted_dispute_probability_pct}%
            </span>
          </div>
        </div>
      </div>

      {/* Accordion Sections */}
      {[
        {
          key: "featurewise_analysis",
          label: "Feature-wise Analysis",
          icon: BookOpen,
          content: (
            <div className="space-y-3">
              {Object.entries(analysisData.featurewise_analysis || {}).map(
                ([feature, details]) => (
                  <div
                    key={feature}
                    className="p-3 bg-white rounded border shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <p className="font-semibold text-slate-800 flex items-center gap-2">
                      <span>{feature}</span>
                      <span className="ml-2 text-xs px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 border border-yellow-300">
                        Risk {details.risk_score}
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 mt-1">{details.observation}</p>
                    <p className="text-xs mt-2">
                      <span className="font-semibold">Clause:</span>{" "}
                      <span className="bg-slate-100 px-1 rounded">{details.smart_clause_extracted}</span>
                    </p>
                    <p className="text-xs">
                      <span className="font-semibold">Evidence:</span>{" "}
                      <span className="bg-slate-50 px-1 rounded">{details.evidence}</span>
                    </p>
                  </div>
                )
              )}
            </div>
          ),
        },
        {
          key: "missing_clauses",
          label: "Missing Clauses",
          icon: AlertTriangle,
          content: (
            <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
              {(analysisData.missing_clauses || []).map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          ),
        },
        {
          key: "triggers",
          label: "Triggers",
          icon: FileWarning,
          content: (
            <div className="space-y-2">
              {(analysisData.triggers || []).map((t, i) => (
                <div
                  key={i}
                  className="p-3 border rounded-md bg-amber-50 text-sm hover:bg-amber-100 transition-colors"
                >
                  <p className="font-semibold text-amber-900">{t.trigger}</p>
                  <p>
                    <span className="font-semibold">Condition:</span> {t.condition}
                  </p>
                  <p>
                    <span className="font-semibold">Evidence:</span> {t.evidence}
                  </p>
                  <p className="text-red-700 font-semibold">
                    Potential Impact: {t.potential_impact}
                  </p>
                </div>
              ))}
            </div>
          ),
        },
        {
          key: "what_if_scenarios",
          label: "What-If Scenarios",
          icon: Lightbulb,
          content: (
            <div className="space-y-2">
              {(analysisData.what_if_scenarios || []).map((s, i) => (
                <div
                  key={i}
                  className="p-3 border rounded-md bg-slate-50 text-sm flex flex-col gap-2 hover:shadow transition-shadow"
                >
                  <p className="font-semibold text-indigo-800">{s.scenario}</p>
                  <p>
                    <span className="font-semibold">Outcome:</span> {s.predicted_outcome}
                  </p>
                  <p className="text-green-700">
                    <span className="font-semibold">Mitigation:</span> {s.suggested_mitigation}
                  </p>
                  <button
                    className="self-end px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors text-xs font-medium mt-2"
                    onClick={() =>
                      setSimulationModal({
                        scenario: s.scenario,
                        outcome: s.predicted_outcome,
                        mitigation: s.suggested_mitigation,
                      })
                    }
                  >
                    Run Simulation
                  </button>
                </div>
              ))}

              {simulationModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                  <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full relative">
                    <button
                      className="absolute top-2 right-2 text-slate-500 hover:text-slate-900"
                      onClick={() => setSimulationModal(null)}
                    >
                      &times;
                    </button>
                    <h3 className="text-xl font-bold text-indigo-700 mb-2">
                      Simulation: {simulationModal.scenario}
                    </h3>
                    <div className="mb-4">
                      <div className="text-slate-700 mb-2">
                        <span className="font-semibold">Predicted Outcome:</span>
                        <span className="ml-2">{simulationModal.outcome}</span>
                      </div>
                      <div className="text-green-700">
                        <span className="font-semibold">Suggested Mitigation:</span>
                        <span className="ml-2">{simulationModal.mitigation}</span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <span className="text-xs text-slate-500">
                        This is a simulated result based on the scenario. For deeper analysis,
                        integrate with backend AI.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ),
        },
        {
          key: "suggestions",
          label: "Suggestions",
          icon: ListChecks,
          content: (
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              {(analysisData.suggestions || []).map((s, i) => (
                <li key={i} className="hover:bg-indigo-50 px-2 py-1 rounded transition-colors">
                  {s}
                </li>
              ))}
            </ul>
          ),
        },
        {
          key: "negotiation_playbook",
          label: "Negotiation Playbook",
          icon: Target,
          content: (
            <div className="space-y-2">
              {(analysisData.negotiation_playbook || []).map((n, i) => (
                <div
                  key={i}
                  className={`p-3 border rounded-md bg-slate-50 text-sm transition-all ${
                    expandedPlaybook === i ? "shadow-lg bg-indigo-50" : ""
                  }`}
                >
                  <button
                    className="w-full text-left font-semibold text-indigo-800 flex justify-between items-center"
                    onClick={() =>
                      setExpandedPlaybook(expandedPlaybook === i ? null : i)
                    }
                  >
                    <span>{n.clause}</span>
                    <span className="ml-2 text-xs px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-300">
                      {n.priority} Priority
                    </span>
                    {expandedPlaybook === i ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                  {expandedPlaybook === i && (
                    <div className="mt-2 pl-2">
                      <p>
                        <span className="font-semibold">Goal:</span> {n.negotiation_goal}
                      </p>
                      <p>
                        <span className="font-semibold">Fallback:</span> {n.fallback_option}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ),
        },
      ].map(({ key, label, icon: Icon, content }) => (
        <div key={key} className="mb-3 border rounded-lg bg-slate-50 shadow-sm">
          <button
            onClick={() => toggle(key)}
            className="flex justify-between items-center w-full px-4 py-3 text-left font-medium text-slate-800 hover:bg-indigo-100 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-slate-600" /> {label}
            </span>
            {open === key ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          <div
            className={`transition-all duration-300 ${
              open === key ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            {open === key && <div className="px-4 pb-4">{content}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
