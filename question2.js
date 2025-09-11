function findCorrelationAttack(sessions) {
  let sessionsResponse = [];

  for (let i = 0; i < sessions.length; i++) {
    let sessionObject = null;
    // check if the session alread has object
    if (sessionsResponse.length > 0) {
      sessionObject = sessionsResponse.filter(
        (session) => session.session == sessions[i].session
      );
    }

    if (!sessionObject) {
      sessionObject = {
        session: sessions[i].session,
        minutes: [],
        isPorhibited: false,
      };
    }
    console.log(sessionObject);

    // check the endings
    let endsWithPorhibited =
      sessions[i].session.endsWith("root-db") ||
      sessions[i].session.endsWith("admin-panel");

    sessionObject.isPorhibited = endsWithPorhibited;

    // check the times
    let currentMinute = sessions[i].time.slice(0, 4);

    let currentMinuteObject = null;
    // check if the current minute exists
    // console.log(sessionObject);
    if (sessionObject.minutes.length) {
      currentMinuteObject = sessionObject.minutes.filter(
        (minute) => minute.time == currentMinute
      );
    }

    if (!currentMinuteObject) {
      currentMinuteObject = {
        time: currentMinute,
        count: 0,
      };
    }

    currentMinuteObject.count++;
    sessionObject.minutes.push(currentMinuteObject);

    if (currentMinuteObject.count > 2) {
      sessionObject.isPorhibited = true;
    }

    // sessionsResponse.push(sessionObject);
  }

  console.log(sessionsResponse);
  let susSessionsNames = sessionsResponse.filter(
    (session) => session.isPorhibited
  );

  return susSessionsNames;
}

console.log(
  findCorrelationAttack([
    { session: "abc", system: "web", time: "10:00:01" },
    { session: "abc", system: "api", time: "10:00:20" },
    { session: "abc", system: "admin-panel", time: "10:00:50" },
    { session: "xyz", system: "web", time: "11:00:00" },
    { session: "xyz", system: "db", time: "11:02:00" },
  ])
);
