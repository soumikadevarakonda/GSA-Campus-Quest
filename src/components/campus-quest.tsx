"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { STORY } from "@/lib/story";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink, Share2, RotateCw, Github, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CampusQuest() {
  const [nodeId, setNodeId] = useState("start");
  const [history, setHistory] = useState<string[]>(["start"]);
  const [isClient, setIsClient] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem("campusQuest_save");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (STORY[s.nodeId] && Array.isArray(s.history)) {
          setNodeId(s.nodeId);
          setHistory(s.history);
        }
      } catch (e) {
        console.error("Failed to parse saved state", e);
        localStorage.removeItem("campusQuest_save");
      }
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem(
        "campusQuest_save",
        JSON.stringify({ nodeId, history })
      );
    }
  }, [nodeId, history, isClient]);

  const node = STORY[nodeId] || STORY["start"];

  function exportHighlights() {
    const highlights = history
      .map((id) => {
        const storyNode = STORY[id];
        return storyNode ? `${storyNode.title}\n- ${storyNode.text}` : '';
      })
      .filter(Boolean)
      .slice(1) // Exclude the 'start' node
      .join("\n\n");

    const blob = new Blob([`Campus Quest Highlights\n\n${highlights}`], {
      type: "text/plain"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "campus_quest_highlights.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "Highlights Exported",
      description: "Your adventure summary has been downloaded.",
    });
  }

  function choose(nextId: string) {
    if (!STORY[nextId]) {
      console.warn(`Story node "${nextId}" not found. Resetting to start.`);
      restart();
      return;
    }

    if (nextId === 'export') {
      exportHighlights();
      return;
    }

    setIsAnimating(true);
    setTimeout(() => {
      setNodeId(nextId);
      setHistory((h) => [...h, nextId]);
      setIsAnimating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  }

  function restart() {
    setIsAnimating(true);
    setTimeout(() => {
      setNodeId("start");
      setHistory(["start"]);
      setIsAnimating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  }

  function handleShare() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        toast({
          title: "Link Copied!",
          description: "Share this game in your application.",
        });
      }, (err) => {
        toast({
          title: "Failed to Copy",
          description: "Could not copy link to clipboard.",
          variant: "destructive",
        });
      });
    } else {
        toast({
          title: "Feature Unavailable",
          description: "Clipboard access is not available in this browser.",
          variant: "destructive",
        });
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-10 text-center p-4 sm:p-6 border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight font-headline">Campus Navigator</h1>
        <p className="text-md text-muted-foreground mt-1">
          Your interactive journey to becoming a Google Student Ambassador.
        </p>
      </header>

      <div className="flex-grow flex flex-col items-center w-full p-4 sm:p-6 md:p-8">
        <main className="w-full max-w-4xl mb-8">
          <Card 
            className={`w-full bg-card/80 backdrop-blur-lg shadow-2xl rounded-2xl overflow-hidden border-2 border-primary/20 transition-all duration-500 ease-in-out ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
          >
            <CardHeader className="bg-primary/10 p-0">
              <div className="p-6">
                <CardTitle className="text-2xl md:text-3xl text-primary font-headline">{node.title}</CardTitle>
              </div>
              {node.image && (
                <div className="mt-2 shadow-lg">
                  <Image
                    src={node.image}
                    alt={node.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={node.imageHint}
                  />
                </div>
              )}
            </CardHeader>
            <CardContent className="p-6 text-base md:text-lg leading-relaxed">
               <ScrollArea className="h-40">
                <p className="whitespace-pre-line pr-4">{node.text}</p>
              </ScrollArea>
            </CardContent>
            {node.choices && node.choices.length > 0 && (
              <CardFooter className="flex flex-col sm:flex-row flex-wrap gap-4 p-6 bg-muted/50 border-t border-border/50">
                {node.choices.map((choice) => (
                  <Button
                    key={choice.id}
                    onClick={() => choose(choice.next)}
                    size="lg"
                    className="w-full sm:w-auto flex-1 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-105"
                  >
                    {choice.text}
                  </Button>
                ))}
              </CardFooter>
            )}
            {node.choices.length === 0 && (
              <CardFooter className="flex gap-4 p-6 bg-muted/50 border-t border-border/50">
                 <Button onClick={restart} size="lg" className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-105">
                   <RotateCw className="mr-2 h-4 w-4" /> Play Again
                 </Button>
              </CardFooter>
            )}
          </Card>
        </main>
        
        <aside className="w-full max-w-4xl grid md:grid-cols-2 gap-6">
          <Card className="shadow-lg rounded-2xl flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-card/80">
            <CardHeader>
              <CardTitle>Your Journey</CardTitle>
              <CardDescription>The path you've taken so far.</CardDescription>
            </CardHeader>
            <CardContent>
               <ScrollArea className="h-40">
                <div className="flex flex-wrap gap-2 pr-4">
                    {history.map((id, idx) => (
                      <Badge key={idx} variant="secondary" className="font-medium text-sm p-2">
                        {STORY[id]?.title || 'Unknown Step'}
                      </Badge>
                    ))}
                  </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <Card className="shadow-lg rounded-2xl flex-1 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 bg-card/80">
            <CardHeader>
              <CardTitle>Actions & Resources</CardTitle>
              <CardDescription>Prepare for your application.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={exportHighlights} variant="outline" className="w-full justify-start text-md py-6">
                <Download className="mr-3 h-5 w-5" /> Export Highlights
              </Button>
              <Button asChild variant="outline" className="w-full justify-start text-md py-6">
                <a href="https://build.google.com/intl/en/programs/student-ambassadors/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-3 h-5 w-5" /> Application Page
                </a>
              </Button>
              <Button onClick={handleShare} variant="outline" className="w-full justify-start text-md py-6">
                <Share2 className="mr-3 h-5 w-5" /> Share Link
              </Button>
               <Button onClick={restart} variant="destructive" className="w-full justify-start text-md py-6">
                  <RotateCw className="mr-3 h-5 w-5" /> Start Over
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>

       <footer className="p-4 text-center text-sm text-muted-foreground border-t border-border/50 bg-card/50">
          <p>Built by Soumika Devarakonda</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <a href="https://github.com/soumikadevarakonda" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/soumikadevarakonda" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://github.com/google/firebase-studio-project-starter" target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1 transition-colors">
              <Share2 className="h-5 w-5" /> Repo
            </a>
          </div>
        </footer>
    </div>
  );
}
