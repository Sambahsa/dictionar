# SamDict – Sambahsa Dictionary

## Description

This is a user-friendly frontend to Sambahsa dictionary data. Sambahsa is an international auxiliary language [created by Olivier Simon](http://sambahsa.pbworks.com/w/page/10183084/FrontPage).

## Licensing

Note that the contents of the `data` and `img` directories are not covered by this repository's global `LICENSE` file. See those directories for separate licensing information.

## Libraries Used

- JQuery (MIT license): https://github.com/jquery/jquery
- Font Awesome (MIT license): https://github.com/FortAwesome/Font-Awesome
- QRCode.js (MIT license): https://github.com/davidshimjs/qrcodejs

## Pronunciation

Select a Sambahsa entry in either results table to view automatic IPA and SPT. Select text in the dialog to copy it. The local module in `js/pronunciation.js` adapts Henrique Matheus da Silva Lima’s [SambahsaAPP pronunciation engine v2.01](https://hmslima.com.br/apps/SambahsaAPP/resources/js/sambahsa_pronunciator.js) under the MIT license. It transcribes alphabetic parts separately and removes diacritics before applying the rules. Entries with annotations, alternate spellings or unusual names may need manual interpretation.

## Conjugations

The word dialog looks up the complete headword, ignoring case, in the [SambahsaAPP verb dictionary](https://hmslima.com.br/apps/SambahsaAPP/resources/html/dict/cjg.html). It does not infer stems from inflected words or distinguish senses of identical headwords.

The local snapshot in `data/conjugations.tsv` removes duplicate rows and field labels. Columns are stem, infinitive, present, preterite, future, conditional and past participle. The dialog generates present and past active participles from the present forms. It uses the third-person plural for the linking e, and handles es, hab and woid separately. SamDict compares the stressed SPT prefix of the present stem with both past active candidates. It avoids difficult final IPA consonant clusters before choosing -vs. When stress is inconclusive or the engine is unavailable, first-person -m or stem-final -e favors -vs, otherwise -us. These are estimates. See [Sambahsa Complete Grammar, Participles](https://upload.wikimedia.org/wikipedia/commons/7/7e/Sambahsa_-_Complete_Grammar.pdf#page=94). Each finite form list gives first through third person singular followed by first through third person plural.
