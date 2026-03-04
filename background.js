// Este código le dice al navegador que abra el Side Panel al hacer clic en el icono
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));