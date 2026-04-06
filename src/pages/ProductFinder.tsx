import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, TrendingUp, DollarSign, BarChart3, ArrowRight, Loader2, Image as ImageIcon, RefreshCw } from "lucide-react";
import { Button, Card } from "../components/UI";
import { geminiService } from "../services/gemini";
import { Product } from "../types";
import { cn } from "../lib/utils";

const ProductFinder = () => {
  const [keyword, setKeyword] = useState("");
  const [niche, setNiche] = useState("All Niches");
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [generatingImages, setGeneratingImages] = useState<Record<string, boolean>>({});
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);

  const niches = [
    "All Niches",
    "Electronics",
    "Fashion",
    "Home & Kitchen",
    "Beauty & Personal Care",
    "Health & Fitness",
    "Toys & Games",
    "Automotive",
    "Pet Supplies",
    "Gadgets"
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const results = await geminiService.findWinningProducts(keyword, niche);
      setProducts(results);
    } catch (err) {
      setError("Failed to fetch products. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImage = async (productId: string, productName: string) => {
    setGeneratingImages(prev => ({ ...prev, [productId]: true }));
    try {
      const imageUrl = await geminiService.generateProductImage(productName);
      if (imageUrl) {
        setProducts(prev => prev.map(p => p.id === productId ? { ...p, image: imageUrl } : p));
      }
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setGeneratingImages(prev => ({ ...prev, [productId]: false }));
    }
  };

  const handleGenerateAllImages = async () => {
    setIsGeneratingAll(true);
    const productsToGenerate = products.filter(p => !p.image);
    
    for (const product of productsToGenerate) {
      await handleGenerateImage(product.id, product.name);
    }
    setIsGeneratingAll(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Find Winning Products</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Enter a keyword or niche to discover high-potential dropshipping products in Pakistan.
        </p>
      </div>

      {/* Search Section */}
      <Card className="p-6 mb-12">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter keyword (e.g. 'portable fan', 'kitchen gadgets')"
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="md:w-64 relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <select
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-white appearance-none"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            >
              {niches.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <Button type="submit" isLoading={isLoading} className="md:w-40">
            Analyze
          </Button>
        </form>
      </Card>

      {/* Results Section */}
      <div className="space-y-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">AI is scanning the market for winners...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : products.length > 0 ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Found {products.length} Potential Winners
              </h2>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleGenerateAllImages}
                isLoading={isGeneratingAll}
                disabled={products.every(p => p.image)}
              >
                <ImageIcon className="w-4 h-4 mr-2" /> Generate All AI Images
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full flex flex-col group hover:border-indigo-500/50 transition-all">
                  <div className="aspect-video bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                    {product.image ? (
                      <div className="relative w-full h-full">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-900 h-8 w-8 p-0 rounded-full shadow-lg"
                            onClick={() => handleGenerateImage(product.id, product.name)}
                            isLoading={generatingImages[product.id]}
                            title="Regenerate Image"
                          >
                            {!generatingImages[product.id] && <RefreshCw className="w-4 h-4 text-indigo-600" />}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <ImageIcon className="w-12 h-12 text-slate-300 mb-4" />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-900"
                          onClick={() => handleGenerateImage(product.id, product.name)}
                          isLoading={generatingImages[product.id]}
                        >
                          Generate AI Image
                        </Button>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 z-10">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                        product.demandLevel === "Viral" ? "bg-red-100 text-red-600" :
                        product.demandLevel === "High" ? "bg-orange-100 text-orange-600" :
                        "bg-blue-100 text-blue-600"
                      )}>
                        {product.demandLevel} Demand
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                        <div className="text-xs text-slate-500 dark:text-slate-500 mb-1 flex items-center">
                          <DollarSign className="w-3 h-3 mr-1" /> Selling Price
                        </div>
                        <div className="text-lg font-bold text-slate-900 dark:text-white">
                          Rs. {product.estimatedSellingPrice.toLocaleString()}
                        </div>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                        <div className="text-xs text-slate-500 dark:text-slate-500 mb-1 flex items-center">
                          <TrendingUp className="w-3 h-3 mr-1" /> Profit Margin
                        </div>
                        <div className="text-lg font-bold text-emerald-600">
                          {product.profitMargin}%
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2 mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <BarChart3 className="w-4 h-4 text-slate-400" />
                          <span className="text-xs text-slate-500">Comp: {product.competitionLevel}</span>
                        </div>
                        <a 
                          href={`https://www.daraz.pk/catalog/?q=${encodeURIComponent(product.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          Find on Daraz <ArrowRight className="ml-1 w-3 h-3" />
                        </a>
                      </div>
                      <div className="flex justify-end">
                        <a 
                          href={`https://hhcdropshipping.com/search?q=${encodeURIComponent(product.name)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-[10px] font-medium text-slate-500 hover:text-indigo-600 transition-colors"
                        >
                          Check on HHC Dropshipping <ArrowRight className="ml-1 w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No products found yet</h3>
            <p className="text-slate-600 dark:text-slate-400">Enter a keyword above to start your research.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductFinder;
