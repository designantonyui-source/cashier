import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{K as n,l as r}from"./primitives-Dp88j5PI.js";import{n as i,r as a}from"./kyc-verification-flow-C1-EZynn.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),n(),o=t(),s={title:`Organisms/KYC Verification`,parameters:{layout:`fullscreen`,docs:{description:{component:`Polish identity verification flow (Checklist -> Personal Details -> Document Upload -> Bank Account -> Submitted / Failed -> Verified) embedded inside CashierSurface.`}}}},c={render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`checklist`,onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},l={name:`Personal Details Form`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`personal`,initialData:{fullName:`Jan Kowalski`,pesel:`44051401358`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},u={name:`Checklist (Personal Done)`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`checklist`,initialData:{fullName:`Jan Kowalski`,pesel:`44051401358`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},d={name:`Document Upload`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`document`,onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},f={name:`Document Upload (mObywatel)`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`document`,initialData:{docType:`mobywatel`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},p={name:`Bank Account Form`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`bank`,onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},m={name:`Submitted / In Review`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`submitted`,initialData:{fullName:`Jan Kowalski`,pesel:`12345671358`,docType:`id-card`,bankName:`mBank`,iban:`PL61109010140000000000000000`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},h={name:`Failed / Action Needed`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`rejected`,failureReason:`document`,initialData:{fullName:`Jan Kowalski`,pesel:`12345671358`,docType:`id-card`,bankName:`mBank`,iban:`PL61109010140000000000000000`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{},onContactSupport:()=>{}})})})},g={name:`Verified (Success)`,render:()=>(0,o.jsx)(`div`,{className:`flex min-h-svh items-center justify-center bg-background p-4`,children:(0,o.jsx)(r,{className:`h-[780px] w-full max-w-[440px]`,children:(0,o.jsx)(i,{initialStep:`verified`,initialData:{fullName:`Jan Kowalski`,pesel:`12345671358`,docType:`id-card`,bankName:`mBank`,iban:`PL61109010140000000000000000`},onBack:()=>{},onClose:()=>{},onSubmit:()=>{},onComplete:()=>{}})})})},_=[`Checklist`,`PersonalDetails`,`ChecklistInProgress`,`DocumentUpload`,`DocumentUploadMobywatel`,`BankAccount`,`Submitted`,`Rejected`,`Verified`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="checklist" onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Personal Details Form",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="personal" initialData={{
        fullName: "Jan Kowalski",
        pesel: "44051401358"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Checklist (Personal Done)",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="checklist" initialData={{
        fullName: "Jan Kowalski",
        pesel: "44051401358"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Document Upload",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="document" onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Document Upload (mObywatel)",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="document" initialData={{
        docType: "mobywatel"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Bank Account Form",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="bank" onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Submitted / In Review",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="submitted" initialData={{
        fullName: "Jan Kowalski",
        pesel: "12345671358",
        docType: "id-card",
        bankName: "mBank",
        iban: "PL61109010140000000000000000"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Failed / Action Needed",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="rejected" failureReason="document" initialData={{
        fullName: "Jan Kowalski",
        pesel: "12345671358",
        docType: "id-card",
        bankName: "mBank",
        iban: "PL61109010140000000000000000"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} onContactSupport={() => {}} />
      </CashierSurface>
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Verified (Success)",
  render: () => <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <CashierSurface className="h-[780px] w-full max-w-[440px]">
        <KycVerificationFlow initialStep="verified" initialData={{
        fullName: "Jan Kowalski",
        pesel: "12345671358",
        docType: "id-card",
        bankName: "mBank",
        iban: "PL61109010140000000000000000"
      }} onBack={() => {}} onClose={() => {}} onSubmit={() => {}} onComplete={() => {}} />
      </CashierSurface>
    </div>
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as BankAccount,c as Checklist,u as ChecklistInProgress,d as DocumentUpload,f as DocumentUploadMobywatel,l as PersonalDetails,h as Rejected,m as Submitted,g as Verified,_ as __namedExportsOrder,s as default};