
import App from "./core/App.js";
import APP_CONFIG from "./config/app.config.js";

import Navbar from "./components/Navbar.js";
import Hero from "./components/Hero.js";

function bootstrap() {
    const app = new App(APP_CONFIG);

    app
        .register(new Navbar("#header"))
        .register(new Hero("#home", APP_CONFIG));

    app.init();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        bootstrap,
        { once: true }
    );
} else {
    bootstrap();
}
