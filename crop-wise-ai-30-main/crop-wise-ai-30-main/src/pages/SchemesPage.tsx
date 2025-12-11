import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Search, 
  ExternalLink, 
  IndianRupee,
  Users,
  FileText,
  Filter,
  ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Scheme {
  id: string;
  name: string;
  shortName: string;
  description: string;
  benefits: string[];
  eligibility: string[];
  website: string;
  category: string;
  amount?: string;
}

const governmentSchemes: Scheme[] = [
  {
    id: "1",
    name: "Pradhan Mantri Kisan Samman Nidhi",
    shortName: "PM-KISAN",
    description: "Direct income support of ₹6,000 per year to farmer families in three equal installments.",
    benefits: ["₹6,000 annual direct transfer", "Three installments of ₹2,000 each", "Directly credited to bank account"],
    eligibility: ["Small and marginal farmers", "Land ownership required", "Valid Aadhaar and bank account"],
    website: "https://pmkisan.gov.in",
    category: "Income Support",
    amount: "₹6,000/year"
  },
  {
    id: "2",
    name: "Pradhan Mantri Fasal Bima Yojana",
    shortName: "PMFBY",
    description: "Comprehensive crop insurance scheme protecting farmers against crop loss due to natural calamities.",
    benefits: ["Premium subsidy up to 98%", "Covers all food & oilseed crops", "Quick claim settlement"],
    eligibility: ["All farmers including sharecroppers", "Enrolled with financial institutions", "Valid land records"],
    website: "https://pmfby.gov.in",
    category: "Insurance",
    amount: "Premium: 2-5%"
  },
  {
    id: "3",
    name: "Kisan Credit Card",
    shortName: "KCC",
    description: "Provides adequate and timely credit support to farmers for their cultivation and other needs.",
    benefits: ["Credit up to ₹3 lakh at 4% interest", "Flexible repayment", "Personal accident insurance cover"],
    eligibility: ["All farmers, tenant farmers, sharecroppers", "Self Help Groups", "Joint Liability Groups"],
    website: "https://pmkisan.gov.in/KCC",
    category: "Credit",
    amount: "Up to ₹3 lakh"
  },
  {
    id: "4",
    name: "Soil Health Card Scheme",
    shortName: "SHC",
    description: "Provides soil health cards to farmers with crop-wise recommendations for nutrients and fertilizers.",
    benefits: ["Free soil testing", "Nutrient recommendations", "Improved crop productivity"],
    eligibility: ["All farmers with agricultural land", "No income limit", "Free of cost"],
    website: "https://soilhealth.dac.gov.in",
    category: "Technical Support",
    amount: "Free"
  },
  {
    id: "5",
    name: "Pradhan Mantri Krishi Sinchayee Yojana",
    shortName: "PMKSY",
    description: "Ensures access to protective irrigation for all agricultural farms with the motto 'Har Khet Ko Paani'.",
    benefits: ["Micro irrigation subsidy 55-90%", "Water harvesting support", "Watershed development"],
    eligibility: ["All categories of farmers", "Priority to small/marginal farmers", "Land ownership documents"],
    website: "https://pmksy.gov.in",
    category: "Irrigation",
    amount: "55-90% subsidy"
  },
  {
    id: "6",
    name: "National Mission for Sustainable Agriculture",
    shortName: "NMSA",
    description: "Promotes sustainable agriculture through climate change adaptation and mitigation measures.",
    benefits: ["Organic farming support", "Climate resilient practices", "Soil health management"],
    eligibility: ["Individual farmers", "Farmer Producer Organizations", "State Agriculture Departments"],
    website: "https://nmsa.dac.gov.in",
    category: "Sustainability",
    amount: "Varies"
  },
  {
    id: "7",
    name: "e-NAM (National Agriculture Market)",
    shortName: "e-NAM",
    description: "Online trading platform for agricultural commodities connecting farmers to markets.",
    benefits: ["Direct market access", "Better price discovery", "Reduced intermediaries"],
    eligibility: ["Registered farmers", "Licensed traders", "APMC mandis"],
    website: "https://enam.gov.in",
    category: "Marketing",
    amount: "Free registration"
  },
  {
    id: "8",
    name: "Paramparagat Krishi Vikas Yojana",
    shortName: "PKVY",
    description: "Supports organic farming through cluster approach with PGS certification.",
    benefits: ["₹50,000/ha over 3 years", "Cluster formation support", "Marketing assistance"],
    eligibility: ["Farmers willing to adopt organic", "Cluster of 50+ farmers", "20+ ha contiguous area"],
    website: "https://pgsindia-ncof.gov.in",
    category: "Organic Farming",
    amount: "₹50,000/ha"
  },
  {
    id: "9",
    name: "Agriculture Infrastructure Fund",
    shortName: "AIF",
    description: "Medium to long-term debt financing for investment in agriculture infrastructure projects.",
    benefits: ["Interest subvention of 3%", "Credit guarantee coverage", "Loan up to ₹2 crore"],
    eligibility: ["Farmers", "FPOs", "Agri-entrepreneurs"],
    website: "https://agriinfra.dac.gov.in",
    category: "Infrastructure",
    amount: "Up to ₹2 crore"
  },
  {
    id: "10",
    name: "National Food Security Mission",
    shortName: "NFSM",
    description: "Aims to increase production of rice, wheat, pulses, coarse cereals and commercial crops.",
    benefits: ["Seed subsidy", "Farm machinery assistance", "Demonstration support"],
    eligibility: ["Farmers in identified districts", "Priority to small farmers", "SC/ST farmers"],
    website: "https://nfsm.gov.in",
    category: "Production",
    amount: "50-75% subsidy"
  },
];

