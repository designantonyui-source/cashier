import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,n as r}from"./App-BJLvisVF.js";import{a as i,o as a,r as o}from"./cashier-fixtures-BNBoeMM8.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),s=t(),c={title:`Templates/Home Hub`,component:r,render:e=>(0,s.jsx)(r,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`}},l={name:`Home Hub`},u={name:`Home Hub (All Elements)`,args:{bonusOffer:i,initialBonusOptedIn:!0,dailyDepositLimit:1e3,initialTransactions:[{id:101,reference:`TXN-RECENT-1`,createdAt:new Date().toISOString(),method:`BLIK`,amount:250,fee:0,currency:`PLN`,status:`success`},{id:102,reference:`TXN-RECENT-2`,createdAt:`2026-11-06T12:00:00Z`,method:`Card`,amount:500,fee:15,currency:`PLN`,status:`success`},{id:103,reference:`TXN-RECENT-3`,createdAt:`2026-11-05T16:00:00Z`,method:`Apple Pay`,amount:300,fee:0,currency:`PLN`,status:`success`},{id:201,reference:`TXN-WD-CANCEL`,createdAt:`2026-11-07T18:15:00Z`,method:`Standard Elixir`,destination:`mBank`,amount:200,fee:0,currency:`PLN`,status:`pending`,direction:`withdrawal`,cancelable:!0}]}},d={name:`Recent Deposits`,args:{initialTransactions:[{id:11,reference:`TXN-RECENT-1`,createdAt:`2026-11-07T18:00:00Z`,method:`BLIK`,amount:75,fee:0,currency:`PLN`,status:`success`},{id:12,reference:`TXN-RECENT-2`,createdAt:`2026-11-06T12:00:00Z`,method:`Card`,amount:50,fee:1.5,currency:`PLN`,status:`success`},{id:14,reference:`TXN-RECENT-4`,createdAt:`2026-11-05T16:00:00Z`,method:`Bank transfer`,amount:100,fee:2,currency:`PLN`,status:`success`},{id:13,reference:`TXN-RECENT-3`,createdAt:`2026-11-05T09:00:00Z`,method:`BLIK`,amount:20,fee:0,currency:`PLN`,status:`pending`}]},parameters:{docs:{description:{story:`Settled past deposits appear as expandable cards in a swipeable strip above the method list; the pending one is excluded from repeats. Tap a tile to open the quick deposit sheet: it shows the normal amount field with quick chips (Figma Quick Deposit Sheet states).`}}}},f={name:`Welcome Bonus (Off)`,args:{bonusOffer:a,initialBonusOptedIn:!1},parameters:{docs:{description:{story:`Welcome 100% up to 100 PLN. Starts switched off.`}}}},p={name:`Welcome Bonus (Opted In)`,args:{bonusOffer:a,initialBonusOptedIn:!0}},m={name:`Welcome Bonus (Active)`,args:{bonusOffer:a,initialBonusOptedIn:!0,activeBonus:{offer:a,bonusAmount:50,depositAmount:50,contributed:525,expiresAt:`in 12 days`}},parameters:{docs:{description:{story:`Active bonus shows wagering progress: requirement = bonus × 35.`}}}},h={name:`Provider Health`,args:{providerIssues:{p24:{detail:`Bank delays right now`,badge:`Slower`},card:{detail:`Daily cap reached`,badge:`Paused`}}},parameters:{docs:{description:{story:`Degraded rails sink below healthy methods with neutral status badges: Przelewy24 “Slower” (Bank delays right now), Card “Paused” (Daily cap reached); healthy Paysafecard moves up.`}}}},g={name:`Daily Deposit Limit Reached`,args:{dailyDepositLimit:500,initialTransactions:[{id:101,reference:`TXN-DAILY-2`,createdAt:new Date().toISOString(),method:`BLIK`,amount:500,fee:0,currency:`PLN`,status:`success`,direction:`deposit`}]},parameters:{docs:{description:{story:`Home empty state when today’s daily deposit limit is fully used (Figma Screen=Home Hub / Daily Limit Reached): methods are replaced by the limit-reached EmptyState whose CTA opens the responsible play sheet.`}}}},_={name:`Daily Deposit Limit`,args:{initialMethod:`blik`,dailyDepositLimit:500,initialTransactions:[{id:101,reference:`TXN-DAILY-1`,createdAt:new Date().toISOString(),method:`BLIK`,amount:450,fee:0,currency:`PLN`,status:`success`,direction:`deposit`}]}},v=[`HomeHub`,`AllElementsHome`,`RecentDeposits`,`WelcomeBonus`,`WelcomeBonusOptedIn`,`WelcomeBonusActive`,`ProviderHealth`,`DailyDepositLimitReached`,`DailyDepositLimit`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Home Hub"
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Home Hub (All Elements)",
  args: {
    bonusOffer: reloadOffer,
    initialBonusOptedIn: true,
    dailyDepositLimit: 1000,
    initialTransactions: [{
      id: 101,
      reference: "TXN-RECENT-1",
      createdAt: new Date().toISOString(),
      method: "BLIK",
      amount: 250,
      fee: 0,
      currency: "PLN",
      status: "success"
    }, {
      id: 102,
      reference: "TXN-RECENT-2",
      createdAt: "2026-11-06T12:00:00Z",
      method: "Card",
      amount: 500,
      fee: 15,
      currency: "PLN",
      status: "success"
    }, {
      id: 103,
      reference: "TXN-RECENT-3",
      createdAt: "2026-11-05T16:00:00Z",
      method: "Apple Pay",
      amount: 300,
      fee: 0,
      currency: "PLN",
      status: "success"
    }, {
      id: 201,
      reference: "TXN-WD-CANCEL",
      createdAt: "2026-11-07T18:15:00Z",
      method: "Standard Elixir",
      destination: "mBank",
      amount: 200,
      fee: 0,
      currency: "PLN",
      status: "pending",
      direction: "withdrawal",
      cancelable: true
    }]
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Recent Deposits",
  args: {
    initialTransactions: [{
      id: 11,
      reference: "TXN-RECENT-1",
      createdAt: "2026-11-07T18:00:00Z",
      method: "BLIK",
      amount: 75,
      fee: 0,
      currency: "PLN",
      status: "success"
    }, {
      id: 12,
      reference: "TXN-RECENT-2",
      createdAt: "2026-11-06T12:00:00Z",
      method: "Card",
      amount: 50,
      fee: 1.5,
      currency: "PLN",
      status: "success"
    }, {
      id: 14,
      reference: "TXN-RECENT-4",
      createdAt: "2026-11-05T16:00:00Z",
      method: "Bank transfer",
      amount: 100,
      fee: 2,
      currency: "PLN",
      status: "success"
    }, {
      id: 13,
      reference: "TXN-RECENT-3",
      createdAt: "2026-11-05T09:00:00Z",
      method: "BLIK",
      amount: 20,
      fee: 0,
      currency: "PLN",
      status: "pending"
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "Settled past deposits appear as expandable cards in a swipeable strip above the method list; the pending one is excluded from repeats. Tap a tile to open the quick deposit sheet: it shows the normal amount field with quick chips (Figma Quick Deposit Sheet states)."
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Welcome Bonus (Off)",
  args: {
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: false
  },
  parameters: {
    docs: {
      description: {
        story: "Welcome 100% up to 100 PLN. Starts switched off."
      }
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Welcome Bonus (Opted In)",
  args: {
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Welcome Bonus (Active)",
  args: {
    bonusOffer: welcomeOffer,
    initialBonusOptedIn: true,
    activeBonus: {
      offer: welcomeOffer,
      bonusAmount: 50,
      depositAmount: 50,
      contributed: 525,
      expiresAt: "in 12 days"
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Active bonus shows wagering progress: requirement = bonus × 35."
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Provider Health",
  args: {
    providerIssues: {
      p24: {
        detail: "Bank delays right now",
        badge: "Slower"
      },
      card: {
        detail: "Daily cap reached",
        badge: "Paused"
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Degraded rails sink below healthy methods with neutral status badges: Przelewy24 “Slower” (Bank delays right now), Card “Paused” (Daily cap reached); healthy Paysafecard moves up."
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Daily Deposit Limit Reached",
  args: {
    dailyDepositLimit: 500,
    initialTransactions: [{
      id: 101,
      reference: "TXN-DAILY-2",
      createdAt: new Date().toISOString(),
      method: "BLIK",
      amount: 500,
      fee: 0,
      currency: "PLN",
      status: "success",
      direction: "deposit"
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "Home empty state when today’s daily deposit limit is fully used (Figma Screen=Home Hub / Daily Limit Reached): methods are replaced by the limit-reached EmptyState whose CTA opens the responsible play sheet."
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Daily Deposit Limit",
  args: {
    initialMethod: "blik",
    dailyDepositLimit: 500,
    initialTransactions: [{
      id: 101,
      reference: "TXN-DAILY-1",
      createdAt: new Date().toISOString(),
      method: "BLIK",
      amount: 450,
      fee: 0,
      currency: "PLN",
      status: "success",
      direction: "deposit"
    }]
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{u as AllElementsHome,_ as DailyDepositLimit,g as DailyDepositLimitReached,l as HomeHub,h as ProviderHealth,d as RecentDeposits,f as WelcomeBonus,m as WelcomeBonusActive,p as WelcomeBonusOptedIn,v as __namedExportsOrder,c as default};