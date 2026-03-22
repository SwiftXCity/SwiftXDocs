import Link from 'next/link';
import { Rocket, Zap, Shield, Cpu, Globe, Box, Github, ArrowRight, Activity, Terminal, Layers } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-white text-black dark:bg-neutral-950 dark:text-white transition-colors duration-500 overflow-hidden relative font-sans" suppressHydrationWarning>
      {/* Background Grid */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40 dark:opacity-80 grid-background" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 max-w-5xl mx-auto w-full flex flex-col items-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-10 animate-fade-in shadow-sm">
          <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,1)]" />
          <span>SwiftX v1.0 Stable Release</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 flex flex-col items-center">
          <span className="bg-linear-to-b from-black dark:from-white to-neutral-500 dark:to-neutral-400 bg-clip-text text-transparent">SwiftX</span>
          <span className="text-blue-600 dark:text-blue-500 -mt-2">Framework</span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-500 dark:text-neutral-400 max-w-xl mb-10 font-medium leading-normal tracking-tight">
          A high-performance, developer-first web engine for Swift. <br className="hidden md:block"/>Built for speed, safety, and a minimal footprint.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center mb-20">
          <Link 
            href="/docs" 
            className="px-6 py-3 bg-blue-600 hover:bg-black dark:hover:bg-white dark:hover:text-black text-white font-bold rounded-lg transition-all flex items-center gap-2 text-sm shadow-lg shadow-blue-500/10"
          >
            Documentation <ArrowRight className="w-4 h-4" />
          </Link>
          <a 
            href="https://github.com/swiftxcity/swiftx" 
            className="px-6 py-3 bg-white dark:bg-neutral-900 text-black dark:text-white font-bold rounded-lg border border-neutral-200 dark:border-neutral-800 transition-all hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center gap-2 text-sm"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
        
        {/* Compact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-neutral-100 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
          {[
            { label: 'Latency', value: '< 1ms', icon: <Activity className="w-3 h-3" /> },
            { label: 'Requests', value: '1.2M/s', icon: <Zap className="w-3 h-3 text-yellow-500" /> },
            { label: 'Platform', value: 'Mac/Win/Linux', icon: <Globe className="w-3 h-3 text-blue-500" /> },
            { label: 'Complexity', value: 'Zero-Dep', icon: <Box className="w-3 h-3 text-purple-500" /> },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-start px-6 py-5 bg-white dark:bg-neutral-950 min-w-[160px]">
              <div className="flex items-center gap-2 mb-2">
                <span className="opacity-70">{stat.icon}</span>
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</span>
              </div>
              <span className="text-xl font-bold dark:text-white text-black tabular-nums">{stat.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features List - Minimal */}
      <section className="py-32 px-6 max-w-5xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-3 gap-x-12 gap-y-16">
          {[
            {
              icon: <Layers className="w-5 h-5 text-blue-600" />,
              title: "Worker Managed",
              desc: "SwiftXCore custom scheduler for ultra-low latency."
            },
            {
              icon: <Terminal className="w-5 h-5 text-neutral-600" />,
              title: "O(k) Routing",
              desc: "High-speed Radix tree for complex path matching."
            },
            {
              icon: <Shield className="w-5 h-5 text-neutral-600" />,
              title: "Native Async",
              desc: "Seamless bridge with standard Swift concurrency."
            },
            {
              icon: <Box className="w-5 h-5 text-neutral-600" />,
              title: "Plugin Driven",
              desc: "Modular engine built for massive extensibility."
            },
            {
              icon: <Activity className="w-5 h-5 text-neutral-600" />,
              title: "Metrics Ready",
              desc: "Real-time monitoring and production logging."
            },
            {
              icon: <Globe className="w-5 h-5 text-neutral-600" />,
              title: "Universal SDK",
              desc: "Glibc and WinSDK support for cross-platform apps."
            }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col group cursor-default">
              <div className="mb-4 text-neutral-900 dark:text-neutral-50 group-hover:text-blue-600 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-sm font-bold mb-2 tracking-tight">{feature.title}</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-500 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Code Block - Minimal */}
      <section className="py-24 px-6 max-w-4xl mx-auto w-full z-10">
        <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl bg-white dark:bg-neutral-950">
          <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Entry Point</span>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="w-2 h-2 rounded-full bg-neutral-200 dark:bg-neutral-800" />
            </div>
          </div>
          <div className="p-8 font-mono text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
             <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">1</span>
                <span><span className="text-blue-600 dark:text-blue-400">import</span> SwiftX</span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">2</span>
                <span />
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">3</span>
                <span><span className="text-blue-600 dark:text-blue-400">let</span> app = SwiftX()</span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">4</span>
                <span />
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">5</span>
                <span>app.get(<span className="text-green-600 dark:text-green-500">"/greet/:name"</span>) { "{" } req, _ <span className="text-blue-600 dark:text-blue-400">in</span></span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">6</span>
                <span>  <span className="text-blue-600 dark:text-blue-400">return</span> .json([<span className="text-green-600 dark:text-green-500">"message"</span>: <span className="text-green-600 dark:text-green-500">"Welcome!"</span>])</span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">7</span>
                <span>{ "}" }</span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-300 dark:text-neutral-700 select-none w-4 text-right">8</span>
                <span>app.start(port: <span className="text-yellow-600 dark:text-yellow-500">5100</span>)</span>
              </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="mt-auto py-12 border-t border-neutral-100 dark:border-neutral-900 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/swiftxlogo.png" alt="SwiftX Logo" className="w-6 h-6 rounded-md shadow-sm" />
            <span className="font-bold text-sm tracking-tight">SwiftX</span>
            <span className="text-neutral-400 text-[10px] font-bold uppercase tracking-widest ml-2">© 2026 SwiftXCity</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            <Link href="/docs" className="hover:text-blue-600 transition-colors">Documentation</Link>
            <a href="https://github.com/swiftxcity/swiftx" className="hover:text-blue-600 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
