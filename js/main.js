/* (c) 2026 mhdafqqq. All rights reserved. */
// For phones that still have the page of v0.96.1 or older: gets the new page and opens it. Nothing that is saved is touched.
let was = 0; try { was = +sessionStorage.getItem("kampito.heal") || 0; } catch { was = Date.now(); }
if (Date.now() - was < 6e4) throw new Error("the old page is still here");
sessionStorage.setItem("kampito.heal", String(Date.now()));
fetch(location.href.split("#")[0], { cache: "reload" }).catch(() => {}).finally(() => location.reload());
