export type RewardsData = {
  title: string;
  pointsPerDollar: string;
  perks: string[];
  note: string;
};

export const rewardsData: RewardsData = {
  title: "Rewards for the wild ones",
  pointsPerDollar: "Earn 3 points for every dollar spent online or in-store.",
  perks: [
    "Free appetizers at 500 points.",
    "Birthday bucket with two free proteins.",
    "Early access to new sauces and drops.",
  ],
  note: "Points never expire, and members get exclusive drops every month.",
};
