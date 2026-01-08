import { useState } from "react";
import {
  TrendingUp,
  Eye,
  Heart,
  DollarSign,
  Users,
  Image as ImageIcon,
  Edit,
  Plus,
  BarChart3,
  Calendar,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface ArtistDashboardProps {
  onNavigate: (page: string) => void;
}

export function ArtistDashboard({ onNavigate }: ArtistDashboardProps) {
  const [selectedTab, setSelectedTab] = useState("overview");

  const artworks = [
    {
      id: 1,
      title: "Abstract Emotions",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=400",
      status: "published",
      views: 2345,
      likes: 124,
      price: 450,
    },
    {
      id: 2,
      title: "Urban Dreams",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=400",
      status: "published",
      views: 1876,
      likes: 98,
      price: 320,
    },
    {
      id: 3,
      title: "Color Symphony",
      image: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=400",
      status: "draft",
      views: 0,
      likes: 0,
      price: 280,
    },
  ];

  const recentSales = [
    { artwork: "Sunset Dreams", buyer: "Michael R.", amount: 450, date: "Jan 5, 2026" },
    { artwork: "Blue Horizon", buyer: "Sarah L.", amount: 320, date: "Jan 3, 2026" },
    { artwork: "Morning Light", buyer: "David K.", amount: 520, date: "Dec 28, 2025" },
  ];

  const monthlyData = [
    { month: "Aug", views: 3200, sales: 1240 },
    { month: "Sep", views: 4100, sales: 1560 },
    { month: "Oct", views: 3800, sales: 1320 },
    { month: "Nov", views: 5200, sales: 2100 },
    { month: "Dec", views: 6800, sales: 2890 },
    { month: "Jan", views: 7500, sales: 3240 },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl mb-2">Artist Dashboard</h1>
            <p className="text-xl text-muted-foreground">Welcome back, Sofia!</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onNavigate("artist")}>
              <Eye className="w-4 h-4 mr-2" />
              View Profile
            </Button>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Upload Artwork
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                +12%
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Views</p>
            <p className="text-3xl font-semibold">45.2K</p>
            <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent-foreground" />
              </div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                +8%
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
            <p className="text-3xl font-semibold">8.2K</p>
            <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-secondary-foreground" />
              </div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                +24%
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Sales</p>
            <p className="text-3xl font-semibold">$12.4K</p>
            <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <Users className="w-6 h-6 text-muted-foreground" />
              </div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                +16%
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Followers</p>
            <p className="text-3xl font-semibold">2,345</p>
            <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="bg-muted p-1">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="artworks">Artworks</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="funding">Funding</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card className="p-6">
                <h3 className="text-xl mb-6">Recent Sales</h3>
                <div className="space-y-4">
                  {recentSales.map((sale, index) => (
                    <div key={index} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium">{sale.artwork}</p>
                        <p className="text-sm text-muted-foreground">Sold to {sale.buyer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">${sale.amount}</p>
                        <p className="text-xs text-muted-foreground">{sale.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-xl mb-6">Quick Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Profile Views</span>
                      <span className="font-semibold">12.3K this month</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Engagement Rate</span>
                      <span className="font-semibold">18.4%</span>
                    </div>
                    <Progress value={18} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Conversion Rate</span>
                      <span className="font-semibold">3.2%</span>
                    </div>
                    <Progress value={32} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Portfolio Completion</span>
                      <span className="font-semibold">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Monthly Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl">Performance Overview</h3>
                <Badge variant="outline" className="gap-2">
                  <Calendar className="w-4 h-4" />
                  Last 6 Months
                </Badge>
              </div>
              <div className="h-64 flex items-end gap-4">
                {monthlyData.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col gap-1">
                      <div
                        className="bg-primary rounded-t-lg transition-all hover:opacity-80"
                        style={{ height: `${(data.views / 100)}px` }}
                        title={`${data.views} views`}
                      />
                      <div
                        className="bg-accent/50 rounded-t-lg transition-all hover:opacity-80"
                        style={{ height: `${(data.sales / 40)}px` }}
                        title={`$${data.sales}`}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-6 mt-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-primary" />
                  <span className="text-muted-foreground">Views</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-accent/50" />
                  <span className="text-muted-foreground">Sales ($)</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Artworks Tab */}
          <TabsContent value="artworks" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl">My Artworks</h3>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Upload New Artwork
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {artworks.map((artwork) => (
                <Card key={artwork.id} className="overflow-hidden group">
                  <div className="relative">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button size="sm" variant="secondary">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </div>
                    <Badge
                      className="absolute top-3 right-3"
                      variant={artwork.status === "published" ? "default" : "secondary"}
                    >
                      {artwork.status}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg mb-3">{artwork.title}</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Views</p>
                        <p className="font-semibold">{artwork.views.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Likes</p>
                        <p className="font-semibold">{artwork.likes}</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">Price</p>
                      <p className="text-xl font-semibold text-primary">${artwork.price}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Funding Tab */}
          <TabsContent value="funding" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl">Active Campaign</h3>
                <Button onClick={() => onNavigate("crowdfunding")}>
                  View Full Campaign
                </Button>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl mb-2">New Solo Exhibition Project</h4>
                  <p className="text-muted-foreground">
                    Fundraising for my upcoming solo exhibition at Galería Contemporánea
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="font-semibold">$8,400 / $12,000</span>
                  </div>
                  <Progress value={70} className="h-3" />
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-semibold">79</p>
                    <p className="text-sm text-muted-foreground">Backers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">70%</p>
                    <p className="text-sm text-muted-foreground">Funded</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">24</p>
                    <p className="text-sm text-muted-foreground">Days Left</p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
