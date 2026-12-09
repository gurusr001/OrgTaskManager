import 'react-app-polyfill/stable'
import 'core-js'
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { Provider } from 'react-redux'
import store from './store'
import { ContextProvider } from './context/Auth.context.js';

createRoot(document.getElementById('root')).render(
  <ContextProvider value={500}>
    <Provider store={store}>
        <App />
    </Provider>
  </ContextProvider>,
)

