# Mindbody account review — December 10, 2026

The owner signed in and authorized inspection of gift-card links and payment
settings. No account setting, product price, security option or live widget was
changed. The existing landing-page implementation remains unchanged.

## Payment settings

**Site Settings > Enable Payments Through Branded Web** is already **Enable**.
Booking through widgets is also enabled. A disabled payment toggle is not the
cause of the observed checkout tab.

## Genuine gift-card link

**Links > Gift card** lists an online-enabled **$100 Gift Card ($100.00)**,
Gift Card ID **400**. Its generated code declares `data-type="gift-card-link"`
and `healcode-gift-card-text-link`; the complete reference is saved in
`../integrations/mindbody-gift-card-link.html` and is not loaded by the page.

The generated link opens the genuine gift-card details form with recipient,
message and send-date fields. It displays **$100** and includes one **$100 gift
card**. It does not show the campaign's $50 purchase price.

Clicking the manager's **Buy Now** preview opened that form in another browser
tab. No embedded checkout appeared in the manager. The separate supplied
pricing-option link uses service **1741**, whereas this gift-card link uses
**400**. They must not be treated as interchangeable products.

Official generated target:

<https://go.mindbodyonline.com/book/app/pricing/21712/400?source=buy_now_link&link_type=gift_card&site_id=1601&inlineIdentity=true>

No recipient details were entered, no terms accepted, and no purchase or payment
test was performed. The $100 price was read from the actual gift-card form; a
discount at a later stage was not assumed.

## Required promotional gift-card configuration

Use Mindbody **Settings > Pricing > Gift Cards** to create a separate promotional
prepaid card, preserving the existing $100 card used elsewhere. Mindbody's
[prepaid gift-card setup guide](https://support.mindbodyonline.com/s/article/203254203-Prepaid-Gift-Cards?language=en_US)
specifies these fields:

1. **Card value**: fixed **100**. Select **Other amount** if needed.
2. Check **Discount the price of this gift card**, and enter **50** as the purchase
   price. Changing only its title does not change the amount charged or balance.
3. **Gift card name**: use the approved campaign name identifying $100 value and
   $50 purchase price; retain approved location, eligibility and sale terms.
4. Under **Sell online**, select **Allow customers to purchase this gift card
   online**.
5. Return to **Branded Web Manager > Links > Gift card**, select the new promotional
   card, and obtain its generated code. Verify both amounts in the actual checkout
   before replacing the current integration.

This review did not create or edit a product in the business dashboard. Changing
card 400's price would affect its other existing links; that shared change is not
required to prepare a separate Christmas offer.

## Remaining requirement for checkout inside the popup

The payment toggle is already enabled and the account-generated gift-card preview
still opens a tab. Mindbody's [current consumer cart v2 guide](https://support.mindbodyonline.com/s/article/Consumer-cart-v2-branded-web-tools)
includes gift cards sold through Buy Now links in its updated checkout experience.
No supported setting or supplied code has been verified to complete this
account's purchase inside the landing-page popup.

Mindbody must confirm whether an officially supported embedded gift-card flow is
available for site **21712**, Branded Web site **1601**, with its current identity
and cart version. If available, obtain that generated integration. Do not remove
`data-bw-identity-site`, downgrade account identity, intercept new windows, or put
the generated cart/product URL into a hand-built iframe to simulate support.

The older [gift-card smart-link guide](https://support.mindbodyonline.com/s/article/Gift-cards-in-branded-web-tools)
describes purchasing without leaving the business website, while the current
cart v2 guide describes a new tab. This account's actual generated preview used
a new tab. The older general description alone does not establish that an inline
flow is available for the account's current checkout version.

The saved gift-card reference is intentionally inactive: it currently charges
$100 and does not meet the requested checkout experience. The existing local
Pricing widget still displays $50 and session descriptions; its issuance of a
prepaid $100 balance remains unverified. An authorized transaction is required
before claiming payment and gift-card issuance work. Nothing was deployed.

## Support escalation — December 10, 2026

At the owner's explicit request, contacted Mindbody through the authenticated
business Support center and requested account-specific Branded Web guidance and
official code for a complete inline gift-card checkout. The request included
site 21712, Branded Web site 1601, Pricing widget c5861322c8, and the requirement
to keep login, gift-card details, payment and confirmation inside the popup.
Requested instructions only, without product, price, identity or account changes.

Mindbody's **AI Assistant** replied that current Cart v2 checkout requires a new
tab, that the older inline documentation describes the previous cart, and that
no official full inline/modal embed is available for this flow. This is an
automated support response, not confirmation from a human Branded Web specialist.

A written support case has been submitted to Mindbody's specialist team. Human
specialist confirmation and any official alternative/code remain pending. The
case reference and contact-related notes are retained only in the ignored local
development notes. No changes to the website or account settings were made during
contact.
