const time = document.getElementById("time");
const date = document.getElementById("date");

function showTime(){

    const now = new Date();

    let hours = String(now.getHours()).padStart(2,"0");
    let minutes = String(now.getMinutes()).padStart(2,"0");
    let seconds = String(now.getSeconds()).padStart(2,"0");
    let m_seconds = String(now.getMilliseconds()).padStart(3,"0");

    time.textContent = `${hours}:${minutes}:${seconds}:${m_seconds}`;

    const options = {
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    };

    date.textContent = now.toLocaleDateString("en-IN", options);

}

showTime();

setInterval(showTime,10);