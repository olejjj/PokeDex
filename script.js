class PokeDex {

    constructor() {
        this.input = document.getElementById("pokeInput");
        this.button = document.getElementById("submit");
        this.stats = document.querySelector(".stats-container");

        this.addListeners();
    }

    addListeners() {
        this.button.addEventListener("click", () => {
            if(this.input.value !== "") {
                const name = this.input.value;
                this.fetchPokemon(name);
                this.input.value = "";
            }
        })
    }

    renderStats(name, img) {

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

            const frontImg = pokemon.sprites.front_default;
            const backImg = pokemon.sprites.back_default;
            const mainType = pokemon.types[0].type.name;
            const height = pokemon.height;
            const weight = pokemon.weight;
            const genderRate = species.gender_rate;

            this.renderStats(name, frontImg, backImg, mainType, height, weight, genderRate);

        } catch (err) {
            console.log(err);
        }

    }
}

const app = new PokeDex();
