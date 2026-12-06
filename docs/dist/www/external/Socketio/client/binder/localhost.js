io(`http://localhost:8060`).on("refresh-window", async function() {
    console.log("[refrescador] La app ha sido llamada a refrescarse por el servidor");
    location.reload();
});