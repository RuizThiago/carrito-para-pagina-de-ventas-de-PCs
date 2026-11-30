const tarjeta = document.querySelector(".tarjeta");

const obtenerDatos = async () => {
    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/ditto");
        if (!respuesta.ok) throw new Error("No se pudo obtener el Pokémon");
        const pokemon = await respuesta.json();
        const tipos = pokemon.types.map(({ type }) => type.name).join(" · ");
        const habilidades = pokemon.abilities.map(({ ability }) => ability.name).join(", ");
        tarjeta.innerHTML = `<article class="pokemon"><div class="visual"><span class="numero">#${String(pokemon.id).padStart(3, "0")}</span><img src="${pokemon.sprites.other["official-artwork"].front_default}" alt="Ilustración de ${pokemon.name}"></div><div class="info"><p class="tipo">${tipos}</p><h1>${pokemon.name}</h1><p class="descripcion">Un Pokémon singular con la capacidad de cambiar su estructura celular y adoptar la forma de cualquier otro Pokémon.</p><div class="estadisticas"><div class="dato"><span>Altura</span><strong>${pokemon.height / 10} m</strong></div><div class="dato"><span>Peso</span><strong>${pokemon.weight / 10} kg</strong></div><div class="dato"><span>Habilidad</span><strong>${habilidades}</strong></div><div class="dato"><span>Experiencia</span><strong>${pokemon.base_experience} XP</strong></div></div><p class="pie">Datos obtenidos desde PokéAPI</p></div></article>`;
    } catch (error) {
        tarjeta.innerHTML = `<p class="error">No pudimos cargar la información. Revisá tu conexión e intentá nuevamente.</p>`;
        console.error(error);
    }
};

obtenerDatos();
    