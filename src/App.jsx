import { useState } from 'react'
import Web3Provider from './context/Web3Provider'
import { RouterProvider } from 'react-router-dom';
import { routes } from './routes/Route';
// import Wallet from './pages/Wallet'

function App() {

  return (
    <>
      <Web3Provider>
        {/* <Wallet /> */}
        <RouterProvider router={routes}></RouterProvider>
      </Web3Provider>
    </>
  )
}

export default App
