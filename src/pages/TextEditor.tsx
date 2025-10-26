import { ChangeEvent, RefObject } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, FileText, Send, GitCompare } from "lucide-react";

interface TextEditorProps {
  content: string;
  setContent: (content: string) => void;
  editorRef: RefObject<HTMLDivElement>;
  fontSize: number;
  textColor: string;
  handleFileUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  handleCompare: () => void;
  compareMode: boolean;
  onRecheck: () => void; // ✅ new
}

export function TextEditor({
  content,
  setContent,
  editorRef,
  fontSize,
  textColor,
  handleFileUpload,
  handleCompare,
  compareMode,
  onRecheck,
}: TextEditorProps) {
  const navigate = useNavigate();

  // Submit logic + navigate to summary page
  const handleSubmitAndNavigate = () => {
    console.log("Submitted content:", content); // Optional: send to backend here
    navigate("/summary"); // Navigate to summary page
  };

  return (
    <div className="col-span-7 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="border-b border-slate-200 px-6 py-4 bg-slate-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-slate-700" />
            <h2 className="text-sm font-semibold text-slate-700">
              Document Editor
            </h2>
          </div>
          <label className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            Upload File
            <input
              type="file"
              accept=".txt,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto p-6 relative">
        {!content && (
          <div className="text-slate-400 pointer-events-none absolute inset-6">
            <p className="text-lg mb-2">Start typing or upload a document...</p>
            <p className="text-sm max-w-md">
              Upload financial term sheets, agreements, or contracts to analyze
              for errors and inconsistencies.
            </p>
          </div>
        )}
        <div
          ref={editorRef}
          contentEditable
          className="min-h-full outline-none prose max-w-none"
          style={{
            fontSize: `${fontSize}px`,
            color: textColor,
            lineHeight: "1.6",
            whiteSpace: "pre-wrap",
          }}
          onInput={(e) => setContent(e.currentTarget.innerHTML)}
          suppressContentEditableWarning
        />
      </div>

      {/* Character & Word count */}
      <div className="border-t border-slate-200 px-6 py-3 bg-slate-50">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>{content.replace(/<[^>]*>/g, "").length} characters</span>
          <span>
            {content
              .replace(/<[^>]*>/g, "")
              .split(/\s+/)
              .filter(Boolean).length}{" "}
            words
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="border-t border-slate-200 px-6 py-4 bg-white flex gap-3">
        <button
          onClick={handleSubmitAndNavigate} // ✅ navigate to summary
          className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
        >
          <Send className="w-4 h-4" />
          Submit
        </button>

        <button
          onClick={handleCompare}
          className="flex items-center gap-2 px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-900 text-sm font-medium rounded-lg transition-colors shadow-sm border-2 border-slate-900"
        >
          <GitCompare className="w-4 h-4" />
          Compare
        </button>

        <button
          onClick={onRecheck}
          className="px-4 py-2 bg-indigo-400 text-white rounded-lg shadow-sm hover:bg-indigo-700"
        >
          Recheck
        </button>

        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-sm hover:bg-indigo-700">
          Collaborate with Team
        </button>

        {compareMode && (
          <div className="ml-auto flex items-center gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-yellow-200 border border-yellow-300 rounded"></span>
              <span>New content</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-red-100 border border-red-300 rounded"></span>
              <span>Removed content</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
