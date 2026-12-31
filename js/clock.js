/* ==========================================================================
   js/clock.js — Live Digital Clock, Stardate & Personalized Greeting
   ========================================================================== */

(function () {
  'use strict';

  let clockSettings = {
    use24Hour: false,
    showSeconds: true,
    userName: ''
  };
  let timerId = null;

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function getGreetingPrefix(hour) {
    if (hour >= 5 && hour < 12) return 'Good Morning';
    if (hour >= 12 && hour < 17) return 'Good Afternoon';
    if (hour >= 17 && hour < 22) return 'Good Evening';
    return 'Late Night Lab Session';
  }

  function render() {
    const now = new Date();
    const timeEl = document.getElementById('clock-time');
    const dateEl = document.getElementById('clock-date');
    const greetingEl = document.getElementById('greeting-text');

    const hours24 = now.getHours();
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());

    if (timeEl) {
      let timeText;
      if (clockSettings.use24Hour) {
        timeText = clockSettings.showSeconds
          ? `${pad(hours24)}:${minutes}:${seconds}`
          : `${pad(hours24)}:${minutes}`;
      } else {
        const suffix = hours24 >= 12 ? 'PM' : 'AM';
        const hours12 = hours24 % 12 || 12;
        timeText = clockSettings.showSeconds
          ? `${pad(hours12)}:${minutes}:${seconds} ${suffix}`
          : `${pad(hours12)}:${minutes} ${suffix}`;
      }
      timeEl.textContent = timeText;
      timeEl.dateTime = now.toISOString();
    }

    if (dateEl) {
      const formattedDate = now.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      dateEl.textContent = formattedDate.toUpperCase();
    }

    if (greetingEl) {
      const name = (clockSettings.userName || '').trim() || 'Interdimensional Traveler';
      greetingEl.textContent = `${getGreetingPrefix(hours24)}, ${name}`;
    }
  }

  function updateSettings(nextSettings) {
    clockSettings = {
      use24Hour: Boolean(nextSettings.use24Hour),
      showSeconds: nextSettings.showSeconds !== false,
      userName: typeof nextSettings.userName === 'string' ? nextSettings.userName : ''
    };
    render();
  }

  function init(initialSettings) {
    if (initialSettings) {
      updateSettings(initialSettings);
    } else {
      render();
    }

    if (timerId) {
      clearInterval(timerId);
    }
    timerId = setInterval(render, 1000);
  }

  window.PortalClock = {
    init,
    updateSettings,
    render
  };
})();
