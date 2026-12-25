import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,n as r}from"./App-BJLvisVF.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i=t(),a={id:`returning-reload-100`,title:`100% reload bonus`,kind:`reload`,matchPercent:100,cap:100,currency:`PLN`,wageringMultiplier:35,wageringBasis:`bonus`,minDeposit:100,maxBet:5,maxCashout:500,expiryDays:30},o={title:`Templates/Deposit/Card Outcomes`,component:r,render:e=>(0,i.jsx)(r,{...e},JSON.stringify(e)),args:{initialBalance:850},parameters:{layout:`fullscreen`}},s={name:`Awaiting Confirmation`,args:{initialMethod:`card`,initialStatus:`pending`}},c={name:`Success (Returning)`,args:{initialMethod:`card`,initialStatus:`success`,initialBalance:850,bonusOffer:a,initialBonusOptedIn:!0},parameters:{docs:{description:{story:`Returning D7: the 100 PLN deposit lands on the 850 PLN Home Hub balance, so the header reads 950 PLN — and the +100 PLN reload bonus shows in the details tab (bonus funds, not cash balance).`}}}},l={name:`Failed`,args:{initialMethod:`card`,initialStatus:`failed`}},u={name:`Hard Decline`,args:{initialMethod:`card`,initialStatus:`failed`,initialDeclineReason:`card`,initialChargeState:`not_charged`}},d={name:`Delayed`,args:{initialMethod:`card`,initialStatus:`pending`,initialDelayed:!0}},f={name:`Unknown (Checking)`,args:{initialMethod:`card`,initialStatus:`unknown`}},p={name:`Failed — Charged`,args:{initialMethod:`card`,initialStatus:`failed`,initialDeclineReason:`technical`,initialChargeState:`charged`}},m=[`CardAwaitingConfirmation`,`CardSuccessful`,`CardFailed`,`CardHardDecline`,`CardDelayed`,`CardUnknown`,`CardFailedCharged`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Awaiting Confirmation",
  args: {
    initialMethod: "card",
    initialStatus: "pending"
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Success (Returning)",
  args: {
    initialMethod: "card",
    initialStatus: "success",
    initialBalance: 850,
    bonusOffer: returningReloadOffer,
    initialBonusOptedIn: true
  },
  parameters: {
    docs: {
      description: {
        story: "Returning D7: the 100 PLN deposit lands on the 850 PLN Home Hub balance, so the header reads 950 PLN — and the +100 PLN reload bonus shows in the details tab (bonus funds, not cash balance)."
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Failed",
  args: {
    initialMethod: "card",
    initialStatus: "failed"
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Hard Decline",
  args: {
    initialMethod: "card",
    initialStatus: "failed",
    initialDeclineReason: "card",
    initialChargeState: "not_charged"
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Delayed",
  args: {
    initialMethod: "card",
    initialStatus: "pending",
    initialDelayed: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Unknown (Checking)",
  args: {
    initialMethod: "card",
    initialStatus: "unknown"
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Failed — Charged",
  args: {
    initialMethod: "card",
    initialStatus: "failed",
    initialDeclineReason: "technical",
    initialChargeState: "charged"
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{s as CardAwaitingConfirmation,d as CardDelayed,l as CardFailed,p as CardFailedCharged,u as CardHardDecline,c as CardSuccessful,f as CardUnknown,m as __namedExportsOrder,o as default};