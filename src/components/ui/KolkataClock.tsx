import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false,
});

export function KolkataClock({ className }: { className?: string }) {
  const [time, setTime] = useState(() => format.format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(format.format(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className={className}>Kolkata, India <time dateTime={time}>{time} IST</time></span>;
}
