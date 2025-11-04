'use client';

import { useState } from 'react';
import { TrendingUp, DollarSign, Users, Zap, CheckCircle, ArrowRight, Star, Target, Clock, Rocket } from 'lucide-react';

interface BusinessModel {
  id: number;
  name: string;
  description: string;
  setupTime: string;
  initialInvestment: string;
  scalability: number;
  competition: number;
  customerDemand: number;
  passiveIncomeScore: number;
  monthlyPotential: string;
  setupSteps: string[];
  whyItWorks: string[];
  tools: string[];
  skillsRequired: string[];
}

export default function Home() {
  const [selectedModel, setSelectedModel] = useState<BusinessModel | null>(null);

  const businessModels: BusinessModel[] = [
    {
      id: 1,
      name: "Digital Product Store (Notion Templates & Digital Planners)",
      description: "Create and sell digital planners, Notion templates, budget trackers, or productivity tools. One-time creation, infinite sales with zero inventory costs.",
      setupTime: "2-4 weeks",
      initialInvestment: "$50-200",
      scalability: 95,
      competition: 30,
      customerDemand: 85,
      passiveIncomeScore: 90,
      monthlyPotential: "$500-5,000+",
      setupSteps: [
        "Research trending Notion templates and digital planner niches",
        "Create 3-5 high-quality templates using Canva or Notion",
        "Set up a Gumroad or Etsy shop (both have free tiers)",
        "Create product mockups and descriptions",
        "Launch on Product Hunt and share on Reddit/Pinterest",
        "Set up automated email sequences for customers"
      ],
      whyItWorks: [
        "Zero marginal cost - create once, sell infinitely",
        "Huge demand: 20M+ Notion users, millions need organization tools",
        "Low competition in micro-niches (finance trackers for freelancers, etc.)",
        "Fully automated delivery through platforms",
        "Can scale to $10k/month with right marketing"
      ],
      tools: ["Canva Pro ($13/mo)", "Gumroad (free + 10% fee)", "Notion (free)", "Pinterest (free marketing)"],
      skillsRequired: ["Basic design (learnable in 1 week)", "Notion basics", "Copywriting"]
    },
    {
      id: 2,
      name: "Automated Niche Newsletter with Affiliate Revenue",
      description: "Curate valuable content in a specific niche (AI tools, remote jobs, productivity tips) and monetize through affiliate links and sponsorships.",
      setupTime: "1-2 weeks",
      initialInvestment: "$0-50",
      scalability: 90,
      competition: 25,
      customerDemand: 90,
      passiveIncomeScore: 85,
      monthlyPotential: "$300-8,000+",
      setupSteps: [
        "Choose a high-demand niche (AI tools, side hustles, remote work)",
        "Set up Beehiiv or Substack newsletter (free tiers available)",
        "Create a simple landing page with ConvertKit",
        "Join affiliate programs (Amazon, ClickBank, ShareASale)",
        "Post opt-in forms on Reddit, Twitter, and LinkedIn",
        "Schedule content batches using automation tools"
      ],
      whyItWorks: [
        "Email lists are 40x more effective than social media",
        "Affiliate commissions are passive once links are in place",
        "Can grow to 10k subscribers organically in 6-12 months",
        "Sponsorships pay $50-200 per 1,000 subscribers",
        "Mostly automated with right tools and templates"
      ],
      tools: ["Beehiiv (free up to 2,500 subs)", "Zapier (automate content)", "LinkTree (free)", "Canva (free tier)"],
      skillsRequired: ["Content curation", "Basic email marketing", "Copywriting"]
    },
    {
      id: 3,
      name: "Print-on-Demand Merchandise Store",
      description: "Design graphics and sell them on t-shirts, mugs, and phone cases without holding inventory. Printful/Printify handle production and shipping automatically.",
      setupTime: "1 week",
      initialInvestment: "$0-100",
      scalability: 85,
      competition: 40,
      customerDemand: 95,
      passiveIncomeScore: 80,
      monthlyPotential: "$400-3,000+",
      setupSteps: [
        "Find trending niches on Etsy (hobbies, pets, professions)",
        "Create 10-20 designs using Canva templates",
        "Connect Printful to Etsy shop (automated fulfillment)",
        "Optimize product titles with SEO keywords",
        "Run small Pinterest Ads campaign ($5/day)",
        "Batch create 50+ designs over time"
      ],
      whyItWorks: [
        "Zero inventory risk - products made only when ordered",
        "Etsy has 90M active buyers already searching",
        "Trending niches have low competition (dog breed owners, nurses, etc.)",
        "Completely hands-off after setup",
        "Can scale to multiple niches easily"
      ],
      tools: ["Printful (free integration)", "Etsy ($0.20/listing)", "Canva (free)", "Everbe (Etsy research)"],
      skillsRequired: ["Basic graphic design", "Market research", "SEO basics"]
    },
    {
      id: 4,
      name: "Micro-SaaS Tool (No-Code)",
      description: "Build a simple software tool solving a specific problem using no-code platforms. Charge monthly subscriptions for automated recurring revenue.",
      setupTime: "3-6 weeks",
      initialInvestment: "$100-500",
      scalability: 100,
      competition: 20,
      customerDemand: 80,
      passiveIncomeScore: 95,
      monthlyPotential: "$1,000-10,000+",
      setupSteps: [
        "Find a problem on Reddit/Twitter (e.g., 'I need a tool that...')",
        "Build MVP using Bubble.io or Softr + Airtable",
        "Set up Stripe for automated payments",
        "Launch on Product Hunt and Indie Hackers",
        "Create simple tutorial videos for YouTube",
        "Set up customer support automation with Intercom"
      ],
      whyItWorks: [
        "Recurring revenue compounds fast (100 users x $20 = $2k/mo)",
        "Micro-niches have desperate customers willing to pay",
        "No-code means no developer costs",
        "Once built, runs 24/7 automatically",
        "Can sell the business for 3-5x annual revenue later"
      ],
      tools: ["Bubble.io ($29/mo)", "Stripe (2.9% fee)", "Airtable (free tier)", "Intercom (free tier)"],
      skillsRequired: ["No-code development (learnable in 2-3 weeks)", "Basic UI/UX", "Problem validation"]
    },
    {
      id: 5,
      name: "Automated Affiliate Niche Website",
      description: "Create content-rich websites targeting buyer-intent keywords. Earn commissions when visitors click affiliate links and make purchases.",
      setupTime: "4-8 weeks",
      initialInvestment: "$100-300",
      scalability: 90,
      competition: 35,
      customerDemand: 85,
      passiveIncomeScore: 88,
      monthlyPotential: "$500-5,000+",
      setupSteps: [
        "Choose a niche with high affiliate commissions (tech, finance, outdoor gear)",
        "Buy domain and hosting (Hostinger $2.99/mo)",
        "Install WordPress with Astra theme (free)",
        "Research 50 buyer-intent keywords (reviews, best X for Y)",
        "Write 20-30 SEO-optimized articles (or use AI + editing)",
        "Join Amazon Associates, CJ Affiliate, and ShareASale",
        "Build backlinks through guest posts and outreach"
      ],
      whyItWorks: [
        "Ranks in Google for years with minimal updates",
        "Buyer-intent traffic converts at 3-8%",
        "Amazon Associates alone can generate $2k-5k/month",
        "Can be fully outsourced once profitable",
        "Can sell for 30-40x monthly revenue"
      ],
      tools: ["WordPress (free)", "Hostinger ($3/mo)", "Surfer SEO ($29/mo)", "ChatGPT ($20/mo)"],
      skillsRequired: ["SEO basics", "Content writing/editing", "Keyword research"]
    },
    {
      id: 6,
      name: "YouTube Automation Channel (Faceless)",
      description: "Create educational or entertainment YouTube channels without showing your face. Use stock footage, animations, and voiceovers. Monetize through ads and affiliate links.",
      setupTime: "2-3 weeks",
      initialInvestment: "$50-200",
      scalability: 95,
      competition: 30,
      customerDemand: 100,
      passiveIncomeScore: 75,
      monthlyPotential: "$1,000-15,000+",
      setupSteps: [
        "Pick a profitable niche (finance tips, history mysteries, AI news)",
        "Create channel branding with Canva",
        "Write 10 video scripts using ChatGPT + editing",
        "Generate voiceovers with ElevenLabs ($5/mo)",
        "Edit videos using stock footage from Pexels + CapCut (free)",
        "Upload 2-3 videos per week with SEO-optimized titles",
        "Apply for monetization at 1,000 subs + 4,000 watch hours"
      ],
      whyItWorks: [
        "YouTube pays $3-8 per 1,000 views (CPM varies by niche)",
        "Viral videos can earn $5k-20k from single video",
        "Content stays relevant for years (evergreen topics)",
        "Automation channels scale to 10+ with team",
        "Additional revenue from sponsorships and affiliate links"
      ],
      tools: ["CapCut (free)", "ElevenLabs ($5/mo)", "Canva ($13/mo)", "TubeBuddy (free tier)"],
      skillsRequired: ["Video editing basics", "Storytelling", "SEO optimization"]
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-full mb-6">
            <Rocket className="w-4 h-4 text-blue-600 dark:text-blue-300" />
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">Beginner-Friendly Business Models</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Find Your Perfect Business Model
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Low competition, high demand, easily scalable. These are proven business models that work on autopilot once set up correctly.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">One-time setup</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">Passive income potential</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">Low initial investment</span>
            </div>
          </div>
        </div>

        {/* Business Models Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {businessModels.map((model) => (
            <div
              key={model.id}
              onClick={() => setSelectedModel(model)}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-500"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white pr-2">{model.name}</h3>
                <Star className="w-6 h-6 text-yellow-500 flex-shrink-0" />
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{model.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Scalability</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{ width: `${model.scalability}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-green-600">{model.scalability}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Competition</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${model.competition}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-blue-600">{model.competition}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Customer Demand</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500"
                        style={{ width: `${model.customerDemand}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-purple-600">{model.customerDemand}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Passive Income</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-500"
                        style={{ width: `${model.passiveIncomeScore}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-yellow-600">{model.passiveIncomeScore}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-600 dark:text-gray-300">{model.setupTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-green-500" />
                  <span className="text-gray-600 dark:text-gray-300">{model.initialInvestment}</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 p-3 rounded-lg mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Monthly Potential:</span>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">{model.monthlyPotential}</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                View Full Plan
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Detailed View Modal */}
        {selectedModel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
              <button
                onClick={() => setSelectedModel(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-2xl font-bold"
              >
                ×
              </button>

              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">{selectedModel.name}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">{selectedModel.description}</p>

                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
                    <Clock className="w-6 h-6 text-blue-600 dark:text-blue-300 mb-2" />
                    <div className="text-sm text-gray-600 dark:text-gray-300">Setup Time</div>
                    <div className="font-bold text-gray-800 dark:text-white">{selectedModel.setupTime}</div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900 p-4 rounded-lg">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-300 mb-2" />
                    <div className="text-sm text-gray-600 dark:text-gray-300">Initial Investment</div>
                    <div className="font-bold text-gray-800 dark:text-white">{selectedModel.initialInvestment}</div>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-300 mb-2" />
                    <div className="text-sm text-gray-600 dark:text-gray-300">Monthly Potential</div>
                    <div className="font-bold text-gray-800 dark:text-white">{selectedModel.monthlyPotential}</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg">
                    <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-300 mb-2" />
                    <div className="text-sm text-gray-600 dark:text-gray-300">Passive Score</div>
                    <div className="font-bold text-gray-800 dark:text-white">{selectedModel.passiveIncomeScore}/100</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Target className="w-6 h-6 text-blue-600" />
                  Step-by-Step Setup
                </h3>
                <ol className="space-y-3">
                  {selectedModel.setupSteps.map((step, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 dark:text-gray-300 pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Why This Works
                </h3>
                <ul className="space-y-2">
                  {selectedModel.whyItWorks.map((reason, index) => (
                    <li key={index} className="flex gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 dark:text-gray-300">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-600" />
                  Required Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedModel.tools.map((tool, index) => (
                    <span key={index} className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <Users className="w-6 h-6 text-purple-600" />
                  Skills Required
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedModel.skillsRequired.map((skill, index) => (
                    <span key={index} className="bg-purple-100 dark:bg-purple-900 px-4 py-2 rounded-full text-sm font-medium text-purple-700 dark:text-purple-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-xl text-white">
                <h3 className="text-xl font-bold mb-2">Ready to Start?</h3>
                <p className="mb-4">This business model has a {selectedModel.passiveIncomeScore}/100 passive income score and can generate {selectedModel.monthlyPotential} monthly once established.</p>
                <div className="flex gap-3">
                  <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Start Building Now
                  </button>
                  <button
                    onClick={() => setSelectedModel(null)}
                    className="bg-transparent border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                  >
                    Compare Other Models
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">Built to help beginners find low-competition, high-value business opportunities</p>
          <p className="text-sm">All metrics based on market research and real-world case studies</p>
        </div>
      </footer>
    </main>
  );
}
