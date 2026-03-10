import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, Shield, Zap, Eye, AlertTriangle, Layers, TrendingUp, Code } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-cyan-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">SentinelX</h1>
          </div>
          <div className="text-sm text-slate-400">Personal Data Firewall Research</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 border-b border-slate-700/50">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-medium">
              🔐 Hackathon Research Report
            </div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Data Transparency <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Revolution</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              From blind trust to measurable transparency. Discover how SentinelX transforms personal data privacy through real-time visibility and institutional-grade security.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-white" size="lg">
                Explore Research <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </section>

      {/* Main Content */}
      <section className="py-16 border-b border-slate-700/50">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800/50 border border-slate-700/50">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="problem">Problem</TabsTrigger>
              <TabsTrigger value="solution">Solution</TabsTrigger>
              <TabsTrigger value="market">Market</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6 mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5 text-cyan-400" />
                      Real-Time Visibility
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300">
                    Monitor application-level outbound traffic in real-time with unprecedented visibility into data flows across your personal devices.
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-purple-400" />
                      Instant Threat Detection
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300">
                    Suspicious domain identification, anomaly detection, and behavioral analysis powered by advanced machine learning algorithms.
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      Privacy-First Design
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300">
                    All processing occurs on-device with no cloud transmission of sensitive data. Encryption integrity maintained throughout.
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Layers className="w-5 h-5 text-orange-400" />
                      Enterprise-Grade Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300">
                    Institutional protection standards adapted for consumer devices, delivering zero-trust architecture at the personal level.
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Problem Tab */}
            <TabsContent value="problem" className="space-y-6 mt-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">The Core Problem: Data in Black Boxes</h3>
                <p className="text-slate-300 leading-relaxed">
                  Users today operate in an environment where personal data flows are opaque. Applications function as impenetrable black boxes, operating without meaningful transparency or user visibility into internal processes and data handling.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { title: "Unknown Data Transmissions", desc: "Cannot determine what data applications send outbound" },
                  { title: "Permission-Transmission Gap", desc: "Permission settings fail to reveal actual data movements" },
                  { title: "Black Box Operations", desc: "Web2 apps operate without meaningful transparency" },
                  { title: "No Real-Time Visibility", desc: "Cannot monitor live traffic and data transmissions" },
                  { title: "Unverified Trust Models", desc: "Centralized platforms operate on blind trust" },
                  { title: "Faith-Based Privacy", desc: "Privacy depends on faith, not technical guarantees" }
                ].map((item, i) => (
                  <Card key={i} className="bg-red-500/5 border-red-500/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-300">{item.desc}</CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Solution Tab */}
            <TabsContent value="solution" className="space-y-6 mt-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">SentinelX Solution Architecture</h3>
                <p className="text-slate-300 leading-relaxed">
                  A six-layer architecture providing real-time monitoring, behavioral analysis, and user empowerment through transparent data flow visibility.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { num: 1, title: "Data Collection Layer", desc: "Mobile app captures user interactions and network behavior patterns" },
                  { num: 2, title: "Traffic Interception Layer", desc: "VPN-based metadata capture intercepts outbound traffic" },
                  { num: 3, title: "Local Storage Layer", desc: "On-device database securely stores rules and baselines" },
                  { num: 4, title: "Application Identification", desc: "UID mapping accurately links traffic to applications" },
                  { num: 5, title: "User Notification Layer", desc: "Dashboard and alerts notify users of detected risks" },
                  { num: 6, title: "Risk Analysis Layer", desc: "Behavioral engine analyzes patterns against baseline" }
                ].map((item) => (
                  <Card key={item.num} className="bg-slate-800/50 border-slate-700/50">
                    <CardContent className="pt-6 flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center font-bold text-sm">
                        {item.num}
                      </div>
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-slate-400">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Market Tab */}
            <TabsContent value="market" className="space-y-6 mt-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Market Opportunity & Positioning</h3>
                <p className="text-slate-300 leading-relaxed">
                  The market is ready for a consumer-level solution that delivers institutional-grade security without compromising privacy.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                      Market Trends
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300 space-y-2 text-sm">
                    <p>• Data breaches increase yearly</p>
                    <p>• Privacy awareness growing exponentially</p>
                    <p>• Users demand transparency and control</p>
                    <p>• Regulatory frameworks tightening</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800/50 border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-blue-400" />
                      Tech Stack
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-300 space-y-2 text-sm">
                    <p>• Android: Kotlin + VpnService API</p>
                    <p>• iOS: Swift + NetworkExtension</p>
                    <p>• Backend: Node.js/Python + PostgreSQL</p>
                    <p>• ML: TensorFlow Lite for on-device models</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 border-b border-slate-700/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Key Features & Capabilities (MVP)</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { icon: Eye, title: "Live Traffic Monitoring", color: "cyan" },
              { icon: AlertTriangle, title: "Threat Detection", color: "red" },
              { icon: Zap, title: "Anomaly Detection", color: "yellow" },
              { icon: Shield, title: "Data Protection", color: "green" },
              { icon: TrendingUp, title: "Risk Visualization", color: "purple" }
            ].map((feature, i) => {
              const Icon = feature.icon;
              const colorClass = {
                cyan: "text-cyan-400",
                red: "text-red-400",
                yellow: "text-yellow-400",
                green: "text-green-400",
                purple: "text-purple-400"
              }[feature.color];
              return (
                <Card key={i} className="bg-slate-800/50 border-slate-700/50 text-center">
                  <CardContent className="pt-6">
                    <Icon className={`w-8 h-8 mx-auto mb-3 ${colorClass}`} />
                    <p className="font-semibold text-sm">{feature.title}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Competitive Advantages */}
      <section className="py-16 border-b border-slate-700/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Competitive Advantages</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              "Privacy-First Design - All processing on-device",
              "Real-Time Transparency - Live visibility with instant alerts",
              "User Empowerment - Focus on transparency, not just blocking",
              "Enterprise-Grade Security - Institutional standards for consumers",
              "Behavioral Intelligence - Advanced ML beyond signatures",
              "Comprehensive Coverage - App-to-domain mapping",
              "Open Architecture - Community threat intelligence",
              "Zero-Trust Model - Continuous verification of all flows"
            ].map((advantage, i) => (
              <div key={i} className="flex gap-3 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-xs font-bold">✓</div>
                <p className="text-slate-300">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Roadmap */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Implementation Roadmap</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { phase: "Phase 1", title: "Foundation (MVP)", duration: "Months 1-3", items: ["VPN-based interception", "Real-time monitoring", "Basic threat detection", "Offline support"] },
              { phase: "Phase 2", title: "Intelligence", duration: "Months 4-6", items: ["ML anomaly detection", "Risk scoring", "Sensitive data protection", "Enhanced threats"] },
              { phase: "Phase 3", title: "User Experience", duration: "Months 7-9", items: ["Advanced dashboard", "Granular controls", "Historical analysis", "Recommendations"] },
              { phase: "Phase 4", title: "Ecosystem", duration: "Months 10-12", items: ["Backend infrastructure", "Community intel", "Integrations", "Advanced analytics"] }
            ].map((phase, i) => (
              <Card key={i} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-slate-700/50">
                <CardHeader>
                  <div className="text-xs font-semibold text-cyan-400 mb-1">{phase.phase}</div>
                  <CardTitle className="text-lg">{phase.title}</CardTitle>
                  <CardDescription className="text-xs text-slate-400">{phase.duration}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {phase.items.map((item, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-cyan-400">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700/50 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400 text-sm">
          <p>SentinelX Research Report | Personal Data Firewall for the Web2 Era</p>
          <p className="mt-2">Transforming privacy from blind trust to measurable transparency</p>
        </div>
      </footer>
    </div>
  );
}
