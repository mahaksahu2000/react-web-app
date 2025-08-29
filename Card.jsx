import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function Card({ post }){
  const { removePost, viewCompact } = useContext(AppContext)
  return (
    <div className={viewCompact ? 'card compact' : 'card'}>
      <button className='remove' title='Remove' onClick={() => removePost(post.id)}>✕</button>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <div className='meta'>Post #{post.id}</div>
    </div>
  )
}
