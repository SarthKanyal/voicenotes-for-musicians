type Item = {
  id: string;
  name: string;
  type: "folder" | "recording";
  duration?: string;
  items?: Item[];
};

export const dummyFolders : Item[]  = [
  {
    id: "1",
    name: "Work",
    type: "folder",
    items: [
      {
        id: "1-1",
        name: "Meeting Notes",
        type: "folder",
        items: [
          { id: "1-1-1", name: "Client Call 1.m4a", type: "recording" },
          { id: "1-1-2", name: "Project Update.m4a", type: "recording" },
        ],
      },
      { id: "1-2", name: "Pitch Ideas.m4a", type: "recording" },
    ],
  },
  {
    id: "2",
    name: "Personal",
    type: "folder",
    items: [
      { id: "2-1", name: "Guitar Practice.m4a", type: "recording" },
      { id: "2-2", name: "Dream Journal.m4a", type: "recording" },
    ],
  },
];
