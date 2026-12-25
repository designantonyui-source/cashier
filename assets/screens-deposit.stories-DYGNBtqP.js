import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,b as r,n as i}from"./App-BJLvisVF.js";import{a,o,r as s}from"./cashier-fixtures-BNBoeMM8.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s(),c=t(),l={title:`Templates/Deposit/Methods`,component:i,render:e=>(0,c.jsx)(i,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`}},u={name:`BLIK`,args:{initialMethod:`blik`,initialBalance:850}},d={name:`BLIK — Code Filled (FTD)`,args:{initialMethod:`blik`,initialBlikCode:`428913`,bonusOffer:o,initialBonusOptedIn:!0},parameters:{docs:{description:{story:`First deposit with a complete BLIK code: the floating-label field shows the grouped digits with a Clear action, the Deposit CTA is in its active solid state, and the summary breakdown reads “100% first deposit bonus”.`}}}},f={name:`Card`,args:{initialMethod:`card`,initialBalance:850,bonusOffer:a,initialBonusOptedIn:!0},parameters:{docs:{description:{story:`Returning player: 850 PLN balance, standard saved card asks for CVV / CVC, and the reload bonus from Home Hub continues here (100 PLN deposit → +100 PLN bonus).`}}}},p={name:`Card — Verified (1-Tap)`,args:{initialMethod:`card`,initialBalance:850,initialSavedCards:r,bonusOffer:a,initialBonusOptedIn:!0},parameters:{docs:{description:{story:`Alternate state of the returning card deposit: a different saved card (Visa •••• 9120 · ING) already verified with the bank, so no CVV field — the note says the bank may still ask to confirm. Same 850 PLN balance and reload bonus as the standard returning screen.`}}}},m={name:`Card — New Card (FTD)`,args:{initialMethod:`card`,initialSavedCards:[],bonusOffer:o,initialBonusOptedIn:!0},parameters:{docs:{description:{story:`First deposit with no saved cards: the card form asks for the full card details (number, expiry, CVV/CVC, name on card) with the save-card toggle below, and the welcome bonus applies to the first deposit.`}}}},h={name:`Card — Block (Unsupported)`,args:{initialMethod:`card`,initialCardBlock:`unsupported`},parameters:{docs:{description:{story:`Figma Card / Block — Unsupported: info notice under the amount (amount stays ready), Switch to BLIK action, saved-card CVV below, CTA disabled.`}}}},g={name:`Card — Block (Velocity Cap)`,args:{initialMethod:`card`,initialCardBlock:`velocity`},parameters:{docs:{description:{story:`Figma Card / Block — Velocity Cap: daily card limit reached notice under the amount (amount stays ready), Switch to BLIK action, CTA disabled.`}}}},_={name:`Przelewy24`,args:{initialMethod:`p24`}},v={name:`Trustly`,args:{initialMethod:`trustly`}},y={name:`Paysafecard`,args:{initialMethod:`paysafecard`}},b={name:`Apple Pay`,args:{initialMethod:`applepay`}},x={name:`Google Pay`,args:{initialMethod:`googlepay`}},S=[`BlikDeposit`,`BlikDepositCodeFilledFtd`,`CardDeposit`,`CardDepositVerifiedCard`,`CardDepositNewCardFtd`,`CardDepositBlockUnsupported`,`CardDepositBlockVelocity`,`P24Deposit`,`TrustlyDeposit`,`PaysafecardDeposit`,`ApplePayDeposit`,`GooglePayDeposit`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "BLIK",
  args: {
    initialMethod: "blik",
    initialBalance: 850
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "BLIK — Code Filled (FTD)",
  args: {
    initialMethod: "blik",
    initialBlikCode: "428913",
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true
  },
  parameters: {
    docs: {
      description: {
        story: "First deposit with a complete BLIK code: the floating-label field shows the grouped digits with a Clear action, the Deposit CTA is in its active solid state, and the summary breakdown reads “100% first deposit bonus”."
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Card",
  args: {
    initialMethod: "card",
    initialBalance: 850,
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true
  },
  parameters: {
    docs: {
      description: {
        story: "Returning player: 850 PLN balance, standard saved card asks for CVV / CVC, and the reload bonus from Home Hub continues here (100 PLN deposit → +100 PLN bonus)."
      }
    }
  }
}`,...f.parameters?.docs?.source},description:{story:`Returning D5 in the canonical journey: Home Hub (AllElementsHome) balance
850 PLN + the same 100% reload bonus (up to 100 PLN) carries into Card
Deposit — never the first-deposit welcome offer. Amount 100 PLN, so the
pre-CTA summary reads "+100 PLN bonus applied".`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Card — Verified (1-Tap)",
  args: {
    initialMethod: "card",
    initialBalance: 850,
    initialSavedCards: VERIFIED_SAVED_CARDS,
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true
  },
  parameters: {
    docs: {
      description: {
        story: "Alternate state of the returning card deposit: a different saved card (Visa •••• 9120 · ING) already verified with the bank, so no CVV field — the note says the bank may still ask to confirm. Same 850 PLN balance and reload bonus as the standard returning screen."
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Card — New Card (FTD)",
  args: {
    initialMethod: "card",
    initialSavedCards: [],
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true
  },
  parameters: {
    docs: {
      description: {
        story: "First deposit with no saved cards: the card form asks for the full card details (number, expiry, CVV/CVC, name on card) with the save-card toggle below, and the welcome bonus applies to the first deposit."
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Card — Block (Unsupported)",
  args: {
    initialMethod: "card",
    initialCardBlock: "unsupported"
  },
  parameters: {
    docs: {
      description: {
        story: "Figma Card / Block — Unsupported: info notice under the amount (amount stays ready), Switch to BLIK action, saved-card CVV below, CTA disabled."
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Card — Block (Velocity Cap)",
  args: {
    initialMethod: "card",
    initialCardBlock: "velocity"
  },
  parameters: {
    docs: {
      description: {
        story: "Figma Card / Block — Velocity Cap: daily card limit reached notice under the amount (amount stays ready), Switch to BLIK action, CTA disabled."
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Przelewy24",
  args: {
    initialMethod: "p24"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Trustly",
  args: {
    initialMethod: "trustly"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Paysafecard",
  args: {
    initialMethod: "paysafecard"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Apple Pay",
  args: {
    initialMethod: "applepay"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Google Pay",
  args: {
    initialMethod: "googlepay"
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as ApplePayDeposit,u as BlikDeposit,d as BlikDepositCodeFilledFtd,f as CardDeposit,h as CardDepositBlockUnsupported,g as CardDepositBlockVelocity,m as CardDepositNewCardFtd,p as CardDepositVerifiedCard,x as GooglePayDeposit,_ as P24Deposit,y as PaysafecardDeposit,v as TrustlyDeposit,S as __namedExportsOrder,l as default};