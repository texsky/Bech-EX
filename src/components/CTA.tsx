import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowRight, Bell } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm mb-6">
          <Bell className="w-4 h-4 text-white" />
          <span className="text-sm text-white">Launching in December 2025</span>
        </div>

        <h2 className="text-4xl lg:text-5xl text-white mb-6">
          Be Among the First
          <span className="block mt-2">to Experience BEX</span>
        </h2>
        
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Join our waitlist and get exclusive early access, special launch offers, and be part of the marketplace revolution.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mb-8">
          <Input 
            type="email" 
            placeholder="Enter your email address" 
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/60 h-12"
          />
          <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 gap-2 h-12 px-8">
            Get Early Access
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center justify-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>No credit card required</span>
          </div>
          <div className="hidden sm:block h-4 w-px bg-white/20"></div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Exclusive launch benefits</span>
          </div>
        </div>

        <div className="mt-12 pt-12 border-t border-white/20">
          <p className="text-white/60 text-sm mb-4">Trusted by early adopters from</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="text-white/40">Delhi</div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="text-white/40">Mumbai</div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="text-white/40">Bangalore</div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="text-white/40">Hyderabad</div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="text-white/40">Chennai</div>
          </div>
        </div>
      </div>
    </section>
  );
}
