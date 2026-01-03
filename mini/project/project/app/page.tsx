"use client";

import { motion } from "framer-motion";
import { BookOpen, Code2, GraduationCap, Target, Trophy, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-accent">
      {/* Header with Logo */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold">Career Hive</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Your One-Stop Solution for
            <span className="text-primary block mt-2">Interview Preparation</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Master Data Structures, Algorithms, and everything you need to ace your technical interviews. 
            Join thousands of successful developers who trusted Career Hive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium text-lg shadow-lg"
            >
              Start Learning
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-medium text-lg"
            >
              View Curriculum
            </motion.button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {/* Feature Cards */}
          <FeatureCard
            icon={<Code2 className="w-10 h-10" />}
            title="Comprehensive DSA"
            description="Master all essential Data Structures and Algorithms with our structured learning path."
          />
          <FeatureCard
            icon={<Target className="w-10 h-10" />}
            title="Interview Preparation"
            description="Get ready for technical interviews at top tech companies with our curated content."
          />
          <FeatureCard
            icon={<Trophy className="w-10 h-10" />}
            title="Practice Problems"
            description="Solve carefully selected problems that frequently appear in technical interviews."
          />
          <FeatureCard
            icon={<BookOpen className="w-10 h-10" />}
            title="Learning Resources"
            description="Access comprehensive study materials, video explanations, and coding examples."
          />
          <FeatureCard
            icon={<Users className="w-10 h-10" />}
            title="Mock Interviews"
            description="Practice with peers and get feedback to improve your interview performance."
          />
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl font-bold mb-12">Join Our Success Story</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="5K+" label="Success Stories" />
            <StatCard number="1000+" label="Practice Problems" />
            <StatCard number="100+" label="Mock Interviews" />
            <StatCard number="95%" label="Success Rate" />
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-card p-6 rounded-xl shadow-lg border border-border"
    >
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="p-4">
      <div className="text-3xl font-bold text-primary mb-2">{number}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  );
}