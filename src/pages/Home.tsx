import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Search, BarChart2, Megaphone, TrendingUp, CheckCircle2, Star, ArrowRight } from "lucide-react";
import { Button, Card } from "../components/UI";

const Home = () => {
  const features = [
    {
      title: "AI Product Finder",
      description: "Find high-demand, low-competition products in the Pakistan market using our advanced AI algorithms.",
      icon: <Search className="w-6 h-6 text-indigo-600" />,
      link: "/finder"
    },
    {
      title: "Profit Calculator",
      description: "Analyze cost price, selling price, and profit margins specifically for Pakistani dropshipping stores.",
      icon: <BarChart2 className="w-6 h-6 text-violet-600" />,
      link: "/analyzer"
    },
    {
      title: "Ad Ideas Generator",
      description: "Get scroll-stopping TikTok and Facebook ad hooks and copies tailored for the local audience.",
      icon: <Megaphone className="w-6 h-6 text-pink-600" />,
      link: "/ad-generator"
    },
    {
      title: "Pakistan Market Data",
      description: "Access real-time trending data from Daraz, AliExpress, and local social media trends.",
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      link: "/trending"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Enter Keyword",
      description: "Input a niche or product keyword you're interested in."
    },
    {
      number: "02",
      title: "AI Analyzes Market",
      description: "Our AI scans current trends, competition, and demand in Pakistan."
    },
    {
      number: "03",
      title: "Get Winning Products",
      description: "Receive a curated list of products with high profit potential."
    }
  ];

  const testimonials = [
    {
      name: "Ahmed Khan",
      role: "Shopify Store Owner",
      content: "PakDropSpy helped me find my first winning product in just 10 minutes. My sales tripled in the first month!",
      avatar: "https://i.pravatar.cc/150?u=ahmed"
    },
    {
      name: "Sara Malik",
      role: "E-commerce Entrepreneur",
      content: "The Ad Ideas Generator is a lifesaver. I don't have to spend hours thinking about TikTok hooks anymore.",
      avatar: "https://i.pravatar.cc/150?u=sara"
    },
    {
      name: "Zainab Ali",
      role: "Dropshipping Beginner",
      content: "As a beginner, I was lost. This tool gave me the data I needed to launch my store with confidence.",
      avatar: "https://i.pravatar.cc/150?u=zainab"
    }
  ];

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-800 mb-8">
              🚀 #1 Product Finder for Pakistan
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
              Find Winning Dropshipping <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
                Products in Pakistan
              </span> with AI
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Stop wasting money on bad products. Discover trending products, analyze profit margins, and launch your store faster with PakDropSpy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/finder">
                <Button size="lg" className="w-full sm:w-auto">
                  Find Winning Products <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/analyzer">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Analyze Product
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 via-transparent to-transparent z-10 h-full w-full"></div>
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
              alt="Dashboard Preview"
              className="rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-5xl mx-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Powerful Features for Your Success</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Everything you need to dominate the Pakistani dropshipping market in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="p-8 h-full flex flex-col">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow">{feature.description}</p>
                <Link to={feature.link} className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center hover:underline">
                  Try it now <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">How PakDropSpy Works</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Three simple steps to find your next winning product.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="relative text-center">
                <div className="text-8xl font-black text-indigo-600/10 dark:text-indigo-400/10 absolute -top-12 left-1/2 -translate-x-1/2">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 relative z-10">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 relative z-10">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Trusted by 5,000+ Pakistani Sellers</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Join thousands of successful entrepreneurs who are scaling their businesses.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <Card key={idx} className="p-8">
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-8 italic">"{t.content}"</p>
              <div className="flex items-center space-x-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-500">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Choose the plan that fits your business needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="p-10 border-2 border-transparent">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Free Plan</h3>
            <p className="text-slate-500 dark:text-slate-500 mb-8">Perfect for beginners exploring the market.</p>
            <div className="text-4xl font-bold text-slate-900 dark:text-white mb-8">PKR 0 <span className="text-lg font-normal text-slate-500">/mo</span></div>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> 5 Product searches per day</li>
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Basic product analysis</li>
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Trending products list</li>
            </ul>
            <Button variant="outline" className="w-full">Get Started Free</Button>
          </Card>
          <Card className="p-10 border-2 border-indigo-600 relative">
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold">Most Popular</div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Pro Plan</h3>
            <p className="text-slate-500 dark:text-slate-500 mb-8">For serious sellers who want full access.</p>
            <div className="text-4xl font-bold text-slate-900 dark:text-white mb-8">PKR 2,500 <span className="text-lg font-normal text-slate-500">/mo</span></div>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Unlimited product searches</li>
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Advanced AI analyzer</li>
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Ad Ideas Generator</li>
              <li className="flex items-center text-slate-600 dark:text-slate-400"><CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3" /> Priority support</li>
            </ul>
            <Button className="w-full">Go Pro Now</Button>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white blur-[100px] rounded-full"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-white blur-[100px] rounded-full"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">Ready to Find Your Next Winner?</h2>
          <p className="text-indigo-100 text-lg mb-12 max-w-2xl mx-auto relative z-10">Join thousands of Pakistani sellers who are using PakDropSpy to build profitable dropshipping businesses.</p>
          <Link to="/finder" className="relative z-10">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-none">
              Start Searching Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
