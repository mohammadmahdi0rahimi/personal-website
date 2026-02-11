function updateClock() {
  const now = new Date();

  // تبدیل ساعت به تهران
  const tehranTime = now.toLocaleTimeString("en-US", {
    timeZone: "Asia/Tehran"
  });

  document.getElementById("clock").textContent = "Tehran Time: " + tehranTime;
}

setInterval(updateClock, 1000);
updateClock();