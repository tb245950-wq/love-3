
import BaseComponent from "../core/BaseComponent.js";

export default class Navbar extends BaseComponent {
    #toggle;
    #menu;
    #links;

    #isOpen = false;
    #controller;

    constructor(selector) {
        super(selector);

        this.#toggle = this.element.querySelector(
            ".navbar__toggle"
        );

        this.#menu = this.element.querySelector(
            ".navbar__menu"
        );

        this.#links = this.element.querySelectorAll(
            ".navbar__link"
        );

        if (!this.#toggle || !this.#menu) {
            throw new Error("Invalid navbar structure.");
        }
    }

    onInit() {
        this.#controller = new AbortController();

        this.#bindEvents();
        this.#handleScroll();
    }

    #bindEvents() {
        const options = {
            signal: this.#controller.signal
        };

        this.#toggle.addEventListener(
            "click",
            () => this.#toggleMenu(),
            options
        );

        this.#links.forEach((link) => {
            link.addEventListener(
                "click",
                () => this.#closeMenu(),
                options
            );
        });

        window.addEventListener(
            "scroll",
            () => this.#handleScroll(),
            {
                ...options,
                passive: true
            }
        );

        document.addEventListener(
            "click",
            (event) => {
                if (!this.element.contains(event.target)) {
                    this.#closeMenu();
                }
            },
            options
        );

        document.addEventListener(
            "keydown",
            (event) => {
                if (event.key === "Escape" && this.#isOpen) {
                    this.#closeMenu();
                    this.#toggle.focus();
                }
            },
            options
        );

        window.matchMedia("(max-width: 768px)")
            .addEventListener(
                "change",
                () => this.#closeMenu(),
                options
            );
    }

    #toggleMenu() {
        this.#isOpen = !this.#isOpen;

        this.#render();
    }

    #closeMenu() {
        if (!this.#isOpen) return;

        this.#isOpen = false;

        this.#render();
    }

    #render() {
        this.#menu.classList.toggle(
            "navbar__menu--open",
            this.#isOpen
        );

        this.#toggle.classList.toggle(
            "navbar__toggle--active",
            this.#isOpen
        );

        this.#toggle.setAttribute(
            "aria-expanded",
            String(this.#isOpen)
        );
    }

    #handleScroll() {
        this.element.classList.toggle(
            "header--scrolled",
            window.scrollY > 20
        );
    }

    onDestroy() {
        this.#controller?.abort();

        this.#closeMenu();

        this.element.classList.remove(
            "header--scrolled"
        );
    }
}
