import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{n,r,t as i}from"./deposit-timeline-DikG1hQI.js";function a({children:e}){return(0,o.jsx)(`div`,{className:`max-w-sm overflow-hidden rounded-card bg-surface-2 p-4`,children:e})}var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),o=t(),s={title:`Organisms/Deposit Timeline`,parameters:{docs:{description:{component:`DepositTimeline step anatomy and status variants (pending, success, failed, canceled, expired) framed as in the live status card.`}}}},c={name:`Step Anatomy`,render:()=>(0,o.jsx)(a,{children:(0,o.jsxs)(`ol`,{className:`grid`,"aria-label":`Timeline step states`,children:[(0,o.jsx)(n,{title:`Complete`,detail:`Solid emerald badge + check — matches the hero and status rows.`,state:`complete`,connector:!0}),(0,o.jsx)(n,{title:`Current`,detail:`Solid warning badge + Clock — matches the hero and status rows.`,state:`current`,current:!0,connector:!0}),(0,o.jsx)(n,{title:`Failed`,detail:`Solid danger badge + X marks where it stopped.`,state:`failed`,connector:!0}),(0,o.jsx)(n,{title:`Canceled`,detail:`Solid neutral badge + X — clearly stopped without error alarm.`,state:`canceled`,connector:!0}),(0,o.jsx)(n,{title:`Expired`,detail:`Solid neutral badge + Clock.`,state:`expired`,connector:!0}),(0,o.jsx)(n,{title:`Upcoming`,detail:`Neutral outline circle.`,state:`upcoming`})]})})},l={render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`pending`,method:`BLIK`})})},u={name:`Pending (Card)`,render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`pending`,method:`Card`,flow:`card`})})},d={render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`success`,method:`BLIK`})})},f={render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`failed`,method:`BLIK`,declineReason:`bank`})})},p={render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`canceled`,method:`BLIK`})})},m={render:()=>(0,o.jsx)(a,{children:(0,o.jsx)(i,{kind:`fiat`,status:`expired`,method:`BLIK`})})},h=[`StepAnatomy`,`Pending`,`PendingCard`,`Credited`,`PaymentFailed`,`Canceled`,`Expired`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Step Anatomy',
  render: () => <Card>
      <ol className="grid" aria-label="Timeline step states">
        <DepositTimelineStep title="Complete" detail="Solid emerald badge + check — matches the hero and status rows." state="complete" connector />
        <DepositTimelineStep title="Current" detail="Solid warning badge + Clock — matches the hero and status rows." state="current" current connector />
        <DepositTimelineStep title="Failed" detail="Solid danger badge + X marks where it stopped." state="failed" connector />
        <DepositTimelineStep title="Canceled" detail="Solid neutral badge + X — clearly stopped without error alarm." state="canceled" connector />
        <DepositTimelineStep title="Expired" detail="Solid neutral badge + Clock." state="expired" connector />
        <DepositTimelineStep title="Upcoming" detail="Neutral outline circle." state="upcoming" />
      </ol>
    </Card>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <DepositTimeline kind="fiat" status="pending" method="BLIK" />
    </Card>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Pending (Card)',
  render: () => <Card>
      <DepositTimeline kind="fiat" status="pending" method="Card" flow="card" />
    </Card>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <DepositTimeline kind="fiat" status="success" method="BLIK" />
    </Card>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <DepositTimeline kind="fiat" status="failed" method="BLIK" declineReason="bank" />
    </Card>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <DepositTimeline kind="fiat" status="canceled" method="BLIK" />
    </Card>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Card>
      <DepositTimeline kind="fiat" status="expired" method="BLIK" />
    </Card>
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as Canceled,d as Credited,m as Expired,f as PaymentFailed,l as Pending,u as PendingCard,c as StepAnatomy,h as __namedExportsOrder,s as default};