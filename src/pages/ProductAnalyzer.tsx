import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { BarChart2, DollarSign, Target, ShieldAlert, TrendingUp, Loader2, Search, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button, Card } from "../components/UI";
import { geminiService } from "../services/gemini";
import { ProductAnalysis } from "../types";
import { cn } from "../lib/utils";

const ProductAnalyzer = () => {
  const [productName, setProductName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ProductAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await geminiService.analyzeProduct(productName);
      setAnalysis(result);
    } catch (err) {
      setError("Failed to analyze product. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Product Analyzer</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Enter a product name or URL to get a detailed analysis of its potential in the Pakistan market.
        </p>
      </div>

      {/* Input Section */}
      <Card className="p-8 mb-12 max-w-3xl mx-auto">
        <form onSubmit={handleAnalyze} className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter product name or URL (e.g. 'Crystal Hair Eraser')"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white text-lg"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>
          <Button type="submit" isLoading={isLoading} className="w-full py-4 text-lg">
            Analyze Product Potential
          </Button>
        </form>
      </Card>

      {/* Results Section */}
      <AnimatePresence>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">AI is crunching the numbers for you...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : analysis ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Main Stats */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center">
                    <BarChart2 className="w-6 h-6 mr-3 text-indigo-600" /> Market Analysis
                  </h3>
                  {analysis.productName && (
                    <div className="px-4 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-bold border border-indigo-100 dark:border-indigo-800">
                      {analysis.productName}
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                    <div className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold mb-2">Cost Price</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">Rs. {analysis.costPrice.toLocaleString()}</div>
                    <div className="text-xs text-slate-500 mt-1">Estimated</div>
                  </div>
                  <div className="p-6 bg-violet-50 dark:bg-violet-900/20 rounded-2xl border border-violet-100 dark:border-violet-800">
                    <div className="text-sm text-violet-600 dark:text-violet-400 font-semibold mb-2">Selling Price</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">Rs. {analysis.sellingPrice.toLocaleString()}</div>
                    <div className="text-xs text-slate-500 mt-1">Market Avg</div>
                  </div>
                  <div className="p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                    <div className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold mb-2">Profit Margin</div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{analysis.profitMargin}%</div>
                    <div className="text-xs text-slate-500 mt-1">Net Potential</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" /> Market Insights
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {analysis.marketInsights}
                    </p>
                  </div>
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-indigo-600" /> Audience Targeting
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {analysis.audienceTargeting}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-8">
              <Card className="p-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                  <ShieldAlert className="w-5 h-5 mr-2 text-indigo-600" /> Difficulty Level
                </h3>
                <div className="flex items-center space-x-4 mb-8">
                  <div className={cn(
                    "w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                  )}>
                    <div className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      analysis.difficultyLevel === "Easy" ? "w-1/3 bg-emerald-500" :
                      analysis.difficultyLevel === "Medium" ? "w-2/3 bg-orange-500" :
                      "w-full bg-red-500"
                    )}></div>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white min-w-[60px]">{analysis.difficultyLevel}</span>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-3 mt-0.5" />
                    <span>High demand in urban areas like Karachi & Lahore.</span>
                  </li>
                  <li className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-3 mt-0.5" />
                    <span>Low saturation on TikTok Ads.</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 bg-indigo-600 text-white border-none">
                <h3 className="text-xl font-bold mb-4">Ready to launch?</h3>
                <p className="text-indigo-100 mb-8 text-sm leading-relaxed">
                  Get high-converting ad copies and video ideas for this product.
                </p>
                <Link to={`/ad-generator?product=${encodeURIComponent(analysis.productName)}`} className="block">
                  <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 shadow-none">
                    Generate Ad Ideas
                  </Button>
                </Link>
              </Card>
            </div>
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart2 className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No analysis yet</h3>
            <p className="text-slate-600 dark:text-slate-400">Enter a product above to get started.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductAnalyzer;