const categories = ["All", "Income Support", "Insurance", "Credit", "Technical Support", "Irrigation", "Sustainability", "Marketing", "Organic Farming", "Infrastructure", "Production"];

export default function SchemesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedScheme, setExpandedScheme] = useState<string | null>(null);

  const filteredSchemes = governmentSchemes.filter((scheme) => {
    const matchesSearch = 
      scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || scheme.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Government Schemes for Farmers
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover and apply for central and state government schemes designed to support Indian farmers.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              {categories.slice(0, 5).map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
              <select
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="max-w-4xl mx-auto mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredSchemes.length} of {governmentSchemes.length} schemes
          </p>
        </div>

        {/* Schemes List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredSchemes.map((scheme) => (
            <Card 
              key={scheme.id} 
              variant="feature" 
              className={cn(
                "cursor-pointer",
                expandedScheme === scheme.id && "ring-2 ring-primary"
              )}
              onClick={() => setExpandedScheme(expandedScheme === scheme.id ? null : scheme.id)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {scheme.shortName}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {scheme.category}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{scheme.name}</CardTitle>
                    <CardDescription className="mt-1">{scheme.description}</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {scheme.amount && (
                      <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {scheme.amount}
                      </span>
                    )}
                    <ChevronDown className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform",
                      expandedScheme === scheme.id && "rotate-180"
                    )} />
                  </div>
                </div>
              </CardHeader>
              
              {expandedScheme === scheme.id && (
                <CardContent className="pt-0 animate-fade-in">
                  <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-border">
                    <div>
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <IndianRupee className="w-4 h-4 text-primary" />
                        Benefits
                      </h4>
                      <ul className="space-y-2">
                        {scheme.benefits.map((benefit, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary" />
                        Eligibility
                      </h4>
                      <ul className="space-y-2">
                        {scheme.eligibility.map((item, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
                    <Button variant="hero" asChild onClick={(e) => e.stopPropagation()}>
                      <a href={scheme.website} target="_blank" rel="noopener noreferrer">
                        Apply Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                    <Button variant="outline" asChild onClick={(e) => e.stopPropagation()}>
                      <a href={scheme.website} target="_blank" rel="noopener noreferrer">
                        <FileText className="w-4 h-4 mr-2" />
                        View Details
                      </a>
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No schemes found matching your criteria.</p>
            <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
