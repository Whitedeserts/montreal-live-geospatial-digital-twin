export default function install(app) {
  const layers = app.config.selectableLayerIds.map(id => app.layers[id]).filter(Boolean);
  async function clearSelection() {
    app.view.selectionManager.clear();
    app.view.closePopup();
    if (app.actions.has("clear-details")) await app.actions.invoke("clear-details", {});
    return { cleared: true, remaining: app.view.selectionManager.count };
  }
  app.actions.register("clear-map-selection", clearSelection);
  app.actions.register("deselect-on-empty-map", async ({ event }) => {
    const hit = await app.view.hitTest(event, { include: layers });
    if (hit.results.some(result => result.graphic)) return { cleared: false, reason: "feature-hit" };
    return clearSelection();
  });
}