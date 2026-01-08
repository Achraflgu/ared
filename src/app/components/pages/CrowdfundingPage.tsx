import { Calendar, Target, Users, Heart, Share2, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface CrowdfundingPageProps {
  onNavigate: (page: string) => void;
}

export function CrowdfundingPage({ onNavigate }: CrowdfundingPageProps) {
  const supportTiers = [
    {
      id: 1,
      name: "Early Supporter",
      amount: 25,
      description: "Support the project and receive a thank you note",
      rewards: ["Digital thank you card", "Project updates", "Early access to exhibition"],
      backers: 45,
    },
    {
      id: 2,
      name: "Art Enthusiast",
      amount: 100,
      description: "Get exclusive rewards and limited edition prints",
      rewards: [
        "All Early Supporter rewards",
        "Limited edition print (8x10)",
        "Exhibition catalogue",
        "Name in credits",
      ],
      backers: 23,
      popular: true,
    },
    {
      id: 3,
      name: "Patron",
      amount: 500,
      description: "Become a patron and receive original artwork",
      rewards: [
        "All Art Enthusiast rewards",
        "Original small artwork",
        "Private virtual tour",
        "Artist meet & greet",
      ],
      backers: 8,
    },
    {
      id: 4,
      name: "Collector",
      amount: 1500,
      description: "Premium tier with exclusive experiences",
      rewards: [
        "All Patron rewards",
        "Choice of medium-sized original artwork",
        "VIP exhibition opening invite",
        "Studio visit",
        "Commission discount",
      ],
      backers: 3,
    },
  ];

  const recentBackers = [
    { name: "Michael R.", amount: 100, time: "2 hours ago" },
    { name: "Sarah L.", amount: 500, time: "5 hours ago" },
    { name: "James K.", amount: 25, time: "8 hours ago" },
    { name: "Emma T.", amount: 100, time: "12 hours ago" },
    { name: "David P.", amount: 1500, time: "1 day ago" },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="gap-2 mb-6"
          onClick={() => onNavigate("artist")}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Artist
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <Card className="overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Solo Exhibition Project"
                className="w-full h-96 object-cover"
              />
            </Card>

            {/* Project Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl mb-3">New Solo Exhibition Project</h1>
                  <p className="text-xl text-muted-foreground">
                    by{" "}
                    <button
                      onClick={() => onNavigate("artist")}
                      className="text-primary hover:underline"
                    >
                      Sofia Martinez
                    </button>
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Art Exhibition</Badge>
                <Badge variant="secondary">Abstract Art</Badge>
                <Badge variant="outline">Barcelona</Badge>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-2xl mb-4">About This Project</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm thrilled to announce my upcoming solo exhibition, "Chromatic Journeys," a
                  collection of 20 new abstract paintings that explore the emotional landscape of
                  contemporary urban life.
                </p>
                <p>
                  This exhibition represents two years of intensive work and artistic exploration. Each
                  piece delves into the relationship between color, form, and human emotion, creating a
                  dialogue between the viewer and the canvas.
                </p>
                <p>
                  Your support will help cover:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Gallery rental and exhibition setup ($4,000)</li>
                  <li>Professional framing and presentation ($3,500)</li>
                  <li>Marketing and promotional materials ($2,000)</li>
                  <li>Opening night event and reception ($1,500)</li>
                  <li>Photography and catalogue production ($1,000)</li>
                </ul>
                <p>
                  The exhibition will run for one month at Galería Contemporánea in Barcelona's vibrant
                  arts district. This is a crucial step in my artistic career, and I'm grateful for
                  your support in making it happen.
                </p>
              </div>
            </div>

            <Separator />

            {/* Timeline */}
            <div>
              <h2 className="text-2xl mb-4">Project Timeline</h2>
              <div className="space-y-4">
                <Card className="p-4 border-l-4 border-l-primary">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">Campaign Launch</h3>
                      <p className="text-sm text-muted-foreground">January 2026 - Fundraising begins</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4 border-l-4 border-l-accent">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">Final Preparations</h3>
                      <p className="text-sm text-muted-foreground">March 2026 - Framing and setup</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-4 border-l-4 border-l-secondary">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">Exhibition Opening</h3>
                      <p className="text-sm text-muted-foreground">
                        April 15, 2026 - Grand opening night
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Support Tiers */}
            <div>
              <h2 className="text-2xl mb-6">Support Tiers</h2>
              <div className="space-y-4">
                {supportTiers.map((tier) => (
                  <Card key={tier.id} className={`p-6 ${tier.popular ? "border-2 border-primary" : ""}`}>
                    {tier.popular && (
                      <Badge className="mb-4">Most Popular</Badge>
                    )}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl mb-2">{tier.name}</h3>
                        <p className="text-sm text-muted-foreground">{tier.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-semibold text-primary">${tier.amount}</p>
                        <p className="text-xs text-muted-foreground mt-1">{tier.backers} backers</p>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Includes:</p>
                      <ul className="space-y-1">
                        {tier.rewards.map((reward, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>{reward}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button className="w-full">Select This Tier</Button>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              {/* Progress */}
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-semibold text-primary">$8,400</span>
                  <span className="text-muted-foreground">of $12,000</span>
                </div>
                <Progress value={70} className="h-3 mb-4" />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-semibold">79</p>
                    <p className="text-sm text-muted-foreground">Backers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">24</p>
                    <p className="text-sm text-muted-foreground">Days Left</p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Campaign Stats */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Goal
                  </span>
                  <span className="font-medium">$12,000</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    End Date
                  </span>
                  <span className="font-medium">Feb 6, 2026</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Campaign Type
                  </span>
                  <span className="font-medium">All or Nothing</span>
                </div>
              </div>

              <Separator />

              <Button className="w-full" size="lg">
                Support This Project
              </Button>

              <Separator />

              {/* Recent Backers */}
              <div>
                <h3 className="text-lg mb-4">Recent Backers</h3>
                <div className="space-y-3">
                  {recentBackers.map((backer, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium">{backer.name}</p>
                        <p className="text-xs text-muted-foreground">{backer.time}</p>
                      </div>
                      <Badge variant="secondary">${backer.amount}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
