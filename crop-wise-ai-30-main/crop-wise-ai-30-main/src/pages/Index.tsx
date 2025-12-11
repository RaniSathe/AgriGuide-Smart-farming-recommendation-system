import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { 
  Leaf, 
  CloudSun, 
  BarChart3, 
  Sprout, 
  ArrowRight, 
  CheckCircle2,
  Microscope,
  HandCoins,
  History as HistoryIcon
} from "lucide-react";
import heroImage from "@/assets/hero-farm.jpg";

const features = [
  {
    icon: Microscope,
    title: "AI Soil Analysis",
    description: "Upload soil images and input nutrient data for intelligent analysis using advanced deep learning models.",
  },
  {
    icon: CloudSun,
    title: "Weather Integration",
    description: "Get recommendations based on real-time weather data including temperature, humidity, and rainfall patterns.",
  },
  {
    icon: Sprout,
    title: "Crop Recommendations",
    description: "Receive personalized crop suggestions with confidence scores based on your soil conditions and local climate.",
  },
  {
    icon: HandCoins,
    title: "Government Schemes",
    description: "Access information about relevant government subsidies and farming programs to maximize your benefits.",
  },
];

const stats = [
  { value: "8+", label: "Crop Types" },
  { value: "10+", label: "Govt. Schemes" },
  { value: "90%", label: "Accuracy" },
  { value: "24/7", label: "Available" },
];

const crops = [
  { name: "Rice", emoji: "🌾" },
  { name: "Wheat", emoji: "🌾" },
  { name: "Maize", emoji: "🌽" },
  { name: "Cotton", emoji: "🏵️" },
  { name: "Sugarcane", emoji: "🎋" },
  { name: "Pulses", emoji: "🫘" },
  { name: "Groundnut", emoji: "🥜" },
  { name: "Soybean", emoji: "🫛" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Indian farmland at golden hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>

        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-2xl space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Leaf className="h-4 w-4" />
              Smart Farming for Modern India
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Grow Smarter with{" "}
              <span className="text-gradient">AI-Powered</span>{" "}
              Crop Recommendations
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              AgriGuide helps Indian farmers make informed decisions by analyzing soil 
              conditions, weather patterns, and seasonal factors to recommend the best 
              crops for maximum yield.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/analyze">
                  Start Soil Analysis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/schemes">
                  View Government Schemes
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-6 text-sm text-muted-foreground">
              {["Free to use", "No registration", "Instant results"].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className={`text-center animate-fade-in stagger-${index + 1}`}
                style={{ opacity: 0, animationDelay: `${index * 0.1}s` }}
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Smart Farming
            </h2>
            <p className="text-muted-foreground text-lg">
              Our AI-powered platform combines multiple data sources to give you 
              accurate, actionable farming recommendations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                variant="feature" 
                className="animate-grow"
                style={{ opacity: 0, animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6">
                  <div className="h-12 w-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4 shadow-soft">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Crops Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Supported Crops
            </h2>
            <p className="text-muted-foreground text-lg">
              Get personalized recommendations for major Indian crops based on your 
              soil conditions and local climate.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {crops.map((crop, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-6 py-3 bg-card rounded-full border border-border shadow-soft hover:shadow-card hover:scale-105 transition-all duration-300"
              >
                <span className="text-2xl">{crop.emoji}</span>
                <span className="font-medium text-foreground">{crop.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get crop recommendations in just 4 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Enter Farm Info", desc: "Provide your location and farm details", icon: "📍" },
              { step: "2", title: "Upload Soil Image", desc: "Optional soil image for AI analysis", icon: "📸" },
              { step: "3", title: "Input Soil Data", desc: "Enter pH, NPK values and season", icon: "🧪" },
              { step: "4", title: "Get Results", desc: "Receive personalized recommendations", icon: "✨" },
            ].map((item, index) => (
              <div key={index} className="relative text-center">
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/20" />
                )}
                <div className="relative z-10 mx-auto w-16 h-16 rounded-full bg-gradient-hero flex items-center justify-center text-2xl shadow-card mb-4">
                  {item.icon}
                </div>
                <div className="text-xs font-semibold text-primary mb-2">STEP {item.step}</div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="xl" asChild>
              <Link to="/analyze">
                Start Your Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden grain">
        <div className="container relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Maximize Your Yield?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Join thousands of Indian farmers who are already using AgriGuide to make 
              smarter farming decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="wheat" size="xl" asChild>
                <Link to="/analyze">
                  Start Free Analysis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="xl" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                asChild
              >
                <Link to="/history">
                  <HistoryIcon className="mr-2 h-5 w-5" />
                  View Past Analyses
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
