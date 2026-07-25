export const featureFlags={
    ENABLE_LOGGER:import.meta.env.VITE_ENABLE_LOGGER==="true",
    ENABLE_MOCK_API:import.meta.env.VITE_ENABLE_MOCK_API==="true"
} as const

// Environment variables are just strings.We convert them into booleans here.