import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,n as r}from"./App-BJLvisVF.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Templates/Transaction History/Detail Views`,component:r,render:e=>(0,i.jsx)(r,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`,docs:{description:{component:`Transaction detail views for failed, canceled, and pending-withdrawal transactions in the full App shell.`}}}},o={name:`Failed Deposit`,args:{initialBalance:600,initialView:`transactions`,initialDetailTransaction:1,initialTransactions:[{id:1,reference:`TXN-7B42D301`,createdAt:`2026-11-07T18:00:00Z`,method:`BLIK`,amount:100,fee:0,currency:`PLN`,status:`failed`,chargeState:`not_charged`,declineReason:`funds`},{id:2,reference:`TXN-38A91F02`,createdAt:`2026-11-06T14:30:00Z`,method:`Card`,amount:250,fee:7.5,currency:`PLN`,status:`success`}]}},s={name:`Canceled Deposit`,args:{initialBalance:850,initialView:`transactions`,initialDetailTransaction:1,initialTransactions:[{id:1,reference:`TXN-CANCELED`,createdAt:`2026-11-07T18:00:00Z`,method:`BLIK`,amount:60,fee:null,currency:`PLN`,status:`canceled`,chargeState:`not_charged`},{id:2,reference:`TXN-EXPIRED`,createdAt:`2026-11-06T18:00:00Z`,method:`Card`,amount:70,fee:null,currency:`PLN`,status:`expired`}]}},c={name:`Pending Withdrawal`,args:{initialBalance:1360,initialView:`transactions`,initialDetailTransaction:1,initialTransactions:[{id:1,reference:`TXN-WD-PENDING`,createdAt:`2026-11-07T18:00:00Z`,method:`Bank transfer`,amount:500,fee:10,currency:`PLN`,status:`pending`,direction:`withdrawal`,eta:`1–2 business days`},{id:2,reference:`TXN-WD-FAILED`,createdAt:`2026-11-05T09:15:00Z`,method:`Card`,amount:100,fee:2,currency:`PLN`,status:`failed`,direction:`withdrawal`}]}},l=[`FailedDepositDetails`,`CanceledDepositDetails`,`PendingWithdrawalDetails`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Failed Deposit",
  args: {
    initialBalance: 600,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [{
      id: 1,
      reference: "TXN-7B42D301",
      createdAt: "2026-11-07T18:00:00Z",
      method: "BLIK",
      amount: 100,
      fee: 0,
      currency: "PLN",
      status: "failed",
      chargeState: "not_charged",
      declineReason: "funds"
    }, {
      id: 2,
      reference: "TXN-38A91F02",
      createdAt: "2026-11-06T14:30:00Z",
      method: "Card",
      amount: 250,
      fee: 7.5,
      currency: "PLN",
      status: "success"
    }]
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Canceled Deposit",
  args: {
    initialBalance: 850,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [{
      id: 1,
      reference: "TXN-CANCELED",
      createdAt: "2026-11-07T18:00:00Z",
      method: "BLIK",
      amount: 60,
      fee: null,
      currency: "PLN",
      status: "canceled",
      chargeState: "not_charged"
    }, {
      id: 2,
      reference: "TXN-EXPIRED",
      createdAt: "2026-11-06T18:00:00Z",
      method: "Card",
      amount: 70,
      fee: null,
      currency: "PLN",
      status: "expired"
    }]
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Pending Withdrawal",
  args: {
    initialBalance: 1360,
    initialView: "transactions",
    initialDetailTransaction: 1,
    initialTransactions: [{
      id: 1,
      reference: "TXN-WD-PENDING",
      createdAt: "2026-11-07T18:00:00Z",
      method: "Bank transfer",
      amount: 500,
      fee: 10,
      currency: "PLN",
      status: "pending",
      direction: "withdrawal",
      eta: "1–2 business days"
    }, {
      id: 2,
      reference: "TXN-WD-FAILED",
      createdAt: "2026-11-05T09:15:00Z",
      method: "Card",
      amount: 100,
      fee: 2,
      currency: "PLN",
      status: "failed",
      direction: "withdrawal"
    }]
  }
}`,...c.parameters?.docs?.source}}}})))()}u();export{s as CanceledDepositDetails,o as FailedDepositDetails,c as PendingWithdrawalDetails,l as __namedExportsOrder,a as default};