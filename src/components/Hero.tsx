import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ArrowRight, Shield, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-20 pb-32">
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Launching Soon
            </Badge>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl tracking-tight">
                Buy & Sell with
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Complete Trust
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-xl">
                The next-generation marketplace with AI-powered security, escrow payments, 
                and verified sellers. Experience the future of safe online trading.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
                Get Early Access
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="flex items-center gap-1">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span className="font-medium">100% Verified</span>
                </div>
                <p className="text-sm text-muted-foreground">All sellers verified</p>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div>
                <div className="flex items-center gap-1">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Secure Payments</span>
                </div>
                <p className="text-sm text-muted-foreground">Escrow protection</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-20 blur-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758520388212-04b4d36e1364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjB1c2luZyUyMHBob25lJTIwc2hvcHBpbmd8ZW58MXx8fHwxNzYwNzE1NjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="BEX Marketplace"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
