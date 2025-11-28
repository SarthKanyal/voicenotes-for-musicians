import { Recording } from "./recording"

type Folder = {
    id : string,
    name : string,
    createdAt : string,
    folders : Folder[],
    recordings : Recording[],
    isDefault? : boolean
}

interface FolderStore {
    root : Folder | null,
    currentFolder : Folder | null,
    path : string[],
    loadFromStorage : () => Promise<void>,
    saveToStorage : () => Promise<void>,
    
    addFolder : (name : string) => void,
    deleteFolder : (id : string) => void,
    addRecordingToCurrentFolder : (recording : Recording) => void,

    navigateTo : (id:string) => void,
    navigateBack : () => void,

    obliterate : () => Promise<void>,
}

export { Folder, FolderStore }


