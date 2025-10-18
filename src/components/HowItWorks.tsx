import { UserCheck, Upload, MessageCircle, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const steps = [
  {
    number: "01",
    icon: UserCheck,
    title: "Sign Up & Verify",
    description: "Create your account in seconds. Verify via phone/email OTP. Optional ID verification for high-value items.",
    color: "from-blue-500 to-blue-600"
  },
  {
    number: "02",
    icon: Upload,
    title: "List Your Item",
    description: "Post ads with our AI assistant. Get instant price suggestions. Upload photos and details effortlessly.",
    color: "from-purple-500 to-purple-600"
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Connect & Negotiate",
    description: "Chat with verified buyers/sellers. Use one-click negotiation. No spam, just genuine conversations.",
    color: "from-pink-500 to-pink-600"
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Complete Transaction",
    description: "Meet at safe spots or use courier. Escrow holds payment until confirmed. Rate each other to build trust.",
    color: "from-green-500 to-green-600"
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">
            How BEX
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Works for You
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From listing to payment, every step is designed to be simple, secure, and stress-free.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-slate-200 to-slate-300 -z-10"></div>
                )}
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-slate-600">{step.number}</span>
                    </div>
                  </div>
                  <h3>{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12">
          <div className="space-y-6">
            <h3 className="text-3xl">
              Experience the Future of
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Safe Trading
              </span>
            </h3>
            <p className="text-muted-foreground">
              With features like AI scam detection, escrow payments, and verified sellers, 
              BEX provides the peace of mind you deserve when buying or selling online.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>All transactions protected by escrow system</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>AI monitors every listing for scams and fraud</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Meet at verified safe locations near you</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>24/7 customer support for disputes</span>
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-20 blur-2xl"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759310610325-2c7cb621e5e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVzdCUyMGhhbmRzaGFrZSUyMGJ1c2luZXNzfGVufDF8fHx8MTc2MDY4ODc2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Trust and Security"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
