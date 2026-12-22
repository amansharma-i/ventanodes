import Image from "next/image";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { ArrowRight, Server, ShieldCheck, Cpu, Network } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-32 sm:pt-40 sm:pb-40">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          
          <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.1]">
            <span className="text-metallic-chrome">Infrastructure that</span>
            <br />
            <span className="text-metallic-violet">defies limits.</span>
          </h1>

          <p className="animate-fade-in-up delay-200 mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Enterprise-grade game and application hosting. Powered by 
            <span className="text-foreground font-semibold"> NVMe storage </span> 
            and 
            <span className="text-foreground font-semibold"> dedicated CPU cores </span> 
            from our high-density Delhi datacenter.
          </p>

          <div className="animate-fade-in-up delay-300 mt-10 flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="rounded-full h-14 px-8 text-base glow-primary group font-bold tracking-wide"
            >
              <a href="/#services">
                Deploy Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="rounded-full h-14 px-8 text-base border-white/10 hover:bg-white/5 backdrop-blur-sm"
            >
              <a href={site.links.discord}>
                Join Discord
              </a>
            </Button>
          </div>

          {/* Spec Grid */}
          <div className="animate-fade-in-up delay-500 mt-20">
            <div className="border-metallic rounded-2xl p-2 sm:p-4 grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { icon: Server, label: "Hardware", value: "Ryzen 9 / NVMe" },
                { icon: Network, label: "Network", value: "1Gbps Uplink" },
                { icon: Cpu, label: "Protection", value: "DDoS Shielded" },
                { icon: ShieldCheck, label: "SLA", value: "99.9% Uptime" },
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-xl hover:bg-white/5 transition-colors cursor-default">
                  <s.icon className="h-6 w-6 text-primary mb-3" />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">{s.label}</span>
                  <span className="text-sm font-semibold text-white">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 border-y border-white/5 bg-black/20 py-4 overflow-hidden mask-edges">
        <div className="flex gap-16 animate-marquee w-max opacity-40 items-center">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex gap-16 items-center">
              {["Minecraft", "Rust", "GTA5", "Palworld", "Node.js", "Python", "Docker", "Java"].map((t) => (
                <span key={t} className="text-xl font-bold tracking-tight text-white/50 whitespace-nowrap uppercase">
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}