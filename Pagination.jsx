import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function Pagination(){
  const { totalPages, currentPage, setCurrentPage } = useContext(AppContext)
  const pages = Array.from({length: totalPages}, (_,i)=>i+1)

  function goto(p){
    setCurrentPage(p)
    window.scrollTo({top:0, behavior:'smooth'})
  }

  return (
    <div className='pagination'>
      <button disabled={currentPage===1} onClick={()=>goto(currentPage-1)}>Prev</button>
      {pages.map(p => (
        <button key={p} className={p===currentPage ? 'active' : ''} onClick={()=>goto(p)}>{p}</button>
      ))}
      <button disabled={currentPage===totalPages} onClick={()=>goto(currentPage+1)}>Next</button>
    </div>
  )
}
