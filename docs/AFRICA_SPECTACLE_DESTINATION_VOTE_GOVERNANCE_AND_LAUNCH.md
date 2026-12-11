# AFRICA SPECTACLE — THE WORLD CHOOSES
## Global destination vote · Governance and launch standard

**Campaign route:** `/vote/next-africa-destination`  
**Campaign slug:** `next-africa-destination`  
**Initial campaign status:** Draft / shortlist preparation  
**Purpose:** Invite a global audience to express a transparent preference for the next African destination to receive an AFRICA SPECTACLE chapter and sustained international storytelling.

## 1. What the vote means

The public vote gives people in Africa and around the world a direct voice in the destination conversation. It builds participation, discovers where interest is strongest and gives the programme a measurable public-interest signal.

The result is advisory. It is not a host-country agreement, a government endorsement, a guarantee of an edition, or permission to enter a protected area. Final selection remains subject to host consent, local community consultation, institutional engagement, conservation and cultural safeguards, visitor safety, infrastructure and delivery readiness.

The vote must never be presented as a popularity contest that overrides the people who live in a destination.

## 2. Candidate shortlist standard

A destination may be considered for the public shortlist only after an editorial and operational review covering:

1. A distinctive, credible story that contributes to the wider African narrative.
2. Local community interest and a practical path to meaningful participation.
3. Cultural integrity, local custodianship and appropriate permissions.
4. Biodiversity, conservation and environmental responsibility where relevant.
5. Visitor safety, accessibility, accommodation, transport and emergency readiness.
6. A credible local partner and institutional engagement pathway.
7. Evidence-backed destination information and rights-cleared imagery.
8. A plausible event concept, season and delivery model.
9. Regional balance over successive editions, without treating Africa's regions as rigid or interchangeable.
10. Clear disclosure of whether the destination is a public candidate, proposed host, in engagement or formally confirmed.

Do not add a destination solely to create geographic balance if the necessary local relationships and evidence do not exist.

## 3. Voting rules

- One vote per verified email account per campaign.
- Email verification is required before the database accepts a vote.
- A signed-in account can cast one vote only; the database enforces the unique campaign/account rule.
- Anonymous sessions cannot vote.
- Votes are private. Public pages show aggregate counts only when results have been authorised for publication.
- Voting is open only between the campaign's published start and end timestamps.
- Candidate destinations must be explicitly published by authorised platform stewards before the vote opens.
- At least two active, published destinations are required before voting can be opened.
- The campaign page must show the voting dates, rules, candidate information and privacy notice.
- The platform may investigate credible manipulation, duplicate identities, automated traffic or other abuse. Any disqualification or correction must be documented and disclosed.
- No individual voter email address or individual vote record may be publicly disclosed.

**Important limitation:** one verified email account is not proof of one unique human being. Email verification and database uniqueness provide a baseline against casual repeat voting, not a guarantee against coordinated manipulation. Before a high-stakes or heavily promoted vote, enable CAPTCHA / bot protection in Supabase Auth and consider additional fraud monitoring.

## 4. Results and transparency

At close:
- Freeze voting by changing the campaign status to closed.
- Verify database totals and review unusual activity.
- Publish the total valid votes, candidate totals, percentages, voting period and methodology.
- State clearly that the result is advisory.
- If the platform selects a different destination after due diligence, explain the reasons respectfully and transparently.
- Retain the final result and decision record in the programme archive.

Do not publish interim results while voting is open unless the campaign rules explicitly state that live counts are visible. The default is to keep results hidden until the vote closes and the result is approved.

## 5. Privacy and security

The voting system stores the account ID, campaign, selected destination and timestamp. Voter records are not readable by anonymous users. Authenticated voters may read only their own vote. Public users can read the campaign and published candidate information, and only aggregate candidate tallies are displayed.

Use email only for authentication and vote integrity. Do not use it for marketing without separate consent. Publish the relevant privacy notice and retention period before opening voting.

## 6. Campaign launch checklist

Before opening:
- Approve the candidate shortlist and destination descriptions.
- Verify factual sources and image permissions.
- Set the campaign opening and closing timestamps with the correct time zone.
- Confirm the privacy notice, rules and support contact.
- Configure the production Supabase Auth redirect allowlist for the exact public voting URL.
- Enable Supabase Auth CAPTCHA / bot protection and set suitable email OTP rate limits.
- Test first vote, repeat vote rejection, unverified account rejection, anonymous rejection, closed-window rejection and public tally visibility.
- Test the campaign link and QR code on multiple phones and social platforms.
- Approve the social campaign artwork and accessible text alternatives.
- Confirm who will certify the final result.

## 7. Public campaign language

**Campaign name:** THE WORLD CHOOSES  
**Descriptor:** AFRICA DESTINATION VOTE  
**Headline:** Which African destination should the world discover next?  
**Invitation:** Explore the candidates. Make your choice. Share the invitation with the world.  
**Brand signature:** AFRICA SPECTACLE — THE WORLD COMES TO WITNESS AFRICA.

Avoid claims such as “the public has selected the next host” until the voting window has closed, results have been verified and the organisation has completed the host-selection process.

## 8. Social share copy

**Short**
The world should have a say in where AFRICA SPECTACLE goes next. Which African destination should the world discover? Explore the candidates and cast your vote.

**Extended**
Africa is a continent of extraordinary worlds. Now the world can help shape the next chapter of AFRICA SPECTACLE. Discover the candidate destinations, make your choice and invite others to take part. The public vote will inform the journey; every future host will still be selected through responsible consultation and readiness.

**Hashtags**
#TheWorldChooses #AfricaSpectacle #WitnessAfrica #ExploreAfrica

## 9. QR and distribution

The QR code on the public campaign page resolves to the permanent route `/vote/next-africa-destination` on the current website domain. It is designed for print, event screens, social artwork, partner toolkits and media use. When the production domain is final, regenerate and test a print master using that canonical HTTPS URL before distributing physical materials.

