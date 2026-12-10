window.ModulerV6StarterV2_Refresher = io(`http://${window.location.hostname}:8060`, {
    path: "/socket/entry",
}).on("refresh-window", async function() {
    console.log("[refrescador] La app ha sido llamada a refrescarse por el servidor");
    location.reload();
});