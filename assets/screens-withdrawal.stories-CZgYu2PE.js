import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{K as n,l as r}from"./primitives-Dp88j5PI.js";import{i,n as a,t as o}from"./story-layout-D_gpHhVt.js";import{C as s,E as c,T as l,n as u}from"./App-BJLvisVF.js";import{n as d,r as f,s as p,t as m}from"./cashier-fixtures-BNBoeMM8.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{s(),n(),c(),f(),i(),h=t(),g={title:`Templates/Withdrawal/Overview & States`,component:u,render:e=>(0,h.jsx)(u,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`}},_={name:`Home`,args:{initialMode:`withdrawal`,initialTransactions:[d]},parameters:{docs:{description:{story:`The method list names the arrival time and the fee per rail. Fees and arrival times are illustrative values.`}}}},v={name:`Home (In Progress)`,args:{initialMode:`withdrawal`,initialTransactions:[{...m,amount:500},{...p,id:10,method:`Standard Elixir`,destination:`mBank`,amount:250,fee:0,status:`pending`,cancelable:!0}]},parameters:{docs:{description:{story:`Withdraw Home showing an active pending withdrawal in the In progress bar (collapsed by default; tap Details to inspect steps, reference, Full receipt, Cancel, or Support).`}}}},y={name:`Zero Balance`,args:{initialMode:`withdrawal`,initialTransactions:[]}},b={name:`Low Balance`,args:{initialMode:`withdrawal`,initialMethod:`bank-transfer`,initialTransactions:[{...m,amount:10}]}},x={name:`With Active Bonus`,args:{initialMode:`withdrawal`,initialTransactions:[{...m,amount:300}],activeBonus:{offer:{id:`welcome-100`,matchPercent:100,cap:100,currency:`PLN`,wageringMultiplier:35,wageringBasis:`bonus`,minDeposit:100,maxBet:5,maxCashout:500,expiryDays:30},bonusAmount:100,depositAmount:100,contributed:1200,expiresAt:`2026-12-20T23:59:59Z`}}},S={name:`Embedded Matrix (Default)`,render:()=>(0,h.jsx)(o,{children:(0,h.jsx)(a,{title:`Withdrawal States`,description:`Destination -> Amount -> Review side-by-side inside embedded cashier surfaces.`,children:(0,h.jsxs)(`div`,{className:`flex flex-wrap gap-6`,children:[(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{initialScreen:`destination`})}),(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{initialScreen:`amount`,initialAmount:`250`})}),(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{initialScreen:`review`,initialAmount:`250`})})]})})})},C={name:`Embedded Matrix (Saved Card)`,render:()=>(0,h.jsx)(o,{children:(0,h.jsx)(a,{title:`Withdrawal to Saved Card`,description:`Same-method payout with Visa •••• 4242 pre-selected.`,children:(0,h.jsxs)(`div`,{className:`flex flex-wrap justify-center gap-6`,children:[(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{variant:`embedded`,balance:250,minimum:100,initialScreen:`destination`,initialDestinationId:`card-4242`})}),(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{variant:`embedded`,balance:250,minimum:100,initialScreen:`amount`,initialAmount:`100`,initialDestinationId:`card-4242`})}),(0,h.jsx)(r,{className:`h-[780px] w-[400px]`,children:(0,h.jsx)(l,{variant:`embedded`,balance:250,minimum:100,initialScreen:`review`,initialAmount:`100`,initialDestinationId:`card-4242`})})]})})})},w=[`WithdrawalHome`,`WithdrawalHomeInProgress`,`WithdrawalZero`,`WithdrawalLowBalance`,`WithdrawalWithActiveBonus`,`WithdrawalFlow`,`WithdrawalSavedCardMatrix`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Home",
  args: {
    initialMode: "withdrawal",
    initialTransactions: [depositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "The method list names the arrival time and the fee per rail. Fees and arrival times are illustrative values."
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Home (In Progress)",
  args: {
    initialMode: "withdrawal",
    initialTransactions: [{
      ...bankDepositTransaction,
      amount: 500
    }, {
      ...withdrawalTransaction,
      id: 10,
      method: "Standard Elixir",
      destination: "mBank",
      amount: 250,
      fee: 0,
      status: "pending" as const,
      cancelable: true
    }]
  },
  parameters: {
    docs: {
      description: {
        story: "Withdraw Home showing an active pending withdrawal in the In progress bar (collapsed by default; tap Details to inspect steps, reference, Full receipt, Cancel, or Support)."
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Zero Balance",
  args: {
    initialMode: "withdrawal",
    initialTransactions: []
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Low Balance",
  args: {
    initialMode: "withdrawal",
    initialMethod: "bank-transfer",
    initialTransactions: [{
      ...bankDepositTransaction,
      amount: 10
    }]
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "With Active Bonus",
  args: {
    initialMode: "withdrawal",
    initialTransactions: [{
      ...bankDepositTransaction,
      amount: 300
    }],
    activeBonus: {
      offer: {
        id: "welcome-100",
        matchPercent: 100,
        cap: 100,
        currency: "PLN",
        wageringMultiplier: 35,
        wageringBasis: "bonus",
        minDeposit: 100,
        maxBet: 5,
        maxCashout: 500,
        expiryDays: 30
      },
      bonusAmount: 100,
      depositAmount: 100,
      contributed: 1200,
      expiresAt: "2026-12-20T23:59:59Z"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Embedded Matrix (Default)",
  render: () => <StoryPage>
      <StorySection title="Withdrawal States" description="Destination -> Amount -> Review side-by-side inside embedded cashier surfaces.">
        <div className="flex flex-wrap gap-6">
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow initialScreen="destination" />
          </CashierSurface>
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow initialScreen="amount" initialAmount="250" />
          </CashierSurface>
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow initialScreen="review" initialAmount="250" />
          </CashierSurface>
        </div>
      </StorySection>
    </StoryPage>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Embedded Matrix (Saved Card)",
  render: () => <StoryPage>
      <StorySection title="Withdrawal to Saved Card" description="Same-method payout with Visa •••• 4242 pre-selected.">
        <div className="flex flex-wrap justify-center gap-6">
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow variant="embedded" balance={250} minimum={100} initialScreen="destination" initialDestinationId="card-4242" />
          </CashierSurface>
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow variant="embedded" balance={250} minimum={100} initialScreen="amount" initialAmount="100" initialDestinationId="card-4242" />
          </CashierSurface>
          <CashierSurface className="h-[780px] w-[400px]">
            <WithdrawCashFlow variant="embedded" balance={250} minimum={100} initialScreen="review" initialAmount="100" initialDestinationId="card-4242" />
          </CashierSurface>
        </div>
      </StorySection>
    </StoryPage>
}`,...C.parameters?.docs?.source}}}})))()}T();export{S as WithdrawalFlow,_ as WithdrawalHome,v as WithdrawalHomeInProgress,b as WithdrawalLowBalance,C as WithdrawalSavedCardMatrix,x as WithdrawalWithActiveBonus,y as WithdrawalZero,w as __namedExportsOrder,g as default};