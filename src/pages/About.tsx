import React from "react";
import { motion } from "motion/react";
import { Info, Target, Users, ShieldCheck, Mail, MapPin, Phone } from "lucide-react";
import { Card } from "../components/UI";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-20">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">About PakDropSpy</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          We are on a mission to empower Pakistani entrepreneurs with data-driven insights.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Our Story</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            PakDropSpy was born out of a simple observation: Pakistani dropshippers were struggling to find products that actually worked in the local market. Most tools were focused on the US or Europe, leaving local sellers guessing.
          </p>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            We decided to build a tool specifically for Pakistan. By combining advanced AI with local market data from Daraz, AliExpress, and social media, we've created the ultimate research companion for Pakistani sellers.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">5,000+</div>
              <div className="text-sm text-slate-500">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">10k+</div>
              <div className="text-sm text-slate-500">Products Analyzed</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-600/10 blur-[100px] rounded-full"></div>
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2426"
            alt="Team working"
            className="rounded-3xl shadow-2xl relative z-10"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="p-8">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center mb-6">
            <Target className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            To provide the most accurate and actionable market data to help Pakistani entrepreneurs build sustainable businesses.
          </p>
        </Card>
        <Card className="p-8">
          <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/20 rounded-2xl flex items-center justify-center mb-6">
            <Users className="w-6 h-6 text-violet-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Our Community</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            We believe in growing together. Our community of sellers shares insights and supports each other in their journey.
          </p>
        </Card>
        <Card className="p-8">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center mb-6">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Our Values</h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            Transparency, accuracy, and innovation are at the heart of everything we do at PakDropSpy.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default About;
