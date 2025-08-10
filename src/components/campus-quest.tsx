"use client";

import React, { useState, useEffect } from "react";
import { STORY } from "@/lib/story";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, ExternalLink, Share2, RotateCw, Play, Github, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CampusQuest() {
  const [nodeId, setNodeId] = useState("start");
  const [history, setHistory] = useState<string[]>(["start"]);
  const [isClient, setIsClient] = useState(false);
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
    }

    setNodeId(nextId);
    setHistory((h) => [...h, nextId]);
  }

  function restart() {
    setNodeId("start");
    setHistory(["start"]);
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
    <div className="w-full max-w-6xl mx-auto">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight font-headline">Campus Navigator</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Your interactive journey to becoming a Google Student Ambassador.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card className="shadow-xl rounded-2xl overflow-hidden border-2 border-primary/10">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-2xl text-primary font-headline">{node.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-base md:text-lg leading-relaxed">
              <p className="whitespace-pre-line">{node.text}</p>
            </CardContent>
            {node.choices && node.choices.length > 0 && (
              <CardFooter className="flex flex-col sm:flex-row gap-4 p-6 bg-muted/30">
                {node.choices.map((choice) => (
                  <Button
                    key={choice.id}
                    onClick={() => choose(choice.next)}
                    size="lg"
                    className="w-full sm:w-auto flex-1 bg-accent hover:bg-accent/90 text-accent-foreground shadow-md transition-transform hover:scale-105"
                  >
                    {choice.text}
                  </Button>
                ))}
              </CardFooter>
            )}
            {node.choices.length === 0 && (
              <CardFooter className="flex gap-4 p-6 bg-muted/30">
                 <Button onClick={restart} size="lg" className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground shadow-md transition-transform hover:scale-105">
                   <RotateCw className="mr-2 h-4 w-4" /> Play Again
                 </Button>
              </CardFooter>
            )}
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle>Your Journey</CardTitle>
              <CardDescription>This is the path you've taken so far.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {history.map((id, idx) => (
                  <Badge key={idx} variant="secondary" className="font-medium">
                    {STORY[id]?.title || 'Unknown Step'}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle>Actions & Resources</CardTitle>
              <CardDescription>Prepare for your application.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={exportHighlights} variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" /> Export Highlights
              </Button>
              <Button asChild variant="outline" className="w-full justify-start">
                <a href="https://build.google.com/intl/en/programs/student-ambassadors/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Open Application Page
                </a>
              </Button>
              <Button onClick={handleShare} variant="outline" className="w-full justify-start">
                <Share2 className="mr-2 h-4 w-4" /> Copy Share Link
              </Button>
              <Button onClick={restart} variant="destructive" className="w-full justify-start">
                  <RotateCw className="mr-2 h-4 w-4" /> Start Over
              </Button>
            </CardContent>
            <CardFooter>
                 <p className="text-xs text-muted-foreground">
                    Tip: Attach your exported highlights and a link to this game in your application!
                </p>
            </CardFooter>
          </Card>
        </div>
      </div>
       <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Built by Soumika Devarakonda</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <a href="https://github.com/your-github" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
              <Share2 className="h-5 w-5" /> Repo
            </a>
          </div>
        </footer>
    </div>
  );
}
