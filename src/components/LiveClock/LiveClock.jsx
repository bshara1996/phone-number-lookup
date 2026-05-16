import React, { useState, useEffect } from 'react';
import './LiveClock.css';

/**
 * LiveClock Component
 * Displays real-time clock for a specific timezone.
 * @param {string} timezone - e.g., "UTC+02:00" or "UTC"
 */
const LiveClock = ({ timezone }) => {
    const [time, setTime] = useState("");

    // Update time every second based on timezone
    useEffect(() => {
        const updateTime = () => {
            try {
                const now = new Date();
                // Convert current client time to UTC
                const utc = now.getTime() + now.getTimezoneOffset() * 60000;

                let offset = 0;
                // Parse timezone string (e.g. UTC+02:00) to get offset in milliseconds
                if (timezone !== "UTC") {
                    const match = timezone.match(/UTC([+-])(\d{2}):(\d{2})/);
                    if (match) {
                        const sign = match[1] === "+" ? 1 : -1;
                        const hours = parseInt(match[2], 10);
                        const minutes = parseInt(match[3], 10);
                        offset = sign * (hours * 60 + minutes) * 60000;
                    }
                }

                // Calculate target time
                const targetDate = new Date(utc + offset);
                setTime(targetDate.toLocaleTimeString("en-US", { hour12: false }));
            } catch (e) {
                setTime("Invalid Timezone");
            }
        };

        updateTime();
        const interval = setInterval(updateTime, 1000); // Update every 1000ms
        return () => clearInterval(interval);
    }, [timezone]);

    return (
        <div className="timezone-clock">
            <span>{timezone}</span>
            <span className="live-time">🕒 {time}</span>
        </div>
    );
};

export default LiveClock;
