
import { create } from "zustand";

export const useAppStore = create((set) => ({
  // Auth Slice
  user: null,

  login: (user) => set({ user: user }),

  logout: () => set({ user: null }),

  // UI Slice
  theme: "light",

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
}));


















// import { create }  from "zustand";
// export const useAppStore = create((set) => ({
//     // Auth slice
//     user: null,
//     login: (user) => set({ user }),
//     logout: () => set({ user: null}),
//     // ui slice -- yeh per two  state banaya ja raha ek hi store mai user and theme
//     theme: "light",
//     toggleTheme: () => 
//         set((state) => ({ theme: state.theme === "light" ? "dark" : "light"})),

// }))