/* Pharmora shop.
   Product listings. Add an entry here and it appears on the Shop page.

   Field guide
     id        unique slug
     name      product name
     price     display price
     size      net weight or volume
     tag       optional badge, e.g. "Prescription required"
     blurb     one line shown on the card
     about     paragraphs for the product page
     specs     label/value pairs
     ingredients  full list, since people with sensitivities read these
     note      anything a buyer must know before ordering
     status    "live" or "soon"
     art       which placeholder illustration to draw
*/

const PRODUCTS = [
{
id:"tallow",
name:"Grass-Fed Beef Tallow Balm",
price:"$18",
size:"2 oz / 57 g",
blurb:"Whipped tallow from grass-fed suet. One ingredient, plus an optional drop of oil for scent.",
status:"live",
art:"jar",
about:[
 "Rendered slowly from grass-fed leaf suet, then whipped until it turns light enough to spread without dragging on the skin. Nothing is added to thicken or stabilize it.",
 "Tallow is close in composition to the oils skin already produces, which is why it absorbs rather than sitting on top. It suits dry patches, wind-chapped hands, and skin that reacts badly to long ingredient lists."
],
specs:[
 ["Source","Grass-fed, grass-finished leaf suet"],
 ["Rendering","Low and slow, wet-rendered"],
 ["Texture","Whipped, solid at room temperature"],
 ["Scent","Unscented, or lavender"],
 ["Shelf life","12 months in a cool, dark place"]
],
ingredients:"Grass-fed beef tallow. Lavender variant adds lavender essential oil.",
note:"Melts above roughly 90°F, so it may arrive soft in hot weather. It sets again in the fridge with no loss of quality."
},
{
id:"tretinoin",
name:"Tretinoin Cream",
price:"$32",
size:"20 g tube",
tag:"Prescription required",
blurb:"A topical retinoid for acne and skin texture. Dispensed only against a valid prescription.",
status:"soon",
art:"tube",
about:[
 "Tretinoin is a vitamin A derivative that binds retinoic acid receptors in skin cells and speeds up how quickly they turn over. That is what clears blocked pores and, over months, softens fine lines.",
 "It is a drug, not a cosmetic. In the United States it is prescription-only, so it cannot be sold the way a balm can. Orders would need to go through a licensed pharmacy, with a prescription from a clinician who has assessed you."
],
specs:[
 ["Class","Topical retinoid"],
 ["Available strengths","0.025%, 0.05%"],
 ["Base","Cream"],
 ["Status","Prescription only"],
 ["Fulfilment","Licensed pharmacy partner"]
],
ingredients:"Tretinoin, in a cream base. Full excipient list supplied with the dispensed product.",
note:"Not for use in pregnancy or when trying to conceive. Retinoids increase sun sensitivity, so daily sunscreen matters while using it. A clinician should review your history before you start."
}
];
