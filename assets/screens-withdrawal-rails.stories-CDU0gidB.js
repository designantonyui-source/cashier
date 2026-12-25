import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,p as n}from"./iframe-Cu0BgP0C.js";import{C as r,n as i}from"./App-BJLvisVF.js";import{n as a,r as o,s,t as c}from"./cashier-fixtures-BNBoeMM8.js";function l(e){let[t,n]=(0,u.useState)(null);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`div`,{className:t?`hidden`:void 0,children:(0,d.jsx)(i,{...e,onContactSupport:e=>n(e.kind===`fiat`?e.transaction.reference:`Identity verification`)})}),t&&(0,d.jsxs)(`main`,{className:`flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-4 text-foreground`,children:[(0,d.jsx)(`h1`,{children:`Support destination`}),(0,d.jsx)(`p`,{children:t}),(0,d.jsx)(`button`,{type:`button`,onClick:()=>n(null),children:`Back to cashier`})]})]})}var u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{u=n(),r(),o(),d=t(),f={title:`Templates/Withdrawal/Rails & Outcomes`,component:i,render:e=>(0,d.jsx)(i,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`}},p={name:`Bank Transfer`,args:{initialMode:`withdrawal`,initialMethod:`bank-transfer`,initialTransactions:[c]},parameters:{docs:{description:{story:`Same-method payout: the bank used for the deposit is the saved destination. The destination is named before the amount.`}}}},m={name:`Card`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialTransactions:[a]}},h={name:`Saved Card`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialTransactions:[a]},parameters:{docs:{description:{story:`Same-method payout: the card used for the deposit (Visa •••• 4242) is the saved destination. No CVC is collected for a payout.`}}}},g={name:`Express Elixir`,args:{initialMode:`withdrawal`,initialMethod:`express-elixir`,initialTransactions:[c]}},_={name:`Pending`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialStatus:`pending`,initialTransactions:[a,{...s,status:`pending`}]},render:e=>(0,d.jsx)(i,{...e,onCheckCancelDeposit:async e=>({...e,cancelable:!0,chargeState:`not_charged`}),onCancelDeposit:async()=>(await new Promise(e=>setTimeout(e,400)),!0)}),parameters:{docs:{description:{story:`Every withdrawal status screen carries the same footer — Back to cashier first, then Cancel withdrawal, then Contact support. A pending payout cancels for real here; a sent one reports that it can no longer be stopped.`}}}},v={name:`Success`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialStatus:`success`,initialTransactions:[a,s]}},y={name:`Failed`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialStatus:`failed`,initialTransactions:[a,{...s,status:`failed`}]}},b={name:`Card Declined`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialStatus:`failed`,initialTransactions:[a,{...s,status:`failed`,declineReason:`card`}]},parameters:{docs:{description:{story:`A declined card offers a different destination, not a retry of the same one.`}}}},x={name:`Provider Error`,args:{initialMode:`withdrawal`,initialMethod:`card`,initialStatus:`failed`,initialTransactions:[a,{...s,status:`failed`,declineReason:`provider`}]},render:e=>(0,d.jsx)(l,{...e}),parameters:{docs:{description:{story:`A provider-side failure points to the illustrative support destination supplied by this story.`}}}},S=[`WithdrawalBank`,`WithdrawalCard`,`WithdrawalSavedCard`,`WithdrawalExpressElixir`,`WithdrawalPending`,`WithdrawalSuccess`,`WithdrawalFailed`,`WithdrawalCardDeclined`,`WithdrawalProviderError`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Bank Transfer",
  args: {
    initialMode: "withdrawal",
    initialMethod: "bank-transfer",
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Same-method payout: the bank used for the deposit is the saved destination. The destination is named before the amount."
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Card",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialTransactions: [depositTransaction]
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Saved Card",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialTransactions: [depositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Same-method payout: the card used for the deposit (Visa •••• 4242) is the saved destination. No CVC is collected for a payout."
      }
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Express Elixir",
  args: {
    initialMode: "withdrawal",
    initialMethod: "express-elixir",
    initialTransactions: [bankDepositTransaction]
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Pending",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "pending",
    initialTransactions: [depositTransaction, {
      ...withdrawalTransaction,
      status: "pending" as const
    }]
  },
  render: args => <App {...args} onCheckCancelDeposit={async transaction => ({
    ...transaction,
    cancelable: true,
    chargeState: "not_charged"
  })} onCancelDeposit={async () => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return true;
  }} />,
  parameters: {
    docs: {
      description: {
        story: "Every withdrawal status screen carries the same footer — Back to cashier first, then Cancel withdrawal, then Contact support. A pending payout cancels for real here; a sent one reports that it can no longer be stopped."
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Success",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "success",
    initialTransactions: [depositTransaction, withdrawalTransaction]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Failed",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [depositTransaction, {
      ...withdrawalTransaction,
      status: "failed" as const
    }]
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Card Declined",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [depositTransaction, {
      ...withdrawalTransaction,
      status: "failed" as const,
      declineReason: "card" as const
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "A declined card offers a different destination, not a retry of the same one."
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Provider Error",
  args: {
    initialMode: "withdrawal",
    initialMethod: "card",
    initialStatus: "failed",
    initialTransactions: [depositTransaction, {
      ...withdrawalTransaction,
      status: "failed" as const,
      declineReason: "provider" as const
    }]
  },
  render: args => <WithdrawalSupportStory {...args} />,
  parameters: {
    docs: {
      description: {
        story: "A provider-side failure points to the illustrative support destination supplied by this story."
      }
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{p as WithdrawalBank,m as WithdrawalCard,b as WithdrawalCardDeclined,g as WithdrawalExpressElixir,y as WithdrawalFailed,_ as WithdrawalPending,x as WithdrawalProviderError,h as WithdrawalSavedCard,v as WithdrawalSuccess,S as __namedExportsOrder,f as default};