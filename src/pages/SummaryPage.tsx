import { motion } from 'framer-motion';
import { 
  CheckCircle,
  User,
  FileText,
  TrendingUp,
  Clock,
  DollarSign,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { aiAnalysisJSON } from '../components/DocumentPreview';
import ExportOptions from '../components/ExportOptions';

const SummaryPage = () => {
  const handleApprove = () => {
    alert('Deal approved and saved to system!');
  };

  const handleReview = () => {
    alert('Flagged for human review');
  };

  // handleDownload removed (not used)

  return (
    <div className="h-full p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Analysis Summary
          </h1>
          <p className="text-white/70">
            Complete risk assessment and AI-generated insights for your deal
          </p>
          
          <div className="flex items-center space-x-4 mt-4">
            <button
              className={`px-4 py-2 rounded-lg bg-teal-500 text-white`}
            >
              Summary View
            </button>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            {
              icon: TrendingUp,
              label: 'Risk Score',
              value: '73/100',
              status: 'High Risk',
              color: 'text-red-400'
            },
            {
              icon: DollarSign,
              label: 'Notional',
              value: '$100M',
              status: 'USD',
              color: 'text-green-400'
            },
            {
              icon: Clock,
              label: 'Maturity',
              value: '1 Year',
              status: 'Jan 2025',
              color: 'text-teal-400'
            },
            {
              icon: FileText,
              label: 'Extraction',
              value: '92%',
              status: 'Complete',
              color: 'text-green-400'
            }
          ].map((metric, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4">
              <div className="flex items-center space-x-3 mb-2">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
                <span className="text-white/70 text-sm font-medium">{metric.label}</span>
              </div>
              <div className={`text-xl font-bold ${metric.color}`}>
                {metric.value}
              </div>
              <div className="text-white/60 text-sm">
                {metric.status}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* AI Insights */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-6"
            >
              <h2 className="text-[25px] font-semibold text-white mb-4 flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-r from-teal-500 to-primary-500 rounded-lg">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <span>AI Analysis Summary</span>
              </h2>

              <div className="prose prose-invert max-w-none">
                {aiAnalysisJSON?.AI_Deal_Analysis_Summary ? (
                  (() => {
                    const clauses = aiAnalysisJSON.AI_Deal_Analysis_Summary.Clauses || [];
                    const critical = clauses.filter((c: any) => c.Status === 'Red Flag');
                    const recommendations = clauses.filter((c: any) => c.Status === 'Yellow Flag');
                    const positives = clauses.filter((c: any) => c.Status !== 'Red Flag' && c.Status !== 'Yellow Flag');

                    return (
                      <div className="relative rounded-2xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 p-6">
                        <p className="text-white/80 mb-4 text-[15px] md:text-[16px]">
                          Based on the comprehensive analysis of the deal document, our AI has identified several key areas that require attention before proceeding with this transaction.
                        </p>

                        <div className="flex flex-col gap-4 mt-4">
                          {/* Critical Issues */}
                          <div className="relative rounded-xl overflow-hidden border border-red-700/20 bg-[rgba(255,80,80,0.03)] p-6 hover:shadow transition-all">
                            <div className="absolute left-4 top-4 bottom-4 w-1 rounded bg-red-400/80" />
                            <div className="pl-6">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-md bg-red-500/10 flex items-center justify-center">
                                    <AlertTriangle className="w-4 h-4 text-red-300" />
                                  </div>
                                  <div>
                                    <div className="text-[16px] md:text-[18px] font-semibold text-red-100">Critical Issues Identified</div>
                                    <div className="text-[16px] md:text-[16px] text-white/60">These items need attention</div>
                                  </div>
                                </div>
                                <div className="text-red-300 text-[16px] font-semibold">{critical.length}</div>
                              </div>

                              {critical.length ? (
                                <ul className="list-disc list-inside space-y-3 text-base text-white/90">
                                  {critical.map((c: any, i: number) => (
                                    <li key={i} className="">
                                      <span className="font-semibold">{c.Name}</span>
                                      {c.Comment ? <span className="text-white/70"> — {c.Comment}</span> : null}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <div className="text-white/60 text-sm">No critical issues found.</div>
                              )}
                            </div>
                          </div>

                          {/* Recommendations */}
                          <div className="relative rounded-xl overflow-hidden border border-yellow-500/20 bg-[rgba(255,200,20,0.03)] p-6 hover:shadow transition-all">
                            <div className="absolute left-4 top-4 bottom-4 w-1 rounded bg-yellow-400/90" />
                            <div className="pl-6">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-md bg-yellow-400/10 flex items-center justify-center">
                                    <Lightbulb className="w-4 h-4 text-yellow-300" />
                                  </div>
                                  <div>
                                    <div className="text-[16px] md:text-[18px] font-semibold text-yellow-100">Recommendations</div>
                                    <div className="text-[16px] md:text-[16px] text-white/60">Suggested actions to mitigate risk</div>
                                  </div>
                                </div>
                                <div className="text-yellow-300 text-[16px] font-semibold">{recommendations.length}</div>
                              </div>

                              {recommendations.length ? (
                                <ul className="list-disc list-inside space-y-3 text-base text-white/90">
                                  {recommendations.map((c: any, i: number) => (
                                    <li key={i} className="">
                                      <span className="font-semibold">{c.Name}</span>
                                      {c.Comment ? <span className="text-white/70"> — {c.Comment}</span> : null}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <div className="text-white/60 text-sm">No recommendations.</div>
                              )}
                            </div>
                          </div>

                          {/* Positive Indicators */}
                          <div className="relative rounded-xl overflow-hidden border border-emerald-500/20 bg-[rgba(16,185,129,0.03)] p-6 hover:shadow transition-all">
                            <div className="absolute left-4 top-4 bottom-4 w-1 rounded bg-emerald-400/80" />
                            <div className="pl-6">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 rounded-md bg-emerald-400/10 flex items-center justify-center">
                                    <CheckCircle className="w-4 h-4 text-emerald-300" />
                                  </div>
                                  <div>
                                    <div className="text-[16px] md:text-[18px] font-semibold text-emerald-200">Positive Indicators</div>
                                    <div className="text-[16px] md:text-[16px] text-white/60">What looks good in this deal</div>
                                  </div>
                                </div>
                                <div className="text-emerald-400 text-[16px] font-semibold">{positives.length}</div>
                              </div>

                              {positives.length ? (
                                <ul className="list-disc list-inside space-y-3 text-base text-white/90">
                                  {positives.map((c: any, i: number) => (
                                    <li key={i} className="">
                                      <span className="font-semibold">{c.Name}</span>
                                      {c.Comment ? <span className="text-white/70"> — {c.Comment}</span> : null}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <div className="text-white/60 text-[18px]">No positive indicators found.</div>

                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <p className="text-white/70">AI summary not available.</p>
                )}
              </div>
            </motion.div>
          </div>

          {/* Action Panel */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Decision Required
              </h3>
              
              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleApprove}
                  className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>Approve & Save</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReview}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <User className="h-5 w-5" />
                  <span>Request Human Review</span>
                </motion.button>
              </div>

            </motion.div>

            {/* Export & Share */}
            <div>
              <ExportOptions />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Document Details
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">File Name</span>
                  <span className="text-white">deal-contract-2024.pdf</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">File Size</span>
                  <span className="text-white">2.4 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Processed</span>
                  <span className="text-white">Jan 15, 2024 14:32</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Analysis Time</span>
                  <span className="text-white">12.3 seconds</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPage;