import React from "react";
import { motion } from "motion/react";
import { BookOpen, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Button, Card } from "../components/UI";
import { Link } from "react-router-dom";

const Blog = () => {
  const posts = [
    {
      id: "1",
      title: "How to Start Dropshipping in Pakistan (2026 Guide)",
      excerpt: "Everything you need to know about setting up your Shopify store, finding suppliers, and managing local logistics in Pakistan.",
      author: "Zaid Ahmed",
      date: "April 1, 2026",
      category: "Guide",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "2",
      title: "Top 10 Winning Products for Ramadan 2026",
      excerpt: "Discover the most profitable products to sell during the holy month of Ramadan in Pakistan. From kitchen gadgets to prayer essentials.",
      author: "Hina Khan",
      date: "March 25, 2026",
      category: "Trends",
      image: "https://images.unsplash.com/photo-1519183071298-a2962ffd14f4?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "3",
      title: "TikTok Ads vs Facebook Ads in Pakistan: Which is Better?",
      excerpt: "A detailed comparison of advertising platforms for Pakistani dropshippers. Learn where to spend your marketing budget for maximum ROI.",
      author: "Ali Raza",
      date: "March 18, 2026",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">PakDropSpy Blog</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Insights, tips, and strategies to help you scale your dropshipping business in Pakistan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="h-full flex flex-col group hover:border-indigo-500/50 transition-all">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 shadow-lg">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" /> {post.date}
                  </div>
                  <div className="flex items-center">
                    <User className="w-3 h-3 mr-1" /> {post.author}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                <Link to={`/blog/${post.id}`} className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center hover:underline">
                  Read Full Article <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
