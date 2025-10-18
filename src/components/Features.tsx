import { 
  Shield, 
  Zap, 
  Search, 
  MessageSquare, 
  Star, 
  Camera,
  TrendingUp,
  MapPin,
  Users,
  Clock,
  Lock,
  Sparkles
} from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: Shield,
    title: "Enhanced Trust & Safety",
    description: "Mandatory verification, AI scam detection, and trusted seller badges ensure every transaction is secure.",
    color: "text-green-600 bg-green-50"
  },
  {
    icon: Lock,
    title: "Escrow Payment System",
    description: "Secure payments held in escrow and released only after buyer confirms receipt. No more fraud or scams.",
    color: "text-blue-600 bg-blue-50"
  },
  {
    icon: Search,
    title: "AI-Powered Smart Search",
    description: "Search by image, voice, or text. Upload a photo to find similar items or speak your requirements naturally.",
    color: "text-purple-600 bg-purple-50"
  },
  {
    icon: Star,
    title: "Seller & Buyer Ratings",
    description: "Rate each other post-transaction just like eBay. Build trust through transparent feedback and reviews.",
    color: "text-yellow-600 bg-yellow-50"
  },
  {
    icon: TrendingUp,
    title: "Smart Price Suggestions",
    description: "AI recommends competitive prices based on real-time market trends. Sell faster, buy smarter.",
    color: "text-indigo-600 bg-indigo-50"
  },
  {
    icon: MessageSquare,
    title: "Spam-Free Chat System",
    description: "Advanced spam filters and verified buyers mean you only chat with genuine people. No more time wasters.",
    color: "text-pink-600 bg-pink-50"
  },
  {
    icon: MapPin,
    title: "Hyper-Local Listings",
    description: "Geo-fenced ads show items within 5-10 km radius. Find nearby deals and meet up at safe verified locations.",
    color: "text-orange-600 bg-orange-50"
  },
  {
    icon: Camera,
    title: "AR Product Preview",
    description: "Visualize furniture and electronics in your home before buying using augmented reality technology.",
    color: "text-teal-600 bg-teal-50"
  },
  {
    icon: Zap,
    title: "One-Click Negotiation",
    description: "Buyers can instantly accept preset price drops. No more endless back-and-forth messaging.",
    color: "text-red-600 bg-red-50"
  },
  {
    icon: Users,
    title: "Community & Forums",
    description: "Join groups like 'Tech Enthusiasts' or 'Car Lovers'. Discuss, trade, and follow your favorite sellers.",
    color: "text-cyan-600 bg-cyan-50"
  },
  {
    icon: Clock,
    title: "Auto-Renew Listings",
    description: "Never let your ads expire. Auto-renewal keeps your listings active with your permission.",
    color: "text-violet-600 bg-violet-50"
  },
  {
    icon: Sparkles,
    title: "Live Auctions",
    description: "Host live sales for rare or expensive items. Create excitement and get the best price possible.",
    color: "text-fuchsia-600 bg-fuchsia-50"
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200">
            Why Choose BEX
          </Badge>
          <h2 className="text-4xl mb-4">
            Features That Go
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Beyond Traditional Marketplaces
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Every feature is designed with one goal: making online buying and selling safe, fast, and enjoyable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-purple-200">
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full border ${className}`}>
      {children}
    </span>
  );
}
