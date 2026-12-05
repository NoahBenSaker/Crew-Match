import { useState } from 'react'
import { ArrowRight, CalendarDays, Check, Clock3, Coffee, MapPin, Video } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'

const dates = [
  { day: 'Tue', date: '08', month: 'DEC' },
  { day: 'Wed', date: '09', month: 'DEC' },
  { day: 'Fri', date: '11', month: 'DEC' },
]
const times = ['10:00 am', '11:30 am', '1:00 pm', '2:30 pm', '4:00 pm']

export default function MeetMyTeam() {
  const { students } = useApp()
  const people = students.slice(0, 4)
  const [selectedPersonId, setSelectedPersonId] = useState(people[0]?.id ?? '')
  const [selectedDate, setSelectedDate] = useState(dates[0].date)
  const [selectedTime, setSelectedTime] = useState('')
  const [booking, setBooking] = useState('')
  const selectedPerson = people.find((person) => person.id === selectedPersonId)

  function confirmBooking() {
    if (!selectedPerson || !selectedTime) return
    const date = dates.find((item) => item.date === selectedDate)
    setBooking(`Coffee chat with ${selectedPerson.name} · ${date?.day}, Dec ${selectedDate} at ${selectedTime}`)
  }

  return (
    <>
      <div className="page-heading"><div className="eyebrow">MAKE TIME FOR YOUR PEOPLE</div><h1>Good ideas start<br /><span>with a hello.</span></h1><p>Make room for a quick chat, a fresh perspective, or the start of something good.</p></div>
      <section className="meeting-welcome">
        <div className="meeting-welcome-copy"><div className="eyebrow">A LITTLE TIME GOES A LONG WAY</div><h2>There’s a seat<br />at the table for you.</h2><p>Pick someone to meet and a time that works. First conversations are just 15 minutes, no pressure.</p><div className="meeting-welcome-points"><span><Clock3 size={14} /> 15-minute chats</span><span><Coffee size={14} /> Coffee optional</span></div></div>
        <div className="meeting-welcome-art" aria-hidden="true"><div className="meeting-art-ring ring-one" /><div className="meeting-art-ring ring-two" /><span className="meeting-art-star star-left">✳</span><span className="meeting-art-star star-right">✦</span><div className="meeting-big-avatar avatar-1">SC</div><div className="meeting-big-avatar avatar-2">MJ</div><div className="meeting-big-avatar avatar-me">JD</div><div className="meeting-center-icon"><Video size={24} /></div></div>
      </section>
      <div className="meeting-booking-grid">
        <section className="content-panel meeting-people-panel"><div className="section-heading"><div><h2>Who would you like to meet?</h2><p>Curious people from your campus community.</p></div></div><div className="meeting-people-list">{people.map((person) => <button key={person.id} className={`meeting-person ${selectedPersonId === person.id ? 'meeting-person-selected' : ''}`} onClick={() => { setSelectedPersonId(person.id); setBooking('') }}><div className={`avatar avatar-${person.id}`}><span>{person.avatar}</span></div><span className="meeting-person-copy"><strong>{person.name}</strong><small>{person.role}</small><span>{person.skills.slice(0, 2).join(' · ')}</span></span><span className="meeting-person-check"><Check size={13} /></span></button>)}</div></section>
        <section className="content-panel booking-panel"><div className="section-heading"><div><h2>Find a time</h2><p>Choose an open spot for your 15-minute chat.</p></div><CalendarDays size={17} className="booking-calendar-icon" /></div><div className="booking-date-row">{dates.map((date) => <button key={date.date} className={`booking-date ${selectedDate === date.date ? 'booking-date-selected' : ''}`} onClick={() => { setSelectedDate(date.date); setSelectedTime(''); setBooking('') }}><span>{date.day}</span><strong>{date.date}</strong><small>{date.month}</small></button>)}</div><div className="booking-times">{times.map((time, index) => <button key={time} className={`booking-time ${selectedTime === time ? 'booking-time-selected' : ''} ${index === 2 ? 'booking-time-busy' : ''}`} disabled={index === 2} onClick={() => { setSelectedTime(time); setBooking('') }}>{time}{index === 2 && <span>Booked</span>}</button>)}</div><div className="booking-location"><Video size={14} /><span>Meet online · a private link will be shared</span></div><Button className="booking-submit" onClick={confirmBooking} disabled={!selectedPerson || !selectedTime}>{booking ? <><Check size={15} /> Time requested</> : <>Request this time <ArrowRight size={15} /></>}</Button>{booking && <p className="booking-confirmation" role="status">{booking}. We’ll send the details shortly.</p>}</section>
      </div>
      <section className="upcoming-coffee"><div className="upcoming-coffee-icon"><Coffee size={17} /></div><div><span className="eyebrow">A SMALL PLAN FOR A GOOD CONVERSATION</span><h3>Ask what they’re curious about lately.</h3><p>It’s a lovely place to start.</p></div><MapPin size={16} className="coffee-spark" /></section>
    </>
  )
}
