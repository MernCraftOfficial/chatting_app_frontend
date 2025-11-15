import React from "react";

interface DateTimeProps {
  className?: string;
  date: string | Date; // ISO string or Date object
  timeZone?: string; // Optional timezone like "Asia/Kolkata"
  format?: Intl.DateTimeFormatOptions; // Custom Intl format options
  onlyDate?: boolean; // Show only date
  onlyTime?: boolean; // Show only time
  locale?: string; // Default: user's locale
}

const DateTime: React.FC<DateTimeProps> = ({
  className,
  date,
  timeZone,
  format,
  onlyDate = false,
  onlyTime = false,
  locale,
}) => {
  const tz = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dateObj = typeof date === "string" ? new Date(date) : date;

  console.log(timeZone, dateObj, date);
  // Default formatting logic
  let options: Intl.DateTimeFormatOptions = format || {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  };

  if (onlyDate) {
    const today = new Date();
    let yesterday: any = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateObj.toDateString() === today.toDateString()) {
      return <span className="date-time">Today</span>;
    }

    if (dateObj.toDateString() === yesterday.toDateString()) {
      return <span className="date-time">Yesterday</span>;
    }

    options = { year: "numeric", month: "short", day: "2-digit" };
  }

  if (onlyTime) {
    options = { hour: "2-digit", minute: "2-digit", hour12: true };
  }

  const formatted = new Intl.DateTimeFormat(locale || "en-GB", {
    timeZone: tz,
    ...options,
  }).format(dateObj);

  return <span className={`date-time ${className}`}>{formatted}</span>;
};

export default DateTime;
