import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Megaphone, Search, Loader2, Copy, CheckCircle, Video, Facebook, Music, Type } from "lucide-react";
import { Button, Card } from "../components/UI";
import { geminiService } from "../services/gemini";
import { AdIdea } from "../types";
import { cn } from "../lib/utils";

const AdGenerator = () => {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get("product") || "";
  const [productName, setProductName] = useState(initialProduct);
  const [isLoading, setIsLoading] = useState(false);
  const [adIdea, setAdIdea] = useState<AdIdea | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (initialProduct) {
      handleGenerate();
    }
  }, []);

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const nameToAnalyze = e ? productName : initialProduct;
    if (!nameToAnalyze.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const result = await geminiService.generateAdIdeas(nameToAnalyze);
      setAdIdea(result);
    } catch (err) {
      setError("Failed to generate ad ideas. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Ad Ideas Generator</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Generate scroll-stopping TikTok and Facebook ad hooks and copies tailored for the Pakistani audience.
        </p>
      </div>

      {/* Input Section */}
      <Card className="p-8 mb-12 max-w-3xl mx-auto">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="relative">
            <Megaphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter product name (e.g. 'Portable Blender')"
              className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white text-lg"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>
          <Button type="submit" isLoading={isLoading} className="w-full py-4 text-lg">
            Generate Ad Ideas
          </Button>
        </form>
      </Card>

      {/* Results Section */}
      <AnimatePresence>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">AI is crafting your marketing strategy...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : adIdea ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* TikTok Hook */}
            <Card className="p-8 relative group border-2 border-pink-200 dark:border-pink-800 bg-gradient-to-br from-pink-50/50 to-white dark:from-pink-950/20 dark:to-slate-900 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-[60px] -z-10"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shadow-sm">
                    <Music className="w-5 h-5 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">TikTok Ad Hook</h3>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => copyToClipboard(adIdea.tiktokHook, "tiktok")}
                  className={cn(
                    "transition-all",
                    copiedField === "tiktok" ? "bg-emerald-500 hover:bg-emerald-600" : "bg-pink-600 hover:bg-pink-700"
                  )}
                >
                  {copiedField === "tiktok" ? (
                    <><CheckCircle className="w-4 h-4 mr-2" /> Copied</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2" /> Copy Hook</>
                  )}
                </Button>
              </div>
              <div className="relative">
                <div className="text-slate-700 dark:text-slate-300 leading-relaxed bg-white/80 dark:bg-slate-950/50 p-6 rounded-2xl border border-pink-100 dark:border-pink-900/50 italic text-lg shadow-inner">
                  "{adIdea.tiktokHook}"
                </div>
              </div>
            </Card>

            {/* Headline */}
            <Card className="p-8 relative group">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center">
                    <Type className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Scroll-Stopping Headline</h3>
                </div>
                <button
                  onClick={() => copyToClipboard(adIdea.headline, "headline")}
                  className="text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {copiedField === "headline" ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 font-bold text-lg">
                {adIdea.headline}
              </p>
            </Card>

            {/* Facebook Copy */}
            <Card className="p-8 relative group md:col-span-2 border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/50 to-white dark:from-blue-950/20 dark:to-slate-900 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] -z-10"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shadow-sm">
                    <Facebook className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Facebook Ad Copy</h3>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => copyToClipboard(adIdea.facebookCopy, "facebook")}
                  className={cn(
                    "transition-all",
                    copiedField === "facebook" ? "bg-emerald-500 hover:bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
                  )}
                >
                  {copiedField === "facebook" ? (
                    <><CheckCircle className="w-4 h-4 mr-2" /> Copied</>
                  ) : (
                    <><Copy className="w-4 h-4 mr-2" /> Copy Ad Copy</>
                  )}
                </Button>
              </div>
              <div className="text-slate-700 dark:text-slate-300 leading-relaxed bg-white/80 dark:bg-slate-950/50 p-6 rounded-2xl border border-blue-100 dark:border-blue-900/50 whitespace-pre-wrap font-sans shadow-inner">
                {adIdea.facebookCopy}
              </div>
            </Card>

            {/* Video Idea */}
            <Card className="p-8 relative group md:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center">
                    <Video className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Video Creative Idea</h3>
                </div>
                <button
                  onClick={() => copyToClipboard(adIdea.videoIdea, "video")}
                  className="text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  {copiedField === "video" ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                {adIdea.videoIdea}
              </p>
            </Card>
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Megaphone className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No ad ideas yet</h3>
            <p className="text-slate-600 dark:text-slate-400">Enter a product above to generate high-converting ads.</p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdGenerator;
