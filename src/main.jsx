// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom'
// import { Toaster } from 'react-hot-toast'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <App />
//       <Toaster/>
//     </BrowserRouter>

//   </StrictMode>,
// )

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import { configureStore } from '@reduxjs/toolkit'
// import rootReducer from './reducer'

import App from './App.jsx'
import './index.css'

// Configure Redux store
const store = configureStore({
  reducer: rootReducer,
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
      <div className='bg-green-600 w-3xl' >sajibdkndkvndsdvskL</div>
        <App />
        <Toaster />
      </BrowserRouter>
    </Provider>
  </StrictMode>
)
