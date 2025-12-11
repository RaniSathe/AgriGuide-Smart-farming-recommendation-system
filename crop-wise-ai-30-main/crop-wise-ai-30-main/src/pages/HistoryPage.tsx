import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  History as HistoryIcon, 
  MapPin, 
  Calendar, 
  Sprout,
  ArrowRight,
  Trash2,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryItem {
  id: string;
  farmName: string;
  location: string;
  state: string;
  ph: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  season: string;
  timestamp: string;
  topCrop: string;
  topCropConfidence: number;
}

// Mock history data
const mockHistory: HistoryItem[] = [
  {
    id: "1",
    farmName: "Green Valley Farm",
    location: "Nagpur District",
    state: "Maharashtra",
    ph: "6.5",
    nitrogen: "80",
    phosphorus: "50",
    potassium: "45",
    season: "kharif",
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    topCrop: "Maize",
    topCropConfidence: 76.3,
  },
  {
    id: "2",
    farmName: "Sunrise Fields",
    location: "Ludhiana",
    state: "Punjab",
    ph: "7.2",
    nitrogen: "90",
    phosphorus: "60",
    potassium: "55",
    season: "rabi",
    timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
    topCrop: "Wheat",
    topCropConfidence: 82.1,
  },
  {
    id: "3",
    farmName: "Paddy Paradise",
    location: "Alappuzha",
    state: "Kerala",
    ph: "5.8",
    nitrogen: "70",
    phosphorus: "40",
    potassium: "35",
    season: "kharif",
    timestamp: new Date(Date.now() - 86400000 * 10).toISOString(),
    topCrop: "Rice",
    topCropConfidence: 88.5,
  },
];

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading history from backend
    setTimeout(() => {
      setHistory(mockHistory);
      setIsLoading(false);
    }, 500);
  }, []);

  const deleteItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCropEmoji = (crop: string) => {
    const emojis: Record<string, string> = {
      "Rice": "🌾",
      "Wheat": "🌾",
      "Maize": "🌽",
      "Cotton": "🏵️",
      "Sugarcane": "🎋",
      "Pulses": "🫘",
      "Groundnut": "🥜",
      "Soybean": "🫛",
    };
    return emojis[crop] || "🌱";
  };

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Analysis History
            </h1>
            <p className="text-muted-foreground mt-1">
              View and manage your past soil analyses
            </p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/analyze">
              <Plus className="w-4 h-4 mr-2" />
              New Analysis
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                  <div className="h-3 bg-muted rounded w-1/2 mb-6" />
                  <div className="h-20 bg-muted rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : history.length === 0 ? (
          <Card variant="elevated" className="text-center py-16">
            <CardContent>
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <HistoryIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                No Analysis History
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Start your first soil analysis to get personalized crop recommendations based on your farm's conditions.
              </p>
              <Button variant="hero" asChild>
                <Link to="/analyze">
                  Start Your First Analysis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Stats Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Analyses", value: history.length },
                { label: "States Covered", value: new Set(history.map(h => h.state)).size },
                { label: "Avg. Confidence", value: `${(history.reduce((acc, h) => acc + h.topCropConfidence, 0) / history.length).toFixed(1)}%` },
                { label: "This Month", value: history.filter(h => new Date(h.timestamp) > new Date(Date.now() - 86400000 * 30)).length },
              ].map((stat, index) => (
                <Card key={index} variant="glass">
                  <CardContent className="p-4 text-center">
                    <p className="font-display text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* History List */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.map((item) => (
                <Card key={item.id} variant="feature" className="group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{item.farmName}</CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3" />
                          {item.location}, {item.state}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => deleteItem(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Top Recommendation */}
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getCropEmoji(item.topCrop)}</span>
                          <div>
                            <p className="font-semibold text-sm">{item.topCrop}</p>
                            <p className="text-xs text-muted-foreground">Top Recommendation</p>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-primary">
                          {item.topCropConfidence}%
                        </span>
                      </div>
                    </div>

                    {/* Soil Data */}
                    <div className="grid grid-cols-4 gap-2 text-center mb-4">
                      {[
                        { label: "pH", value: item.ph },
                        { label: "N", value: item.nitrogen },
                        { label: "P", value: item.phosphorus },
                        { label: "K", value: item.potassium },
                      ].map((prop) => (
                        <div key={prop.label} className="p-2 rounded bg-muted/50">
                          <p className="text-xs text-muted-foreground">{prop.label}</p>
                          <p className="font-semibold text-sm">{prop.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.timestamp)}
                      </div>
                      <span className={cn(
                        "text-xs px-2 py-0.5 rounded-full capitalize",
                        item.season === "kharif" ? "bg-primary/10 text-primary" :
                        item.season === "rabi" ? "bg-sky/10 text-sky" :
                        "bg-accent/20 text-accent-foreground"
                      )}>
                        {item.season}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
