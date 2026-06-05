
export enum Trait {
  Coward = "Cowardice",
  Brave = "Bravery",
  Charismatic = "Charisma",
  Infamous = "Infamy"
}

export enum Gender {
  Male = "Male",
  Female = "Female"
}

export interface Character {
  id: string;
  trait: Trait;
  name: string;
  race: string;
  gender: Gender;
  portrait: string;
  isAvailable: boolean;
}

export enum Difficulty {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard"
}

export interface GameState {
  step: GameStep;
  difficulty: Difficulty;
  characters: Character[];
  firstChoiceId: string | null;
  secondChoiceId: string | null;
  encounter1Success: boolean | null;
  encounter2Success: boolean | null;
  currentParagraphIndex: number;
  lastDiceRoll: number | null;
  isRolling: boolean;
}

export enum GameStep {
  CharacterCustomization,
  Prologue,
  Encounter1Selection,
  Encounter1Story,
  Encounter1Roll,
  Encounter1Result,
  Interlude,
  Encounter2Selection,
  Encounter2Story,
  Encounter2Roll,
  Encounter2Result,
  CompanionText,
  Ending,
  Thanks
}

export const INITIAL_CHARACTERS: Character[] = [
  {
    id: "coward",
    trait: Trait.Coward,
    name: "Waldemar",
    race: "Elf",
    gender: Gender.Male,
    portrait: "/images/cow_m.png",
    isAvailable: true
  },
  {
    id: "brave",
    trait: Trait.Brave,
    name: "Troggvi",
    race: "Gnome",
    gender: Gender.Male,
    portrait: "/images/bra_m.png",
    isAvailable: true
  },
  {
    id: "charismatic",
    trait: Trait.Charismatic,
    name: "Theophane",
    race: "Human",
    gender: Gender.Male,
    portrait: "/images/ch_m.png",
    isAvailable: true
  },
  {
    id: "infamous",
    trait: Trait.Infamous,
    name: "Kir",
    race: "Human",
    gender: Gender.Male,
    portrait: "/images/inf_m.png",
    isAvailable: true
  }
];

export const GENDER_DEFAULTS: Record<Trait, Record<Gender, { name: string; genitiveName: string; accusativeName: string; portrait: string }>> = {
  [Trait.Coward]: {
    [Gender.Male]: { name: "Waldemar", genitiveName: "Waldemar", accusativeName: "Waldemar", portrait: "/images/cow_m.png" },
    [Gender.Female]: { name: "Florimel", genitiveName: "Florimel", accusativeName: "Florimel", portrait: "/images/cow_f.png" }
  },
  [Trait.Brave]: {
    [Gender.Male]: { name: "Troggvi", genitiveName: "Troggvi", accusativeName: "Troggvi", portrait: "/images/bra_m.png" },
    [Gender.Female]: { name: "Freya", genitiveName: "Freya", accusativeName: "Freya", portrait: "/images/bra_f.png" }
  },
  [Trait.Charismatic]: {
    [Gender.Male]: { name: "Theophane", genitiveName: "Theophane", accusativeName: "Theophane", portrait: "/images/ch_m.png" },
    [Gender.Female]: { name: "Anna", genitiveName: "Anna", accusativeName: "Anna", portrait: "/images/ch_f.png" }
  },
  [Trait.Infamous]: {
    [Gender.Male]: { name: "Kir", genitiveName: "Kir", accusativeName: "Kir", portrait: "/images/inf_m.png" },
    [Gender.Female]: { name: "Aisa", genitiveName: "Aisa", accusativeName: "Aisa", portrait: "/images/inf_f.png" }
  }
};
