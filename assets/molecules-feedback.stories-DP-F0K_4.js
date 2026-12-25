import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{i as n,r}from"./x-mB4iP1kw.js";import{b as i,y as a}from"./PaymentTrustly-C2aHocc_.js";import{h as o,m as s}from"./bank-options-ClZ5TQa9.js";import{B as c,F as l,H as u,K as d,L as f,P as p,V as m,_ as h,f as g,j as _,m as v,o as y,z as b}from"./primitives-Dp88j5PI.js";import{n as x,t as S}from"./rotate-ccw-clock-BsLKT0Ht.js";import{i as C,n as w,r as T,t as E}from"./story-layout-D_gpHhVt.js";import{C as D,g as O}from"./App-BJLvisVF.js";var k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{D(),i(),n(),x(),o(),d(),C(),k=t(),A={title:`Molecules/Feedback & Summaries`,parameters:{layout:`fullscreen`,docs:{description:{component:`Calm contextual feedback, status toasts, receipt summaries, empty states, and security/compliance footers.`}}}},j={name:`Inline Notices`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Inline Notices`,description:`Calm inline contextual callouts across neutral, warning, and danger states.`,children:(0,k.jsxs)(T,{className:`grid max-w-md gap-4`,children:[(0,k.jsx)(h,{title:`Fees are set by the payment provider`,children:`The amount you see on the review screen is the amount you pay.`}),(0,k.jsx)(h,{title:`Your bank may limit this payment`,tone:`neutral`,children:`BLIK limits are set by your bank. Check your limit or pay with Przelewy24.`}),(0,k.jsx)(h,{title:`Bank BLIK daily limit`,tone:`warning`,children:`Most Polish banks default to 1 000–3 000 PLN per day for BLIK.`}),(0,k.jsx)(h,{title:`This withdrawal can’t be canceled here`,tone:`danger`,children:`The bank transfer is already in transit and cannot be canceled from the cashier.`}),(0,k.jsx)(h,{title:`Fees are set by the payment provider`}),(0,k.jsx)(h,{title:`Your bank may limit this payment`,tone:`warning`}),(0,k.jsxs)(h,{tone:`info`,title:`BLIK 1-Click active`,icon:(0,k.jsx)(l,{selected:!0}),children:[(0,k.jsx)(`p`,{children:`Approve the prompt in your bank app — no code needed.`}),(0,k.jsx)(`button`,{type:`button`,className:`mt-2 inline-flex min-h-6 items-center justify-self-start rounded type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,children:`Use a 6-digit code instead`})]})]})})})},M={name:`Status Toasts`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Status Toasts`,description:`Floating notifications lifted above the widget surface.`,children:(0,k.jsxs)(T,{className:`grid max-w-md gap-4`,children:[(0,k.jsx)(c,{title:`Withdrawal requested`,description:`250 PLN reserved. Available balance 450 PLN.`}),(0,k.jsx)(c,{tone:`warning`,title:`Payment pending`,description:`We’re waiting for confirmation from your bank.`}),(0,k.jsx)(c,{tone:`error`,title:`Payment declined`,description:`Nothing was charged. Try another method.`}),(0,k.jsx)(c,{title:`Withdrawal requested`}),(0,k.jsx)(c,{tone:`warning`,title:`Payment pending`}),(0,k.jsx)(c,{tone:`error`,title:`Payment declined`})]})})})},N={name:`Summary Lists & Disclosures`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Summary Lists & Disclosures`,description:`Key-value receipt tables, payment summary disclosure, and bottom compliance/security chrome.`,children:(0,k.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,k.jsxs)(m,{children:[(0,k.jsx)(u,{label:`You withdraw`,value:`250 PLN`}),(0,k.jsx)(u,{label:`Destination`,value:`Visa •••• 4242`}),(0,k.jsx)(u,{label:`Fee`,value:`0 PLN`}),(0,k.jsx)(u,{label:`Total deducted`,value:`250 PLN`,emphasis:!0})]}),(0,k.jsx)(p,{}),(0,k.jsx)(p,{label:`You’ll approve this in your bank app`}),(0,k.jsx)(y,{}),(0,k.jsxs)(m,{variant:`receipt`,children:[(0,k.jsx)(u,{label:`Method`,value:`BLIK`}),(0,k.jsx)(u,{label:`Fee`,value:`No fee`,positive:!0}),(0,k.jsx)(u,{label:`Total paid`,value:`250 PLN`,emphasis:!0})]}),(0,k.jsx)(v,{title:`Card details`,children:(0,k.jsxs)(m,{variant:`bare`,children:[(0,k.jsx)(u,{label:`Card`,value:`Visa •••• 4242`,detail:`Expires 08/29`}),(0,k.jsx)(u,{label:`Fee`,value:`0 PLN`,detail:`No fee for this method`})]})}),(0,k.jsx)(O,{depositAmount:250,fee:0,currency:`PLN`,bonusAmount:100}),(0,k.jsx)(O,{depositAmount:250,fee:7.5,currency:`PLN`}),(0,k.jsx)(O,{depositAmount:250,fee:0,currency:`PLN`}),(0,k.jsx)(y,{surface:`sheet`})]})})})},P=[{tone:`empty`,icon:(0,k.jsx)(S,{className:`size-14 text-primary`,"aria-hidden":`true`}),title:`No transactions yet`,description:`Your deposits and withdrawals will appear here.`,detail:`Starts after your first deposit`,action:`Choose a payment method`},{tone:`empty`,icon:(0,k.jsx)(S,{className:`size-14 text-primary`,"aria-hidden":`true`}),title:`No transactions yet`,description:`Your deposits and withdrawals will appear here.`,detail:`Starts after your first deposit`,action:void 0},{tone:`pending`,icon:(0,k.jsx)(r,{className:`size-14 text-warning`,"aria-hidden":`true`}),title:`Verification in review`,description:`We’re checking your ID, PESEL, and Polish bank account.`,detail:`Withdrawals unlock once you are approved`,action:`Check status`},{tone:`pending`,icon:(0,k.jsx)(r,{className:`size-14 text-warning`,"aria-hidden":`true`}),title:`Verification in review`,description:`We’re checking your ID, PESEL, and Polish bank account.`,detail:`Withdrawals unlock once you are approved`,action:void 0},{tone:`error`,icon:(0,k.jsx)(a,{className:`size-14 text-danger`,"aria-hidden":`true`}),title:`We couldn’t load your transactions`,description:`Check your connection and try again.`,detail:`No transactions were loaded`,action:`Try again`},{tone:`error`,icon:(0,k.jsx)(a,{className:`size-14 text-danger`,"aria-hidden":`true`}),title:`We couldn’t load your transactions`,description:`Check your connection and try again.`,detail:`No transactions were loaded`,action:void 0},{tone:`empty`,icon:(0,k.jsx)(s,{className:`size-14 text-primary`,"aria-hidden":`true`}),title:`Verify your account to withdraw`,description:`Polish regulations require a verified photo ID, PESEL, and your own Polish bank account (PL IBAN) before your first payout.`,detail:void 0,action:void 0},{tone:`empty`,icon:(0,k.jsx)(S,{className:`size-14 text-primary`,"aria-hidden":`true`}),title:`Daily deposit limit reached`,description:`Your responsible play limit resets in 7h 7m at midnight.`,detail:void 0,action:`View responsible play limits`}],F={name:`Empty States`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Empty States`,description:`Bare glyph empty states per tone (History / Clock / CircleAlert at 56px in primary/warning/danger), with detail line and optional primary action — the Figma Empty State set (Tone × Form × Action, incl. the KYC Required Context variant with IdCard glyph).`,children:(0,k.jsx)(`div`,{className:`grid max-w-3xl gap-6 lg:grid-cols-2`,children:P.map(e=>(0,k.jsx)(T,{children:(0,k.jsx)(g,{tone:e.tone,icon:e.icon,title:e.title,description:e.description,detail:e.detail,action:e.action,onAction:e.action?()=>{}:void 0})},`${e.tone}-${e.action??`none`}`))})})})},I={name:`Redirect Panels`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Redirect Panels`,description:`Minimal handoff interstitials for redirect-based flows (bank transfer, 3DS): spinner, title, and an optional one-line explanation.`,children:(0,k.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,k.jsx)(T,{children:(0,k.jsx)(_,{})}),(0,k.jsx)(T,{children:(0,k.jsx)(_,{title:`Redirecting to your bank`,description:``})})]})})})},L={name:`Status Headings`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Status Headings`,description:`Ceremonial status heroes: tone badge + title, with optional emphasis and description lines (Full / TitleOnly / DescOnly) in default and compact sizes, across success, warning, error, and neutral tones.`,children:(0,k.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`success`,title:`Deposit complete`,emphasis:`250 PLN`,description:`Added to your balance.`})}),(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`success`,title:`Deposit complete`})}),(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`success`,description:`Added to your balance.`})}),(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`warning`,compact:!0,title:`Awaiting approval`,emphasis:`250 PLN`,description:`We’re waiting for your bank to confirm.`})}),(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`error`,compact:!0,title:`Deposit declined`})}),(0,k.jsx)(T,{children:(0,k.jsx)(b,{tone:`neutral`,title:`Deposit canceled`,emphasis:`250 PLN returned`,description:`The full amount went back to your account.`})})]})})})},R={name:`Loading Skeleton`,render:()=>(0,k.jsx)(E,{children:(0,k.jsx)(w,{title:`Loading Skeleton`,description:`Pulsing placeholder rows for list loading states (Figma Skeleton Rows): 60px surface-2 cards with a 12px gap. Decorative — callers own the role="status" announcement; the pulse respects reduced-motion.`,children:(0,k.jsxs)(`div`,{className:`grid max-w-md gap-4`,children:[(0,k.jsx)(T,{children:(0,k.jsx)(f,{rows:3})}),(0,k.jsx)(T,{children:(0,k.jsx)(f,{rows:1})}),(0,k.jsx)(T,{children:(0,k.jsx)(f,{rows:5})})]})})})},z=[`Notices`,`Toasts`,`SummariesAndFooters`,`EmptyStates`,`RedirectPanels`,`StatusHeadings`,`LoadingSkeleton`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Inline Notices",
  render: () => <StoryPage>
      <StorySection title="Inline Notices" description="Calm inline contextual callouts across neutral, warning, and danger states.">
        <StorySpecimen className="grid max-w-md gap-4">
          <InlineNotice title="Fees are set by the payment provider">
            The amount you see on the review screen is the amount you pay.
          </InlineNotice>
          <InlineNotice title="Your bank may limit this payment" tone="neutral">
            BLIK limits are set by your bank. Check your limit or pay with Przelewy24.
          </InlineNotice>
          <InlineNotice title="Bank BLIK daily limit" tone="warning">
            Most Polish banks default to 1 000–3 000 PLN per day for BLIK.
          </InlineNotice>
          <InlineNotice title="This withdrawal can’t be canceled here" tone="danger">
            The bank transfer is already in transit and cannot be canceled from the cashier.
          </InlineNotice>
          <InlineNotice title="Fees are set by the payment provider" />
          <InlineNotice title="Your bank may limit this payment" tone="warning" />
          <InlineNotice tone="info" title="BLIK 1-Click active" icon={<SelectionIndicator selected />}>
            <p>Approve the prompt in your bank app — no code needed.</p>
            <button type="button" className="mt-2 inline-flex min-h-6 items-center justify-self-start rounded type-footnote font-semibold text-primary-text transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Use a 6-digit code instead
            </button>
          </InlineNotice>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Status Toasts",
  render: () => <StoryPage>
      <StorySection title="Status Toasts" description="Floating notifications lifted above the widget surface.">
        <StorySpecimen className="grid max-w-md gap-4">
          <StatusToast title="Withdrawal requested" description="250 PLN reserved. Available balance 450 PLN." />
          <StatusToast tone="warning" title="Payment pending" description="We’re waiting for confirmation from your bank." />
          <StatusToast tone="error" title="Payment declined" description="Nothing was charged. Try another method." />
          <StatusToast title="Withdrawal requested" />
          <StatusToast tone="warning" title="Payment pending" />
          <StatusToast tone="error" title="Payment declined" />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Summary Lists & Disclosures",
  render: () => <StoryPage>
      <StorySection title="Summary Lists & Disclosures" description="Key-value receipt tables, payment summary disclosure, and bottom compliance/security chrome.">
        <div className="grid max-w-md gap-4">
          <SummaryList>
            <SummaryRow label="You withdraw" value="250 PLN" />
            <SummaryRow label="Destination" value="Visa •••• 4242" />
            <SummaryRow label="Fee" value="0 PLN" />
            <SummaryRow label="Total deducted" value="250 PLN" emphasis />
          </SummaryList>
          <SecureTransactionNote />
          <SecureTransactionNote label="You’ll approve this in your bank app" />
          <CashierComplianceFooter />
          <SummaryList variant="receipt">
            <SummaryRow label="Method" value="BLIK" />
            <SummaryRow label="Fee" value="No fee" positive />
            <SummaryRow label="Total paid" value="250 PLN" emphasis />
          </SummaryList>
          <FormCard title="Card details">
            <SummaryList variant="bare">
              <SummaryRow label="Card" value="Visa •••• 4242" detail="Expires 08/29" />
              <SummaryRow label="Fee" value="0 PLN" detail="No fee for this method" />
            </SummaryList>
          </FormCard>
          <ReceiptSummary depositAmount={250} fee={0} currency="PLN" bonusAmount={100} />
          <ReceiptSummary depositAmount={250} fee={7.5} currency="PLN" />
          <ReceiptSummary depositAmount={250} fee={0} currency="PLN" />
          <CashierComplianceFooter surface="sheet" />
        </div>
      </StorySection>
    </StoryPage>
}`,...N.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Empty States",
  render: () => <StoryPage>
      <StorySection title="Empty States" description="Bare glyph empty states per tone (History / Clock / CircleAlert at 56px in primary/warning/danger), with detail line and optional primary action — the Figma Empty State set (Tone × Form × Action, incl. the KYC Required Context variant with IdCard glyph).">
        <div className="grid max-w-3xl gap-6 lg:grid-cols-2">
          {emptyStateSpecimens.map(specimen => <StorySpecimen key={\`\${specimen.tone}-\${specimen.action ?? "none"}\`}>
              <EmptyState tone={specimen.tone} icon={specimen.icon} title={specimen.title} description={specimen.description} detail={specimen.detail} action={specimen.action} onAction={specimen.action ? () => {} : undefined} />
            </StorySpecimen>)}
        </div>
      </StorySection>
    </StoryPage>
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Redirect Panels",
  render: () => <StoryPage>
      <StorySection title="Redirect Panels" description="Minimal handoff interstitials for redirect-based flows (bank transfer, 3DS): spinner, title, and an optional one-line explanation.">
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <RedirectPanel />
          </StorySpecimen>
          <StorySpecimen>
            <RedirectPanel title="Redirecting to your bank" description="" />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "Status Headings",
  render: () => <StoryPage>
      <StorySection title="Status Headings" description="Ceremonial status heroes: tone badge + title, with optional emphasis and description lines (Full / TitleOnly / DescOnly) in default and compact sizes, across success, warning, error, and neutral tones.">
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <StatusHeading tone="success" title="Deposit complete" emphasis="250 PLN" description="Added to your balance." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="success" title="Deposit complete" />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="success" description="Added to your balance." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="warning" compact title="Awaiting approval" emphasis="250 PLN" description="We’re waiting for your bank to confirm." />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="error" compact title="Deposit declined" />
          </StorySpecimen>
          <StorySpecimen>
            <StatusHeading tone="neutral" title="Deposit canceled" emphasis="250 PLN returned" description="The full amount went back to your account." />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "Loading Skeleton",
  render: () => <StoryPage>
      <StorySection title="Loading Skeleton" description="Pulsing placeholder rows for list loading states (Figma Skeleton Rows): 60px surface-2 cards with a 12px gap. Decorative — callers own the role=&quot;status&quot; announcement; the pulse respects reduced-motion.">
        <div className="grid max-w-md gap-4">
          <StorySpecimen>
            <SkeletonRows rows={3} />
          </StorySpecimen>
          <StorySpecimen>
            <SkeletonRows rows={1} />
          </StorySpecimen>
          <StorySpecimen>
            <SkeletonRows rows={5} />
          </StorySpecimen>
        </div>
      </StorySection>
    </StoryPage>
}`,...R.parameters?.docs?.source}}}})))()}B();export{F as EmptyStates,R as LoadingSkeleton,j as Notices,I as RedirectPanels,L as StatusHeadings,N as SummariesAndFooters,M as Toasts,z as __namedExportsOrder,A as default};