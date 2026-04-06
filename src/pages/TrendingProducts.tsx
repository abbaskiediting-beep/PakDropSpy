import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { TrendingUp, Flame, Zap, Star, ShoppingCart, DollarSign, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button, Card } from "../components/UI";
import { cn } from "../lib/utils";

const TrendingProducts = () => {
  const trendingProducts = [
    {
      id: "1",
      name: "Mini Portable Neck Fan",
      tag: "Viral",
      demand: "Very High",
      price: 1850,
      margin: "65%",
      description: "A must-have for the hot Pakistani summer. Bladeless design, rechargeable, and hands-free.",
      image: "https://images.unsplash.com/photo-1619119065929-7553a6a85597?auto=format&fit=crop&q=80&w=800",
      isNew: false
    },
    {
      id: "2",
      name: "Crystal Hair Eraser",
      tag: "Hot",
      demand: "High",
      price: 1200,
      margin: "70%",
      description: "Painless hair removal tool that is trending on TikTok. Eco-friendly and reusable.",
      image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=800",
      isNew: true
    },
    {
      id: "3",
      name: "Smart LED Humidifier",
      tag: "Viral",
      demand: "High",
      price: 2450,
      margin: "55%",
      description: "Flame-effect LED humidifier that adds a premium touch to any room. Great for home decor niche.",
      image: "https://images.unsplash.com/photo-1519183071298-a2962ffd14f4?auto=format&fit=crop&q=80&w=800",
      isNew: false
    },
    {
      id: "4",
      name: "Electric Vegetable Chopper",
      tag: "Hot",
      demand: "Very High",
      price: 1550,
      margin: "60%",
      description: "Wireless 4-in-1 handheld electric vegetable cutter. Saves time in the kitchen.",
      image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&q=80&w=800",
      isNew: true
    },
    {
      id: "5",
      name: "Anti-Gravity Water Droplet Lamp",
      tag: "New",
      demand: "Medium",
      price: 4800,
      margin: "45%",
      description: "Unique visual effect humidifier that makes water droplets appear to flow upwards.",
      image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800",
      isNew: true
    },
    {
      id: "6",
      name: "Foldable Selfie Ring Light",
      tag: "Hot",
      demand: "High",
      price: 2100,
      margin: "50%",
      description: "Perfect for TikTokers and content creators. Compact design with adjustable brightness.",
      image: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?auto=format&fit=crop&q=80&w=800",
      isNew: false
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold mb-2">
            <TrendingUp className="w-5 h-5" />
            <span>Weekly Update</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Trending Products in Pakistan</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
            Our AI scans Daraz, AliExpress, and social media to find products that are currently viral in the local market.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-sm font-medium text-slate-600 dark:text-slate-300">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span>Updated 2 hours ago</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {trendingProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="h-full flex flex-col group hover:border-indigo-500/50 transition-all">
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg",
                    product.tag === "Viral" ? "bg-red-600 text-white" :
                    product.tag === "Hot" ? "bg-orange-600 text-white" :
                    "bg-indigo-600 text-white"
                  )}>
                    {product.tag}
                  </span>
                  {product.isNew && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-lg">
                      New Arrival
                    </span>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <Link to="/analyzer" className="w-full">
                    <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 shadow-none">
                      Analyze Potential
                    </Button>
                  </Link>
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
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-slate-500" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Price</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">Rs. {product.price.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-slate-500" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Margin</div>
                      <div className="text-sm font-bold text-emerald-600">{product.margin}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs text-slate-500 font-medium">Demand: {product.demand}</span>
                  </div>
                  <a 
                    href={`https://www.daraz.pk/catalog/?q=${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:underline flex items-center"
                  >
                    Find on Daraz <ArrowRight className="ml-1 w-3 h-3" />
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Pagination or Load More */}
      <div className="mt-16 text-center">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  );
};

export default TrendingProducts;
