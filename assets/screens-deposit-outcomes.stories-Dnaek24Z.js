import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,p as n}from"./iframe-Cu0BgP0C.js";import{C as r,n as i}from"./App-BJLvisVF.js";function a(e){let[t,n]=(0,o.useState)(null);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`div`,{className:t?`hidden`:void 0,children:(0,s.jsx)(i,{...e,onContactSupport:n})}),t&&(0,s.jsx)(`main`,{className:`flex min-h-svh items-center justify-center bg-muted/40 p-4 text-foreground`,children:(0,s.jsxs)(`div`,{className:`grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-5`,children:[(0,s.jsx)(`h1`,{className:`type-headline font-semibold`,children:`Support destination`}),(0,s.jsx)(`p`,{className:`type-footnote text-muted-foreground`,children:t.kind===`fiat`?`${t.transaction.method} · ${t.transaction.reference}`:`Identity verification`}),(0,s.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-md border border-border px-4 type-footnote`,onClick:()=>n(null),children:`Back to cashier`})]})})]})}var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{o=n(),r(),s=t(),c={title:`Templates/Deposit/BLIK Outcomes`,component:i,render:e=>(0,s.jsx)(i,{...e},JSON.stringify(e)),args:{initialBalance:850},parameters:{layout:`fullscreen`}},l={name:`Awaiting Confirmation`,args:{initialMethod:`blik`,initialStatus:`pending`,initialChargeState:`not_charged`},parameters:{docs:{description:{story:`Fixture supplies a not-charged state. A real integration must obtain this from the payment provider.`}}}},u={name:`Delayed`,args:{initialMethod:`blik`,initialStatus:`pending`,initialDelayed:!0,initialChargeState:`not_charged`},render:e=>(0,s.jsx)(i,{...e,onCheckCancelDeposit:async e=>e,onCancelDeposit:async()=>(await new Promise(e=>setTimeout(e,300)),!0)}),parameters:{docs:{description:{story:`Delayed BLIK payment that is still cancellable: offers Cancel and View transaction; Back to game remains the exit.`}}}},d={name:`Delayed (With Support)`,args:{initialMethod:`blik`,initialStatus:`pending`,initialDelayed:!0},render:e=>(0,s.jsx)(a,{...e}),parameters:{docs:{description:{story:`Contact support opens a Storybook destination with this transaction reference.`}}}},f={name:`Cancellation`,args:{initialMethod:`blik`,initialStatus:`pending`,initialChargeState:`not_charged`},render:e=>(0,s.jsx)(i,{...e,onCheckCancelDeposit:async e=>e,onCancelDeposit:async()=>(await new Promise(e=>setTimeout(e,500)),!0)}),parameters:{docs:{description:{story:`A simulated status check allows cancellation; a simulated provider confirms it.`}}}},p={name:`Cancellation Rejected`,args:{initialMethod:`blik`,initialStatus:`pending`,initialChargeState:`not_charged`},render:e=>(0,s.jsx)(i,{...e,onCheckCancelDeposit:async e=>e,onCancelDeposit:async()=>(await new Promise(e=>setTimeout(e,500)),!1)})},m={name:`Cancellation Unavailable`,args:{initialMethod:`blik`,initialStatus:`pending`,initialChargeState:`not_charged`},render:e=>(0,s.jsx)(i,{...e,onCheckCancelDeposit:async e=>({...e,cancelable:!1}),onCancelDeposit:async()=>!1})},h={name:`Confirmed During Cancellation Check`,args:{initialMethod:`blik`,initialStatus:`pending`,initialChargeState:`not_charged`},render:e=>(0,s.jsx)(i,{...e,onCheckCancelDeposit:async e=>({...e,status:`success`,chargeState:`charged`,cancelable:!1}),onCancelDeposit:async()=>!1})},g={name:`Successful`,args:{initialMethod:`blik`,initialStatus:`success`,initialTransactions:[{id:1,reference:`TXN-4F82B1C9`,createdAt:new Date().toISOString(),method:`BLIK`,amount:100,fee:0,currency:`PLN`,status:`success`,chargeState:`charged`,bonusAwarded:100,bonusLabel:`Bonus`,oneClickSaved:!0}]}},_={name:`Failed`,args:{initialMethod:`blik`,initialChargeState:`not_charged`,initialStatus:`failed`,initialDeclineReason:`bank`}},v={name:`Failed (Bank)`,args:{initialMethod:`blik`,initialChargeState:`not_charged`,initialStatus:`failed`,initialDeclineReason:`bank`}},y={name:`Failed (Funds)`,args:{initialMethod:`blik`,initialChargeState:`not_charged`,initialStatus:`failed`,initialDeclineReason:`funds`}},b={name:`Expired`,args:{initialMethod:`blik`,initialChargeState:`not_charged`,initialStatus:`expired`}},x={name:`Canceled`,args:{initialMethod:`blik`,initialChargeState:`not_charged`,initialStatus:`canceled`}},S={name:`Unknown`,args:{initialMethod:`blik`,initialStatus:`unknown`}},C=[`BlikAwaitingConfirmation`,`BlikDelayed`,`BlikDelayedWithSupport`,`BlikCancellation`,`BlikCancellationRejected`,`BlikCancellationUnavailable`,`BlikConfirmedDuringCancellationCheck`,`BlikSuccessful`,`BlikFailed`,`BlikFailedBank`,`BlikFailedFunds`,`BlikExpired`,`BlikCanceled`,`BlikUnknown`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Awaiting Confirmation",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialChargeState: "not_charged"
  },
  parameters: {
    docs: {
      description: {
        story: "Fixture supplies a not-charged state. A real integration must obtain this from the payment provider."
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Delayed",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialDelayed: true,
    initialChargeState: "not_charged"
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => transaction} onCancelDeposit={async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return true;
  }} />,
  parameters: {
    docs: {
      description: {
        story: "Delayed BLIK payment that is still cancellable: offers Cancel and View transaction; Back to game remains the exit."
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Delayed (With Support)",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialDelayed: true
  },
  render: args => <SupportDestinationStory {...args} />,
  parameters: {
    docs: {
      description: {
        story: "Contact support opens a Storybook destination with this transaction reference."
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Cancellation",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialChargeState: "not_charged"
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => transaction} onCancelDeposit={async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  }} />,
  parameters: {
    docs: {
      description: {
        story: "A simulated status check allows cancellation; a simulated provider confirms it."
      }
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Cancellation Rejected",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialChargeState: "not_charged"
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => transaction} onCancelDeposit={async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return false;
  }} />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Cancellation Unavailable",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialChargeState: "not_charged"
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => ({
    ...transaction,
    cancelable: false
  })} onCancelDeposit={async () => false} />
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Confirmed During Cancellation Check",
  args: {
    initialMethod: "blik",
    initialStatus: "pending",
    initialChargeState: "not_charged"
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => ({
    ...transaction,
    status: "success",
    chargeState: "charged",
    cancelable: false
  })} onCancelDeposit={async () => false} />
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Successful",
  args: {
    initialMethod: "blik",
    initialStatus: "success",
    initialTransactions: [{
      id: 1,
      reference: "TXN-4F82B1C9",
      createdAt: new Date().toISOString(),
      method: "BLIK",
      amount: 100,
      fee: 0,
      currency: "PLN",
      status: "success",
      chargeState: "charged",
      bonusAwarded: 100,
      bonusLabel: "Bonus",
      oneClickSaved: true
    }]
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Failed",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "bank"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Failed (Bank)",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "bank"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Failed (Funds)",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "failed",
    initialDeclineReason: "funds"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Expired",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "expired"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Canceled",
  args: {
    initialMethod: "blik",
    initialChargeState: "not_charged",
    initialStatus: "canceled"
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Unknown",
  args: {
    initialMethod: "blik",
    initialStatus: "unknown"
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{l as BlikAwaitingConfirmation,x as BlikCanceled,f as BlikCancellation,p as BlikCancellationRejected,m as BlikCancellationUnavailable,h as BlikConfirmedDuringCancellationCheck,u as BlikDelayed,d as BlikDelayedWithSupport,b as BlikExpired,_ as BlikFailed,v as BlikFailedBank,y as BlikFailedFunds,g as BlikSuccessful,S as BlikUnknown,C as __namedExportsOrder,c as default};