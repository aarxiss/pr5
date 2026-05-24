"use strict";

const api = {
    async fetchUsers() {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if (!response.ok) {
                throw new Error(`Помилка HTTP: ${response.status}`);
            }
            const data = await response.json();
            console.log("Дані користувачів (async/await):", data);
        } catch (error) {
            console.error("Помилка при завантаженні користувачів:", error);
        }
    },

    fetchUsersWithThen() {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                if (!response.ok) throw new Error(`Помилка HTTP: ${response.status}`);
                return response.json();
            })
            .then(data => console.log("Дані користувачів (then/catch):", data))
            .catch(error => console.error("Помилка при завантаженні:", error));
    },

    async fetchPokemon(query) {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Покемона не знайдено. Перевірте правильність імені або ID.");
            }
            throw new Error(`Помилка сервера: ${response.status}`);
        }
        return await response.json();
    }
};

const ui = {
    btnLoadUsers: document.getElementById("loadUsersBtn"),
    btnLoadPokemon: document.getElementById("loadPokemonBtn"),
    loader: document.getElementById("loader"),
    errorBox: document.getElementById("errorBox"),
    card: document.getElementById("pokemonCard"),
    output: document.getElementById("pokemonOutput"),

    elements: {
        image: document.getElementById("pokeImage"),
        name: document.getElementById("pokeName"),
        id: document.getElementById("pokeId"),
        type: document.getElementById("pokeType"),
        weight: document.getElementById("pokeWeight"),
    },

    toggleLoader(show) {
        if (show) {
            this.loader.classList.remove("hidden");
            this.errorBox.classList.add("hidden");
            this.card.classList.add("hidden");
            this.output.textContent = "";
        } else {
            this.loader.classList.add("hidden");
        }
    },

    showError(message) {
        this.errorBox.textContent = message;
        this.errorBox.classList.remove("hidden");
    },

    renderPokemon(data) {
        this.elements.image.src = data.sprites.front_default || "";
        this.elements.image.alt = data.name;
        this.elements.name.textContent = data.name;
        this.elements.id.textContent = data.id;
        
        const types = data.types.map(t => t.type.name).join(", ");
        this.elements.type.textContent = types;
        
        this.elements.weight.textContent = `${data.weight / 10} кг`;

        this.output.textContent = JSON.stringify(data, null, 2);
        this.card.classList.remove("hidden");
    }
};

const app = {
    init() {
        ui.btnLoadUsers.addEventListener("click", () => {
            api.fetchUsers();
            api.fetchUsersWithThen();
            alert("Запит відправлено! Перевір консоль браузера.");
        });

        ui.btnLoadPokemon.addEventListener("click", async () => {
            const query = prompt("Введіть ім'я або ID покемона (наприклад: pikachu або 1):");
            
            if (!query || query.trim() === "") return;

            ui.toggleLoader(true);

            try {
                const data = await api.fetchPokemon(query.trim());
                ui.renderPokemon(data);
            } catch (error) {
                ui.showError(error.message);
            } finally {
                ui.toggleLoader(false);
            }
        });
    }
};

document.addEventListener("DOMContentLoaded", () => app.init());