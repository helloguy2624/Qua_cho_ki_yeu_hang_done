/**
 * Screen & section navigation controller for Four Box 4U.
 */

window.Navigation = (function () {
  const SCREENS = ["welcome-screen", "dashboard-screen", "box-detail-screen"];
  let currentScreen = "welcome-screen";

  function showScreen(targetId) {
    currentScreen = targetId;

    SCREENS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const isTarget = id === targetId;
      el.hidden = !isTarget;
      el.classList.remove("screen--entering");

      if (isTarget) {
        // Trigger CSS entrance animation on each visit
        void el.offsetWidth;
        el.classList.add("screen--entering");
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && currentScreen === "box-detail-screen") {
      showScreen("dashboard-screen");
    }
  });

  return {
    getCurrentScreen: () => currentScreen,
    showWelcome: () => showScreen("welcome-screen"),
    showDashboard: () => showScreen("dashboard-screen"),
    showBoxDetail: () => showScreen("box-detail-screen")
  };
})();
