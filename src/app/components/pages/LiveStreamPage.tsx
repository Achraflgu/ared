import { useState } from "react";
import { Heart, MessageCircle, Share2, Users, Eye, Send } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Avatar } from "../ui/avatar";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface LiveStreamPageProps {
  onNavigate: (page: string) => void;
}

export function LiveStreamPage({ onNavigate }: LiveStreamPageProps) {
  const [message, setMessage] = useState("");
  const [liked, setLiked] = useState(false);

  const comments = [
    {
      id: 1,
      user: "ArtLover23",
      message: "This is amazing! Love the color choices! 🎨",
      time: "Just now",
    },
    {
      id: 2,
      user: "MichaelR",
      message: "How long have you been working on this piece?",
      time: "1 min ago",
    },
    {
      id: 3,
      user: "EmmaCreative",
      message: "Beautiful technique! What type of brush are you using?",
      time: "2 min ago",
    },
    {
      id: 4,
      user: "DavidCollector",
      message: "Will this be available for purchase after the stream?",
      time: "3 min ago",
    },
    {
      id: 5,
      user: "SarahArt",
      message: "So inspiring to watch your process! ✨",
      time: "4 min ago",
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle message sending
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Video Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card className="overflow-hidden bg-black">
              <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                {/* Placeholder for video */}
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Live stream"
                  className="w-full h-full object-cover"
                />
                
                {/* Live Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-destructive text-white gap-2 px-4 py-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    LIVE
                  </Badge>
                </div>

                {/* Viewer Count */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 text-white">
                  <Eye className="w-4 h-4" />
                  <span>1,234 watching</span>
                </div>

                {/* Interactive Icons */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-3">
                  <button
                    onClick={() => setLiked(!liked)}
                    className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white hover:bg-black/80 transition-colors"
                  >
                    <Heart
                      className={`w-6 h-6 ${liked ? "fill-destructive text-destructive" : ""}`}
                    />
                    <span className="text-xs mt-1">3.2K</span>
                  </button>
                  <button className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white hover:bg-black/80 transition-colors">
                    <MessageCircle className="w-6 h-6" />
                    <span className="text-xs mt-1">842</span>
                  </button>
                  <button className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white hover:bg-black/80 transition-colors">
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </Card>

            {/* Stream Info */}
            <Card className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200"
                  alt="Sofia Martinez"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h2 className="text-2xl mb-1">Creating "Sunset Dreams" - Live Painting Session</h2>
                  <button
                    onClick={() => onNavigate("artist")}
                    className="text-primary hover:underline"
                  >
                    Sofia Martinez
                  </button>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>1,234 watching</span>
                    </div>
                    <span>•</span>
                    <span>Started 45 minutes ago</span>
                  </div>
                </div>
                <Button>Follow</Button>
              </div>
              <p className="text-muted-foreground">
                Join me for a live painting session as I work on my latest abstract piece. I'll be
                sharing my creative process, answering your questions, and discussing my techniques.
                Feel free to ask anything in the chat!
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <Badge>Abstract Art</Badge>
                <Badge variant="secondary">Painting</Badge>
                <Badge variant="outline">Tutorial</Badge>
              </div>
            </Card>

            {/* About Artist Card (Mobile) */}
            <Card className="p-6 lg:hidden">
              <h3 className="text-lg mb-4">About the Artist</h3>
              <div className="flex items-start gap-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200"
                  alt="Sofia Martinez"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-lg mb-1">Sofia Martinez</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Abstract Painter from Barcelona
                  </p>
                  <div className="flex items-center gap-4 text-sm mb-3">
                    <div>
                      <span className="font-semibold">2,345</span>
                      <span className="text-muted-foreground ml-1">Followers</span>
                    </div>
                    <div>
                      <span className="font-semibold">48</span>
                      <span className="text-muted-foreground ml-1">Artworks</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate("artist")}
                  >
                    View Profile
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 flex flex-col h-[calc(100vh-8rem)]">
              {/* Chat Header */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg">Live Chat</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>842</span>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-sm">{comment.user}</span>
                      <span className="text-xs text-muted-foreground">{comment.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.message}</p>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Send a message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button size="icon" onClick={handleSendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Be respectful and kind in the chat
                </p>
              </div>
            </Card>

            {/* About Artist (Desktop) */}
            <Card className="p-6 mt-6 hidden lg:block">
              <h3 className="text-lg mb-4">About the Artist</h3>
              <div className="text-center mb-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200"
                  alt="Sofia Martinez"
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                />
                <h4 className="text-lg mb-1">Sofia Martinez</h4>
                <p className="text-sm text-muted-foreground">Abstract Painter</p>
              </div>
              <div className="flex justify-center gap-6 mb-4 text-sm">
                <div className="text-center">
                  <p className="font-semibold">2,345</p>
                  <p className="text-muted-foreground">Followers</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold">48</p>
                  <p className="text-muted-foreground">Artworks</p>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() => onNavigate("artist")}
              >
                View Profile
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
