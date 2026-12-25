import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{H as n,K as r,V as i}from"./primitives-Dp88j5PI.js";import{i as a,n as o,t as s}from"./story-layout-D_gpHhVt.js";import{C as c,a as l,y as u}from"./App-BJLvisVF.js";import{a as d,i as f,r as p,t as m}from"./deposit-timeline-DikG1hQI.js";var h,g,_,v;function y(){return(y=e((()=>{c(),d(),r(),p(),a(),h=t(),g={title:`Organisms/Transaction Status Card`,parameters:{layout:`fullscreen`,docs:{description:{component:`Tabbed status & receipt card used inside PaymentStatusPanel: Status tab displays DepositTimeline; Details tab displays SummaryList + CopyReference.`}}}},_={name:`Transaction Status Card`,render:()=>(0,h.jsx)(s,{children:(0,h.jsx)(o,{title:`Transaction Tabs Card`,description:`MoonPay-style unified card separating live Status progression from Transaction Details.`,children:(0,h.jsx)(`div`,{className:`max-w-md`,children:(0,h.jsx)(u,{statusTab:(0,h.jsx)(m,{kind:`fiat`,status:`pending`,method:`BLIK`}),detailsTab:(0,h.jsxs)(i,{variant:`bare`,children:[(0,h.jsx)(n,{label:`Amount`,value:`250 PLN`}),(0,h.jsx)(n,{label:`Payment method`,value:`BLIK`}),(0,h.jsx)(n,{label:`Fee`,value:`0 PLN`}),(0,h.jsx)(n,{label:`Total to pay`,value:`250 PLN`,emphasis:!0}),(0,h.jsx)(n,{label:`Transaction ID`,value:(0,h.jsx)(l,{inline:!0,reference:`TXN-4F82B1C9`,copy:f[`en-GB`]}),className:`border-t border-hairline pt-2`})]})})})})})},v=[`StatusAndDetailsTabs`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Transaction Status Card",
  render: () => <StoryPage>
      <StorySection title="Transaction Tabs Card" description="MoonPay-style unified card separating live Status progression from Transaction Details.">
        <div className="max-w-md">
          <TransactionTabsCard statusTab={<DepositTimeline kind="fiat" status="pending" method="BLIK" />} detailsTab={<SummaryList variant="bare">
                <SummaryRow label="Amount" value="250 PLN" />
                <SummaryRow label="Payment method" value="BLIK" />
                <SummaryRow label="Fee" value="0 PLN" />
                <SummaryRow label="Total to pay" value="250 PLN" emphasis />
                <SummaryRow label="Transaction ID" value={<CopyReference inline reference="TXN-4F82B1C9" copy={blikCopy["en-GB"]} />} className="border-t border-hairline pt-2" />
              </SummaryList>} />
        </div>
      </StorySection>
    </StoryPage>
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as StatusAndDetailsTabs,v as __namedExportsOrder,g as default};