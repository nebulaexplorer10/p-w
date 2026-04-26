"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Globe,
  Swords,
  Shield,
  Users,
  TrendingUp,
  Factory,
  ScrollText,
  Landmark,
  ChevronDown,
  Play,
  Zap,
  Crown,
  Castle,
  Target,
  Handshake,
  BarChart3,
  ArrowRight,
  Star,
  Menu,
  X,
  ExternalLink,
  MessageSquare,
  Trophy,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/* ─── Animated Section Wrapper ─── */
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ─── Counter Animation Hook ─── */
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return { count, ref };
}

/* ─── Navigation ─── */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Alliances", href: "#alliances" },
    { label: "War", href: "#war" },
    { label: "Community", href: "#community" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
              <Crown className="w-5 h-5 text-background" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Politics & War
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              Login
            </Button>
            <Button
              size="sm"
              className="bg-gold hover:bg-gold-light text-background font-semibold"
            >
              Play Free
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-border"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm text-muted-foreground hover:text-gold transition-colors py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  Login
                </Button>
                <Button
                  size="sm"
                  className="bg-gold hover:bg-gold-light text-background font-semibold w-full"
                >
                  Play Free
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-banner.png"
          alt=""
          className="w-full h-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-[10%] w-20 h-20 rounded-full border border-gold/20 bg-gold/5 hidden lg:block"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-48 right-[15%] w-14 h-14 rounded-full border border-war-red/20 bg-war-red/5 hidden lg:block"
      />
      <motion.div
        animate={{ y: [-5, 15, -5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-48 left-[20%] w-10 h-10 rounded-full border border-gold/15 bg-gold/3 hidden lg:block"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-1.5 text-gold border-gold/30 bg-gold/10"
          >
            <Zap className="w-3 h-3 mr-1" />
            Free to Play — No Downloads Required
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Rule Your Nation.
          <br />
          <span className="text-gold text-glow-gold">Shape the World.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Create your own country, forge powerful alliances, wage strategic wars,
          and navigate the complex world of international politics in the most
          immersive political strategy game online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            className="bg-gold hover:bg-gold-light text-background font-bold text-lg px-8 py-6 glow-gold transition-all duration-300 hover:scale-105"
          >
            <Play className="w-5 h-5 mr-2" />
            Create Your Nation
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="lg"
                className="border-gold/30 hover:border-gold/60 hover:bg-gold/10 px-8 py-6"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Trailer
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-strong max-w-2xl">
              <DialogHeader>
                <DialogTitle>Politics & War — Gameplay Trailer</DialogTitle>
              </DialogHeader>
              <div className="aspect-video rounded-lg overflow-hidden bg-black/50 flex items-center justify-center">
                <div className="text-center p-8">
                  <Globe className="w-16 h-16 text-gold mx-auto mb-4 animate-float" />
                  <p className="text-muted-foreground">
                    Experience the thrill of nation-building and global diplomacy
                  </p>
                  <p className="text-sm text-muted-foreground/60 mt-2">
                    Trailer coming soon
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span>4.5/5 Rating</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-gold" />
            <span>100K+ Players</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-muted-foreground/40 hidden sm:block" />
          <div className="hidden sm:flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-gold" />
            <span>Since 2014</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-16"
        >
          <a
            href="#features"
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-gold transition-colors"
          >
            <span className="text-sm">Discover More</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Features Section ─── */
const features = [
  {
    icon: Castle,
    title: "Nation Building",
    description:
      "Design your nation from the ground up. Choose your government, set policies, build infrastructure, and guide your people to prosperity or ruin.",
    color: "text-gold",
    bgColor: "bg-gold/10",
    borderColor: "border-gold/20",
  },
  {
    icon: Swords,
    title: "Strategic Warfare",
    description:
      "Plan and execute military campaigns against other nations. Manage armies, navies, and air forces across multiple fronts.",
    color: "text-war-red",
    bgColor: "bg-war-red/10",
    borderColor: "border-war-red/20",
  },
  {
    icon: Handshake,
    title: "Diplomacy & Trade",
    description:
      "Forge alliances, negotiate peace treaties, and establish trade agreements. Every diplomatic decision shapes the global landscape.",
    color: "text-peace-green",
    bgColor: "bg-peace-green/10",
    borderColor: "border-peace-green/20",
  },
  {
    icon: Factory,
    title: "Economy & Resources",
    description:
      "Manage your nation's economy, control resources, build industries, and develop technology to gain competitive advantages.",
    color: "text-amber-glow",
    bgColor: "bg-amber-glow/10",
    borderColor: "border-amber-glow/20",
  },
  {
    icon: ScrollText,
    title: "Government & Policies",
    description:
      "Choose your government type, enact domestic policies, manage political parties, and respond to national events.",
    color: "text-gold",
    bgColor: "bg-gold/10",
    borderColor: "border-gold/20",
  },
  {
    icon: Landmark,
    title: "Global Politics",
    description:
      "Participate in international organizations, vote on global resolutions, and compete for influence on the world stage.",
    color: "text-peace-green",
    bgColor: "bg-peace-green/10",
    borderColor: "border-peace-green/20",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-3 py-1 text-gold border-gold/30 bg-gold/10"
          >
            Core Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Build. Fight.{" "}
            <span className="text-gold">Negotiate.</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Every decision matters. From the smallest policy change to the
            largest military campaign, your choices echo across the globe.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 0.1}>
              <Card
                className={`group relative overflow-hidden border ${feature.borderColor} bg-card/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works Section ─── */
const steps = [
  {
    step: "01",
    title: "Create Your Nation",
    description:
      "Choose your nation's name, flag, continent, and government type. Define your national identity and set your initial policies.",
    icon: Castle,
  },
  {
    step: "02",
    title: "Build Your Economy",
    description:
      "Develop cities, manage resources, establish trade routes, and grow your GDP. A strong economy is the foundation of power.",
    icon: TrendingUp,
  },
  {
    step: "03",
    title: "Join or Create an Alliance",
    description:
      "Find allies who share your goals or create your own alliance. Strength in numbers is key to surviving global conflicts.",
    icon: Shield,
  },
  {
    step: "04",
    title: "Wage War & Negotiate Peace",
    description:
      "Declare wars, plan military operations, and negotiate peace treaties. Every conflict reshapes the political landscape.",
    icon: Swords,
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-3 py-1 text-gold border-gold/30 bg-gold/10"
          >
            Getting Started
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How It <span className="text-gold">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From nation creation to global domination — here&apos;s your path to
            power.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={step.step} delay={i * 0.15}>
              <div className="relative group">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-gradient-to-r from-gold/40 to-transparent" />
                )}

                <div className="text-center">
                  <div className="relative inline-flex mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-all duration-300 group-hover:scale-110">
                      <step.icon className="w-9 h-9 text-gold" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold text-background text-xs font-bold flex items-center justify-center">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Nation Preview Section ─── */
function NationPreviewSection() {
  const [activeTab, setActiveTab] = useState("military");

  const nationStats = {
    name: "Republic of Aurelia",
    leader: "Commander Vex",
    continent: "North America",
    government: "Democracy",
    score: 42850,
    cities: 12,
  };

  const militaryStats = [
    { label: "Soldiers", value: 84500, max: 100000, color: "bg-gold" },
    { label: "Tanks", value: 3200, max: 5000, color: "bg-war-red" },
    { label: "Aircraft", value: 1800, max: 3000, color: "bg-amber-glow" },
    { label: "Ships", value: 450, max: 800, color: "bg-peace-green" },
  ];

  const economyStats = [
    { label: "GDP", value: "$12.4B", change: "+8.3%", positive: true },
    { label: "Revenue", value: "$2.1B", change: "+5.1%", positive: true },
    { label: "Expenses", value: "$1.8B", change: "-2.4%", positive: true },
    { label: "Trade Balance", value: "+$340M", change: "+12%", positive: true },
  ];

  const resourceStats = [
    { label: "Oil", value: 8450, unit: "bbl", icon: "🛢️" },
    { label: "Steel", value: 6200, unit: "tons", icon: "⚒️" },
    { label: "Uranium", value: 1200, unit: "kg", icon: "⚛️" },
    { label: "Food", value: 15000, unit: "tons", icon: "🌾" },
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/nation.png"
          alt=""
          className="w-full h-full object-cover opacity-15"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-3 py-1 text-gold border-gold/30 bg-gold/10"
          >
            Nation Dashboard
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Your Nation,{" "}<span className="text-gold">Your Rules</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Manage every aspect of your nation through an intuitive dashboard.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Nation Info Card */}
            <Card className="lg:col-span-2 glass border-gold/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-2xl">
                    🏛️
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gold">
                      {nationStats.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Led by {nationStats.leader}
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Badge
                        variant="secondary"
                        className="text-xs bg-gold/10 text-gold border-gold/20"
                      >
                        {nationStats.continent}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-peace-green/10 text-peace-green border-peace-green/20"
                      >
                        {nationStats.government}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/50 rounded-xl p-4 text-center border border-border">
                    <p className="text-2xl font-bold text-gold">
                      {nationStats.score.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      National Score
                    </p>
                  </div>
                  <div className="bg-background/50 rounded-xl p-4 text-center border border-border">
                    <p className="text-2xl font-bold text-amber-glow">
                      {nationStats.cities}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Cities</p>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-gold/5 border border-gold/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="w-4 h-4 text-gold" />
                    <span className="text-sm font-medium text-gold">
                      Global Rank: #847
                    </span>
                  </div>
                  <Progress value={72} className="h-2 bg-gold/10 [&>div]:bg-gold" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Top 15% of all nations
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Stats */}
            <Card className="lg:col-span-3 glass border-gold/20">
              <CardContent className="p-6">
                <Tabs
                  value={activeTab}
                  onValueChange={setActiveTab}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-3 bg-background/50">
                    <TabsTrigger
                      value="military"
                      className="data-[state=active]:bg-war-red/20 data-[state=active]:text-war-red"
                    >
                      <Swords className="w-4 h-4 mr-1.5" />
                      Military
                    </TabsTrigger>
                    <TabsTrigger
                      value="economy"
                      className="data-[state=active]:bg-peace-green/20 data-[state=active]:text-peace-green"
                    >
                      <TrendingUp className="w-4 h-4 mr-1.5" />
                      Economy
                    </TabsTrigger>
                    <TabsTrigger
                      value="resources"
                      className="data-[state=active]:bg-amber-glow/20 data-[state=active]:text-amber-glow"
                    >
                      <Factory className="w-4 h-4 mr-1.5" />
                      Resources
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="military" className="mt-6 space-y-4">
                    {militaryStats.map((stat) => (
                      <div key={stat.label}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span>{stat.label}</span>
                          <span className="text-muted-foreground">
                            {stat.value.toLocaleString()} / {stat.max.toLocaleString()}
                          </span>
                        </div>
                        <Progress
                          value={(stat.value / stat.max) * 100}
                          className={`h-2 bg-muted [&>div]:${stat.color}`}
                        />
                      </div>
                    ))}
                    <div className="pt-2 flex items-center gap-2 text-sm text-war-red">
                      <Target className="w-4 h-4" />
                      <span>Military Readiness: 84%</span>
                    </div>
                  </TabsContent>

                  <TabsContent value="economy" className="mt-6">
                    <div className="grid grid-cols-2 gap-4">
                      {economyStats.map((stat) => (
                        <div
                          key={stat.label}
                          className="bg-background/50 rounded-xl p-4 border border-border"
                        >
                          <p className="text-xs text-muted-foreground">
                            {stat.label}
                          </p>
                          <p className="text-xl font-bold mt-1">{stat.value}</p>
                          <span
                            className={`text-xs font-medium ${
                              stat.positive ? "text-peace-green" : "text-war-red"
                            }`}
                          >
                            {stat.change}
                          </span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="resources" className="mt-6">
                    <div className="grid grid-cols-2 gap-4">
                      {resourceStats.map((stat) => (
                        <div
                          key={stat.label}
                          className="bg-background/50 rounded-xl p-4 border border-border flex items-center gap-3"
                        >
                          <span className="text-2xl">{stat.icon}</span>
                          <div>
                            <p className="text-xs text-muted-foreground">
                              {stat.label}
                            </p>
                            <p className="text-lg font-bold">
                              {stat.value.toLocaleString()}{" "}
                              <span className="text-xs text-muted-foreground font-normal">
                                {stat.unit}
                              </span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Alliance Section ─── */
const alliances = [
  {
    name: "The Vanguard Pact",
    members: 142,
    score: "12.4M",
    color: "from-gold/20 to-gold/5",
    borderColor: "border-gold/30",
    description: "A defensive alliance committed to mutual protection and economic prosperity.",
    badge: "Top Alliance",
  },
  {
    name: "Iron Coalition",
    members: 98,
    score: "9.8M",
    color: "from-war-red/20 to-war-red/5",
    borderColor: "border-war-red/30",
    description: "Military-focused alliance with aggressive expansion strategies.",
    badge: "Most Active",
  },
  {
    name: "Pacific Republic",
    members: 115,
    score: "8.2M",
    color: "from-peace-green/20 to-peace-green/5",
    borderColor: "border-peace-green/30",
    description: "Diplomatic alliance promoting peace, trade, and cooperation.",
    badge: "Fastest Growing",
  },
];

function AllianceSection() {
  return (
    <section id="alliances" className="py-24 px-4 relative">
      <div className="absolute inset-0">
        <img
          src="/images/alliance.png"
          alt=""
          className="w-full h-full object-cover opacity-10"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-3 py-1 text-gold border-gold/30 bg-gold/10"
          >
            Alliance System
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Strength in <span className="text-gold">Unity</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            No nation stands alone. Join powerful alliances, forge unbreakable
            bonds, and dominate the world together.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {alliances.map((alliance, i) => (
            <AnimatedSection key={alliance.name} delay={i * 0.15}>
              <Card
                className={`group overflow-hidden border ${alliance.borderColor} bg-card/50 hover:bg-card/80 transition-all duration-300 hover:-translate-y-1`}
              >
                <div
                  className={`h-2 bg-gradient-to-r ${alliance.color}`}
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-gold" />
                      <h3 className="font-bold text-lg">{alliance.name}</h3>
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-xs bg-gold/10 text-gold border-gold/20"
                    >
                      {alliance.badge}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {alliance.description}
                  </p>
                  <div className="flex justify-between text-sm">
                    <div>
                      <p className="text-muted-foreground">Members</p>
                      <p className="font-bold">{alliance.members}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-muted-foreground">Total Score</p>
                      <p className="font-bold text-gold">{alliance.score}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* Alliance Features */}
        <AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Users,
                title: "Shared Banks",
                desc: "Pool resources for mutual growth",
              },
              {
                icon: Shield,
                title: "Mutual Defense",
                desc: "An attack on one is an attack on all",
              },
              {
                icon: Handshake,
                title: "Diplomatic Treaties",
                desc: "Negotiate as a unified bloc",
              },
              {
                icon: BarChart3,
                title: "Alliance Wars",
                desc: "Coordinate massive military campaigns",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="glass rounded-xl p-4 text-center hover:border-gold/30 transition-colors"
              >
                <feat.icon className="w-8 h-8 text-gold mx-auto mb-2" />
                <h4 className="font-semibold text-sm">{feat.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{feat.desc}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── War Section ─── */
function WarSection() {
  return (
    <section id="war" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/war.png"
          alt=""
          className="w-full h-full object-cover opacity-15"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/95 to-background/80" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <Badge
              variant="secondary"
              className="mb-4 px-3 py-1 text-war-red border-war-red/30 bg-war-red/10"
            >
              Warfare System
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Wage War,{" "}
              <span className="text-war-red">Claim Victory</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Plan strategic military operations, deploy your forces across
              multiple fronts, and emerge victorious from the crucible of war.
              Every battle reshapes the world order.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Swords,
                  title: "Ground Wars",
                  desc: "Deploy soldiers and tanks to conquer enemy territory",
                },
                {
                  icon: Target,
                  title: "Airstrikes",
                  desc: "Launch precision attacks to cripple enemy infrastructure",
                },
                {
                  icon: Globe,
                  title: "Naval Battles",
                  desc: "Control the seas and blockade enemy ports",
                },
                {
                  icon: Zap,
                  title: "Missile Strikes",
                  desc: "Unleash devastating long-range attacks on critical targets",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-war-red/10 border border-war-red/20 flex items-center justify-center shrink-0 group-hover:bg-war-red/20 transition-colors">
                    <item.icon className="w-5 h-5 text-war-red" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {/* War Simulation Card */}
            <Card className="glass border-war-red/20 glow-red">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Swords className="w-5 h-5 text-war-red" />
                    Active War
                  </h3>
                  <Badge className="bg-war-red/20 text-war-red border-war-red/30 animate-pulse">
                    In Progress
                  </Badge>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-xl mb-2">
                      🏛️
                    </div>
                    <p className="text-sm font-medium">Aurelia</p>
                    <p className="text-xs text-muted-foreground">Score: 42.8K</p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="text-2xl font-bold text-war-red">VS</div>
                    <span className="text-xs text-muted-foreground mt-1">
                      Turn 3 of 5
                    </span>
                  </div>

                  <div className="text-center">
                    <div className="w-14 h-14 rounded-xl bg-war-red/10 border border-war-red/20 flex items-center justify-center text-xl mb-2">
                      ⚔️
                    </div>
                    <p className="text-sm font-medium">Drakonia</p>
                    <p className="text-xs text-muted-foreground">Score: 38.5K</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gold">Aurelia HP</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} className="h-2 bg-muted [&>div]:bg-gold" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-war-red">Drakonia HP</span>
                      <span>45%</span>
                    </div>
                    <Progress value={45} className="h-2 bg-muted [&>div]:bg-war-red" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  <div className="bg-background/50 rounded-lg p-2 border border-border">
                    <p className="text-xs text-muted-foreground">Attacks</p>
                    <p className="font-bold text-gold">7</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-2 border border-border">
                    <p className="text-xs text-muted-foreground">Damage</p>
                    <p className="font-bold text-war-red">$1.2B</p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-2 border border-border">
                    <p className="text-xs text-muted-foreground">Loot</p>
                    <p className="font-bold text-peace-green">$340M</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Stat Card Component ─── */
function StatCard({
  stat,
  delay,
}: {
  stat: { value: number; label: string; icon: React.ElementType; suffix: string };
  delay: number;
}) {
  const { count, ref } = useCounter(stat.value);
  return (
    <AnimatedSection delay={delay}>
      <div
        ref={ref}
        className="glass rounded-2xl p-6 text-center hover:border-gold/30 transition-colors"
      >
        <stat.icon className="w-8 h-8 text-gold mx-auto mb-3" />
        <p className="text-3xl sm:text-4xl font-bold text-gold">
          {count.toLocaleString()}
          {stat.suffix}
        </p>
        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
      </div>
    </AnimatedSection>
  );
}

/* ─── Community Stats Section ─── */
function CommunityStatsSection() {
  const stats = [
    { value: 42500, label: "Active Nations", icon: Globe, suffix: "+" },
    { value: 850, label: "Alliances", icon: Shield, suffix: "+" },
    { value: 12000, label: "Wars Fought", icon: Swords, suffix: "+" },
    { value: 100000, label: "Players", icon: Users, suffix: "+" },
  ];

  return (
    <section id="community" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-3 py-1 text-gold border-gold/30 bg-gold/10"
          >
            Community
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            A Thriving <span className="text-gold">World</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join a vibrant community of strategists, diplomats, and conquerors
            from around the globe.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 0.1} />
          ))}
        </div>

        {/* Testimonials */}
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "I've been playing for 3 years and the political depth is unmatched. The alliances feel real, the wars are intense.",
                author: "Strategist_X",
                role: "Alliance Leader",
                stars: 5,
              },
              {
                quote:
                  "The community is incredible. I've made friends from all over the world planning military campaigns together.",
                author: "DiplomatPrime",
                role: "Nation Ruler",
                stars: 5,
              },
              {
                quote:
                  "Where else can you manage an economy, fight wars, and negotiate peace treaties all in one game? Simply amazing.",
                author: "Emperor_Kai",
                role: "Veteran Player",
                stars: 4,
              },
            ].map((testimonial, i) => (
              <Card
                key={testimonial.author}
                className="glass border-gold/10 hover:border-gold/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-4 h-4 ${
                          j < testimonial.stars
                            ? "text-gold fill-gold"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-xs font-bold text-gold">
                      {testimonial.author[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Diplomacy Section ─── */
function DiplomacySection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/diplomacy.png"
          alt=""
          className="w-full h-full object-cover opacity-10"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/95 to-background/80" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={0.2} className="order-2 lg:order-1">
            <Card className="glass border-peace-green/20">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <ScrollText className="w-5 h-5 text-peace-green" />
                  Active Treaties
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      type: "MDP",
                      name: "Mutual Defense Pact",
                      with: "Iron Coalition",
                      status: "Active",
                      color: "text-peace-green",
                    },
                    {
                      type: "NAP",
                      name: "Non-Aggression Pact",
                      with: "Pacific Republic",
                      status: "Active",
                      color: "text-gold",
                    },
                    {
                      type: "PT",
                      name: "Peace Treaty",
                      with: "Shadow Dominion",
                      status: "Expiring",
                      color: "text-amber-glow",
                    },
                    {
                      type: "TA",
                      name: "Trade Agreement",
                      with: "Northern Alliance",
                      status: "Active",
                      color: "text-peace-green",
                    },
                  ].map((treaty) => (
                    <div
                      key={treaty.type + treaty.with}
                      className="flex items-center justify-between bg-background/50 rounded-lg p-3 border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-peace-green/10 flex items-center justify-center text-xs font-bold text-peace-green">
                          {treaty.type}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{treaty.name}</p>
                          <p className="text-xs text-muted-foreground">
                            with {treaty.with}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${treaty.color} bg-current/10`}
                      >
                        {treaty.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection className="order-1 lg:order-2">
            <Badge
              variant="secondary"
              className="mb-4 px-3 py-1 text-peace-green border-peace-green/30 bg-peace-green/10"
            >
              Diplomacy
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              The Art of{" "}
              <span className="text-peace-green">Diplomacy</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Not every conflict needs to end in blood. Master the art of
              negotiation, form treaties, and build lasting peace — or use
              diplomacy as a weapon of its own.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Handshake,
                  title: "Treaty System",
                  desc: "Form mutual defense pacts, non-aggression pacts, and peace treaties",
                },
                {
                  icon: MessageSquare,
                  title: "International Forums",
                  desc: "Debate global issues and influence world opinion",
                },
                {
                  icon: Crown,
                  title: "Political Influence",
                  desc: "Build soft power and shape international law",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-peace-green/10 border border-peace-green/20 flex items-center justify-center shrink-0 group-hover:bg-peace-green/20 transition-colors">
                    <item.icon className="w-5 h-5 text-peace-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */
function CTASection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <Card className="relative overflow-hidden border-gold/30 glow-gold">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-war-red/10" />
            <CardContent className="relative p-8 sm:p-12 text-center">
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <Globe className="w-16 h-16 text-gold mx-auto mb-6" />
              </motion.div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Ready to Rule?
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                Join thousands of players building nations, forging alliances,
                and waging wars. Your empire awaits.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gold hover:bg-gold-light text-background font-bold text-lg px-10 py-6 glow-gold transition-all duration-300 hover:scale-105"
                >
                  Create Your Nation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gold/30 hover:border-gold/60 hover:bg-gold/10 px-10 py-6"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground/60 mt-6">
                Free to play • No download required • Play in your browser
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
                <Crown className="w-5 h-5 text-background" />
              </div>
              <span className="font-bold text-lg">Politics & War</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The ultimate online political strategy game. Create, conquer, and
              negotiate in a living world.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-gold">Game</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Play Now
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Wiki
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Rules
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  API
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-gold">Community</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Forums
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Reddit
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-gold">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Politics & War. All rights
            reserved. A modern recreation concept.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted-foreground">
              Built with ❤️ for strategy lovers
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <NationPreviewSection />
        <AllianceSection />
        <WarSection />
        <DiplomacySection />
        <CommunityStatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
