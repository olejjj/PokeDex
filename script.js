class PokeDex {

    constructor() {
        this.input = document.getElementById("pokeInput");
        this.button = document.getElementById("submit");
        this.stats = document.querySelector(".stats-container");
        this.pokeName = document.getElementById("pokeName");
        this.frontImg = document.getElementById("frontImg");
        this.backImg = document.getElementById("backImg");
        this.type = document.getElementById("type");
        this.height = document.getElementById("height");
        this.weight = document.getElementById("weight");
        this.genderRate = document.getElementById("gender");
        this.errorHandler = document.getElementById("error-handler");

        this.addListeners();
    }

    addListeners() {
        this.button.addEventListener("click", () => {
            if(this.input.value !== "") {
                const name = this.input.value.trim().toLowerCase();
                this.fetchPokemon(name);
                this.input.value = "";
            }
        })
    }

    renderStats(stats) {
        this.stats.style.display = "grid";
        this.errorHandler.style.display = "none";
        const properName = stats.name[0].toUpperCase() + stats.name.slice(1).toLowerCase();
        this.pokeName.innerHTML = properName;
        this.frontImg.src = stats.frontImg;
        this.frontImg.alt = `${properName} - front view`;
        this.backImg.src = stats.backImg;
        this.backImg.alt = `${properName}`;
        this.type.innerHTML = stats.mainType;
        this.height.innerHTML = `${stats.height * 10}cm`;
        this.weight.innerHTML = `${stats.weight / 10}kg`;

        if (stats.genderRate === -1) {
            this.genderRate.innerHTML = "Genderless";
        } else {
            this.genderRate.innerHTML = `${(1 - (stats.genderRate / 8)) * 100}% <i class="fa-solid fa-person" style="color: darkblue"></i> / ${(stats.genderRate / 8) * 100}% <i class="fa-solid fa-person-dress" style="color: pink"></i>`;
        }
    }

    renderError(name) {
        this.stats.style.display = "none";
        this.errorHandler.innerHTML = `Pokemon ${name} does not exist`;
        this.errorHandler.style.display = "inline";
    }

    async fetchPokemon(name) {

        try {
            const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
            const response = await fetch(url);
            if(!response.ok) {
                throw new Error(`Pokemon ${name} does not exist`);
            }
            const pokemon = await response.json();

            const speciesRes = await fetch(pokemon.species.url);
            if(!speciesRes.ok) {
                throw new Error("something went wrong");
            }
            const species = await speciesRes.json();

            const stats = {
                name: name,
                frontImg: pokemon.sprites.front_default,
                backImg: pokemon.sprites.back_default,
                mainType: pokemon.types[0].type.name,
                height: pokemon.height,
                weight: pokemon.weight,
                genderRate: species.gender_rate,
            };

            this.renderStats(stats);

        } catch (err) {
            console.error(err);
            this.renderError(name);
        }
    }
}

const app = new PokeDex();
