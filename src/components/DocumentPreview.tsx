import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ZoomIn, ZoomOut, Download } from 'lucide-react';

// Term Sheet text and JSON exported so pages can import them
const termSheetText = `Issuer: Gala Corporation
Nature of the Offering: Brokered private placement of Common Shares (the “Offering”)
Type of Security: Common Shares ("Common Shares")
Offering Size: Up to $50,000,000
Issue Price: $10.00 per Share (the "Issue Price")
Commission: 6.0%
Capitalization: Approximately $60,000,000. See Exhibit A.
Dividends: The Common Shares shall carry a dividend of 5% per annum, payable quarterly, cumulative, and non-participating.
Anti-Dilution: The Shares shall have weighted-average anti-dilution protection for share issuances at prices below the Issue Price, with standard exceptions for employee issuances.
Use of Proceeds: Proceeds from the Offering shall be primarily used for general corporate purposes and working capital.
Closing Conditions:
  1. Completion of satisfactory due diligence.
  2. Execution of definitive agreements required for the Offering.
  3. Receipt of all corporate approvals and third-party consents.
Additional Notes: Certain provisions, including "best efforts" obligations and discretion of the board on approvals, may lead to interpretation risk.`;

export const termSheetJSON = {
  "TermSheet": {
    "Issuer": "Gala Corporation",
    "NatureOfOffering": "Brokered private placement of Common Shares (the \u201cOffering\u201d)",
    "TypeOfSecurity": "Common Shares",
    "OfferingSize": "Up to $50,000,000",
    "IssuePrice": "$10.00 per Share",
    "Commission": "6.0%",
    "Capitalization": "Approximately $60,000,000. See Exhibit A.",
    "Dividends": {
      "Rate": "5% per annum",
      "PaymentFrequency": "Quarterly",
      "Type": "Cumulative and non-participating"
    },
    "AntiDilution": {
      "Type": "Weighted-average protection",
      "AppliesTo": "Share issuances below the Issue Price",
      "Exceptions": "Standard exceptions for employee issuances"
    },
    "UseOfProceeds": "Proceeds from the Offering shall be primarily used for general corporate purposes and working capital.",
    "ClosingConditions": [
      "Completion of satisfactory due diligence.",
      "Execution of definitive agreements required for the Offering.",
      "Receipt of all corporate approvals and third-party consents."
    ],
    "AdditionalNotes": "Certain provisions, including \"best efforts\" obligations and discretion of the board on approvals, may lead to interpretation risk."
  }
};

export const dealCheckerJSON = {
  "DealCheckerRedFlags": [
    {
      "Clause": "Additional Notes",
      "Title": "Best Efforts Obligation",
      "Severity": "High",
      "Issue": "The term 'best efforts' means the broker or issuer is not obligated to complete the full offering, only to attempt to do so.",
      "Risk": "Uncertain capital raising; issuer may avoid liability if target funding is not achieved.",
      "Recommendation": "Clarify or replace with a 'firm commitment' structure if guaranteed funding is expected."
    },
    {
      "Clause": "Additional Notes",
      "Title": "Board Discretion on Approvals",
      "Severity": "Medium",
      "Issue": "The board retains discretionary authority on approvals, allowing unilateral changes to certain terms.",
      "Risk": "Reduces investor protection and allows issuer to modify or delay deal terms without investor consent.",
      "Recommendation": "Define objective approval criteria or require investor consent for significant changes."
    },
    {
      "Clause": "Anti-Dilution",
      "Title": "Vague Employee Exception",
      "Severity": "Medium",
      "Issue": "The phrase 'standard exceptions for employee issuances' lacks definition.",
      "Risk": "Issuer may issue large quantities of shares to employees below the Issue Price without triggering anti-dilution adjustment.",
      "Recommendation": "Specify quantitative or percentage limits for employee issuance exceptions."
    },
    {
      "Clause": "Dividends",
      "Title": "Non-Participating Dividends",
      "Severity": "Low",
      "Issue": "Dividends are cumulative but non-participating, limiting investor upside during profitable exits.",
      "Risk": "Investors may not benefit from excess returns beyond fixed dividends.",
      "Recommendation": "Consider a participating dividend structure for enhanced investor upside potential."
    },
    {
      "Clause": "Use of Proceeds",
      "Title": "Broad Use Description",
      "Severity": "Low",
      "Issue": "Use of proceeds described only as 'general corporate purposes and working capital'.",
      "Risk": "Funds could be allocated to non-core or low-priority activities.",
      "Recommendation": "Provide a specific allocation breakdown (e.g., percentage for R&D, expansion, or debt repayment)."
    }
  ],
  "Summary": {
    "HighSeverityCount": 1,
    "MediumSeverityCount": 2,
    "LowSeverityCount": 2,
    "OverallRiskLevel": "Moderate",
    "GeneralComment": "While most clauses are standard for a private placement, the 'best efforts' clause and undefined board discretion pose notable investor protection risks. Clarification and specific thresholds can significantly reduce deal uncertainty."
  }
};

