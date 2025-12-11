import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { 
  ArrowLeft, 
  ArrowRight, 
  MapPin, 
  Upload, 
  FlaskConical, 
  CheckCircle,
  Leaf,
  CloudSun,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface FormData {
  farmName: string;
  location: string;
  state: string;
  soilImage: File | null;
  soilImagePreview: string | null;
  ph: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  season: string;
}

const steps = [
  { id: 1, title: "Farm Information", icon: MapPin },
  { id: 2, title: "Soil Image", icon: Upload },
  { id: 3, title: "Soil Properties", icon: FlaskConical },
  { id: 4, title: "Review & Submit", icon: CheckCircle },
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const seasons = [
  { value: "kharif", label: "Kharif (Monsoon)", months: "June - October" },
  { value: "rabi", label: "Rabi (Winter)", months: "October - March" },
  { value: "zaid", label: "Zaid (Summer)", months: "March - June" },
];

export default function AnalyzePage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    farmName: "",
    location: "",
    state: "",
    soilImage: null,
    soilImagePreview: null,
    ph: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    season: "",
  });

  const updateFormData = (field: keyof FormData, value: string | File | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateFormData("soilImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        updateFormData("soilImagePreview", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    updateFormData("soilImage", null);
    updateFormData("soilImagePreview", null);
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.farmName || !formData.location || !formData.state) {
          toast.error("Please fill in all farm information fields");
          return false;
        }
        return true;
      case 2:
        return true; // Image is optional
      case 3:
        if (!formData.ph || !formData.nitrogen || !formData.phosphorus || !formData.potassium || !formData.season) {
          toast.error("Please fill in all soil properties");
          return false;
        }
        const ph = parseFloat(formData.ph);
        if (ph < 0 || ph > 14) {
          toast.error("pH value must be between 0 and 14");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Store form data in sessionStorage for results page
    sessionStorage.setItem("analysisData", JSON.stringify({
      ...formData,
      soilImage: null,
      soilImagePreview: formData.soilImagePreview,
      timestamp: new Date().toISOString(),
    }));
    
    toast.success("Analysis complete! Redirecting to results...");
    
    setTimeout(() => {
      navigate("/results");
    }, 500);
  };

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                      currentStep >= step.id
                        ? "bg-gradient-hero text-primary-foreground shadow-card"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span
                    className={cn(
                      "text-xs mt-2 font-medium hidden sm:block",
                      currentStep >= step.id ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "flex-1 h-1 mx-2 rounded-full transition-all duration-300",
                      currentStep > step.id ? "bg-primary" : "bg-muted"
                    )}
                    style={{ minWidth: "40px" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <Card variant="elevated" className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {(() => {
                const StepIcon = steps[currentStep - 1].icon;
                return <StepIcon className="w-5 h-5 text-primary" />;
              })()}
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Tell us about your farm location"}
              {currentStep === 2 && "Upload a soil image for AI analysis (optional)"}
              {currentStep === 3 && "Enter your soil test results and select the season"}
              {currentStep === 4 && "Review your information before submitting"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Farm Information */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div className="space-y-2">
                  <Label htmlFor="farmName">Farm Name</Label>
                  <Input
                    id="farmName"
                    placeholder="e.g., Green Valley Farm"
                    value={formData.farmName}
                    onChange={(e) => updateFormData("farmName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location / Village</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Nagpur District"
                    value={formData.location}
                    onChange={(e) => updateFormData("location", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <select
                    id="state"
                    className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-base transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:border-primary"
                    value={formData.state}
                    onChange={(e) => updateFormData("state", e.target.value)}
                  >
                    <option value="">Select State</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Soil Image */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-fade-in">
                {formData.soilImagePreview ? (
                  <div className="relative">
                    <img
                      src={formData.soilImagePreview}
                      alt="Soil sample"
                      className="w-full h-64 object-cover rounded-xl border-2 border-border"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={removeImage}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-xl cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-12 h-12 text-muted-foreground mb-4" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG or JPEG (MAX. 10MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
                <p className="text-sm text-muted-foreground text-center">
                  💡 Tip: Take a clear photo of your soil sample in good lighting for best analysis results.
                </p>
              </div>
            )}

            {/* Step 3: Soil Properties */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ph">pH Level (0-14)</Label>
                    <Input
                      id="ph"
                      type="number"
                      step="0.1"
                      min="0"
                      max="14"
                      placeholder="e.g., 6.5"
                      value={formData.ph}
                      onChange={(e) => updateFormData("ph", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nitrogen">Nitrogen (N) kg/ha</Label>
                    <Input
                      id="nitrogen"
                      type="number"
                      min="0"
                      placeholder="e.g., 80"
                      value={formData.nitrogen}
                      onChange={(e) => updateFormData("nitrogen", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phosphorus">Phosphorus (P) kg/ha</Label>
                    <Input
                      id="phosphorus"
                      type="number"
                      min="0"
                      placeholder="e.g., 50"
                      value={formData.phosphorus}
                      onChange={(e) => updateFormData("phosphorus", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="potassium">Potassium (K) kg/ha</Label>
                    <Input
                      id="potassium"
                      type="number"
                      min="0"
                      placeholder="e.g., 45"
                      value={formData.potassium}
                      onChange={(e) => updateFormData("potassium", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Cropping Season</Label>
                  <div className="grid gap-3">
                    {seasons.map((season) => (
                      <label
                        key={season.value}
                        className={cn(
                          "flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                          formData.season === season.value
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="season"
                            value={season.value}
                            checked={formData.season === season.value}
                            onChange={(e) => updateFormData("season", e.target.value)}
                            className="sr-only"
                          />
                          <div
                            className={cn(
                              "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                              formData.season === season.value
                                ? "border-primary bg-primary"
                                : "border-muted-foreground"
                            )}
                          >
                            {formData.season === season.value && (
                              <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                            )}
                          </div>
                          <span className="font-medium">{season.label}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {season.months}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid gap-4">
                  {/* Farm Info */}
                  <div className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Farm Information</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-muted-foreground">Farm Name:</span>
                      <span>{formData.farmName}</span>
                      <span className="text-muted-foreground">Location:</span>
                      <span>{formData.location}</span>
                      <span className="text-muted-foreground">State:</span>
                      <span>{formData.state}</span>
                    </div>
                  </div>

                  {/* Soil Image */}
                  {formData.soilImagePreview && (
                    <div className="p-4 rounded-xl bg-muted/50">
                      <div className="flex items-center gap-2 mb-3">
                        <Upload className="w-4 h-4 text-primary" />
                        <span className="font-semibold">Soil Image</span>
                      </div>
                      <img
                        src={formData.soilImagePreview}
                        alt="Soil sample"
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Soil Properties */}
                  <div className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center gap-2 mb-3">
                      <FlaskConical className="w-4 h-4 text-primary" />
                      <span className="font-semibold">Soil Properties</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-muted-foreground">pH Level:</span>
                      <span>{formData.ph}</span>
                      <span className="text-muted-foreground">Nitrogen (N):</span>
                      <span>{formData.nitrogen} kg/ha</span>
                      <span className="text-muted-foreground">Phosphorus (P):</span>
                      <span>{formData.phosphorus} kg/ha</span>
                      <span className="text-muted-foreground">Potassium (K):</span>
                      <span>{formData.potassium} kg/ha</span>
                      <span className="text-muted-foreground">Season:</span>
                      <span className="capitalize">{formData.season}</span>
                    </div>
                  </div>

                  {/* Weather Preview */}
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CloudSun className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-primary">Weather Data</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Weather data for {formData.state} will be fetched automatically during analysis.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep < 4 ? (
                <Button variant="hero" onClick={nextStep}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  variant="hero"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Leaf className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Submit Analysis
                    </>
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
