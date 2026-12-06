
import BaseComponent from "../core/BaseComponent.js";

export default class Hero extends BaseComponent {
    #config;
    #author;

    constructor(selector, config) {
        super(selector);

        this.#config = config;

        this.#author = this.element.querySelector(
            "[data-author]"
        );
    }

    onInit() {
        this.#renderAuthor();
        this.#startAnimation();
    }

    #renderAuthor() {
        if (!this.#author) return;

        const name = this.#config.relationship.yourName;

        if (!name || name === "Your Name") return;

        this.#author.textContent = name;
    }

    #startAnimation() {
        if (!this.#config.animation.enabled) return;

        this.element.classList.add("hero--ready");
    }

    onDestroy() {
        this.element.classList.remove("hero--ready");
    }
}
