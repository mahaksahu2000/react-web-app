import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

export default function FeedbackForm(){
  const { showFeedback, setShowFeedback } = useContext(AppContext)
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [errors, setErrors] = useState({})

  useEffect(()=> {
    if(!showFeedback) setForm({name:'',email:'',message:''})
  }, [showFeedback])

  function validate(){
    const e = {}
    if(!form.name.trim()) e.name = 'Required'
    if(!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Valid email required'
    if(!form.message.trim()) e.message = 'Required'
    setErrors(e)
    return Object.keys(e).length===0
  }

  function submit(e){
    e.preventDefault()
    if(!validate()) return
    // for demo we'll just log
    console.log('Feedback submitted', form)
    alert('Thank you for your feedback!')
    setForm({name:'',email:'',message:''})
    setShowFeedback(false)
  }

  if(!showFeedback) return null

  return (
    <div className='modal'>
      <div className='modal-content'>
        <button className='close' onClick={()=>setShowFeedback(false)}>✕</button>
        <h2>Feedback</h2>
        <form onSubmit={submit} noValidate>
          <label>
            Name
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            {errors.name && <div className='err'>{errors.name}</div>}
          </label>
          <label>
            Email
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
            {errors.email && <div className='err'>{errors.email}</div>}
          </label>
          <label>
            Message
            <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
            {errors.message && <div className='err'>{errors.message}</div>}
          </label>
          <div className='modal-actions'>
            <button type='button' onClick={()=>{ setForm({name:'',email:'',message:''}); setShowFeedback(false) }}>Cancel</button>
            <button type='submit'>Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}
