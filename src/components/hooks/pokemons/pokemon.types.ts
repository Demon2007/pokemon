export interface IPokemonState {
  pokemons: IPokemon[];
  pokemon: null | IPokemon;
  isLoading: boolean;
  getPokemons: () => Promise<void>;
  getPokemonByName: (name: string) => Promise<void>;
}

export interface IPokemon {
  name: string;
  url: string;
}

export interface IGetPokemons {
  count: number;
  next: string;
  previous: any;
  results: IPokemon[];
}

export interface IGetPokemonByName {
  name: string;
  abilities: Ability[];
  forms: Form[];
  moves: Mfe[];
}

export interface Ability {
  ability: Ability2;
  is_hidden: boolean;
  slot: number;
}

export interface Ability2 {
  name: string;
  url: string;
}

export interface Form {
  name: string;
  url: string;
}

export interface Mfe {
  move: Move;
}

export interface Move {
  name: string;
  url: string;
}
