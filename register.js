
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then(() => console.log("EL_sakr is ready"))
      .catch(error => console.error(error));
  });
}
