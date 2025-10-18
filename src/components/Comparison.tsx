import { Check, X } from "lucide-react";
import { Card } from "./ui/card";

const comparisons = [
  {
    issue: "Fake & Scam Ads",
    olx: false,
    bex: "Strict verification + AI detection"
  },
  {
    issue: "Payment Protection",
    olx: false,
    bex: "In-app escrow system"
  },
  {
    issue: "Search Quality",
    olx: false,
    bex: "AI-powered with image & voice"
  },
  {
    issue: "Spam Messages",
    olx: false,
    bex: "Advanced spam filters"
  },
  {
    issue: "Seller Reputation",
    olx: false,
    bex: "Rating system + badges"
  },
  {
    issue: "Delivery Options",
    olx: false,
    bex: "Local courier partnerships"
  },
  {
    issue: "Customer Support",
    olx: false,
    bex: "24/7 chat & call support"
  },
  {
    issue: "Auto-Renewal",
    olx: false,
    bex: "Smart auto-renew option"
  }
];

export function Comparison() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">
            Why BEX is
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Simply Better
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We've solved the problems that plague traditional marketplaces. Here's how we compare.
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Challenge</th>
                  <th className="px-6 py-4 text-center">Traditional Platforms</th>
                  <th className="px-6 py-4 text-center">BEX Solution</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {comparisons.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium">{item.issue}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                          <X className="w-5 h-5 text-red-600" />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                          <Check className="w-5 h-5 text-green-600" />
                        </div>
                        <span className="text-sm text-muted-foreground">{item.bex}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-6">
            Join thousands of users who've made the switch to safer, smarter trading
          </p>
          <div className="flex items-center justify-center gap-8">
            <div>
              <div className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">50K+</div>
              <p className="text-sm text-muted-foreground">Early Signups</p>
            </div>
            <div className="h-12 w-px bg-border"></div>
            <div>
              <div className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">100%</div>
              <p className="text-sm text-muted-foreground">Verified Sellers</p>
            </div>
            <div className="h-12 w-px bg-border"></div>
            <div>
              <div className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">₹0</div>
              <p className="text-sm text-muted-foreground">Fraud Cases</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
