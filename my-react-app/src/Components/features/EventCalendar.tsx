import React, { useState, useEffect } from 'react';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Clock, Plus, X } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  time: string;
}

const EventCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch all events from API
  useEffect(() => {
    fetch(`${API_URL}/events`)
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch events:', err);
        setLoading(false);
      });
  }, []);

  const generateWeekDays = () => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const days = generateWeekDays();
  const selectedKey = format(selectedDate, 'yyyy-MM-dd');
  const selectedEvents = events.filter((e) => e.date && e.date.substring(0, 10) === selectedKey);

  const addEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTime.trim()) return;

    try {
      const res = await fetch(`${API_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle.trim(), date: selectedKey, time: newTime }),
      });
      const created = await res.json();
      setEvents([...events, created]);
      setNewTitle('');
      setNewTime('');
    } catch (err) {
      console.error('Failed to add event:', err);
    }
  };

  const removeEvent = async (id: number) => {
    try {
      await fetch(`${API_URL}/events/${id}`, { method: 'DELETE' });
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      console.error('Failed to delete event:', err);
    }
  };

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>Calendar</h3>
        <span className="month-label">{format(selectedDate, 'MMMM yyyy')}</span>
      </div>

      <div className="week-strip">
        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          const dayKey = format(day, 'yyyy-MM-dd');
          const hasEvents = events.some((e) => e.date && e.date.substring(0, 10) === dayKey);
          const isToday = isSameDay(day, new Date());
          return (
            <button
              key={dayKey}
              className={`week-day ${isSelected ? 'selected' : ''} ${isToday && !isSelected ? 'today' : ''}`}
              onClick={() => setSelectedDate(day)}
            >
              <span className="week-day-name">{format(day, 'EEE')}</span>
              <span className="week-day-num">{format(day, 'd')}</span>
              {hasEvents && <span className="dot"></span>}
            </button>
          );
        })}
      </div>

      <div className="events-section">
        <h4>Events — {format(selectedDate, 'EEE, MMM d')}</h4>

        <form onSubmit={addEvent} className="add-form">
          <input
            type="text"
            placeholder="Event title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
          />
          <button type="submit" className="btn-add">
            <Plus size={18} />
          </button>
        </form>

        <div className="event-list">
          {loading ? (
            <div className="empty-state">Loading events...</div>
          ) : selectedEvents.length > 0 ? (
            selectedEvents.map((ev) => (
              <div key={ev.id} className="event-item">
                <div className="event-color-bar"></div>
                <div className="event-info">
                  <span className="event-title">{ev.title}</span>
                  <span className="event-time">
                    <Clock size={12} /> {formatTime(ev.time)}
                  </span>
                </div>
                <button className="event-remove" onClick={() => removeEvent(ev.id)}>
                  <X size={14} />
                </button>
              </div>
            ))
          ) : (
            <div className="empty-state">No events scheduled for this day.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
