import type { Question, QuestionId } from "./types";

export const QUESTIONS: Record<QuestionId, Question> = {
  q1: {
    id: "q1",
    text: "What best describes what your token does?",
    options: [
      {
        key: "A",
        text: "It gives holders access to a product, service, or platform feature",
      },
      {
        key: "B",
        text: "It is used to pay for transactions or services on a network",
      },
      {
        key: "C",
        text: "It is a unique digital collectible, artwork, or meme coin",
      },
      {
        key: "D",
        text: "It is pegged to a fiat currency like the US dollar at a fixed rate",
      },
      {
        key: "E",
        text: "It represents ownership in a company, fund, or traditional financial instrument",
      },
      {
        key: "F",
        text: "It is the native currency of a decentralized blockchain network",
      },
    ],
  },
  q2: {
    id: "q2",
    text: "Is your token designed to maintain a stable value of exactly one US dollar or another fixed fiat amount, redeemable at that fixed rate?",
    options: [
      {
        key: "A",
        text: "Yes, it is redeemable at a fixed 1:1 rate with fiat reserves backing it",
      },
      {
        key: "B",
        text: "It tries to maintain a stable value using algorithmic mechanisms rather than direct reserves",
      },
      { key: "C", text: "No, it can fluctuate in value" },
    ],
  },
  q2b: {
    id: "q2b",
    text: "Will your stablecoin be issued by an entity licensed under the GENIUS Act, meaning a bank, credit union, or OCC-approved nonbank?",
    options: [
      {
        key: "A",
        text: "Yes, we are or will be a licensed permitted payment stablecoin issuer",
      },
      { key: "B", text: "No, we are not pursuing a GENIUS Act license" },
    ],
  },
  q3: {
    id: "q3",
    text: "Are buyers of your token primarily motivated by collecting, artistic appreciation, or community membership rather than expecting to make money from your team's efforts?",
    options: [
      {
        key: "A",
        text: "Yes, it is a unique digital item valued for its art, rarity, or cultural significance",
      },
      {
        key: "B",
        text: "Some buyers will likely treat it as an investment hoping to profit from my team's work",
      },
    ],
  },
  q4: {
    id: "q4",
    text: "Have you sold, will you sell, or are you planning to sell this token to raise money for building your project?",
    options: [
      {
        key: "A",
        text: "Yes, we are raising or have raised funds from token sales to develop the project",
      },
      {
        key: "B",
        text: "No, the token was distributed freely or only became available after the network was already functional",
      },
    ],
  },
  q5: {
    id: "q5",
    text: "Do your marketing materials, pitch decks, website, social media, or any public statements suggest that buyers can expect to profit from purchasing your token?",
    options: [
      {
        key: "A",
        text: "Yes, we have mentioned potential appreciation, returns, or investment value",
      },
      { key: "B", text: "No, we only describe the utility or function of the token" },
      {
        key: "C",
        text: "We have not launched yet but plan to market primarily the token's utility",
      },
    ],
  },
  q6: {
    id: "q6",
    text: "Who primarily controls the important decisions about your protocol, including treasury spending, upgrades, and token issuance?",
    options: [
      {
        key: "A",
        text: "Our founding team or a small group of insiders controls major decisions",
      },
      {
        key: "B",
        text: "A decentralized community through on-chain governance with no single controlling party",
      },
      {
        key: "C",
        text: "It is a mix, our team controls some things and the community controls others",
      },
    ],
  },
  q7: {
    id: "q7",
    text: "Does the value of your token depend primarily on the ongoing work, reputation, or decisions of your founding team?",
    options: [
      {
        key: "A",
        text: "Yes, our team's execution and reputation significantly drives token value",
      },
      {
        key: "B",
        text: "No, the token's value is determined by market supply and demand and protocol mechanics with no essential dependence on our team",
      },
    ],
  },
  q8: {
    id: "q8",
    text: "Do token holders receive any of the following: revenue sharing, dividends, a share of protocol fees, staking rewards that function like interest, or any payment that resembles a return on investment?",
    options: [
      {
        key: "A",
        text: "Yes, holders receive revenue sharing, protocol fee distributions, or similar returns",
      },
      {
        key: "B",
        text: "Holders can stake for rewards but these are newly minted tokens or protocol emissions, not distributions of revenue",
      },
      { key: "C", text: "No, holders receive no financial return of any kind" },
    ],
  },
  q9: {
    id: "q9",
    text: "Is your network live and functional today, with the token actively used for its stated utility purpose rather than primarily held as a speculative asset?",
    options: [
      {
        key: "A",
        text: "Yes, the network is fully functional and the token is actively used for its utility",
      },
      {
        key: "B",
        text: "We are in development and the token is not yet functional for its stated purpose",
      },
      {
        key: "C",
        text: "The network is live but most holders buy the token as a speculative investment",
      },
    ],
  },
  q10: {
    id: "q10",
    text: "How widely distributed is your token? Does any single entity control more than 20 percent of the total supply?",
    options: [
      {
        key: "A",
        text: "A single entity, our team, or early investors control more than 20 percent",
      },
      {
        key: "B",
        text: "No single entity controls more than 20 percent, distribution is broad",
      },
      { key: "C", text: "We have not yet distributed tokens" },
    ],
  },
};

export const SEQUENTIAL_QUESTION_IDS: QuestionId[] = [
  "q4",
  "q5",
  "q6",
  "q7",
  "q8",
  "q9",
  "q10",
];

export function getQuestion(id: QuestionId): Question {
  return QUESTIONS[id];
}
