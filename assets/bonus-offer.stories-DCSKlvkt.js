import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-Cu0BgP0C.js";import{i as n,n as r,t as i}from"./story-layout-D_gpHhVt.js";import{r as a,t as o}from"./bonus-offer-CCQbkXqo.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),n(),s=t(),c={id:`welcome-100`,title:`100% welcome bonus`,kind:`welcome`,matchPercent:100,cap:500,currency:`PLN`,wageringMultiplier:3,wageringBasis:`bonus`,minDeposit:50,maxBet:200,maxCashout:null,expiryDays:14,minOdds:`1.75+`,availabilityNote:`Available on your first qualifying deposit of 50 PLN or more.`,gameWeightsNote:`Applies to sports bets with min. odds 1.75.`,excludedGamesNote:`Cashed-out and void bets do not count.`},l={id:`boosted-150-spins`,title:`150% Flash Boost`,previousHeadline:`100%`,kind:`welcome`,matchPercent:150,cap:750,freeSpins:50,countdown:`15:25`,currency:`PLN`,wageringMultiplier:5,wageringBasis:`bonus`,minDeposit:100,maxBet:100,maxCashout:3e3,expiryDays:10,minOdds:`1.80+`,availabilityNote:`Time-limited boost for your next qualifying deposit before the timer expires.`,gameWeightsNote:`Sportsbook bets at 1.80+ or Slots (100% contribution). Spins credited on Book of Dead.`,excludedGamesNote:`Cashed-out, void, and live table bets do not contribute.`},u={id:`weekend-freebet-50`,title:`Weekend reload`,kind:`freebet`,matchPercent:50,cap:50,currency:`PLN`,wageringMultiplier:1,wageringBasis:`bonus`,minDeposit:100,maxBet:200,maxCashout:null,expiryDays:7,minOdds:`1.75+`,availabilityNote:`Available Fri–Sun on any qualifying deposit of 100 PLN or more.`,gameWeightsNote:`Use on any sports event (single or combo) with min. odds 1.75.`,excludedGamesNote:`Winnings paid as cash; Freebet stake not returned. Cashed-out and void bets excluded.`},d={id:`casino-reload-25x`,title:`50% Casino Reload`,kind:`reload`,matchPercent:50,cap:300,currency:`PLN`,wageringMultiplier:25,wageringBasis:`bonus`,minDeposit:100,maxBet:20,maxCashout:1500,expiryDays:7,availabilityNote:`Available once per week on casino deposits of 100 PLN or more.`,gameWeightsNote:`Slots count 100% toward wagering; Live & Table games count 10%.`,excludedGamesNote:`Jackpot slots and bonus-buy features excluded while wagering.`},f={id:`locked-vip-reload`,title:`100% High-Roller Match`,kind:`reload`,matchPercent:100,cap:1e3,currency:`PLN`,wageringMultiplier:10,wageringBasis:`bonus`,minDeposit:200,maxBet:250,maxCashout:5e3,expiryDays:14,lockedReason:`Complete 1st deposit to unlock`,availabilityNote:`Unlocks automatically after your first settled deposit.`,gameWeightsNote:`Applies to sportsbook (min. odds 1.75+) and slots.`,excludedGamesNote:`Withdrawing real balance early forfeits active bonus funds.`},p={title:`Organisms/Bonus Offer`,component:o,parameters:{docs:{description:{component:`Deposit bonus card system covering Welcome Match, Flash Boost with live countdown, Freebet, Casino Reload (25× wagering), Below-Minimum upsell, Locked gate, and Active Rollover progress.`}}},render:e=>(0,s.jsx)(`div`,{className:`max-w-md`,children:(0,s.jsx)(o,{...e})})},m={name:`All Bonus States`,parameters:{layout:`fullscreen`},render:()=>(0,s.jsx)(i,{children:(0,s.jsx)(r,{title:`Bonus Offer States`,description:`Complete matrix of opt-in, opt-out, flash boost countdown, Freebet, high-wagering casino reload, below-minimum upsell, locked gate, and active rollover progress.`,children:(0,s.jsxs)(`div`,{className:`grid max-w-4xl gap-5 md:grid-cols-2`,children:[(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Flash Boost · On`}),(0,s.jsx)(o,{offer:l,variant:`compact`,initialOptedIn:!0,depositAmount:100})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Flash Boost · Off (Timer Hidden)`}),(0,s.jsx)(o,{offer:l,variant:`compact`,initialOptedIn:!1,depositAmount:100})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Welcome Match · 3× Wagering`}),(0,s.jsx)(o,{offer:c,initialOptedIn:!0,depositAmount:200})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Below Minimum Deposit Upsell`}),(0,s.jsx)(o,{offer:u,variant:`compact`,initialOptedIn:!0,depositAmount:50})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Weekend Freebet · On`}),(0,s.jsx)(o,{offer:u,variant:`compact`,initialOptedIn:!0,depositAmount:100})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Casino Reload · 25× Wagering`}),(0,s.jsx)(o,{offer:d,variant:`compact`,initialOptedIn:!0,depositAmount:200})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Step 2 Mini · On`}),(0,s.jsx)(o,{offer:c,variant:`mini`,initialOptedIn:!0,depositAmount:100})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Step 2 Mini · Below Minimum`}),(0,s.jsx)(o,{offer:u,variant:`mini`,initialOptedIn:!0,depositAmount:50})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Locked Offer (Gate)`}),(0,s.jsx)(o,{offer:f,initialOptedIn:!1})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Active Rollover Progress`}),(0,s.jsx)(o,{offer:c,initialOptedIn:!0,active:{offer:c,bonusAmount:500,depositAmount:500,contributed:640,expiresAt:`18 Dec`}})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Welcome Match · Off`}),(0,s.jsx)(o,{offer:c,initialOptedIn:!1})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Plus (+) Icon`}),(0,s.jsx)(o,{offer:c,initialOptedIn:!0,icon:`plus`})]}),(0,s.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,s.jsx)(`span`,{"data-section-label":!0,className:`type-footnote font-medium text-muted-foreground`,children:`Welcome Match · Compact (Deposit Step 2)`}),(0,s.jsx)(o,{offer:c,variant:`compact`,initialOptedIn:!0,depositAmount:250})]})]})})})},h=[`AllStates`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "All Bonus States",
  parameters: {
    layout: "fullscreen"
  },
  render: () => <StoryPage>
      <StorySection title="Bonus Offer States" description="Complete matrix of opt-in, opt-out, flash boost countdown, Freebet, high-wagering casino reload, below-minimum upsell, locked gate, and active rollover progress.">
        <div className="grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Flash Boost · On</span>
            <WelcomeBonusOffer offer={flashBoostOffer} variant="compact" initialOptedIn depositAmount={100} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Flash Boost · Off (Timer Hidden)</span>
            <WelcomeBonusOffer offer={flashBoostOffer} variant="compact" initialOptedIn={false} depositAmount={100} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Welcome Match · 3× Wagering</span>
            <WelcomeBonusOffer offer={welcomeOffer} initialOptedIn depositAmount={200} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Below Minimum Deposit Upsell</span>
            <WelcomeBonusOffer offer={weekendFreebetOffer} variant="compact" initialOptedIn depositAmount={50} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Weekend Freebet · On</span>
            <WelcomeBonusOffer offer={weekendFreebetOffer} variant="compact" initialOptedIn depositAmount={100} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Casino Reload · 25× Wagering</span>
            <WelcomeBonusOffer offer={casinoReloadOffer} variant="compact" initialOptedIn depositAmount={200} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Step 2 Mini · On</span>
            <WelcomeBonusOffer offer={welcomeOffer} variant="mini" initialOptedIn depositAmount={100} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Step 2 Mini · Below Minimum</span>
            <WelcomeBonusOffer offer={weekendFreebetOffer} variant="mini" initialOptedIn depositAmount={50} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Locked Offer (Gate)</span>
            <WelcomeBonusOffer offer={lockedVipOffer} initialOptedIn={false} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Active Rollover Progress</span>
            <WelcomeBonusOffer offer={welcomeOffer} initialOptedIn active={{
            offer: welcomeOffer,
            bonusAmount: 500,
            depositAmount: 500,
            contributed: 640,
            expiresAt: "18 Dec"
          }} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Welcome Match · Off</span>
            <WelcomeBonusOffer offer={welcomeOffer} initialOptedIn={false} />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Plus (+) Icon</span>
            <WelcomeBonusOffer offer={welcomeOffer} initialOptedIn icon="plus" />
          </div>
          <div className="grid gap-1.5">
            <span data-section-label className="type-footnote font-medium text-muted-foreground">Welcome Match · Compact (Deposit Step 2)</span>
            <WelcomeBonusOffer offer={welcomeOffer} variant="compact" initialOptedIn depositAmount={250} />
          </div>
        </div>
      </StorySection>
    </StoryPage>
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AllStates,h as __namedExportsOrder,p as default};