export type StoryChoice = {
  id: string;
  text: string;
  next: string;
};

export type StoryNode = {
  id: string;
  title: string;
  text: string;
  image?: string;
  imageHint?: string;
  choices: StoryChoice[];
};

export type StoryData = {
  [key: string]: StoryNode;
};

export const STORY: StoryData = {
  start: {
    id: "start",
    title: "Dorm Morning — The Email",
    text:
      "You wake up to a new email: ‘Google Student Ambassador application now open’. Your GDG checklist is on the laptop. What do you do?",
    image: "https://placehold.co/600x400.png",
    imageHint: "student developer",
    choices: [
      { id: "check_gdg", text: "Review GDG event plan", next: "gdg_event" },
      { id: "open_email", text: "Open the Ambassador email", next: "read_email" },
      { id: "quick_demo", text: "Do a quick demo for a friend", next: "demo_help" }
    ]
  },

  gdg_event: {
    id: "gdg_event",
    title: "GDG Event Prep",
    text:
      "You’re prepping slides for tonight’s workshop. A friend asks for help debugging a project. Do you multitask or focus on the workshop?",
    image: "https://placehold.co/600x400.png",
    imageHint: "event preparation",
    choices: [
      { id: "multitask", text: "Help the friend (multitask)", next: "help_friend" },
      { id: "focus", text: "Focus on the workshop (priority)", next: "workshop_done" }
    ]
  },

  read_email: {
    id: "read_email",
    title: "The Ambassador Program",
    text:
      "The email asks for a creative pitch and mentions interviews for shortlisted candidates. It also asks for examples of campus impact. How do you respond?",
    image: "https://placehold.co/600x400.png",
    imageHint: "creative pitch",
    choices: [
      { id: "pitch_map", text: "Design a Google Maps pitch (metaphor)", next: "map_pitch" },
      { id: "interactive", text: "Build an interactive small demo (game)", next: "game_idea" },
      { id: "apply_quick", text: "Apply quickly with a short answer", next: "submit_quick" }
    ]
  },

  demo_help: {
    id: "demo_help",
    title: "Quick Demo",
    text:
      "You help a friend recreate a small demo with Firebase. They learn, and you get a grateful teammate. You feel the power of hands-on teaching.",
    image: "https://placehold.co/600x400.png",
    imageHint: "team collaboration",
    choices: [
      { id: "reflect", text: "Note this as a campus impact example", next: "read_email" }
    ]
  },

  help_friend: {
    id: "help_friend",
    title: "Saved the Pitch",
    text:
      "Your friend’s bug is fixed — the team wins a small prize at the hackathon. You logged this as a mentoring moment. Back to the application?",
    image: "https://placehold.co/600x400.png",
    imageHint: "hackathon win",
    choices: [
      { id: "back_app", text: "Yes — go to application", next: "read_email" }
    ]
  },

  workshop_done: {
    id: "workshop_done",
    title: "Workshop Success",
    text:
      "You finished the workshop — 40 students left with small projects. That’s a campus impact to mention in interviews.",
    image: "https://placehold.co/600x400.png",
    imageHint: "workshop success",
    choices: [
      { id: "back_email", text: "Return to the Ambassador email", next: "read_email" }
    ]
  },

  map_pitch: {
    id: "map_pitch",
    title: "Map Metaphor",
    text:
      "You craft the ‘Campus Maps’ pitch: you are the navigator guiding students from curiosity to impact. It’s clever and succinct. Submit it?",
    image: "https://placehold.co/600x400.png",
    imageHint: "map metaphor",
    choices: [
      { id: "submit_map", text: "Submit the Map Pitch", next: "submitted" },
      { id: "build_visual", text: "Make a visual mockup instead", next: "make_visual" }
    ]
  },

  game_idea: {
    id: "game_idea",
    title: "Interactive Game Idea",
    text:
      "You plan to build a text-based Firebase-hosted game showing your GDG story. It’s ambitious but memorable. Do you prototype or write a short narrative?",
    image: "https://placehold.co/600x400.png",
    imageHint: "game development",
    choices: [
      { id: "prototype", text: "Prototype now (quick)", next: "prototype" },
      { id: "narrative", text: "Write the game script first", next: "script_write" }
    ]
  },

  submit_quick: {
    id: "submit_quick",
    title: "Short Application",
    text:
      "You submitted a short, clean answer highlighting leadership. It’s safe but less memorable. You might get an interview if others are similar.",
    image: "https://placehold.co/600x400.png",
    imageHint: "application submission",
    choices: [
      { id: "wait", text: "Wait for shortlist", next: "end" },
      { id: "edit", text: "Edit and add a creative hook", next: "read_email" }
    ]
  },

  make_visual: {
    id: "make_visual",
    title: "Visual Mockup",
    text:
      "You design a Google Maps–style one-pager with route stops highlighting GDG events and impact. It looks great as an attachment.",
    image: "https://placehold.co/600x400.png",
    imageHint: "visual design",
    choices: [
      { id: "submit_visual", text: "Attach and submit", next: "submitted" }
    ]
  },

  prototype: {
    id: "prototype",
    title: "Prototype Time",
    text:
      "You quickly prototype the text game, host it on Firebase hosting, and add a link in the application. It’s unique and shows technical + creative skills.",
    image: "https://placehold.co/600x400.png",
    imageHint: "coding prototype",
    choices: [
      { id: "submit_link", text: "Submit with game link", next: "submitted" },
      { id: "polish", text: "Polish the prototype first", next: "script_write" }
    ]
  },

  script_write: {
    id: "script_write",
    title: "Write the Script",
    text:
      "You outline branching scenes that showcase workshops, mentorship, and leadership. This gives you material for both the prototype and interview stories.",
    image: "https://placehold.co/600x400.png",
    imageHint: "creative writing",
    choices: [
      { id: "prototype_now", text: "Prototype now", next: "prototype" },
      { id: "submit_map", text: "Go back and submit a map pitch", next: "map_pitch" }
    ]
  },

  submitted: {
    id: "submitted",
    title: "Application Submitted",
    text:
      "You’ve submitted a creative attachment showing both impact and initiative. Shortlisted candidates will be invited for interviews. Good luck!",
    image: "https://placehold.co/600x400.png",
    imageHint: "success celebration",
    choices: [
      { id: "play_again", text: "Play another path", next: "start" },
      { id: "export_story", text: "Export my highlights for interview", next: "export" }
    ]
  },

  export: {
    id: "export",
    title: "Exported Highlights",
    text:
      "You downloaded a short summary of your GDG wins, workshop metrics, and 3 interview anecdotes — ready for the interview.",
    image: "https://placehold.co/600x400.png",
    imageHint: "interview preparation",
    choices: [{ id: "end", text: "Finish", next: "end" }]
  },

  end: {
    id: "end",
    title: "The Journey Continues",
    text: "Thanks for playing — you’re ready to apply! Good luck.",
    image: "https://placehold.co/600x400.png",
    imageHint: "graduation cap",
    choices: []
  }
};
