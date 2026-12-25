import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,E as r,K as i,N as a,R as o,a as s,r as c,w as l,x as u,y as d}from"./primitives-Dp88j5PI.js";import{i as f,n as p,r as m,t as h}from"./story-layout-D_gpHhVt.js";import{c as g,l as _,r as v,s as y,u as b}from"./payment-icons-CvlE1gjW.js";import{C as x,a as S,p as C,u as w,w as T}from"./App-BJLvisVF.js";import{a as E,i as D}from"./deposit-timeline-DikG1hQI.js";var O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{b(),x(),E(),i(),f(),O=t(),k={title:`Atoms/Badges & Display`,parameters:{layout:`fullscreen`,docs:{description:{component:`Atomic visual display indicators used in the cashier: status pills, solid hero status badges, MoneyText numerals, RewardPill, CopyReference, and brand marks.`}}}},A={name:`Status Hero Badges`,render:()=>(0,O.jsx)(h,{children:(0,O.jsx)(p,{title:`Status Hero & Compact Badges`,description:`Rounded solid-fill hero status glyphs used inside PaymentStatusPanel, timeline milestones, and confirmation sheets.`,children:(0,O.jsxs)(m,{className:`grid gap-6`,children:[(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,O.jsx)(o,{tone:`warning`}),(0,O.jsx)(o,{tone:`success`}),(0,O.jsx)(o,{tone:`error`}),(0,O.jsx)(o,{tone:`neutral`})]}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,O.jsx)(o,{compact:!0,tone:`warning`}),(0,O.jsx)(o,{compact:!0,tone:`success`}),(0,O.jsx)(o,{compact:!0,tone:`error`}),(0,O.jsx)(o,{compact:!0,tone:`neutral`})]}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,O.jsx)(n,{tone:`success`}),(0,O.jsx)(n,{tone:`warning`}),(0,O.jsx)(n,{tone:`error`}),(0,O.jsx)(n,{tone:`neutral`}),(0,O.jsx)(`span`,{className:`type-caption-1 text-muted-foreground`,children:`Mini Status Badge · 24px`})]})]})})})},j={name:`Money, Copy & Reward Pills`,render:()=>(0,O.jsx)(h,{children:(0,O.jsxs)(p,{title:`Money Display, Reward Pills & Reference Copy`,description:`Tabular lining numerals, reward pills, and monospace TXN reference copy buttons.`,children:[(0,O.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,O.jsxs)(m,{className:`grid gap-4`,children:[(0,O.jsx)(l,{value:`1 250,50 PLN`,size:`display`}),(0,O.jsx)(l,{value:`700,50 PLN`,size:`hero`}),(0,O.jsx)(c,{value:`250 PLN`,label:`Withdrawal amount`})]}),(0,O.jsxs)(m,{className:`grid content-start gap-4`,children:[(0,O.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,O.jsx)(a,{label:`+100 PLN`}),(0,O.jsx)(a,{label:`+500 PLN`})]}),(0,O.jsx)(S,{inline:!0,reference:`TXN-4F82B1C9`,copy:D[`en-GB`]})]})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`MoneyText — sizes × tone × decimal`}),(0,O.jsx)(l,{value:`1 250,50 PLN`,size:`display`}),(0,O.jsx)(l,{value:`1 250,50 PLN`,size:`hero`,muted:!0}),(0,O.jsx)(l,{value:`1 250,50 PLN`,size:`hero`,quietDecimals:!1}),(0,O.jsx)(l,{value:`250,50 PLN`,size:`card`}),(0,O.jsx)(l,{value:`250,50 PLN`,size:`card`,quietDecimals:!0}),(0,O.jsx)(l,{value:`100 PLN`,size:`inline`,muted:!0})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`AmountDisplay — container × subline × tone`}),(0,O.jsx)(c,{value:`250 PLN`,label:`Deposit amount`}),(0,O.jsx)(c,{value:`250 PLN`,label:`Deposit amount`,subline:`You pay 257,50 PLN incl. fee`}),(0,O.jsx)(c,{value:`250 PLN`,muted:!0,label:`Deposit amount`}),(0,O.jsx)(c,{value:`250 PLN`,label:`Deposit amount`,input:(0,O.jsx)(`input`,{"aria-label":`Amount`,className:`absolute inset-0 h-full w-full opacity-0`,value:`250`,onChange:()=>{}})})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`Copy reference — block form (click to copy)`}),(0,O.jsx)(S,{reference:`TXN-4F82B1C9`,copy:D[`en-GB`]})]})]})})},M=[`blik`,`p24`,`trustly`,`paysafecard`,`applepay`,`googlepay`,`revolut`,`skrill`,`neteller`,`card`,`bank-transfer`,`express-elixir`,`sepa`].map(e=>T.fiat.find(t=>t.id===e)).filter(Boolean),N=M,P={name:`Payment Brand Chips & Circle Marks`,render:()=>(0,O.jsx)(h,{children:(0,O.jsxs)(p,{title:`PaymentChips & Circle Marks`,description:`46×28 PaymentChips (used in method rows & headers) and 28px MethodCircleMarks.`,children:[(0,O.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,O.jsxs)(m,{className:`flex flex-wrap items-center gap-3`,children:[(0,O.jsx)(r,{children:(0,O.jsx)(v,{className:`h-[14px] w-auto shrink-0`,"aria-hidden":`true`})}),(0,O.jsx)(r,{children:(0,O.jsx)(_,{className:`h-[11px] w-auto shrink-0`,"aria-hidden":`true`})}),(0,O.jsx)(r,{children:(0,O.jsx)(y,{className:`h-[14px] w-auto shrink-0`,"aria-hidden":`true`})}),(0,O.jsx)(r,{children:(0,O.jsx)(g,{className:`h-[10px] w-auto shrink-0`,"aria-hidden":`true`})})]}),(0,O.jsx)(m,{className:`flex flex-wrap items-center gap-3`,children:M.map(e=>(0,O.jsx)(w,{method:e},e.id))})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`All payment chip marks (Figma Payment Chip set)`}),(0,O.jsx)(`div`,{className:`flex flex-wrap gap-3`,children:N.map(e=>(0,O.jsx)(C,{method:e},e.id))})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`PM Circle Preview — 28px overlapping stack (Selector Field unselected previews)`}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-6`,children:[(0,O.jsxs)(`span`,{className:`flex items-center`,"aria-hidden":`true`,children:[(0,O.jsx)(`span`,{className:`flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1`,children:(0,O.jsx)(v,{className:`h-[10px] w-auto shrink-0`})}),(0,O.jsx)(`span`,{className:`-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1`,children:(0,O.jsx)(g,{className:`h-[9px] w-auto shrink-0`})}),(0,O.jsx)(`span`,{className:`-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1`,children:(0,O.jsx)(w,{method:M.find(e=>e.id===`trustly`)})}),(0,O.jsx)(`span`,{className:`-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white type-caption-2 font-medium text-muted-foreground`,children:`+5`})]}),(0,O.jsx)(`span`,{className:`type-caption-1 text-muted-foreground`,children:`Mark = Blik / Przelewy24 / Trustly / More`})]})]}),(0,O.jsxs)(m,{className:`grid gap-3`,children:[(0,O.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`Bonus Icon Circle — reward disc (Figma Bonus Icon Circle)`}),(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,O.jsx)(s,{tone:`active`,size:`lg`}),(0,O.jsx)(s,{tone:`muted`,size:`lg`}),(0,O.jsx)(s,{tone:`active`,size:`md`}),(0,O.jsx)(s,{tone:`muted`,icon:`zap`,size:`md`}),(0,O.jsx)(s,{tone:`muted`,icon:`lock`,size:`lg`}),(0,O.jsx)(s,{tone:`active`,icon:`sparkles`,size:`lg`})]})]})]})})},F={name:`Meta Badge`,render:()=>(0,O.jsx)(h,{children:(0,O.jsx)(p,{title:`Meta Badge`,description:`Trailing meta pill on payment method rows: bonus-eligible methods show no trailing badge, Default (grey) = a deposit with this method earns no bonus, Info (blue) = informational count such as saved cards. (The former green Active “Bonus” pill is retired.)`,children:(0,O.jsxs)(m,{className:`grid gap-4`,children:[(0,O.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,O.jsx)(d,{tone:`default`}),(0,O.jsx)(d,{tone:`info`})]}),(0,O.jsxs)(`div`,{className:`grid gap-2`,children:[(0,O.jsx)(u,{variant:`navigate`,icon:(0,O.jsx)(r,{children:(0,O.jsx)(v,{className:`h-[14px] w-auto shrink-0`,"aria-hidden":`true`})}),title:`BLIK`,description:`Pay via bank app`}),(0,O.jsx)(u,{variant:`navigate`,icon:(0,O.jsx)(r,{children:(0,O.jsx)(_,{className:`h-[11px] w-auto shrink-0`,"aria-hidden":`true`})}),title:`Card`,description:`Visa •••• 4242`,badge:(0,O.jsx)(d,{tone:`info`,label:`2 saved cards`})}),(0,O.jsx)(u,{variant:`navigate`,icon:(0,O.jsx)(r,{children:(0,O.jsx)(g,{className:`h-[10px] w-auto shrink-0`,"aria-hidden":`true`})}),title:`Paysafecard`,description:`Prepaid voucher`,badge:(0,O.jsx)(d,{tone:`default`})})]})]})})})},I=[`StatusBadges`,`MoneyAndRewards`,`PaymentChips`,`MetaBadges`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Status Hero Badges",
  render: () => <StoryPage>
      <StorySection title="Status Hero & Compact Badges" description="Rounded solid-fill hero status glyphs used inside PaymentStatusPanel, timeline milestones, and confirmation sheets.">
        <StorySpecimen className="grid gap-6">
          <div className="flex flex-wrap items-center gap-6">
            <StatusBadge tone="warning" />
            <StatusBadge tone="success" />
            <StatusBadge tone="error" />
            <StatusBadge tone="neutral" />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <StatusBadge compact tone="warning" />
            <StatusBadge compact tone="success" />
            <StatusBadge compact tone="error" />
            <StatusBadge compact tone="neutral" />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <MiniStatusBadge tone="success" />
            <MiniStatusBadge tone="warning" />
            <MiniStatusBadge tone="error" />
            <MiniStatusBadge tone="neutral" />
            <span className="type-caption-1 text-muted-foreground">Mini Status Badge · 24px</span>
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Money, Copy & Reward Pills",
  render: () => <StoryPage>
      <StorySection title="Money Display, Reward Pills & Reference Copy" description="Tabular lining numerals, reward pills, and monospace TXN reference copy buttons.">
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="grid gap-4">
            <MoneyText value="1 250,50 PLN" size="display" />
            <MoneyText value="700,50 PLN" size="hero" />
            <AmountDisplay value="250 PLN" label="Withdrawal amount" />
          </StorySpecimen>
          <StorySpecimen className="grid content-start gap-4">
            <div className="flex flex-wrap gap-3">
              <RewardPill label="+100 PLN" />
              <RewardPill label="+500 PLN" />
            </div>
            <CopyReference inline reference="TXN-4F82B1C9" copy={blikCopy["en-GB"]} />
          </StorySpecimen>
        </div>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">MoneyText — sizes × tone × decimal</p>
          <MoneyText value="1 250,50 PLN" size="display" />
          <MoneyText value="1 250,50 PLN" size="hero" muted />
          <MoneyText value="1 250,50 PLN" size="hero" quietDecimals={false} />
          <MoneyText value="250,50 PLN" size="card" />
          <MoneyText value="250,50 PLN" size="card" quietDecimals />
          <MoneyText value="100 PLN" size="inline" muted />
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">AmountDisplay — container × subline × tone</p>
          <AmountDisplay value="250 PLN" label="Deposit amount" />
          <AmountDisplay value="250 PLN" label="Deposit amount" subline="You pay 257,50 PLN incl. fee" />
          <AmountDisplay value="250 PLN" muted label="Deposit amount" />
          <AmountDisplay value="250 PLN" label="Deposit amount" input={<input aria-label="Amount" className="absolute inset-0 h-full w-full opacity-0" value="250" onChange={() => {}} />} />
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">Copy reference — block form (click to copy)</p>
          <CopyReference reference="TXN-4F82B1C9" copy={blikCopy["en-GB"]} />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...j.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Payment Brand Chips & Circle Marks",
  render: () => <StoryPage>
      <StorySection title="PaymentChips & Circle Marks" description="46×28 PaymentChips (used in method rows & headers) and 28px MethodCircleMarks.">
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="flex flex-wrap items-center gap-3">
            <PaymentChip>
              <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <MastercardMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
            <PaymentChip>
              <Przelewy24Mark className="h-[10px] w-auto shrink-0" aria-hidden="true" />
            </PaymentChip>
          </StorySpecimen>
          <StorySpecimen className="flex flex-wrap items-center gap-3">
            {circleMethods.map(method => <MethodCircleMark key={method.id} method={method} />)}
          </StorySpecimen>
        </div>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">All payment chip marks (Figma Payment Chip set)</p>
          <div className="flex flex-wrap gap-3">
            {allMarkMethods.map(method => <MethodMark key={method.id} method={method} />)}
          </div>
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">PM Circle Preview — 28px overlapping stack (Selector Field unselected previews)</p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="flex items-center" aria-hidden="true">
              <span className="flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <BlikMark className="h-[10px] w-auto shrink-0" />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <Przelewy24Mark className="h-[9px] w-auto shrink-0" />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white p-1">
                <MethodCircleMark method={circleMethods.find(m => m.id === "trustly")!} />
              </span>
              <span className="-ml-2 flex size-7 items-center justify-center rounded-full border border-hairline bg-white type-caption-2 font-medium text-muted-foreground">
                +5
              </span>
            </span>
            <span className="type-caption-1 text-muted-foreground">Mark = Blik / Przelewy24 / Trustly / More</span>
          </div>
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">Bonus Icon Circle — reward disc (Figma Bonus Icon Circle)</p>
          <div className="flex flex-wrap items-center gap-4">
            <BonusIconCircle tone="active" size="lg" />
            <BonusIconCircle tone="muted" size="lg" />
            <BonusIconCircle tone="active" size="md" />
            <BonusIconCircle tone="muted" icon="zap" size="md" />
            <BonusIconCircle tone="muted" icon="lock" size="lg" />
            <BonusIconCircle tone="active" icon="sparkles" size="lg" />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Meta Badge",
  render: () => <StoryPage>
      <StorySection title="Meta Badge" description="Trailing meta pill on payment method rows: bonus-eligible methods show no trailing badge, Default (grey) = a deposit with this method earns no bonus, Info (blue) = informational count such as saved cards. (The former green Active “Bonus” pill is retired.)">
        <StorySpecimen className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <MetaBadge tone="default" />
            <MetaBadge tone="info" />
          </div>
          <div className="grid gap-2">
            <MethodRow variant="navigate" icon={<PaymentChip>
                  <BlikMark className="h-[14px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>} title="BLIK" description="Pay via bank app" />
            <MethodRow variant="navigate" icon={<PaymentChip>
                  <VisaMark className="h-[11px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>} title="Card" description="Visa •••• 4242" badge={<MetaBadge tone="info" label="2 saved cards" />} />
            <MethodRow variant="navigate" icon={<PaymentChip>
                  <Przelewy24Mark className="h-[10px] w-auto shrink-0" aria-hidden="true" />
                </PaymentChip>} title="Paysafecard" description="Prepaid voucher" badge={<MetaBadge tone="default" />} />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...F.parameters?.docs?.source}}}})))()}L();export{F as MetaBadges,j as MoneyAndRewards,P as PaymentChips,A as StatusBadges,I as __namedExportsOrder,k as default};