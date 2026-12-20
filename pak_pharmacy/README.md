# Pak Pharmacy · Hospital Road field guide

**[Open the live preview](https://ayamilcodersdev.github.io/pharmacy_websites/pak_pharmacy/)** · [Pharmacy gallery](../)

> [!NOTE]
> Independent website concept by Ayamil Coders. Not affiliated with the featured organization. Not a service, clinical resource or shopping website.

## Page map

- [Overview](index.html) · A clearer address.
- [Local guide](location.html) · Across from THQ Hospital.
- [Public record](record.html) · One sourced listing.
- [Visit basics](visit.html) · Plan the stop.
- [Accessibility](access.html) · Easier to read on the go.
- [Design notes](notes.html) · A street-guide aesthetic.
- [Sources](sources.html) · Trace the claims.

## Run locally

1. Clone the category repository.
2. From its root run `python -m http.server 8000`.
3. Open `http://localhost:8000/pak_pharmacy/`.
4. Try navigation by keyboard and the mobile overlay at a narrow width. Disable JavaScript to verify fallback navigation, and enable reduced motion to verify there are no transitions.

## Design and sources

The stable compiled Tailwind base is reused within the category; custom styles provide the field-guide layout and palette. All visuals are original. [Punjab CDSL](https://cdsl.pshealthpunjab.gov.pk/src/LicensedOutletList.aspx/1000?ctl00_ContentPlaceHolder1_RadGrid1ChangePage=1161_20) verifies the public name/address only. The external map link searches for the hospital, not a verified pin. No unverified hours, phone, merchandise or operational promises appear.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).
