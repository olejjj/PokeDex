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
        this.ul = document.getElementById("ulist");
        this.searchSuggestions = document.getElementById("search-suggestions");


        this.allPokemonNames = [];

        this.addListeners();
        this.downloadNames();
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

    async downloadNames() {

        try {
            const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000");
            if (!response.ok) {
                throw new Error("could not load pokemon names");
            }

            const info = await response.json();
            const pokeNames = info.results;

            pokeNames.forEach(pokemon => {
                this.allPokemonNames.push(pokemon.name);
            })

        } catch (err) {
            console.error(err);
        }
    }

    addListeners() {
        this.button.addEventListener("click", () => {
            if(this.input.value !== "") {
                const name = this.input.value.trim().toLowerCase();
                this.fetchPokemon(name);
                this.input.value = "";
            }
        })

        this.input.addEventListener("input", () => {
            this.handleSuggestions(this.input.value);
        })
    }

    handleSuggestions(text) {
        const trimedText = text.trim().toLowerCase()
        if(trimedText === "") {
            this.deleteUl();
            return;
        }
        let suggerstions = this.allPokemonNames.filter(name => {
            return name.startsWith(trimedText);
        })

        const slicedSuggestions = suggerstions.slice(0, 5);
        this.addSuggestions(slicedSuggestions);
    }

    addSuggestions(arr) {
        this.deleteUl();
        if (arr.length === 0) return;
        this.searchSuggestions.style.display = "block";
        arr.forEach(name => {
            const li = document.createElement("li");
            li.textContent = name;
            this.ul.appendChild(li);
            li.addEventListener("click", e => {
                this.fetchPokemon(e.target.textContent);
                this.input.value = "";
                this.deleteUl();
            });
        })
    }

    deleteUl() {
        this.ul.innerHTML = "";
        this.searchSuggestions.style.display = "none";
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

}

const app = new PokeDex();