export const aiAnalysisJSON = {
  AI_Deal_Analysis_Summary: {
    OverallRiskLevel: 'Moderate',
    SummaryCount: {
      Approved: 0,
      YellowFlags: 2,
      RedFlags: 1
    },
    Clauses: [
      {
        Name: 'Best Efforts Obligation',
        Status: 'Red Flag',
        Comment: 'The term "best efforts" means the broker or issuer is not obligated to complete the full offering; this presents execution risk.'
      },
      {
        Name: 'Board Discretion on Approvals',
        Status: 'Yellow Flag',
        Comment: 'Board retains discretion on approvals which may allow unilateral term changes.'
      },
      {
        Name: 'Vague Employee Exception (Anti-Dilution)',
        Status: 'Yellow Flag',
        Comment: 'Employee issuance exceptions are undefined and could be abused to dilute investors.'
      }
    ]
  }
};

interface DocumentPreviewProps {
  documentName?: string;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  documentName = "Term Sheet - Gala Corporation",
}) => {
  const [zoom, setZoom] = useState(100);
  const [viewMode, setViewMode] = useState<'text' | 'json'>('text');

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden h-full"
    >
      {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="h-5 w-5 text-teal-400" />
          <span className="text-white font-medium">{documentName}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleZoomOut}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ZoomOut className="h-4 w-4 text-white" />
          </button>
          <span className="text-white/70 text-sm min-w-[3rem] text-center">
            {zoom}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ZoomIn className="h-4 w-4 text-white" />
          </button>
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
            <Download className="h-4 w-4 text-white" />
          </button>
          <div className="border-l border-white/10 h-6 ml-2"></div>
          <button
            onClick={() => setViewMode('text')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${viewMode === 'text' ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'}`}
          >
            Text
          </button>
          <button
            onClick={() => setViewMode('json')}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${viewMode === 'json' ? 'bg-white/20' : 'bg-white/10 hover:bg-white/20'}`}
          >
            JSON
          </button>
        </div>
      </div>

      {/* Document Preview */}
      <div className="p-4 h-full overflow-auto">
        <div 
          className="relative bg-white rounded-lg shadow-lg mx-auto"
          style={{ 
            width: `${(8.5 * zoom) / 100 * 96}px`,
            minHeight: `${(11 * zoom) / 100 * 96}px`,
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center'
          }}
        >
          {/* Term Sheet Content */}
          <div className="p-8 text-gray-800 text-sm leading-relaxed">
            {viewMode === 'text' ? (
              <div className="space-y-3">
                {termSheetText.split('\n').map((line, idx) => (
                  <p key={idx} className="text-gray-800">
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto">
                {JSON.stringify(termSheetJSON, null, 2)}
              </pre>
            )}
          </div>

          {/* highlights intentionally removed */}
        </div>
      </div>

      {/* No legend: preview shows plain document content only */}
    </motion.div>
  );
};

export default DocumentPreview;
