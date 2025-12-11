import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  MapPin, 
  CloudSun, 
  Droplets, 
  Thermometer,
  Wind,
  FlaskConical,
  Sprout,
  Download,
  Share2,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalysisData {
  farmName: string;
  location: string;
  state: string;
  soilImagePreview: string | null;
  ph: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  season: string;
  timestamp: string;
}

interface CropRecommendation {
  name: string;
  confidence: number;
  emoji: string;
  description: string;
  waterRequirement: string;
  growthPeriod: string;
}

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
}

// Mock data generation
const generateWeatherData = (state: string): WeatherData => {
  const baseTemps: Record<string, number> = {
    "Maharashtra": 28,
    "Punjab": 25,
    "Kerala": 30,
    "Rajasthan": 32,
  };
  const baseTemp = baseTemps[state] || 27;
  
  return {
    temperature: baseTemp + Math.random() * 5 - 2.5,
    humidity: 60 + Math.random() * 30,
    rainfall: Math.random() * 200,
    windSpeed: 5 + Math.random() * 15,
  };
};

const generateRecommendations = (data: AnalysisData): CropRecommendation[] => {
  const crops: CropRecommendation[] = [
    { name: "Rice", emoji: "🌾", confidence: 0, description: "Staple grain crop ideal for wet conditions", waterRequirement: "High", growthPeriod: "120-150 days" },
    { name: "Wheat", emoji: "🌾", confidence: 0, description: "Winter crop suitable for temperate climates", waterRequirement: "Medium", growthPeriod: "100-120 days" },
    { name: "Maize", emoji: "🌽", confidence: 0, description: "Versatile grain crop with multiple uses", waterRequirement: "Medium", growthPeriod: "80-110 days" },
    { name: "Cotton", emoji: "🏵️", confidence: 0, description: "Cash crop for textile industry", waterRequirement: "Medium", growthPeriod: "150-180 days" },
    { name: "Sugarcane", emoji: "🎋", confidence: 0, description: "High-value commercial crop", waterRequirement: "High", growthPeriod: "12-18 months" },
    { name: "Pulses", emoji: "🫘", confidence: 0, description: "Protein-rich legumes that fix nitrogen", waterRequirement: "Low", growthPeriod: "90-120 days" },
    { name: "Groundnut", emoji: "🥜", confidence: 0, description: "Oil seed crop rich in nutrients", waterRequirement: "Low", growthPeriod: "100-130 days" },
    { name: "Soybean", emoji: "🫛", confidence: 0, description: "Versatile oil seed with high protein", waterRequirement: "Medium", growthPeriod: "80-120 days" },
  ];

  const ph = parseFloat(data.ph);
  const n = parseFloat(data.nitrogen);
  const p = parseFloat(data.phosphorus);
  const k = parseFloat(data.potassium);
  const season = data.season;

  crops.forEach((crop) => {
    let score = 50;

    // pH preferences
    if (crop.name === "Rice" && ph >= 5.5 && ph <= 7) score += 15;
    if (crop.name === "Wheat" && ph >= 6 && ph <= 7.5) score += 15;
    if (crop.name === "Maize" && ph >= 5.8 && ph <= 7) score += 20;
    if (crop.name === "Cotton" && ph >= 6 && ph <= 8) score += 15;
    if (crop.name === "Sugarcane" && ph >= 6 && ph <= 7.5) score += 18;
    if (crop.name === "Pulses" && ph >= 6 && ph <= 7) score += 12;
    if (crop.name === "Groundnut" && ph >= 5.5 && ph <= 7) score += 14;
    if (crop.name === "Soybean" && ph >= 6 && ph <= 7) score += 16;

    // Nitrogen preferences
    if (crop.name === "Rice" && n > 60) score += 10;
    if (crop.name === "Wheat" && n > 50) score += 12;
    if (crop.name === "Maize" && n > 70) score += 15;
    if (crop.name === "Cotton" && n > 40) score += 8;
    if (crop.name === "Sugarcane" && n > 50) score += 10;
    if (crop.name === "Pulses" && n < 50) score += 10;
    if (crop.name === "Groundnut" && n > 30) score += 8;
    if (crop.name === "Soybean" && n < 60) score += 10;

    // Season preferences
    if (season === "kharif") {
      if (["Rice", "Cotton", "Maize", "Groundnut", "Soybean"].includes(crop.name)) score += 15;
    } else if (season === "rabi") {
      if (["Wheat", "Pulses", "Groundnut"].includes(crop.name)) score += 15;
    } else if (season === "zaid") {
      if (["Maize", "Groundnut"].includes(crop.name)) score += 10;
    }

    // Add some randomness
    score += Math.random() * 10 - 5;
    
    crop.confidence = Math.min(Math.max(score, 20), 95);
  });

  return crops.sort((a, b) => b.confidence - a.confidence).slice(0, 5);
};

