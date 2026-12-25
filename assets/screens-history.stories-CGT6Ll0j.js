import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,n as r}from"./App-BJLvisVF.js";import{i,r as a}from"./cashier-fixtures-BNBoeMM8.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),a(),o=t(),s={title:`Templates/Transaction History/List States`,component:r,render:e=>(0,o.jsx)(r,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`,docs:{description:{component:`Transaction history list states (standard, long, mixed, empty, failed/canceled/expired, loading, error) rendered through the full App shell.`}}}},c=(e,t)=>{let n=new Date;return n.setHours(e,t,0,0),n.toISOString()},l={name:`Standard`,args:{initialBalance:0,initialView:`transactions`,initialTransactions:[{id:1,reference:`TXN-4F82B1C9`,createdAt:c(18,20),expiresAt:new Date(Date.now()+72e5).toISOString(),method:`BLIK`,amount:100,fee:0,currency:`PLN`,status:`pending`,cancelable:!0},{id:6,reference:`TXN-WD-CANCEL`,createdAt:c(17,45),method:`Standard Elixir`,destination:`mBank`,amount:200,fee:0,currency:`PLN`,status:`pending`,direction:`withdrawal`,cancelable:!0},{id:2,reference:`TXN-38A91F02`,createdAt:`2026-11-06T19:30:00Z`,method:`BLIK`,amount:250,fee:0,currency:`PLN`,status:`success`},{id:3,reference:`TXN-7B42D301`,createdAt:`2026-11-05T14:20:00Z`,method:`Card`,destination:`Visa •••• 4242`,amount:500,fee:0,currency:`PLN`,status:`success`},{id:4,reference:`TXN-9A10C678`,createdAt:`2026-11-05T10:15:00Z`,method:`BLIK`,amount:100,fee:0,currency:`PLN`,status:`failed`},{id:5,reference:`TXN-4D37E2AB`,createdAt:`2026-10-29T13:00:00Z`,method:`Card`,destination:`Visa •••• 4242`,amount:300,fee:0,currency:`PLN`,status:`success`}]}},u={name:`Long List`,args:{initialBalance:610,initialView:`transactions`,initialTransactions:i}},d={name:`Mixed (Deposit & Withdrawal)`,args:{initialBalance:1309.5,initialView:`transactions`,initialTransactions:[{id:1,reference:`TXN-4F82B1C9`,createdAt:new Date().toISOString(),method:`BLIK`,amount:100,fee:0,currency:`PLN`,status:`pending`},{id:2,reference:`TXN-38A91F02`,createdAt:`2026-11-06T14:30:00Z`,method:`Card`,destination:`Visa •••• 4242`,amount:250,fee:7.5,currency:`PLN`,status:`success`,direction:`withdrawal`},{id:3,reference:`TXN-7B42D301`,createdAt:`2026-11-05T09:15:00Z`,method:`Bank transfer`,amount:100,fee:2,currency:`PLN`,status:`success`,direction:`withdrawal`}]}},f={name:`Empty`,args:{initialBalance:850,initialView:`transactions`,initialTransactions:[]}},p={name:`Failed, Canceled & Expired`,args:{initialBalance:850,initialView:`transactions`,initialTransactions:[{id:1,reference:`TXN-FAILED`,createdAt:`2026-11-07T18:00:00Z`,method:`Card`,amount:50,fee:null,currency:`PLN`,status:`failed`},{id:2,reference:`TXN-CANCELED`,createdAt:`2026-11-06T18:00:00Z`,method:`BLIK`,amount:60,fee:null,currency:`PLN`,status:`canceled`},{id:3,reference:`TXN-EXPIRED`,createdAt:`2026-11-05T18:00:00Z`,method:`Card`,amount:70,fee:null,currency:`PLN`,status:`expired`}]}},m={name:`Loading`,args:{initialBalance:850,initialView:`transactions`,initialHistoryState:`loading`}},h={name:`Error`,args:{initialBalance:850,initialView:`transactions`,initialHistoryState:`error`}},g=[`TransactionHistory`,`TransactionHistoryLong`,`MixedHistoryWithWithdrawal`,`EmptyTransactionHistory`,`FailedCanceledExpired`,`TransactionHistoryLoading`,`TransactionHistoryError`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Standard",
  args: {
    initialBalance: 0,
    initialView: "transactions",
    initialTransactions: [{
      id: 1,
      reference: "TXN-4F82B1C9",
      createdAt: atTime(18, 20),
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      method: "BLIK",
      amount: 100,
      fee: 0,
      currency: "PLN",
      status: "pending",
      cancelable: true
    }, {
      id: 6,
      reference: "TXN-WD-CANCEL",
      createdAt: atTime(17, 45),
      method: "Standard Elixir",
      destination: "mBank",
      amount: 200,
      fee: 0,
      currency: "PLN",
      status: "pending",
      direction: "withdrawal",
      cancelable: true
    }, {
      id: 2,
      reference: "TXN-38A91F02",
      createdAt: "2026-11-06T19:30:00Z",
      method: "BLIK",
      amount: 250,
      fee: 0,
      currency: "PLN",
      status: "success"
    }, {
      id: 3,
      reference: "TXN-7B42D301",
      createdAt: "2026-11-05T14:20:00Z",
      method: "Card",
      destination: "Visa •••• 4242",
      amount: 500,
      fee: 0,
      currency: "PLN",
      status: "success"
    }, {
      id: 4,
      reference: "TXN-9A10C678",
      createdAt: "2026-11-05T10:15:00Z",
      method: "BLIK",
      amount: 100,
      fee: 0,
      currency: "PLN",
      status: "failed"
    }, {
      id: 5,
      reference: "TXN-4D37E2AB",
      createdAt: "2026-10-29T13:00:00Z",
      method: "Card",
      destination: "Visa •••• 4242",
      amount: 300,
      fee: 0,
      currency: "PLN",
      status: "success"
    }]
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Long List",
  args: {
    initialBalance: 610,
    initialView: "transactions",
    initialTransactions: longTransactions
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Mixed (Deposit & Withdrawal)",
  args: {
    initialBalance: 1309.5,
    initialView: "transactions",
    initialTransactions: [{
      id: 1,
      reference: "TXN-4F82B1C9",
      createdAt: new Date().toISOString(),
      method: "BLIK",
      amount: 100,
      fee: 0,
      currency: "PLN",
      status: "pending"
    }, {
      id: 2,
      reference: "TXN-38A91F02",
      createdAt: "2026-11-06T14:30:00Z",
      method: "Card",
      destination: "Visa •••• 4242",
      amount: 250,
      fee: 7.5,
      currency: "PLN",
      status: "success",
      direction: "withdrawal"
    }, {
      id: 3,
      reference: "TXN-7B42D301",
      createdAt: "2026-11-05T09:15:00Z",
      method: "Bank transfer",
      amount: 100,
      fee: 2,
      currency: "PLN",
      status: "success",
      direction: "withdrawal"
    }]
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Empty",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialTransactions: []
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Failed, Canceled & Expired",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialTransactions: [{
      id: 1,
      reference: "TXN-FAILED",
      createdAt: "2026-11-07T18:00:00Z",
      method: "Card",
      amount: 50,
      fee: null,
      currency: "PLN",
      status: "failed"
    }, {
      id: 2,
      reference: "TXN-CANCELED",
      createdAt: "2026-11-06T18:00:00Z",
      method: "BLIK",
      amount: 60,
      fee: null,
      currency: "PLN",
      status: "canceled"
    }, {
      id: 3,
      reference: "TXN-EXPIRED",
      createdAt: "2026-11-05T18:00:00Z",
      method: "Card",
      amount: 70,
      fee: null,
      currency: "PLN",
      status: "expired"
    }]
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Loading",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialHistoryState: "loading"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Error",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialHistoryState: "error"
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{f as EmptyTransactionHistory,p as FailedCanceledExpired,d as MixedHistoryWithWithdrawal,l as TransactionHistory,h as TransactionHistoryError,m as TransactionHistoryLoading,u as TransactionHistoryLong,g as __namedExportsOrder,s as default};