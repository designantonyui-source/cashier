import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,p as n}from"./iframe-Cu0BgP0C.js";import{D as r,K as i}from"./primitives-Dp88j5PI.js";import{i as a,n as o,t as s}from"./story-layout-D_gpHhVt.js";import{C as c,c as l,h as u,l as d,x as f}from"./App-BJLvisVF.js";import{r as p,t as m}from"./deposit-timeline-DikG1hQI.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{h=n(),c(),i(),p(),a(),g=t(),_={title:`Organisms/Home Hub Modules`,parameters:{layout:`fullscreen`,docs:{description:{component:`Home Hub & History organisms from the live widget: QuickDepositSection horizontal repeat strip, ExtendableStatusBar in-progress bar, PendingWithdrawalsBar entry, and expandable HistoryRow.`}}}},v={id:`welcome-100`,title:`100% welcome bonus`,kind:`welcome`,matchPercent:100,cap:500,currency:`PLN`,wageringMultiplier:3,wageringBasis:`bonus`,minDeposit:50,maxBet:200,maxCashout:null,expiryDays:14,minOdds:`1.75+`,availabilityNote:`Available on your first qualifying deposit of 50 PLN or more.`,gameWeightsNote:`Applies to sports bets with min. odds 1.75.`,excludedGamesNote:`Cashed-out and void bets do not count.`},y=[{id:101,reference:`TXN-RECENT-1`,createdAt:new Date().toISOString(),method:`BLIK`,amount:250,fee:0,currency:`PLN`,status:`success`},{id:102,reference:`TXN-RECENT-2`,createdAt:`2026-11-06T12:00:00Z`,method:`Card`,destination:`Visa •••• 4242`,amount:500,fee:0,currency:`PLN`,status:`success`},{id:103,reference:`TXN-RECENT-3`,createdAt:`2026-11-05T16:00:00Z`,method:`Przelewy24`,amount:500,fee:0,currency:`PLN`,status:`success`}],b={name:`Quick Deposit Strip`,render:()=>(0,g.jsx)(()=>{let[e,t]=(0,h.useState)(101);return(0,g.jsx)(s,{children:(0,g.jsx)(o,{title:`Quick Deposit Strip`,description:`Horizontal snap-scrolling recent deposit tiles with last-used tag and bonus reward pills.`,children:(0,g.jsx)(`div`,{className:`max-w-md overflow-hidden rounded-card border border-hairline bg-surface-1 p-5`,children:(0,g.jsx)(u,{recentDeposits:y,region:`PL`,selectedId:e,bonusOffer:v,bonusOptedIn:!0,onOpenAll:()=>{},onSelectRepeat:e=>t(e.id)})})})})},{})},x={name:`In-Progress Status Bar`,render:()=>(0,g.jsx)(s,{children:(0,g.jsx)(o,{title:`In-Progress Status Bar`,description:`Collapsible ExtendableStatusBar used on Home Hub for active pending deposits and withdrawals. Every pending withdrawal carries Cancel withdrawal (the sheet reports when a payout can no longer be stopped); deposits show it only while cancelable.`,children:(0,g.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,g.jsx)(l,{title:`BLIK deposit`,subtitle:`Today, 18:20`,amountText:`250 PLN`,statusLabel:(0,g.jsx)(`span`,{className:`type-caption-1 font-semibold text-warning-solid`,children:`Awaiting approval`}),ringTone:`warning`,expanded:!0,cancelable:!0,direction:`deposit`,amountLabel:`250 PLN`,timeline:(0,g.jsx)(m,{kind:`fiat`,status:`pending`,method:`BLIK`}),onOpenFull:()=>{},onContactSupport:()=>{},onCheckCancel:async()=>!0,onCancel:async()=>!0}),(0,g.jsx)(l,{title:`Withdrawal · mBank`,subtitle:`Today, 17:45`,amountText:`−200 PLN`,statusLabel:(0,g.jsx)(`span`,{className:`type-caption-1 font-semibold text-warning-solid`,children:`In review`}),ringTone:`warning`,cancelable:!0,direction:`withdrawal`,amountLabel:`200 PLN`,destinationLabel:`mBank`,timeline:(0,g.jsx)(f,{status:`pending`,flow:`bank`,cancelable:!0,destination:`mBank`,eta:`1–2 business days`}),onContactSupport:()=>{},onCheckCancel:async()=>!0,onCancel:async()=>!0}),(0,g.jsx)(l,{title:`Withdrawal · mBank`,subtitle:`Today, 17:45`,amountText:`−200 PLN`,statusLabel:(0,g.jsx)(`span`,{className:`type-caption-1 font-semibold text-warning-solid`,children:`In review`}),ringTone:`warning`,expanded:!0,cancelable:!0,direction:`withdrawal`,amountLabel:`200 PLN`,destinationLabel:`mBank`,timeline:(0,g.jsx)(f,{status:`pending`,flow:`bank`,cancelable:!0,destination:`mBank`,eta:`1–2 business days`}),onContactSupport:()=>{},onCheckCancel:async()=>!0,onCancel:async()=>!0}),(0,g.jsx)(l,{title:`Withdrawal · PKO BP`,subtitle:`Today, 17:45`,amountText:`−150 PLN`,statusLabel:(0,g.jsx)(`span`,{className:`type-caption-1 font-semibold text-warning-solid`,children:`Processing`}),ringTone:`warning`,expanded:!0,direction:`withdrawal`,amountLabel:`150 PLN`,destinationLabel:`PKO BP`,timeline:(0,g.jsx)(f,{status:`pending`,flow:`bank`,destination:`PKO BP`,eta:`1–2 business days`}),onContactSupport:()=>{},onCheckCancel:async()=>!1,onCancel:async()=>!1})]})})})},S={name:`Pending Withdrawals Bar`,render:()=>(0,g.jsx)(s,{children:(0,g.jsx)(o,{title:`Pending Withdrawals Bar`,description:`Home Hub entry bar shown when withdrawals are pending (Figma Pending Withdrawals Bar, Count = One / Many): warning mini-badge, count + total caption row, and a View link that jumps to the Withdraw tab.`,children:(0,g.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,g.jsx)(r,{count:1,totalLabel:`250 PLN`,onClick:()=>{}}),(0,g.jsx)(r,{count:3,totalLabel:`1 250 PLN`,onClick:()=>{}})]})})})},C={name:`Expandable History Rows`,render:()=>(0,g.jsx)(()=>{let[e,t]=(0,h.useState)(1);return(0,g.jsx)(s,{children:(0,g.jsx)(o,{title:`Expandable History Rows`,description:`Accordion rows showing status, signed amount, timeline details, and receipt reference.`,children:(0,g.jsx)(`div`,{className:`grid max-w-md gap-2`,children:[{id:1,reference:`TXN-4F82B1C9`,createdAt:`2026-12-06T12:00:00Z`,method:`BLIK`,amount:250,fee:0,currency:`PLN`,status:`pending`,cancelable:!0},{id:2,reference:`TXN-38A91F02`,createdAt:`2026-12-05T14:30:00Z`,method:`Card`,destination:`Visa •••• 4242`,amount:500,fee:0,currency:`PLN`,status:`success`},{id:3,reference:`TXN-7B42D301`,createdAt:`2026-12-04T09:15:00Z`,method:`Card`,amount:150,fee:0,currency:`PLN`,status:`failed`,declineReason:`funds`,chargeState:`not_charged`}].map(n=>(0,g.jsx)(d,{item:{kind:`fiat`,transaction:n,createdAt:n.createdAt},expanded:e===n.id,onToggle:e=>t(e?n.id:null),onViewStatus:()=>{},onContactSupport:()=>{}},n.id))})})})},{})},w=[`QuickDepositStrip`,`InProgressBar`,`PendingWithdrawalsBarStory`,`ExpandableHistoryRows`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Quick Deposit Strip",
  render: () => {
    const Demo = () => {
      const [selectedId, setSelectedId] = useState<number | null>(101);
      return <StoryPage>
          <StorySection title="Quick Deposit Strip" description="Horizontal snap-scrolling recent deposit tiles with last-used tag and bonus reward pills.">
            <div className="max-w-md overflow-hidden rounded-card border border-hairline bg-surface-1 p-5">
              <QuickDepositSection recentDeposits={recentDeposits} region="PL" selectedId={selectedId} bonusOffer={welcomeOffer} bonusOptedIn onOpenAll={() => {}} onSelectRepeat={txn => setSelectedId(txn.id)} />
            </div>
          </StorySection>
        </StoryPage>;
    };
    return <Demo />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "In-Progress Status Bar",
  render: () => <StoryPage>
      <StorySection title="In-Progress Status Bar" description="Collapsible ExtendableStatusBar used on Home Hub for active pending deposits and withdrawals. Every pending withdrawal carries Cancel withdrawal (the sheet reports when a payout can no longer be stopped); deposits show it only while cancelable.">
        <div className="grid max-w-md gap-4">
          <ExtendableStatusBar title="BLIK deposit" subtitle="Today, 18:20" amountText="250 PLN" statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">Awaiting approval</span>} ringTone="warning" expanded cancelable direction="deposit" amountLabel="250 PLN" timeline={<DepositTimeline kind="fiat" status="pending" method="BLIK" />} onOpenFull={() => {}} onContactSupport={() => {}} onCheckCancel={async () => true} onCancel={async () => true} />
          <ExtendableStatusBar title="Withdrawal · mBank" subtitle="Today, 17:45" amountText="−200 PLN" statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">In review</span>} ringTone="warning" cancelable direction="withdrawal" amountLabel="200 PLN" destinationLabel="mBank" timeline={<WithdrawalTimeline status="pending" flow="bank" cancelable destination="mBank" eta="1–2 business days" />} onContactSupport={() => {}} onCheckCancel={async () => true} onCancel={async () => true} />
          <ExtendableStatusBar title="Withdrawal · mBank" subtitle="Today, 17:45" amountText="−200 PLN" statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">In review</span>} ringTone="warning" expanded cancelable direction="withdrawal" amountLabel="200 PLN" destinationLabel="mBank" timeline={<WithdrawalTimeline status="pending" flow="bank" cancelable destination="mBank" eta="1–2 business days" />} onContactSupport={() => {}} onCheckCancel={async () => true} onCancel={async () => true} />
          <ExtendableStatusBar title="Withdrawal · PKO BP" subtitle="Today, 17:45" amountText="−150 PLN" statusLabel={<span className="type-caption-1 font-semibold text-warning-solid">Processing</span>} ringTone="warning" expanded direction="withdrawal" amountLabel="150 PLN" destinationLabel="PKO BP" timeline={<WithdrawalTimeline status="pending" flow="bank" destination="PKO BP" eta="1–2 business days" />} onContactSupport={() => {}} onCheckCancel={async () => false} onCancel={async () => false} />
        </div>
      </StorySection>
    </StoryPage>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Pending Withdrawals Bar",
  render: () => <StoryPage>
      <StorySection title="Pending Withdrawals Bar" description="Home Hub entry bar shown when withdrawals are pending (Figma Pending Withdrawals Bar, Count = One / Many): warning mini-badge, count + total caption row, and a View link that jumps to the Withdraw tab.">
        <div className="grid max-w-md gap-4">
          <PendingWithdrawalsBar count={1} totalLabel="250 PLN" onClick={() => {}} />
          <PendingWithdrawalsBar count={3} totalLabel="1 250 PLN" onClick={() => {}} />
        </div>
      </StorySection>
    </StoryPage>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Expandable History Rows",
  render: () => {
    const Demo = () => {
      const [expandedId, setExpandedId] = useState<number | null>(1);
      const rows: Transaction[] = [{
        id: 1,
        reference: "TXN-4F82B1C9",
        createdAt: "2026-12-06T12:00:00Z",
        method: "BLIK",
        amount: 250,
        fee: 0,
        currency: "PLN",
        status: "pending",
        cancelable: true
      }, {
        id: 2,
        reference: "TXN-38A91F02",
        createdAt: "2026-12-05T14:30:00Z",
        method: "Card",
        destination: "Visa •••• 4242",
        amount: 500,
        fee: 0,
        currency: "PLN",
        status: "success"
      }, {
        id: 3,
        reference: "TXN-7B42D301",
        createdAt: "2026-12-04T09:15:00Z",
        method: "Card",
        amount: 150,
        fee: 0,
        currency: "PLN",
        status: "failed",
        declineReason: "funds",
        chargeState: "not_charged"
      }];
      return <StoryPage>
          <StorySection title="Expandable History Rows" description="Accordion rows showing status, signed amount, timeline details, and receipt reference.">
            <div className="grid max-w-md gap-2">
              {rows.map(txn => <HistoryRow key={txn.id} item={{
              kind: "fiat",
              transaction: txn,
              createdAt: txn.createdAt
            }} expanded={expandedId === txn.id} onToggle={open => setExpandedId(open ? txn.id : null)} onViewStatus={() => {}} onContactSupport={() => {}} />)}
            </div>
          </StorySection>
        </StoryPage>;
    };
    return <Demo />;
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as ExpandableHistoryRows,x as InProgressBar,S as PendingWithdrawalsBarStory,b as QuickDepositStrip,w as __namedExportsOrder,_ as default};