import type { ResultContent, TokenCategory } from "./types";

export const RESULTS: Record<TokenCategory, ResultContent> = {
  "digital-commodity": {
    slug: "digital-commodity",
    name: "Digital Commodity",
    badgeTreatment: "outline",
    oneLine:
      "Not a security under federal law. CFTC jurisdiction for spot market trading.",
    why: [
      "Your token appears to derive its value from the programmatic operation of a decentralized network rather than from the managerial efforts of your team.",
      "Under the March 17, 2026 SEC and CFTC joint interpretive release, assets classified as digital commodities are explicitly not securities.",
      "The SEC and CFTC stated that digital commodities are assets whose value is driven by automated network mechanics and market supply and demand, not by a centralized promoter.",
      "Sixteen major assets were named in the joint interpretation as digital commodities, including Bitcoin, Ethereum, Solana, and Aptos.",
      "The key factor is that no essential managerial group is responsible for the token's value.",
    ],
    whatItMeans: [
      "You are not required to register with the SEC.",
      "You do not need to file disclosure documents with the SEC before selling your token.",
      "Your token can be listed on exchanges without triggering securities registration requirements.",
      "Secondary market trading is not considered a securities transaction.",
      "You may still be subject to CFTC oversight if you offer derivatives or futures contracts on your token.",
      "State money transmission laws may still apply depending on how your token is used.",
      "Anti-fraud provisions still apply regardless of classification.",
    ],
    whatToDoNext: [
      "Document the decentralization of your network carefully, including the number of independent validators, the distribution of token holdings, and the absence of any single controlling party.",
      "Avoid making any statements that imply investors can profit from your team's efforts, as this can trigger investment contract status even for a digital commodity.",
      "Consult a crypto securities attorney to confirm your classification holds based on your specific facts.",
      "Review your marketing materials to ensure they describe utility and network function rather than investment returns.",
      "Consider whether your initial token sale was conducted as an investment contract, as the token may have separated from that contract over time.",
    ],
    citations: [
      "SEC and CFTC Joint Interpretive Release, Release No. 33-11412, March 17, 2026.",
      "SEC Chair Paul Atkins, Remarks at DC Blockchain Summit, March 17, 2026.",
      "SEC v. W.J. Howey Co., 328 U.S. 293 (1946).",
      "CFTC Commodity Exchange Act, 7 U.S.C. § 1 et seq.",
    ],
    shareTweet:
      "Just classified my token as a Digital Commodity under the new March 2026 SEC framework. Free tool: tokencheck.io",
  },
  "digital-collectible": {
    slug: "digital-collectible",
    name: "Digital Collectible",
    badgeTreatment: "outline",
    oneLine:
      "Not a security under federal law. No SEC or CFTC registration required.",
    why: [
      "Your token appears to be a unique digital asset valued primarily for its artistic, cultural, or community significance rather than as an investment.",
      "The March 17, 2026 SEC and CFTC joint interpretation established that digital collectibles including NFTs and meme coins are not securities when buyers are primarily motivated by collecting, artistic appreciation, or community membership.",
      "The CLARITY Act of 2025, passed by the House, explicitly exempts these assets from both SEC and CFTC oversight.",
    ],
    whatItMeans: [
      "No securities registration is required.",
      "No SEC disclosure requirements apply.",
      "Your token can be sold directly to collectors without broker-dealer involvement.",
      "You retain full creative control over your project.",
      "Private litigation risk still exists. Plaintiffs can still argue your collectible is an investment contract even without SEC involvement.",
      "Anti-fraud provisions still apply.",
    ],
    whatToDoNext: [
      "Ensure your marketing consistently emphasizes the artistic, cultural, or community aspects of your token rather than investment potential.",
      "Do not promise or imply that your team's efforts will cause the token to appreciate in value.",
      "Document the creative and cultural purpose of your project clearly.",
      "Consult a crypto attorney if you plan to raise significant funds through your token sale.",
      "Review your jurisdiction's specific rules as some states may apply their own securities laws.",
    ],
    citations: [
      "SEC and CFTC Joint Interpretive Release, Release No. 33-11412, March 17, 2026.",
      "Digital Asset Market Clarity Act of 2025, H.R. 3633.",
      "SEC v. W.J. Howey Co., 328 U.S. 293 (1946).",
    ],
    shareTweet:
      "Just classified my token as a Digital Collectible under the new March 2026 SEC framework. Free tool: tokencheck.io",
  },
  "digital-tool": {
    slug: "digital-tool",
    name: "Digital Tool",
    badgeTreatment: "outline",
    oneLine: "Not a security under federal law. No SEC registration required.",
    why: [
      "Your token appears to function primarily as an access credential, membership pass, or utility instrument rather than as an investment vehicle.",
      "The March 17, 2026 SEC and CFTC joint interpretation established that digital tools including event tickets, software access credentials, governance tokens used for technical voting, and other utility tokens are not securities when their primary function is granting access or technical utility.",
      "The critical factor is that purchasers are primarily acquiring the token for its use, not for profit from your team's efforts.",
    ],
    whatItMeans: [
      "No securities registration is required for the token itself.",
      "No SEC disclosure requirements apply to the token's utility functions.",
      "Your token can be sold directly to users as a product feature.",
      "You can list on exchanges without securities registration.",
      "Marketing that emphasizes utility keeps you in this category.",
      "Marketing that implies investment returns can shift you into investment contract territory even for a utility token.",
    ],
    whatToDoNext: [
      "Audit all marketing materials and remove any language suggesting investment returns, profit potential, or appreciation.",
      "Ensure the utility function is live and accessible to token holders, as a non-functional utility token is more likely to be viewed as an investment contract.",
      "Consult a crypto attorney before your public launch.",
      "Document clearly how the token is used within your platform.",
      "If you raised funds through your initial token sale, understand that your initial offering may have been an investment contract even if the token itself is now a digital tool.",
      "Review the SEC's guidance on investment contract separation.",
    ],
    citations: [
      "SEC and CFTC Joint Interpretive Release, Release No. 33-11412, March 17, 2026.",
      "SEC Chair Paul Atkins, Remarks at DC Blockchain Summit, March 17, 2026.",
      "SEC v. W.J. Howey Co., 328 U.S. 293 (1946).",
    ],
    shareTweet:
      "Just classified my token as a Digital Tool under the new March 2026 SEC framework. Free tool: tokencheck.io",
  },
  "payment-stablecoin": {
    slug: "payment-stablecoin",
    name: "Payment Stablecoin",
    badgeTreatment: "inverted",
    oneLine:
      "Not a security or commodity under federal law. Regulated by banking regulators under the GENIUS Act.",
    why: [
      "Your token appears to meet the definition of a payment stablecoin under the Guiding and Establishing National Innovation for U.S. Stablecoins Act signed into law July 18, 2025.",
      "Payment stablecoins are digital assets issued for payment or settlement, redeemable at a fixed amount, and backed by at least 1:1 reserves of permitted assets.",
      "The GENIUS Act explicitly removes payment stablecoins from the definition of securities under the Securities Act of 1933 and the Securities Exchange Act of 1934, and from the definition of commodities under the Commodity Exchange Act.",
    ],
    whatItMeans: [
      "You are not regulated by the SEC or CFTC for your stablecoin issuance.",
      "You are regulated by banking regulators, either the OCC for federal nonbank issuers, your primary federal banking regulator if you are a bank subsidiary, or your state regulator if you are under $10 billion in issuance and your state has a certified substantially similar framework.",
      "You must maintain 100 percent reserves in permitted assets including US dollars, short-dated Treasury bills, and insured bank deposits.",
      "You must publish monthly attestations of your reserve composition.",
      "You cannot pay interest or yield to stablecoin holders.",
      "You must comply with Bank Secrecy Act anti-money laundering requirements.",
    ],
    whatToDoNext: [
      "Apply for the appropriate license immediately. The licensing process takes time and you cannot legally issue stablecoins in the US without being a permitted payment stablecoin issuer once the Act is effective.",
      "Engage a banking regulatory attorney, not just a crypto attorney, as stablecoin regulation is fundamentally a banking law matter.",
      "Establish your reserve management infrastructure with a qualified custodian.",
      "Build your AML and Bank Secrecy Act compliance program.",
      "Review the OCC's proposed rulemaking published February 2026 for implementation details.",
    ],
    citations: [
      "Guiding and Establishing National Innovation for U.S. Stablecoins Act, signed July 18, 2025.",
      "OCC Notice of Proposed Rulemaking, Bulletin 2026-3, February 25, 2026.",
      "GENIUS Act, Section 3, limitation on who may issue a payment stablecoin.",
      "GENIUS Act, Section 4, reserve requirements.",
    ],
    shareTweet:
      "Just classified my token as a Payment Stablecoin under the new March 2026 SEC framework. Free tool: tokencheck.io",
  },
  "digital-security": {
    slug: "digital-security",
    name: "Digital Security",
    badgeTreatment: "critical",
    oneLine:
      "This token is subject to full SEC securities regulation. Federal registration or a valid exemption is required before you can legally offer or sell it in the United States.",
    why: [
      "Based on your answers, your token appears to meet the definition of a security under federal law.",
      "The March 17, 2026 SEC and CFTC joint interpretation confirmed that digital securities, meaning traditional securities represented as tokens, remain fully subject to SEC jurisdiction.",
      "Even non-security tokens can be sold as investment contracts under the Howey test when buyers invest money in a common enterprise with an expectation of profits derived from the efforts of others.",
      "Your answers indicate one or more of the following: you are raising money from token sales to fund development, you have marketed the token with profit expectations, your team's ongoing efforts are the primary driver of token value, or holders receive revenue sharing or similar financial returns.",
    ],
    whatItMeans: [
      "You cannot legally offer or sell this token in the United States without either registering with the SEC or qualifying for a valid exemption.",
      "Selling unregistered securities is a federal crime.",
      "The SEC has brought and continues to bring enforcement actions against founders, promoters, and exchanges that sell unregistered securities.",
      "Past violations do not automatically create ongoing liability if you come into compliance, but they can.",
      "Several exemptions are available depending on your situation.",
    ],
    exemptions: [
      "Regulation D Rule 506(b) allows you to raise unlimited amounts from accredited investors with no general solicitation.",
      "Regulation D Rule 506(c) allows general solicitation but requires verification that all buyers are accredited investors.",
      "Regulation Crowdfunding allows you to raise up to $5 million in 12 months from both accredited and non-accredited investors through a registered funding portal.",
      "Regulation A Plus Tier 2 allows you to raise up to $75 million in 12 months from the general public after SEC qualification.",
      "The proposed SEC Reg Crypto startup exemption, currently under White House review, would allow early-stage projects to raise up to $5 million over four years with minimal disclosure requirements once finalized.",
    ],
    whatToDoNext: [
      "Stop selling tokens immediately until you have spoken with a crypto securities attorney.",
      "Do not make any additional public statements about your token until you have legal guidance.",
      "Engage a securities attorney with specific crypto experience, not a general corporate attorney.",
      "Assess whether your past token sales were made in violation of securities laws and get advice on remediation options.",
      "Review whether any exemption applies to your situation.",
      "If you intend to continue operating, develop a compliance plan before your next token-related activity.",
    ],
    citations: [
      "Securities Act of 1933, Section 5, registration requirement.",
      "Securities Exchange Act of 1934.",
      "SEC and CFTC Joint Interpretive Release, Release No. 33-11412, March 17, 2026.",
      "SEC v. W.J. Howey Co., 328 U.S. 293 (1946).",
      "Regulation D, 17 C.F.R. § 230.506.",
      "Regulation Crowdfunding, 17 C.F.R. § 227.",
      "Regulation A, 17 C.F.R. § 230.251 et seq.",
    ],
    shareTweet:
      "Just used TokenCheck to check my token against the new March 2026 SEC framework. Free tool: tokencheck.io",
  },
};

export const VALID_CATEGORIES: TokenCategory[] = [
  "digital-commodity",
  "digital-collectible",
  "digital-tool",
  "payment-stablecoin",
  "digital-security",
];

export function isValidCategory(
  category: string
): category is TokenCategory {
  return VALID_CATEGORIES.includes(category as TokenCategory);
}

export function getResult(category: TokenCategory): ResultContent {
  return RESULTS[category];
}
