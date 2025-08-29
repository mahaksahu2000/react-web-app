import React, { useContext, useEffect } from 'react'
import { AppContext } from './context/AppContext'
import CardList from './components/CardList'
import Pagination from './components/Pagination'
import FeedbackForm from './components/FeedbackForm'

export default function App(){
  const { loading, setShowFeedback, viewCompact } = useContext(AppContext)

  useEffect(() => {
    document.title = 'React Posts App'
  }, [])

  return (
    <div className={viewCompact ? 'app compact' : 'app'}>
      <header className='header'>
        <h1>Posts Viewer</h1>
        <div className='controls'>
          <button onClick={() => window.dispatchEvent(new Event('toggleView'))}>
            Toggle View
          </button>
          <button onClick={() => setShowFeedback(true)}>
            We are Listening
          </button>
        </div>
      </header>

      <main>
        {loading ? <div className='loading'>Loading...</div> : <>
          <CardList />
          <Pagination />
        </>}
      </main>

      <FeedbackForm />
      <footer className='footer'>Made for the wireframe task • Demo</footer>
    </div>
  )
}
