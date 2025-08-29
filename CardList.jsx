import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Card from './Card'

export default function CardList(){
  const { visible } = useContext(AppContext)
  if(!visible.length) return <div className='empty'>No posts to display.</div>

  return (
    <div className='card-list'>
      {visible.map(post => <Card key={post.id} post={post} />)}
    </div>
  )
}
