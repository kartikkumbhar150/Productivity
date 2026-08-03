import React, { useState, useEffect } from 'react';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Clock, Plus, X } from 'lucide-react';

interface CalendarEvent {
  id: string;
  date: string;
  title: string;
  time: string;
}

const EventCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('dashboard-events');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    const today = format(new Date(), 'yyyy-MM-dd');
    return [
      { id: '1', date: today, title: 'Team Standup', time: '10:00' },
      { id: '2', date: today, title: 'Client Meeting', time: '14:00' },
    ];
  });
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');

  useEffect(() => {
    localStorage.setItem('dashboard-events', JSON.stringify(events));
  }, [events]);

  const generateWeekDays = () => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const days = generateWeekDays();
  const selectedKey = format(selectedDate, 'yyyy-MM-dd');
  const selectedEvents = events.filter((e) => e.date === selectedKey);

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTime.trim()) return;
    setEvents([
      ...events,
      { id: Date.now().toString(), date: selectedKey, title: newTitle.trim(), time: newTime },
    ]);
    setNewTitle('');
    setNewTime('');
  };

  const removeEvent = (id: string) => {
    setEvents(events.filter((e) => e.id !== id));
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
          const hasEvents = events.some((e) => e.date === dayKey);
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
          {selectedEvents.length > 0 ? (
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
