import { useState, useRef, ChangeEvent, useEffect } from "react";
import { EditorToolbar } from "./EditorToolbar";
import { TextEditor } from "./TextEditor";
import { RightPanel } from "./RightPanel";
import mammoth from "mammoth";
import { diffWords } from "diff";

// 🔹 Type definitions
interface FeatureAnalysis {
  risk_score: number;
  observation: string;
  smart_clause_extracted: string;
  evidence: string;
}

interface AnalysisData {
  analysis_id: string;
  filename: string;
  featurewise_analysis: Record<string, FeatureAnalysis>;
  missing_clauses: string[];
  overall_risk_score: number;
  clause_coverage_ratio: number;
  status: string;
  counterparty_trust_index: number;
  predicted_dispute_probability_pct: number;
}

function DealChecker() {
  // 🔹 States
  const [content, setContent] = useState<string>(""); // editor text
  const [fontSize, setFontSize] = useState<number>(16);
  const [textColor, setTextColor] = useState<string>("#000000");
  const [highlightColor, setHighlightColor] = useState<string>("#ffff00");
  const [notification, setNotification] = useState<string>("");
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [issues, setIssues] = useState<string[]>([]); // AI analysis results
  const [fileUploaded, setFileUploaded] = useState<boolean>(false); // ✅ Track file upload
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);

  const editorRef = useRef<HTMLDivElement>(null);
  const compareFileInputRef = useRef<HTMLInputElement>(null); // ✅ for fake compare upload

  // 🔹 Hardcoded New Term Sheet for Compare
  const hardcodedCompareText = `
Issuer: Gala Corporation
Nature of the Offering: Brokered private placement of Common Shares (the “Offering”)
Type of Security: Common Shares (“Common Shares”)
Offering Size: Up to $50,000,000
Issue Price: $10.00 per Share (the “Issue Price”)
Commission: 6.0%
Capitalization: Approximately $60,000,000. See Exhibit A.
Anti-Dilution: The Shares shall have weighted-average anti-dilution protection for share issuances at prices below the Issue Price, with standard exceptions for employee issuances.
Use of Proceeds: Proceeds from the Offering shall be primarily used for general corporate purposes and working capital.
Board Representation: Investors holding at least 10% of the issued and outstanding Common Shares shall have the right to nominate one director to the Board of the Issuer.
Voting Rights: Each Common Share shall entitle the holder to one vote on all matters submitted to shareholders.
Tag-Along Rights: If any majority shareholder sells more than 50% of their holdings, investors from this Offering shall have the right to participate pro rata in such sale.
Drag-Along Rights: If holders of at least 60% of the Common Shares approve a sale of the Company, all shareholders shall be required to sell their shares on the same terms.
Information Rights: Investors purchasing more than $2,000,000 in the Offering shall be entitled to receive quarterly financial statements and an annual audited financial report.
Governing Law: This Term Sheet and the Offering shall be governed by the laws of India.
Closing Conditions: Closing of the Offering shall be conditional upon:
1. Completion of satisfactory due diligence.
2. Execution of definitive agreements required for the Offering.
3. Receipt of all corporate approvals and third-party consents.

Additional Notes: Certain provisions, including “best efforts” obligations and discretion of the board on approvals, may lead to interpretation risk.
  `;

  // 🔹 Hardcoded Old Term Sheet
  const oldTermSheetText = `
Issuer: Gala Corporation
Nature of the Offering: Brokered private placement of Common Shares (the “Offering”)
Type of Security: Common Shares (“Common Shares”)
Offering Size: Up to $50,000,000
Issue Price: $10.00 per Share (the “Issue Price”)
Commission: 6.0%
Capitalization: Approximately $60,000,000. See Exhibit A.
Dividends: The Common Shares shall carry a dividend of 5% per annum, payable quarterly, cumulative, and non-participating.
Anti-Dilution: The Shares shall have weighted-average anti-dilution protection for share issuances at prices below the Issue Price, with standard exceptions for employee issuances.
Use of Proceeds: Proceeds from the Offering shall be primarily used for general corporate purposes and working capital.
Closing Conditions: Closing of the Offering shall be conditional upon:
1. Completion of satisfactory due diligence.
2. Execution of definitive agreements required for the Offering.
3. Receipt of all corporate approvals and third-party consents.
Additional Notes: Certain provisions, including “best efforts” obligations and discretion of the board on approvals, may lead to interpretation risk.
`;

  // 🔹 Upload file (main doc)
  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setTimeout(() => setFileUploaded(true), 750);

    if (file.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setContent(text.replace(/\n/g, "<br>"));
        if (editorRef.current) editorRef.current.innerHTML = text.replace(/\n/g, "<br>");
        analyzeAgreement(text);
      };
      reader.readAsText(file);
    } else if (file.name.endsWith(".docx")) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const result = await mammoth.convertToHtml({ arrayBuffer });
        const html = result.value;
        setContent(html);
        if (editorRef.current) editorRef.current.innerHTML = html;
        analyzeAgreement(html);
      };
      reader.readAsArrayBuffer(file);
    } else {
      setNotification("Unsupported file format. Please upload .txt or .docx");
    }
  };

  // 🔹 Apply bold/italic/etc.
  const applyFormat = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  // 🔹 Save draft + run analysis
  const handleSubmit = () => {
    if (!content.trim()) {
      setNotification("Please add content before submitting!");
      return;
    }

    localStorage.setItem("draft", content);
    localStorage.setItem("draftTimestamp", new Date().toISOString());
    setNotification("Draft received successfully!");

    analyzeAgreement(content);
  };

  // 🔹 Compare with Fake File Upload
  const handleCompare = () => {
    if (!localStorage.getItem("draft")) {
      setNotification("Please submit a draft first!");
      return;
    }
    compareFileInputRef.current?.click();
  };

  // 🔹 Handle fake compare file upload
  const handleCompareFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setCompareMode(true);

    // ✅ Always compare oldTermSheet vs hardcoded new
    performComparison(oldTermSheetText, hardcodedCompareText);
    analyzeAgreement(hardcodedCompareText);

    event.target.value = "";
  };

  // 🔹 Compare word-by-word and highlight differences
  const performComparison = (oldText: string, newText: string) => {
    const diff = diffWords(oldText, newText);
    let result = "";

    diff.forEach((part) => {
      const cleanValue = part.value.replace(/^\s+|\s+$/g, "");

      if (part.added) {
        result += `<span style="background-color: #ffff00">${cleanValue}</span> `;
      } else if (part.removed) {
        result += `<span style="text-decoration: underline; color: #f87171">${cleanValue}</span> `;
      } else {
        result += part.value.replace(/\n/g, "<br>");
      }
    });

    setContent(result);
    if (editorRef.current) editorRef.current.innerHTML = result;
  };

  // 🔹 Mock AI Analyzer
  const analyzeAgreement = (text: string) => {
    const detectedIssues: string[] = [];

    if (!text.includes("Termination")) {
      detectedIssues.push("⚠️ Missing clause: Termination rights");
    }
    if (!text.match(/\d{2}\/\d{2}\/\d{4}/)) {
      detectedIssues.push("⚠️ No trade/settlement date detected");
    }
    if (!text.includes("Interest Rate")) {
      detectedIssues.push("⚠️ Ambiguous or missing interest rate definition");
    }

    setIssues(detectedIssues);
  };

  // ✅ onRecheck handler
  const updatedAnalysis: AnalysisData = {
    analysis_id: "TS-20251004-002",
    filename: "Gala_Corp_TermSheet_UPDATED.pdf",
    featurewise_analysis: {
      "Offering Size & Issue Price": {
        risk_score: 12,
        observation:
          "Offering capped at $50M, but 'up to' leaves flexibility; could affect investor perception of dilution.",
        smart_clause_extracted: "Offering Size: Up to $50,000,000; Issue Price: $10.00 per Share",
        evidence: "Offering Size & Issue Price section",
      },
    },
    missing_clauses: [
      "Confidentiality",
      "Indemnification",
      "Termination Rights",
      "Registration Rights",
      "Lock-Up Periods",
      "Material Adverse Change (MAC) clause",
      "Representation and Warranties",
      "Investor Rights Agreement",
      "Dispute Resolution / Arbitration",
    ],
    overall_risk_score: 64,
    clause_coverage_ratio: 0.88,
    status: "Medium-High Risk",
    counterparty_trust_index: 925,
    predicted_dispute_probability_pct: 7,
  };

  const handleRecheck = () => {
    analyzeAgreement(content);
    setAnalysisData(updatedAnalysis);
  };

  // Clear notifications after 3s
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-8 py-6">
          <p className="text-slate-600 mt-2">
            Automatically validate & provide edit feature for financial agreements and term sheets with AI-powered accuracy
          </p>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-8 py-8">
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          <EditorToolbar
            fontSize={fontSize}
            setFontSize={setFontSize}
            textColor={textColor}
            setTextColor={setTextColor}
            highlightColor={highlightColor}
            setHighlightColor={setHighlightColor}
            applyFormat={applyFormat}
          />

          <TextEditor
            content={content}
            setContent={setContent}
            editorRef={editorRef}
            fontSize={fontSize}
            textColor={textColor}
            handleFileUpload={handleFileUpload}
            handleSubmit={handleSubmit}
            handleCompare={handleCompare}
            compareMode={compareMode}
            onRecheck={handleRecheck}
          />

          {fileUploaded && <RightPanel issues={issues} analysis={analysisData} />}
        </div>
      </main>

      <input
        type="file"
        accept=".txt,.docx"
        ref={compareFileInputRef}
        onChange={handleCompareFileUpload}
        style={{ display: "none" }}
      />

      {notification && (
        <div className="fixed bottom-8 right-8 bg-slate-900 text-white px-6 py-4 rounded-lg shadow-lg border border-slate-700">
          <p className="text-sm font-medium">{notification}</p>
        </div>
      )}
    </div>
  );
}

export default DealChecker;
