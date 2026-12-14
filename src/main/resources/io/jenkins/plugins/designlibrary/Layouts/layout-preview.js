window.addEventListener("load", () => {
  // TODO: drop ".tabBar" and ".tab" once the baseline includes jenkinsci/jenkins#28063
  const tabBar = document.querySelector(".jenkins-tabs, .tabBar");
  const tabs = tabBar.querySelectorAll(":scope > a, :scope > .tab");
  const twoPaneTab = tabs[0];
  const onePaneTab = tabs[1];
  const fullscreenTab = tabs[2];
  const layoutPreview = document.querySelector("#layout-preview");

  function resetLayoutPreview() {
    layoutPreview.classList.remove("jdl-layout-preview--one-column");
    layoutPreview.classList.remove("jdl-layout-preview--two-column");
    layoutPreview.classList.remove("jdl-layout-preview--full-screen");
  }

  onePaneTab.addEventListener("click", () => {
    resetLayoutPreview();
    layoutPreview.classList.add("jdl-layout-preview--one-column");
  });

  twoPaneTab.addEventListener("click", () => {
    resetLayoutPreview();
    layoutPreview.classList.add("jdl-layout-preview--two-column");
  });

  fullscreenTab.addEventListener("click", () => {
    resetLayoutPreview();
    layoutPreview.classList.add("jdl-layout-preview--full-screen");
  });
});
