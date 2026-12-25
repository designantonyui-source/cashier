import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{C as n,n as r}from"./App-BJLvisVF.js";import{r as i,t as a}from"./cashier-fixtures-BNBoeMM8.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o=t(),s={title:`Templates/Withdrawal/KYC`,component:r,render:e=>(0,o.jsx)(r,{...e},JSON.stringify(e)),parameters:{layout:`fullscreen`}},c={name:`Required`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialTransactions:[a]},parameters:{docs:{description:{story:`Entry gate for unverified Polish accounts. Clicking Complete verification launches the 3-step KYC checklist (Personal details & PESEL, Photo ID, Polish bank account).`}}}},l={name:`Checklist`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialKycStep:`checklist`,initialTransactions:[a]},parameters:{docs:{description:{story:`3-step KYC checklist modeled on Phantom iOS, Binance, and Zopa Bank: Personal details & PESEL, Photo ID (Polish ID card or Passport), and Polish bank account (PL IBAN).`}}}},u={name:`Personal Step`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialKycStep:`personal`,initialTransactions:[a]}},d={name:`Document Step`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialKycStep:`document`,initialTransactions:[a]}},f={name:`Bank Step`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialKycStep:`bank`,initialTransactions:[a]}},p={name:`Pending Review`,args:{initialMode:`withdrawal`,kycStatus:`pending`,initialKycStep:`submitted`,initialTransactions:[a]},parameters:{docs:{description:{story:`Submitted KYC review status screen with Refresh status and Back to cashier actions.`}}}},m={name:`Action Needed`,args:{initialMode:`withdrawal`,kycStatus:`rejected`,initialKycStep:`rejected`,kycFailureReason:`document`,initialKycData:{fullName:`Jan Kowalski`,pesel:`12345671358`,docType:`id-card`,bankName:`mBank`,iban:`PL61109010140000000000000000`},initialTransactions:[a]},parameters:{docs:{description:{story:`Failed verification screen: the Photo ID needs fixing, the other submitted items stay in neutral text, and Retake ID photo jumps straight to the document step. Back returns to the withdrawal gate in its error state with a Fix verification action.`}}}},h={name:`Verified`,args:{initialMode:`withdrawal`,kycStatus:`unverified`,initialKycStep:`verified`,initialTransactions:[a]},parameters:{docs:{description:{story:`Completed KYC verification confirmation screen leading directly back into withdrawals.`}}}},g=[`WithdrawalKycRequired`,`WithdrawalKycChecklist`,`WithdrawalKycPersonalStep`,`WithdrawalKycDocumentStep`,`WithdrawalKycBankStep`,`WithdrawalKycPending`,`WithdrawalKycRejected`,`WithdrawalKycVerified`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Required",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Entry gate for unverified Polish accounts. Clicking Complete verification launches the 3-step KYC checklist (Personal details & PESEL, Photo ID, Polish bank account)."
      }
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Checklist",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "checklist",
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "3-step KYC checklist modeled on Phantom iOS, Binance, and Zopa Bank: Personal details & PESEL, Photo ID (Polish ID card or Passport), and Polish bank account (PL IBAN)."
      }
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Personal Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "personal",
    initialTransactions: [bankDepositTransaction]
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Document Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "document",
    initialTransactions: [bankDepositTransaction]
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Bank Step",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "bank",
    initialTransactions: [bankDepositTransaction]
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Pending Review",
  args: {
    initialMode: "withdrawal",
    kycStatus: "pending",
    initialKycStep: "submitted",
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Submitted KYC review status screen with Refresh status and Back to cashier actions."
      }
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Action Needed",
  args: {
    initialMode: "withdrawal",
    kycStatus: "rejected",
    initialKycStep: "rejected",
    kycFailureReason: "document",
    initialKycData: {
      fullName: "Jan Kowalski",
      pesel: "12345671358",
      docType: "id-card",
      bankName: "mBank",
      iban: "PL61109010140000000000000000"
    },
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Failed verification screen: the Photo ID needs fixing, the other submitted items stay in neutral text, and Retake ID photo jumps straight to the document step. Back returns to the withdrawal gate in its error state with a Fix verification action."
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Verified",
  args: {
    initialMode: "withdrawal",
    kycStatus: "unverified",
    initialKycStep: "verified",
    initialTransactions: [bankDepositTransaction]
  },
  parameters: {
    docs: {
      description: {
        story: "Completed KYC verification confirmation screen leading directly back into withdrawals."
      }
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{f as WithdrawalKycBankStep,l as WithdrawalKycChecklist,d as WithdrawalKycDocumentStep,p as WithdrawalKycPending,u as WithdrawalKycPersonalStep,m as WithdrawalKycRejected,c as WithdrawalKycRequired,h as WithdrawalKycVerified,g as __namedExportsOrder,s as default};