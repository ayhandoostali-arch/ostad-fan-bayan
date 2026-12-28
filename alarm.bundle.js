(() => {
  const KEY = "sayeh_voice_alarm";

  function plugin() {
    const cap = window.Capacitor;
    if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return null;
    return cap.Plugins?.LocalNotifications || null;
  }

  window.saveVoiceAlarm = async function () {
    const time = document.getElementById("voiceAlarmTime")?.value;

    if (!time) {
      alert("لطفاً ساعت زنگ را انتخاب کن.");
      return;
    }

    localStorage.setItem(KEY, time);

    const notifications = plugin();

    if (!notifications) {
      alert("ساعت ذخیره شد؛ اما برای زنگ واقعی هنگام بسته بودن برنامه، نسخه اندرویدی با افزونه اعلان‌ها لازم است.");
      return;
    }

    try {
      const permission = await notifications.requestPermissions();

      if (permission.display !== "granted") {
        alert("اجازه اعلان‌ها داده نشد.");
        return;
      }

      await notifications.cancel({
        notifications: [73101, 73102, 73103, 73104, 73105, 73106].map(id => ({ id }))
      });

      const [hour, minute] = time.split(":").map(Number);
      const weekdays = [7, 1, 2, 3, 4, 5];

      const notificationsList = weekdays.map((weekday, index) => ({
        id: 73101 + index,
        title: "تمرین فن بیان سایه",
        body: "وقت تمرین امروز است؛ ۱۵ دقیقه برای صدایت وقت بگذار.",
        schedule: {
          on: { weekday, hour, minute },
          allowWhileIdle: true
        },
        sound: "default"
      }));

      await notifications.schedule({ notifications: notificationsList });

      alert("برنامه زنگ ذخیره شد؛ شنبه تا پنجشنبه فعال است.");
    } catch (error) {
      alert("خطا در تنظیم زنگ: " + error.message);
    }
  };

  window.addEventListener("DOMContentLoaded", () => {
    const time = localStorage.getItem(KEY);
    const input = document.getElementById("voiceAlarmTime");
    if (input && time) input.value = time;
  });
})();
