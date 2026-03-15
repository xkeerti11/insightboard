import Link from "next/link";
import {
  BarChart2,
  Users,
  DollarSign,
  Shield,
  Zap,
  Globe,
  Check,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Menu,
} from "lucide-react";

const features = [
  { icon: BarChart2, title: "Real-time Analytics", description: "Track user behavior, revenue, and growth metrics with live updating charts and dashboards." },
  { icon: Users, title: "User Management", description: "Complete user lifecycle management with roles, permissions, and activity tracking." },
  { icon: DollarSign, title: "Revenue Tracking", description: "Monitor MRR, ARR, churn rate, and revenue trends with detailed breakdowns." },
  { icon: Zap, title: "Team Collaboration", description: "Invite team members, assign roles, and collaborate with shared dashboards." },
  { icon: Globe, title: "API Access", description: "Full REST API with authentication, rate limiting, and comprehensive documentation." },
  { icon: Shield, title: "Secure & Private", description: "Enterprise-grade security with 2FA, encryption at rest, and SOC 2 compliance." },
];

const pricingPlans = [
  { name: "Free", price: "\u20b90", period: "/month", features: ["1 Project", "1,000 Users", "Basic Analytics", "Email Support", "7-day data retention"], cta: "Get Started Free", popular: false },
  { name: "Pro", price: "\u20b9999", period: "/month", features: ["Unlimited Projects", "50,000 Users", "Advanced Analytics", "Priority Support", "1-year data retention", "API Access", "Team Collaboration"], cta: "Start Pro Trial", popular: true },
  { name: "Enterprise", price: "Custom", period: "", features: ["Unlimited Everything", "Dedicated Support", "Custom Integrations", "SLA Guarantee", "Unlimited data retention", "SSO & SAML", "Audit Logs"], cta: "Contact Sales", popular: false },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/landing" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
              <BarChart2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">InsightBoard</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900">Features</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">Pricing</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-slate-900">About</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/sign-in" className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 sm:block">Sign In</Link>
            <Link
              href="/sign-up"
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600 transition-colors"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 mb-6">
            <Zap className="h-4 w-4" />
            Now in Beta — Free to use
          </div>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            The Analytics Dashboard Built for{" "}
            <span className="text-indigo-500">Modern Startups</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Track users, revenue, and growth metrics in real-time. No setup required.
            Beautiful dashboards that help you make data-driven decisions faster.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-500/25"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              See Demo
            </Link>
          </div>
          {/* Hero Image Mockup */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-200/50">
              <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <div className="ml-4 flex-1 rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-400">
                  insightboard.vercel.app/dashboard
                </div>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden rounded-b-lg bg-slate-50">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid w-full max-w-4xl grid-cols-4 gap-4 p-8">
                    {[
                      { label: "Total Users", value: "12,847", color: "bg-indigo-500" },
                      { label: "Revenue", value: "\u20b92,45,000", color: "bg-emerald-500" },
                      { label: "Signups", value: "284", color: "bg-blue-500" },
                      { label: "Churn", value: "2.4%", color: "bg-amber-500" },
                    ].map((card) => (
                      <div key={card.label} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                        <div className={`mb-2 h-2 w-8 rounded-full ${card.color}`} />
                        <p className="text-xs text-slate-500">{card.label}</p>
                        <p className="mt-1 text-lg font-bold text-slate-900">{card.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Everything you need to grow</h2>
            <p className="mt-4 text-lg text-slate-600">Powerful analytics tools designed for modern product teams.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50">
                  <feature.icon className="h-6 w-6 text-indigo-500" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#0f172a] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { value: "10,000+", label: "Users" },
              { value: "\u20b950Cr+", label: "Revenue Tracked" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-slate-600">Start free. Scale when you&apos;re ready.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-xl border p-8 ${
                  plan.popular
                    ? "border-indigo-500 shadow-lg shadow-indigo-500/10"
                    : "border-slate-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-3 py-1 text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-sm text-slate-500">{plan.period}</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check className="h-4 w-4 text-indigo-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/sign-up"
                  className={`mt-8 block w-full rounded-lg py-2.5 text-center text-sm font-medium transition-colors ${
                    plan.popular
                      ? "bg-indigo-500 text-white hover:bg-indigo-600"
                      : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold text-slate-900">Loved by founders</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { name: "Arjun Mehta", role: "CEO, TechStartup", quote: "InsightBoard replaced 3 tools for us. The real-time analytics are incredibly powerful." },
              { name: "Priya Sharma", role: "Product Manager, GrowthCo", quote: "Finally a dashboard that doesn't require a PhD to set up. Clean, fast, and intuitive." },
              { name: "Rohan Kapoor", role: "CTO, ScaleApp", quote: "The API access and team features make it perfect for our engineering workflow." },
            ].map((testimonial) => (
              <div key={testimonial.name} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-medium text-indigo-700">
                    {testimonial.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
                  <BarChart2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold text-slate-900">InsightBoard</span>
              </div>
              <p className="mt-4 text-sm text-slate-500">Track everything. Decide faster. Grow smarter.</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#features" className="text-sm text-slate-500 hover:text-slate-900">Features</a></li>
                <li><a href="#pricing" className="text-sm text-slate-500 hover:text-slate-900">Pricing</a></li>
                <li><Link href="/dashboard" className="text-sm text-slate-500 hover:text-slate-900">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#about" className="text-sm text-slate-500 hover:text-slate-900">About</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-slate-900">Blog</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-slate-900">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">Legal</h4>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-sm text-slate-500 hover:text-slate-900">Privacy</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-slate-900">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 md:flex-row">
            <p className="text-sm text-slate-500">&copy; 2026 InsightBoard. Built by Keerti Singh</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-400 hover:text-slate-600"><Github className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-600"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-600"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
