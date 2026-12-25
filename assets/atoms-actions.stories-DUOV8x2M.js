import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{n,t as r}from"./x-mB4iP1kw.js";import{Et as i,K as a,Lt as o,Rt as s,Tt as c,U as l,g as u,gt as d,ht as f,p,t as m,v as h}from"./primitives-Dp88j5PI.js";import{n as g,t as _}from"./rotate-ccw-clock-BsLKT0Ht.js";import{i as v,n as y,r as b,t as x}from"./story-layout-D_gpHhVt.js";var S,C,w,T,E,D,O;function k(){return(k=e((()=>{s(),g(),i(),d(),n(),a(),v(),S=t(),C={title:`Atoms/Actions`,parameters:{layout:`fullscreen`,docs:{description:{component:`Smallest interactive action primitives: ActionButton across variants (primary, secondary, ghost, danger) and sizes (lg 17px, md 15px, sm 13px), SupportButton, ExpressPayButton, and circular IconButton.`}}}},w={name:`Button Variants`,render:()=>(0,S.jsx)(x,{children:(0,S.jsxs)(y,{title:`Action Buttons`,description:`One primary blue action per screen, backed by a unified 17px / 15px / 13px (lg / md / sm) type scale. Secondary, support, and ghost actions keep clean pill boundaries.`,children:[(0,S.jsxs)(`div`,{className:`grid gap-5 sm:grid-cols-2`,children:[(0,S.jsxs)(b,{className:`grid gap-3`,children:[(0,S.jsx)(m,{children:`Deposit 250 PLN`}),(0,S.jsx)(m,{variant:`secondary`,children:`Choose another method`}),(0,S.jsx)(m,{variant:`ghost`,size:`sm`,fullWidth:!1,className:`justify-self-start`,children:`Edit`}),(0,S.jsx)(m,{variant:`danger`,children:`Cancel deposit`})]}),(0,S.jsxs)(b,{className:`grid gap-3`,children:[(0,S.jsx)(m,{loading:!0,loadingLabel:`Processing…`,children:`Confirm`}),(0,S.jsx)(m,{disabled:!0,children:`Review`})]})]}),(0,S.jsxs)(b,{className:`grid gap-3`,children:[(0,S.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`Variant × size matrix`}),[[`primary`,`Primary`],[`secondary`,`Secondary`],[`support`,`Support`],[`ghost`,`Ghost`],[`danger`,`Danger`]].map(([e,t])=>(0,S.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,S.jsx)(m,{variant:e,fullWidth:!1,children:`Lg`}),(0,S.jsx)(m,{variant:e,size:`md`,fullWidth:!1,children:`Md`}),(0,S.jsx)(m,{variant:e,size:`sm`,fullWidth:!1,children:`Sm`}),(0,S.jsx)(m,{variant:e,size:`sm`,disabled:!0,fullWidth:!1,children:`Disabled`}),(0,S.jsx)(`span`,{className:`type-caption-1 text-muted-foreground`,children:t})]},e)),(0,S.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`Stacked footer actions — secondary lg paired with ghost lg at equal height (never ghost sm)`}),(0,S.jsxs)(`div`,{className:`grid gap-2`,children:[(0,S.jsx)(m,{variant:`secondary`,leadingIcon:(0,S.jsx)(f,{className:`size-5`,"aria-hidden":`true`}),children:`Pay with a new card`}),(0,S.jsx)(m,{variant:`ghost`,children:`Manage cards`})]})]}),(0,S.jsxs)(b,{className:`grid gap-3`,children:[(0,S.jsx)(`p`,{className:`type-footnote font-medium text-muted-foreground`,children:`SupportButton — Figma Button Variant=Support (leading help icon; lg/md/sm) + ghost sm for inline status actions`}),(0,S.jsx)(l,{variant:`secondary`,size:`lg`}),(0,S.jsx)(l,{size:`md`}),(0,S.jsx)(l,{size:`sm`}),(0,S.jsx)(l,{variant:`ghost`,size:`sm`})]})]})})},T={name:`Express Pay Buttons`,render:()=>(0,S.jsx)(x,{children:(0,S.jsx)(y,{title:`Express Pay Buttons`,description:`Official Apple Pay / Google Pay express checkout buttons (Figma Express Pay Button: Provider × State, Callout Semibold label, 320px specimen — fluid w-full in the app).`,children:(0,S.jsx)(b,{className:`grid w-fit max-w-full gap-3`,children:(0,S.jsxs)(`div`,{className:`grid w-[320px] max-w-full gap-3`,children:[(0,S.jsx)(p,{provider:`applepay`}),(0,S.jsx)(p,{provider:`googlepay`}),(0,S.jsx)(p,{provider:`applepay`,disabled:!0}),(0,S.jsx)(p,{provider:`googlepay`,disabled:!0})]})})})})},E={name:`Icon Buttons`,render:()=>(0,S.jsx)(x,{children:(0,S.jsx)(y,{title:`Circular Icon Buttons`,description:`Fixed 36×36 circular controls used in CashierHeader and CashierSheet chrome.`,children:(0,S.jsxs)(b,{className:`flex flex-wrap items-center gap-4`,children:[(0,S.jsx)(u,{label:`Back`,children:(0,S.jsx)(o,{className:`size-5`,"aria-hidden":`true`})}),(0,S.jsx)(u,{label:`History`,children:(0,S.jsx)(_,{className:`size-[15px]`,"aria-hidden":`true`})}),(0,S.jsx)(u,{label:`Close`,children:(0,S.jsx)(r,{className:`size-[15px]`,"aria-hidden":`true`})}),(0,S.jsx)(u,{label:`Info`,children:(0,S.jsx)(c,{className:`size-4`,"aria-hidden":`true`})}),(0,S.jsx)(u,{label:`Back (disabled)`,disabled:!0,children:(0,S.jsx)(o,{className:`size-5`,"aria-hidden":`true`})}),(0,S.jsx)(u,{label:`Close (disabled)`,disabled:!0,children:(0,S.jsx)(r,{className:`size-[15px]`,"aria-hidden":`true`})})]})})})},D={name:`Link Buttons`,render:()=>(0,S.jsx)(x,{children:(0,S.jsx)(y,{title:`Link Buttons`,description:`Inline text links with a trailing chevron (Figma Link Button): Accent/Ink tones × Sm/Md sizes × Right/Down directions, plus disabled.`,children:(0,S.jsxs)(b,{className:`flex flex-wrap items-center gap-5`,children:[(0,S.jsx)(h,{tone:`accent`,size:`sm`,children:`Change`}),(0,S.jsx)(h,{tone:`accent`,size:`md`,children:`Change`}),(0,S.jsx)(h,{tone:`ink`,size:`sm`,children:`Terms`}),(0,S.jsx)(h,{tone:`ink`,size:`md`,direction:`down`,children:`Terms`}),(0,S.jsx)(h,{tone:`ink`,size:`sm`,direction:`down`,rotated:!0,children:`Terms`}),(0,S.jsx)(h,{tone:`accent`,size:`sm`,disabled:!0,children:`Change`}),(0,S.jsx)(h,{tone:`ink`,size:`md`,direction:`down`,disabled:!0,children:`Terms`})]})})})},O=[`ButtonVariants`,`ExpressPayButtons`,`IconButtons`,`LinkButtons`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Button Variants",
  render: () => <StoryPage>
      <StorySection title="Action Buttons" description="One primary blue action per screen, backed by a unified 17px / 15px / 13px (lg / md / sm) type scale. Secondary, support, and ghost actions keep clean pill boundaries.">
        <div className="grid gap-5 sm:grid-cols-2">
          <StorySpecimen className="grid gap-3">
            <ActionButton>Deposit 250 PLN</ActionButton>
            <ActionButton variant="secondary">Choose another method</ActionButton>
            <ActionButton variant="ghost" size="sm" fullWidth={false} className="justify-self-start">
              Edit
            </ActionButton>
            <ActionButton variant="danger">Cancel deposit</ActionButton>
          </StorySpecimen>
          <StorySpecimen className="grid gap-3">
            <ActionButton loading loadingLabel="Processing…">
              Confirm
            </ActionButton>
            <ActionButton disabled>Review</ActionButton>
          </StorySpecimen>
        </div>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">Variant × size matrix</p>
          {([["primary", "Primary"], ["secondary", "Secondary"], ["support", "Support"], ["ghost", "Ghost"], ["danger", "Danger"]] as const).map(([variant, label]) => <div key={variant} className="flex flex-wrap items-center gap-2">
              <ActionButton variant={variant} fullWidth={false}>
                Lg
              </ActionButton>
              <ActionButton variant={variant} size="md" fullWidth={false}>
                Md
              </ActionButton>
              <ActionButton variant={variant} size="sm" fullWidth={false}>
                Sm
              </ActionButton>
              <ActionButton variant={variant} size="sm" disabled fullWidth={false}>
                Disabled
              </ActionButton>
              <span className="type-caption-1 text-muted-foreground">{label}</span>
            </div>)}
          <p className="type-footnote font-medium text-muted-foreground">
            Stacked footer actions — secondary lg paired with ghost lg at equal height (never ghost sm)
          </p>
          <div className="grid gap-2">
            <ActionButton variant="secondary" leadingIcon={<Plus className="size-5" aria-hidden="true" />}>
              Pay with a new card
            </ActionButton>
            <ActionButton variant="ghost">Manage cards</ActionButton>
          </div>
        </StorySpecimen>
        <StorySpecimen className="grid gap-3">
          <p className="type-footnote font-medium text-muted-foreground">SupportButton — Figma Button Variant=Support (leading help icon; lg/md/sm) + ghost sm for inline status actions</p>
          <SupportButton variant="secondary" size="lg" />
          <SupportButton size="md" />
          <SupportButton size="sm" />
          <SupportButton variant="ghost" size="sm" />
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Express Pay Buttons",
  render: () => <StoryPage>
      <StorySection title="Express Pay Buttons" description="Official Apple Pay / Google Pay express checkout buttons (Figma Express Pay Button: Provider × State, Callout Semibold label, 320px specimen — fluid w-full in the app).">
        <StorySpecimen className="grid w-fit max-w-full gap-3">
          <div className="grid w-[320px] max-w-full gap-3">
            <ExpressPayButton provider="applepay" />
            <ExpressPayButton provider="googlepay" />
            <ExpressPayButton provider="applepay" disabled />
            <ExpressPayButton provider="googlepay" disabled />
          </div>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Icon Buttons",
  render: () => <StoryPage>
      <StorySection title="Circular Icon Buttons" description="Fixed 36×36 circular controls used in CashierHeader and CashierSheet chrome.">
        <StorySpecimen className="flex flex-wrap items-center gap-4">
          <IconButton label="Back">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="History">
            <History className="size-[15px]" aria-hidden="true" />
          </IconButton>
          <IconButton label="Close">
            <X className="size-[15px]" aria-hidden="true" />
          </IconButton>
          <IconButton label="Info">
            <Info className="size-4" aria-hidden="true" />
          </IconButton>
          <IconButton label="Back (disabled)" disabled>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </IconButton>
          <IconButton label="Close (disabled)" disabled>
            <X className="size-[15px]" aria-hidden="true" />
          </IconButton>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Link Buttons",
  render: () => <StoryPage>
      <StorySection title="Link Buttons" description="Inline text links with a trailing chevron (Figma Link Button): Accent/Ink tones × Sm/Md sizes × Right/Down directions, plus disabled.">
        <StorySpecimen className="flex flex-wrap items-center gap-5">
          <LinkButton tone="accent" size="sm">
            Change
          </LinkButton>
          <LinkButton tone="accent" size="md">Change</LinkButton>
          <LinkButton tone="ink" size="sm">Terms</LinkButton>
          <LinkButton tone="ink" size="md" direction="down">
            Terms
          </LinkButton>
          <LinkButton tone="ink" size="sm" direction="down" rotated>
            Terms
          </LinkButton>
          <LinkButton tone="accent" size="sm" disabled>
            Change
          </LinkButton>
          <LinkButton tone="ink" size="md" direction="down" disabled>
            Terms
          </LinkButton>
        </StorySpecimen>
      </StorySection>
    </StoryPage>
}`,...D.parameters?.docs?.source}}}})))()}k();export{w as ButtonVariants,T as ExpressPayButtons,E as IconButtons,D as LinkButtons,O as __namedExportsOrder,C as default};