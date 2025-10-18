import { Shield, Lock, Eye, Award, UserCheck, Headphones } from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const trustFeatures = [
  {
    icon: Shield,
    title: "AI Scam Detection",
    description: "Our AI constantly monitors for fake listings, duplicate images, and suspicious pricing patterns."
  },
  {
    icon: Lock,
    title: "Escrow Protection",
    description: "Payments are held securely until buyer confirms receipt. No advance payments, no risks."
  },
  {
    icon: UserCheck,
    title: "Verified Sellers",
    description: "Every seller is verified via phone, email, and optional ID. See badges before you buy."
  },
  {
    icon: Eye,
    title: "Transparent Ratings",
    description: "Real reviews from real transactions. Rate buyers and sellers to build community trust."
  },
  {
    icon: Award,
    title: "Trusted Seller Badges",
    description: "Earn badges after successful transactions. Top-rated sellers get priority placement."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Dedicated support team available round the clock to resolve disputes and answer questions."
  }
];

export function TrustSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm">Bank-Grade Security</span>
            </div>
            
            <h2 className="text-4xl">
              Trust Built Into
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Every Transaction
              </span>
            </h2>
            
            <p className="text-slate-300 text-lg">
              Your safety is our top priority. We've implemented multiple layers of security 
              and verification to ensure every transaction on BEX is completely safe and trustworthy.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div>
                <div className="text-3xl bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">256-bit</div>
                <p className="text-sm text-slate-400">SSL Encryption</p>
              </div>
              <div>
                <div className="text-3xl bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">99.9%</div>
                <p className="text-sm text-slate-400">Uptime SLA</p>
              </div>
              <div>
                <div className="text-3xl bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">ISO</div>
                <p className="text-sm text-slate-400">Certified</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-30 blur-3xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1726064855988-1e4deb0a3392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjBwYXltZW50JTIwZGlnaXRhbHxlbnwxfHx8fDE3NjA2ODIzODl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Secure Payments"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
