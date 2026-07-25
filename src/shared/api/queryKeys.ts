export const queryKeys={
    auth:{
        me:["auth","me"] as const
    },
    users:{
        all:["users"] as const,
        detail:(id:number)=>["users",id] as const
    },
    product:{
        all:["products"] as const
    },
    details:(id:number)=>["products",id] as const
}

// as const 
// this tell ts to treat the value as constant and preseves litreal value like ["auth","me"] .
// it also makes objects and arrays readonly, i mainly used it for configuration objects