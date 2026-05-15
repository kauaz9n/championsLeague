import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Neymar Jr.",
    club: "Santos",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 91,
      Shooting: 85,
      Passing: 87,
      Dribbling: 94,
      Defending: 37,
      Physical: 70,
    },
  },
  {
    id: 2,
    name: "Vinicius Jr.",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 89,
      Pace: 95,
      Shooting: 84,
      Passing: 80,
      Dribbling: 92,
      Defending: 32,
      Physical: 74,
    },
  },
  {
    id: 3,
    name: "Jude Bellingham",
    club: "Real Madrid",
    nationality: "England",
    position: "Midfielder",
    statistics: {
      Overall: 90,
      Pace: 82,
      Shooting: 84,
      Passing: 86,
      Dribbling: 88,
      Defending: 78,
      Physical: 83,
    },
  },
  {
    id: 4,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norway",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 89,
      Shooting: 94,
      Passing: 70,
      Dribbling: 82,
      Defending: 40,
      Physical: 91,
    },
  },
  {
    id: 5,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgium",
    position: "Midfielder",
    statistics: {
      Overall: 91,
      Pace: 74,
      Shooting: 86,
      Passing: 93,
      Dribbling: 88,
      Defending: 65,
      Physical: 78,
    },
  },
  {
    id: 6,
    name: "Rodrygo",
    club: "Real Madrid",
    nationality: "Brazil",
    position: "Forward",
    statistics: {
      Overall: 85,
      Pace: 88,
      Shooting: 81,
      Passing: 79,
      Dribbling: 87,
      Defending: 35,
      Physical: 68,
    },
  },
  {
    id: 7,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 90,
      Pace: 76,
      Shooting: 93,
      Passing: 84,
      Dribbling: 82,
      Defending: 45,
      Physical: 84,
    },
  },
  {
    id: 8,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spain",
    position: "Midfielder",
    statistics: {
      Overall: 86,
      Pace: 80,
      Shooting: 74,
      Passing: 88,
      Dribbling: 90,
      Defending: 72,
      Physical: 71,
    },
  },
  {
    id: 9,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "England",
    position: "Forward",
    statistics: {
      Overall: 87,
      Pace: 89,
      Shooting: 83,
      Passing: 82,
      Dribbling: 88,
      Defending: 60,
      Physical: 75,
    },
  },
  {
    id: 10,
    name: "Lautaro Martínez",
    club: "Inter Milan",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 88,
      Pace: 84,
      Shooting: 89,
      Passing: 76,
      Dribbling: 85,
      Defending: 44,
      Physical: 81,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex !== -1) {
    database[playerIndex].statistics = statistics;
  }

  return database[playerIndex];
};