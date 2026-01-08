import { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Image as ImageIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface CommunityPageProps {
  onNavigate: (page: string) => void;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [newPost, setNewPost] = useState("");

  const posts = [
    {
      id: 1,
      user: {
        name: "Sofia Martinez",
        username: "@sofiaart",
        avatar: "https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200",
        verified: true,
      },
      content: "Just finished this piece! It took me 3 weeks but I'm so proud of the result. What do you all think? 🎨✨",
      image: "https://images.unsplash.com/photo-1717769165971-c81dfab13a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3Njc4MDgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=800",
      likes: 245,
      comments: 38,
      shares: 12,
      time: "2 hours ago",
      tags: ["Abstract Art", "Painting"],
    },
    {
      id: 2,
      user: {
        name: "James Chen",
        username: "@jameschen",
        avatar: "https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMGNhbnZhc3xlbnwxfHx8fDE3Njc4MjA3NjZ8MA&ixlib=rb-4.1.0&q=80&w=200",
        verified: false,
      },
      content: "Working on a new digital series inspired by urban architecture. Here's a sneak peek of the first piece in the collection.",
      image: "https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc2NzgwMTU4NXww&ixlib=rb-4.1.0&q=80&w=800",
      likes: 189,
      comments: 24,
      shares: 8,
      time: "5 hours ago",
      tags: ["Digital Art", "Architecture"],
    },
    {
      id: 3,
      user: {
        name: "Emma Taylor",
        username: "@emmapaints",
        avatar: "https://images.unsplash.com/photo-1713817130945-586eb025c020?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwcGFpbnRpbmclMjBhcnR3b3JrfGVufDF8fHx8MTc2NzgxOTYyM3ww&ixlib=rb-4.1.0&q=80&w=200",
        verified: true,
      },
      content: "Thank you everyone for the amazing support on my crowdfunding campaign! We're at 75% of our goal. Your belief in my work means everything. 🙏💚",
      likes: 312,
      comments: 56,
      shares: 23,
      time: "8 hours ago",
      tags: ["Crowdfunding", "Gratitude"],
    },
    {
      id: 4,
      user: {
        name: "Maya Williams",
        username: "@mayasculpts",
        avatar: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=200",
        verified: true,
      },
      content: "Process shot from my studio today. Sometimes the best art comes from unexpected moments. #ProcessOverPerfection",
      image: "https://images.unsplash.com/photo-1545830384-3a2061eb44ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBjb250ZW1wb3JhcnklMjBhcnR8ZW58MXx8fHwxNzY3Nzg1MzY5fDA&ixlib=rb-4.1.0&q=80&w=800",
      likes: 267,
      comments: 41,
      shares: 15,
      time: "12 hours ago",
      tags: ["Sculpture", "Process"],
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Community Feed</h1>
          <p className="text-xl text-muted-foreground">
            Connect with artists and art enthusiasts from around the world
          </p>
        </div>

        {/* Create Post */}
        <Card className="p-6 mb-8">
          <div className="flex gap-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1593382067395-ace3045a1547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc2Nzc4NDIyNnww&ixlib=rb-4.1.0&q=80&w=200"
              alt="Your avatar"
              className="w-12 h-12 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="Share your latest work or thoughts with the community..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[100px]"
              />
              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm" className="gap-2">
                  <ImageIcon className="w-4 h-4" />
                  Add Image
                </Button>
                <Button size="sm">Post</Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-3">
                    <ImageWithFallback
                      src={post.user.avatar}
                      alt={post.user.name}
                      className="w-12 h-12 rounded-full object-cover cursor-pointer"
                      onClick={() => onNavigate("artist")}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onNavigate("artist")}
                          className="font-semibold hover:underline"
                        >
                          {post.user.name}
                        </button>
                        {post.user.verified && (
                          <Badge variant="secondary" className="text-xs px-2 py-0">
                            Artist
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{post.user.username} • {post.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="w-5 h-5" />
                  </Button>
                </div>

                {/* Post Content */}
                <p className="text-foreground mb-3">{post.content}</p>
                
                {/* Tags */}
                {post.tags && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Post Image */}
              {post.image && (
                <ImageWithFallback
                  src={post.image}
                  alt="Post image"
                  className="w-full max-h-[500px] object-cover cursor-pointer"
                  onClick={() => onNavigate("artwork")}
                />
              )}

              {/* Post Actions */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
                  <span>{post.likes} likes</span>
                  <span>{post.comments} comments • {post.shares} shares</span>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-border">
                  <Button variant="ghost" className="flex-1 gap-2">
                    <Heart className="w-5 h-5" />
                    Like
                  </Button>
                  <Button variant="ghost" className="flex-1 gap-2">
                    <MessageCircle className="w-5 h-5" />
                    Comment
                  </Button>
                  <Button variant="ghost" className="flex-1 gap-2">
                    <Share2 className="w-5 h-5" />
                    Share
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Bookmark className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Posts
          </Button>
        </div>
      </div>
    </div>
  );
}