export default function ResultsPage() {
  const navigate = useNavigate();
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("analysisData");
    if (!stored) {
      navigate("/analyze");
      return;
    }

    const data: AnalysisData = JSON.parse(stored);
    setAnalysisData(data);
    
    // Simulate loading
    setTimeout(() => {
      setWeatherData(generateWeatherData(data.state));
      setRecommendations(generateRecommendations(data));
      setIsLoading(false);
    }, 1000);
  }, [navigate]);

  if (!analysisData || isLoading) {
    return (
      <Layout>
        <div className="container py-20">
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-gradient-hero animate-pulse" />
            <p className="text-muted-foreground animate-pulse">Loading results...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <Button variant="ghost" size="sm" asChild className="mb-2">
              <Link to="/analyze">
                <ArrowLeft className="w-4 h-4 mr-2" />
                New Analysis
              </Link>
            </Button>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Analysis Results
            </h1>
            <p className="text-muted-foreground mt-1">
              {analysisData.farmName} • {analysisData.location}, {analysisData.state}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Weather & Soil */}
          <div className="space-y-6">
            {/* Weather Card */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CloudSun className="w-5 h-5 text-primary" />
                  Weather Conditions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {weatherData && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Thermometer className="w-5 h-5 text-destructive" />
                      <div>
                        <p className="text-xs text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{weatherData.temperature.toFixed(1)}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Droplets className="w-5 h-5 text-sky" />
                      <div>
                        <p className="text-xs text-muted-foreground">Humidity</p>
                        <p className="font-semibold">{weatherData.humidity.toFixed(0)}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <CloudSun className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Rainfall</p>
                        <p className="font-semibold">{weatherData.rainfall.toFixed(0)} mm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                      <Wind className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Wind</p>
                        <p className="font-semibold">{weatherData.windSpeed.toFixed(1)} km/h</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Soil Properties Card */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  Soil Properties
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">pH Level</span>
                      <span className="font-medium">{analysisData.ph}</span>
                    </div>
                    <Progress value={(parseFloat(analysisData.ph) / 14) * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Nitrogen (N)</span>
                      <span className="font-medium">{analysisData.nitrogen} kg/ha</span>
                    </div>
                    <Progress value={Math.min((parseFloat(analysisData.nitrogen) / 150) * 100, 100)} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Phosphorus (P)</span>
                      <span className="font-medium">{analysisData.phosphorus} kg/ha</span>
                    </div>
                    <Progress value={Math.min((parseFloat(analysisData.phosphorus) / 100) * 100, 100)} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Potassium (K)</span>
                      <span className="font-medium">{analysisData.potassium} kg/ha</span>
                    </div>
                    <Progress value={Math.min((parseFloat(analysisData.potassium) / 100) * 100, 100)} className="h-2" />
                  </div>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Season:</span>
                    <span className="font-medium capitalize px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                      {analysisData.season}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Recommendations */}
          <div className="lg:col-span-2">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-primary" />
                  Crop Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendations.map((crop, index) => (
                    <div
                      key={crop.name}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-300",
                        index === 0
                          ? "border-primary bg-primary/5 shadow-soft"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "text-4xl p-3 rounded-xl",
                          index === 0 ? "bg-gradient-hero" : "bg-muted"
                        )}>
                          {crop.emoji}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                              {crop.name}
                              {index === 0 && (
                                <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-primary text-primary-foreground">
                                  Top Pick
                                </span>
                              )}
                            </h3>
                            <span className={cn(
                              "text-lg font-bold",
                              crop.confidence >= 70 ? "text-primary" :
                              crop.confidence >= 50 ? "text-accent-foreground" : "text-muted-foreground"
                            )}>
                              {crop.confidence.toFixed(1)}%
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {crop.description}
                          </p>
                          <div className="flex flex-wrap gap-3 text-xs">
                            <span className="px-2 py-1 rounded-full bg-sky/10 text-sky">
                              💧 {crop.waterRequirement} Water
                            </span>
                            <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground">
                              📅 {crop.growthPeriod}
                            </span>
                          </div>
                          <div className="mt-3">
                            <Progress value={crop.confidence} className="h-2" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row gap-4">
                  <Button variant="hero" className="flex-1" asChild>
                    <Link to="/schemes">
                      View Government Schemes
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <Link to="/analyze">
                      New Analysis
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
