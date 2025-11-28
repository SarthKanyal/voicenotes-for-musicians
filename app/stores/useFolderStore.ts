import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from 'zustand';
import { createJSONStorage, persist } from "zustand/middleware";
import { Folder, FolderStore } from '../types/folder';

const STORAGE_KEY = "folder_tree";

const DEFAULT_ROOT: Folder = {
  id: "root",
  name: "My Projects",
  createdAt: new Date().toISOString(),
  recordings: [],
  folders: [],
  isDefault: true,
};

//     loadFromStorage : () => Promise<void>,
//     saveToStorage : () => Promise<void>,
//     addFolder : (name : string) => void,
//     deleteFolder : (id : string) => void,
//     renameFolder : (id:string,newName : string) => void,
//     navigateTo : (id:string) => void,
//     navigateBack : (id:string) => void,

// const findFolderById : (currentFolder : Folder, id : string) => null | Folder = (currentFolder,id) => {

//     if(currentFolder.id === id){
//         return currentFolder
//     }else{
//         for (let i=0; i<currentFolder.folders.length; i++){
//             return findFolderById(currentFolder.folders[i],id);
//         }   
//     }

//     return null;

// }

const findFolderByPath : (root: Folder,path : string[]) => Folder = (root,path) => {
  let current = root;

  for(const id of path){
    const next = current.folders.find((folder) => folder.id === id);
    if(!next) break;

    current = next;
  }

  return current;
  
}


export const useFolderStore = create<FolderStore>()(
  persist((set,get)=>({
    root : null,
    currentFolder : null,
    path : [],
    loadFromStorage : async () => {
      
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if(data){
        
        const parsed = JSON.parse(data) as Folder;

        console.log("Found folder in storage");
      
        set({
          path : [],
          root : parsed,
          currentFolder : findFolderByPath(parsed,[]),
        });
      }else{
        console.log("Did not find folder in storage");
        set({
          root : DEFAULT_ROOT,
          currentFolder : DEFAULT_ROOT,
          path : []
        });
        await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(DEFAULT_ROOT));
      }

    },
    saveToStorage : async () => {
      const {root} = get();

      if(!root) return;

      await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(root));

      console.log("Folder store saved to storage");
    },
    addFolder : (name) => {
      console.log("trying to create new folder");
      set((state : FolderStore)=>
        {

          if(!state.root) return state;

          console.log("root found");
          
          const rootClone = structuredClone(state.root);
          const parentFolder = findFolderByPath(rootClone,state.path);
          const newFolder : Folder = {
            id : Date.now().toString(),
            name: name,
            createdAt: new Date().toISOString(),
            recordings: [],
            folders: [],
            isDefault : false
          }
          
          parentFolder.folders = [...parentFolder.folders, newFolder];

          return {
            root : rootClone,
            currentFolder : findFolderByPath(rootClone,state.path),
          }
        }
      );
      
    },
    deleteFolder : (id) => {

    },
    navigateTo : (id) => {

      set((state : FolderStore)=>{

        if(!state.root) return state;

        const newPath = [...state.path,id];
        console.log("newPath",newPath);
        const newCurrentFolder = structuredClone(findFolderByPath(state.root,newPath));

        console.log("requested navigation to",id);
        

        return {path : newPath, currentFolder : newCurrentFolder};
      });
    },
    navigateBack : () => {

      set((state : FolderStore)=> {

        if(!state.root) return state;

        const newPath = [...state.path];
        newPath.pop();

        const newCurrentFolder = structuredClone(findFolderByPath(state.root,newPath));
        return{
          path : newPath,
          currentFolder : newCurrentFolder
        }
      });
    },
    addRecordingToCurrentFolder : (recording) => {
      console.log("trying to update current folder")
      
     set((state : FolderStore)=>
        {
          // console.log(recording);
          // console.log(state.currentFolder?.recordings)
          
          if(!state.root) return state;
          
          const rootClone = structuredClone(state.root);
          const currentFolderClone = findFolderByPath(rootClone,state.path);

          const recordings = currentFolderClone.recordings;

          currentFolderClone.recordings = [...recordings, recording];

          return {
            root : rootClone,
            currentFolder : currentFolderClone,
          }
        }
      );
    },
    obliterate : async () => {
      await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(DEFAULT_ROOT));
      set({
          root : DEFAULT_ROOT,
          currentFolder : DEFAULT_ROOT,
          path : []
        });
    }
  }),{
      name: "folder-store",
      storage: createJSONStorage(() => AsyncStorage),
    })
)
// export const useFolderStore = create<FolderStore>((set, get) => ({
//   root: null,
//   currentFolder: null,
//   path : [],
//   loadFromStorage : async () => {
//     try { 
//         const raw = await AsyncStorage.getItem(STORAGE_KEY);
//         let root : Folder;
        
//         if(!raw){
//             root = DEFAULT_ROOT;
//             await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(root));
//         }else{
//             root = JSON.parse(raw) as Folder;

//             if(!root || !root.id) root = DEFAULT_ROOT;
//         }

//         set({root : root, currentFolder : root, path : [root.id]})
//     }catch(err) {
//         console.log(err);
//     }
//   },
//   saveToStorage : async () => {

//     // we need to save the FolderTree to AsyncStorage
//     try {
//         const {root} = get();

//         if(!root) return;

//         await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(root));
//     }catch(err){
//         console.log(err);
//     }

//   },

//   // Add folder to the currentFolders' folder list. Then will need to update the 
//   addFolder : (name) => {

//     const {currentFolder} = get();

//     if(!currentFolder) return;



//   },
//   deleteFolder : (id) => {

//   },
//   navigateBack : (id) => {

//   },
//   navigateTo : (id) => {

//   },
//   renameFolder : (id,newName) => {
    
//   }


// }));