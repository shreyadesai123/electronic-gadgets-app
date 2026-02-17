import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store } from '../src/pages/user/state/store.js'
import { Provider } from 'react-redux'
import BaseURLContext from './pages/user/context/BaseURLContext.js'

const baseURL = import.meta.env.VITE_BASE_API;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
    {/* <BaseURLContext.Provider value={baseURL}>
      <App />
    </BaseURLContext.Provider> */}
  </StrictMode>,
)


