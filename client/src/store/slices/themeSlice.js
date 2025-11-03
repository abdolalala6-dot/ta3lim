import { createSlice } from '@reduxjs/toolkit';

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) return savedTheme;
  
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  
  return 'light';
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: getInitialTheme(),
    language: 'ar', // 'ar' or 'fr'
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.mode);
      
      if (state.mode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      localStorage.setItem('theme', state.mode);
      
      if (state.mode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    toggleLanguage: (state) => {
      state.language = state.language === 'ar' ? 'fr' : 'ar';
      localStorage.setItem('language', state.language);
      document.documentElement.setAttribute('lang', state.language);
      document.documentElement.setAttribute('dir', state.language === 'ar' ? 'rtl' : 'ltr');
    },
  },
});

export const { toggleTheme, setTheme, toggleLanguage } = themeSlice.actions;
export default themeSlice.reducer;
