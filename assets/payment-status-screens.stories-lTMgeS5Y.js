import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{K as n,j as r}from"./primitives-Dp88j5PI.js";import{C as i,m as a,w as o}from"./App-BJLvisVF.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),n(),s=t(),c={title:`Organisms/Payment Status Screens`,parameters:{docs:{description:{component:`PaymentStatusPanel states (pending, success, failed) and redirect interstitials (bank/P24, card 3DS) from the live widget.`}}}},l=o.fiat.find(e=>e.id===`blik`),u={id:1,reference:`TXN-4F82B1C9`,createdAt:`2026-11-07T18:00:00Z`,method:`BLIK`,amount:50,fee:0,currency:`PLN`,status:`pending`},d={name:`Pending`,render:()=>(0,s.jsx)(`div`,{className:`max-w-xl`,children:(0,s.jsx)(a,{status:`pending`,method:l,amount:u.amount,currency:u.currency,transaction:u,onChooseAnother:()=>{}})})},f={name:`Redirect (Bank / P24)`,render:()=>(0,s.jsx)(`div`,{className:`grid min-h-[calc(100svh-3rem)] place-items-center`,children:(0,s.jsx)(`div`,{className:`w-full max-w-xl`,children:(0,s.jsx)(r,{})})})},p={name:`Redirect (Card 3DS)`,render:()=>(0,s.jsx)(`div`,{className:`grid min-h-[calc(100svh-3rem)] place-items-center`,children:(0,s.jsx)(`div`,{className:`w-full max-w-xl`,children:(0,s.jsx)(r,{title:`Opening 3D Secure`,description:`Verify with your bank — we'll bring you right back.`})})})},m={name:`Success`,render:()=>(0,s.jsx)(`div`,{className:`max-w-xl`,children:(0,s.jsx)(a,{status:`success`,method:l,amount:u.amount,currency:u.currency,transaction:{...u,status:`success`},showActions:!1,onChooseAnother:()=>{}})})},h={name:`Failed`,render:()=>(0,s.jsx)(`div`,{className:`max-w-xl`,children:(0,s.jsx)(a,{status:`failed`,method:l,amount:u.amount,currency:u.currency,transaction:{...u,status:`failed`,chargeState:`not_charged`},showActions:!1,onChooseAnother:()=>{}})})},g=[`Pending`,`Redirect`,`Redirect3ds`,`Success`,`Failed`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Pending',
  render: () => <div className="max-w-xl">
      <PaymentStatusPanel status="pending" method={blikMethod} amount={statusTransaction.amount} currency={statusTransaction.currency} transaction={statusTransaction} onChooseAnother={() => {}} />
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Redirect (Bank / P24)',
  render: () => <div className="grid min-h-[calc(100svh-3rem)] place-items-center">
      <div className="w-full max-w-xl">
        <RedirectPanel />
      </div>
    </div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Redirect (Card 3DS)',
  render: () => <div className="grid min-h-[calc(100svh-3rem)] place-items-center">
      <div className="w-full max-w-xl">
        <RedirectPanel title="Opening 3D Secure" description="Verify with your bank — we'll bring you right back." />
      </div>
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Success',
  render: () => <div className="max-w-xl">
      <PaymentStatusPanel status="success" method={blikMethod} amount={statusTransaction.amount} currency={statusTransaction.currency} transaction={{
      ...statusTransaction,
      status: 'success'
    }} showActions={false} onChooseAnother={() => {}} />
    </div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Failed',
  render: () => <div className="max-w-xl">
      <PaymentStatusPanel status="failed" method={blikMethod} amount={statusTransaction.amount} currency={statusTransaction.currency} transaction={{
      ...statusTransaction,
      status: 'failed',
      chargeState: 'not_charged'
    }} showActions={false} onChooseAnother={() => {}} />
    </div>
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Failed,d as Pending,f as Redirect,p as Redirect3ds,m as Success,g as __namedExportsOrder,c as default};