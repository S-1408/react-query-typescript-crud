export {default as UserTable} from './UserTable'
export {default as PaginatedTable} from "./PaginatedTable";
export {default as InfiniteTable} from "./InfiniteTable"


// this is called barrel exports

// We use barrel exports to keep our imports clean. Instead of importing every component from its individual file, we create an index.ts file that exports everything from one place. 
// Then we just import from the folder. It makes the code easier to read and maintain."

// Or Barrel export means creating an index.ts file that acts like the main gate of a folder. Instead of entering through different doors, every file enters through one door." 🚪